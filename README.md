# Intipati — Metafizik, Primbon & Pati Rahsia (PWA Luar Talian)

**Intipati** ialah Aplikasi Web Progresif (PWA) dan sistem analisis potensi diri, kewangan, kerjaya, rumah, kenderaan, telefon, Kitab Pati Rahsia, Primbon Nusantara, Matrix Destiny, dan Zodiak dalam Bahasa Melayu. Aplikasi ini direka untuk **berfungsi 100% luar talian (offline-first)** tanpa sambungan internet sebaik sahaja fail aplikasi, data JSON dan IndexedDB telah dimuat turun pada peranti atau dibungkus sebagai APK/TWA.

---

## Ciri Utama Aplikasi

- **Mod Semakan Pantas**: Seorang, Pasangan (keserasian), dan Peristiwa (Hijri Malaysia, Weton Jawa, Pati Rahsia & Fengshui hari).
- **6 Modul Lengkap**:
  - **Primbon**: Kalkulator Weton, Neptu, Jodoh, Hari Baik & carian Primbon Atassadhur Adammakna.
  - **Matrix Destiny**: Rajah Oktagram SVG penuh & 22 Arcana.
  - **Pati Rahsia**: Abjad Nama, Buruj & Ketika Bintang Tujuh.
  - **Metafizik**: Piramid tarikh lahir, Pola, Rumah, Kereta, Telefon & Hutang.
  - **Zodiak**: Cina, Barat, Hibrid/Cusp & ramalan harian.
  - **Perpustakaan**: 5 rak buku rujukan digital Bahasa Melayu (bacaan luar talian).
- **Nota & Data Luar Talian**: Simpan nota refleksi secara tempatan dalam IndexedDB, eksport/import fail sandaran `.intipati` / `.json`, muat turun semula cache JSON luar talian, dan uji notifikasi.

---

## Keupayaan `public/manifest.json` & PWA Lanjutan

Semua medan lanjutan PWA telah ditambah dalam `/public/manifest.json` dan disambungkan terus kepada kod aplikasi (`src/sw.ts`, `src/utils/pwa.ts`, `src/utils/indexedDb.ts`, dan `src/App.tsx`):

| Medan / API | Kegunaan |
| :--- | :--- |
| **`screenshots`** | Memaparkan tangkapan skrin rasmi untuk paparan mudah alih (`narrow`, `720×1280`) dan desktop (`wide`, `1280×720`) semasa dialog pemasangan PWA/kedai aplikasi. |
| **`scope_extensions`** | Menyenaraikan domain tambahan yang dianggap berada dalam skop aplikasi supaya navigasi antara domain berkait tidak membuka bar alamat pelayar. |
| **`related_applications`** | Menyenaraikan aplikasi berkait (WebApp & pakej Android/TWA `my.intipati.app`). Kemas kini pautan Play Store apabila APK rasmi diterbitkan. |
| **`iarc_rating_id`** | Kod pensijilan International Age Rating Coalition (IARC) untuk pengkelasan umur aplikasi. *Nota: Nilai semasa ialah kod contoh UUID — gantikan dengan ID rasmi selepas permohonan IARC di stor.* |
| **`file_handlers`** | Membolehkan PWA yang dipasang membuka fail sandaran `.json` dan `.intipati` terus dari sistem operasi melalui Launch Queue API (`/?action=open-file`). |
| **`launch_handler`** | Menggunakan `client_mode: ["focus-existing", "auto"]` supaya navigasi ke domain PWA memfokuskan tetingkap sedia ada (single-instance). |
| **`protocol_handlers`** | Mendaftarkan skema protokol tersuai `web+intipati://` (contoh: `web+intipati://primbon`, `web+intipati://nota`) yang diarahkan ke `/?protocol=%s`. |
| **`share_target`** | Membolehkan Intipati menerima teks, tajuk dan pautan yang dikongsi daripada aplikasi lain terus ke panel Nota Baharu (`/?action=share`). |
| **`widgets`** | Takrif kad adaptif Windows (`public/widgets/intipati-card.json` & `public/widgets/intipati-data.json`) serta pengendali kitar hayat `widgetinstall`, `widgetresume`, dan `widgetclick` dalam Service Worker. |
| **`edge_side_panel`** | Menyokong paparan panel sisi Microsoft Edge dengan lebar pilihan `420px`. |
| **`display_override` (`tabbed`) & `tab_strip`** | Menyokong mod paparan bertab (`tabbed`) dengan `home_tab` dan butang tab baharu (`/?tab=baharu`). Turut menyertakan fallback `window-controls-overlay`, `standalone`, dan `minimal-ui`. |
| **`note_taking`** | Menandakan sokongan nota dengan `new_note_url: "/?action=new-note"` supaya menu konteks OS memaparkan pilihan "Nota Baharu". |
| **`shortcuts`** | Pintasan pelancar pantas untuk Seorang, Pasangan, Peristiwa, Nota Baharu, dan Perpustakaan. |
| **`icons`** | Ikon PNG patuh piawai (`96px`, `144px`, `192px`, `256px`, `384px`, `512px`), ikon `maskable` 512×512 berzon selamat, `apple-touch-icon.png` (180×180), dan `icon.svg`. |

