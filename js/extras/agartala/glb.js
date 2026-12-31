// Lightweight zero-dependency GLB 2.0 loader that renders Sculta models using flyagt's native LM_VS/LM_FS shader
// so they receive real sun shadows, night warmth, fog, and tone-mapping in a single draw call per landmark.
import * as THREE from 'three';
import { scene, shadowScene, mat, shadowsDirty } from '../../engine.js';
import { COMMON } from '../../glsl.js';
import { LM_VS, LM_FS } from '../../lmshade.js';

const COMP_TYPE = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array,
};
const NUM_COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

function readAccessor(gltf, bin, idx) {
  const acc = gltf.accessors[idx];
  const bv = gltf.bufferViews[acc.bufferView];
  const Ctor = COMP_TYPE[acc.componentType];
  const k = NUM_COMP[acc.type];
  const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const stride = bv.byteStride || 0;
  if (!stride || stride === Ctor.BYTES_PER_ELEMENT * k) {
    return new Ctor(bin.buffer, bin.byteOffset + byteOffset, acc.count * k);
  }
  const out = new Ctor(acc.count * k);
  const dv = new DataView(bin.buffer, bin.byteOffset + byteOffset);
  for (let i = 0; i < acc.count; i++) {
    const base = i * stride;
    for (let j = 0; j < k; j++) {
      const off = base + j * Ctor.BYTES_PER_ELEMENT;
      out[i * k + j] =
        acc.componentType === 5126 ? dv.getFloat32(off, true) : acc.componentType === 5123 ? dv.getUint16(off, true) : dv.getUint32(off, true);
    }
  }
  return out;
}

function nodeMatrix(n) {
  const m = new THREE.Matrix4();
  if (n.matrix) return m.fromArray(n.matrix);
  const t = n.translation ? new THREE.Vector3(...n.translation) : new THREE.Vector3();
  const q = n.rotation ? new THREE.Quaternion(...n.rotation) : new THREE.Quaternion();
  const s = n.scale ? new THREE.Vector3(...n.scale) : new THREE.Vector3(1, 1, 1);
  return m.compose(t, q, s);
}

function materialKind(m) {
  if (!m) return 3;
  const pbr = m.pbrMetallicRoughness || {};
  const metallic = pbr.metallicFactor ?? 0;
  const rough = pbr.roughnessFactor ?? 0.5;
  const name = (m.name || '').toLowerCase();
  if (metallic > 0.7 || name.includes('gold')) return 1;
  if (name.includes('glass') || name.includes('water') || rough < 0.25) return 7;
  if (name.includes('terracotta') || name.includes('orange') || name.includes('tile')) return 4;
  if (name.includes('stone') || name.includes('plinth')) return 9;
  return 3;
}

let sharedMat = null;
let sharedShadowMat = null;

export async function loadScultaGlb(url, { east, north, angle = 0, y = 0 } = {}) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}: HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error(`${url} is not a valid GLB`);

  const jsonLen = dv.getUint32(12, true);
  const gltf = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen)));
  const binOff = 20 + jsonLen;
  const binLen = dv.getUint32(binOff, true);
  const bin = new Uint8Array(buf, binOff + 8, binLen);

  // World placement matrix: move to [east, y, -north] and rotate around Y by `angle`
  const rootM = new THREE.Matrix4().compose(
    new THREE.Vector3(east, y, -north),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), angle),
    new THREE.Vector3(1, 1, 1),
  );

  const posOut = [];
  const normOut = [];
  const colOut = [];
  const matOut = [];
  const uvOut = [];
  const idxOut = [];
  let vertOffset = 0;

  const v3 = new THREE.Vector3();
  const n3 = new THREE.Vector3();
  const nMat = new THREE.Matrix3();

  const walk = (nodeIdx, parentM) => {
    const n = gltf.nodes[nodeIdx];
    const worldM = parentM.clone().multiply(nodeMatrix(n));
    if (n.mesh !== undefined) {
      const mesh = gltf.meshes[n.mesh];
      nMat.getNormalMatrix(worldM);
      for (const prim of mesh.primitives) {
        const P = readAccessor(gltf, bin, prim.attributes.POSITION);
        const N = prim.attributes.NORMAL !== undefined ? readAccessor(gltf, bin, prim.attributes.NORMAL) : null;
        const I = prim.indices !== undefined ? readAccessor(gltf, bin, prim.indices) : null;
        const gm = prim.material !== undefined ? gltf.materials?.[prim.material] : null;
        const cf = gm?.pbrMetallicRoughness?.baseColorFactor || [0.9, 0.9, 0.9, 1];
        const mId = materialKind(gm);
        const count = P.length / 3;

        for (let i = 0; i < count; i++) {
          v3.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(worldM);
          posOut.push(v3.x, v3.y, v3.z);
          if (N) n3.set(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]).applyMatrix3(nMat).normalize();
          else n3.set(0, 1, 0);
          normOut.push(n3.x, n3.y, n3.z);
          colOut.push(cf[0], cf[1], cf[2]);
          matOut.push(mId);
          uvOut.push(v3.x * 0.25, v3.y * 0.25);
        }
        if (I) {
          for (let i = 0; i < I.length; i++) idxOut.push(vertOffset + I[i]);
        } else {
          for (let i = 0; i < count; i++) idxOut.push(vertOffset + i);
        }
        vertOffset += count;
      }
    }
    if (n.children) for (const c of n.children) walk(c, worldM);
  };

  const sc = gltf.scenes?.[gltf.scene ?? 0];
  if (sc?.nodes) for (const r of sc.nodes) walk(r, rootM);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(posOut, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normOut, 3));
  geo.setAttribute('aC', new THREE.Float32BufferAttribute(colOut, 3));
  geo.setAttribute('aM', new THREE.Float32BufferAttribute(matOut, 1));
  geo.setAttribute('aW', new THREE.Float32BufferAttribute(uvOut, 2));
  geo.setIndex(idxOut);
  geo.computeBoundingSphere();

  sharedMat ??= mat(LM_VS, COMMON + LM_FS, {}, { side: 2 });
  sharedShadowMat ??= new THREE.MeshBasicMaterial({ side: 2 });

  const mesh = new THREE.Mesh(geo, sharedMat);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const sh = new THREE.Mesh(geo, sharedShadowMat);
  sh.frustumCulled = false;
  shadowScene.add(sh);
  shadowsDirty();
  return mesh;
}
