# Deployment Guide

`flyagt` builds to a lightweight static website (`dist/`) with **~6 MB** of packed 3D city data and **8** compact Sculta `.glb` landmarks (~517 KB total).

## Build Locally
```bash
npm install
npm run verify
npm run build
```

## Deploy to Vercel
A pre-configured `vercel.json` is included with immutable caching headers for `/data/*`:
```bash
npx vercel --prod
```

## Deploy to Netlify
A pre-configured `netlify.toml` is included:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

## Self-Host / LAN Preview
```bash
npm start
```
Serves on `http://127.0.0.1:8000/` (PC) and `http://<your-lan-ip>:8000/` (tablet/phone on the same Wi-Fi).
