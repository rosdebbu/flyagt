# Frequently Asked Questions

### Does `flyagt` require any API keys or accounts?
No. All geospatial data, 3D landmarks, and live weather (Open-Meteo) work without keys or sign-in.

### Why is it slow on my tablet?
Press **`G`** (or tap the quality button) to switch to **Smooth** mode. Repeat loads are also much faster once `sw.js` caches the `6 MB` city dataset.

### How do I open it on my phone or tablet over Wi-Fi?
Run `npm start` on your PC, find your LAN IP (e.g., `192.168.1.5`), and open `http://<your-lan-ip>:8000/` on the same Wi-Fi network.

### Are the buildings real?
Yes — all **157,355** footprints come from Overture Maps / OpenStreetMap, and **129,299** heights are measured from space via Google Open Buildings 2.5D. The 9 flagship hero landmarks are custom-modeled in **Sculta**.

### How do I report a missing landmark?
Open an issue using the **Agartala Landmark Request** template in `.github/ISSUE_TEMPLATE/`.