---

## Service Worker, Segerak & Mod Luar Talian Penuh (PWA & APK)

Service Worker tersuai (`src/sw.ts`) dijana melalui `vite-plugin-pwa` (strategi `injectManifest`) dan menyokong:

1. **Mod Luar Talian Sepenuhnya (`offline-first`)**
   - Semua aset teras (HTML, JS, CSS, ikon, `manifest.json`, fail templat Widget, dan data JSON terbenam/luaran termasuk `Pati_Rahsia_Lengkap__1__cc756be0.json`) diprecache oleh Workbox (`maximumFileSizeToCacheInBytes: 6 MiB`).
   - Semua laluan navigasi (termasuk `/?action=new-note`, `/?action=share`, `/?protocol=...`) jatuh balik ke `/index.html` supaya APK WebApp / PWA boleh dibuka dan berfungsi penuh walaupun **tiada sambungan internet**.
   - **IndexedDB (`metafizik_pernomboran_cache` v2)** menyimpan:
     - `archives`: salinan arkib data JSON (`matrixArcana1_11`, `matrixArcana12_22`, `matrixZones`, `patiRahsia`, `primbonAdammakna`, `zodiak_data`, `patiRahsiaLengkap`).
     - `notes`: nota refleksi pengguna luar talian.
     - `sync_queue`: barisan tugasan yang menunggu penyelarasan latar belakang.
   - Rujukan fail **PDF** perpustakaan menggunakan strategi `CacheFirst` (dimuat turun apabila dibuka buat kali pertama agar saiz pemasangan awal kekal ringan, dan boleh dibaca luar talian selepas itu).
   - Penunjuk mod luar talian muncul secara automatik apabila peranti terputus sambungan rangkaian.

2. **Background Sync API**
   - Tag: `intipati-sync-records`.
   - Setiap kali profil disimpan atau nota diubah/dipadam, tugasan dimasukkan ke `sync_queue` IndexedDB dan penyelarasan dijadualkan secara automatik apabila rangkaian kembali stabil.

3. **Periodic Background Sync API**
   - Tag: `intipati-daily-refresh` (selang minimum 24 jam).
   - Mengemas kini cache JSON teras, `manifest.json`, dan data Widget di latar belakang (disokong pada pelayar Chromium yang memberi kebenaran).

4. **Web Push Notifications API**
   - Pengendali `push` dan `notificationclick` terbina dalam `src/sw.ts` dengan ikon `pwa-192x192.png` dan lencana `icons/icon-96x96.png`.
   - Pengguna boleh meminta kebenaran dan menguji notifikasi terus melalui panel **Nota & Data Luar Talian** di menu sisi.

---

## Panduan Pembungkusan APK / Android TWA (Luar Talian)

Untuk memastikan APK WebApp / Trusted Web Activity (TWA) berfungsi **tanpa internet**:

1. Bina pakej produksi:
   ```bash
   npm run build
   ```
2. Pastikan semua fail dalam folder `dist/` termasuk `manifest.json`, `sw.js`, `widgets/*.json`, `assets/aistudio/*.json`, `icons/`, dan `screenshots/` dihoskan melalui HTTPS (untuk TWA) **atau** dibungkus terus ke dalam `android/app/src/main/assets/` (untuk Capacitor / WebView tempatan).
3. Bagi **TWA (Bubblewrap / PWABuilder)**:
   - Sahkan `/.well-known/assetlinks.json` pada domain produksi untuk pengesahan `scope_extensions` dan skrin penuh tanpa bar alamat.
   - Selepas pemasangan pertama dalam talian (atau pramuatan melalui butang **Muat Turun Data Offline**), aplikasi boleh ditutup dan dibuka semula dalam mod pesawat (Airplane Mode) sepenuhnya.
4. Kemas kini nilai berikut sebelum penerbitan awam:
   - `iarc_rating_id` dalam `public/manifest.json`.
   - `related_applications[1].url` dan `id` pakej Android sebenar jika berbeza daripada `my.intipati.app`.
   - `scope_extensions` mengikut domain produksi akhir anda.

---

## Pembangunan Tempatan

```bash
npm install
npm run dev      # Jalankan pelayan pembangunan (port 3000)
npm run build    # Bina produksi berserta Service Worker & precache manifest
npm run lint     # Semakan jenis TypeScript
```

> **Penafian**: Semua tafsiran Metafizik Pernomboran, Primbon Nusantara, Matrix Destiny, Kitab Pati Rahsia dan Zodiak disediakan sebagai panduan refleksi potensi diri, rujukan budaya dan bacaan sahaja — bukan ketentuan mutlak.
