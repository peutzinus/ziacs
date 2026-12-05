# ZIACS — Aplikasi Peluncur (Install di Laptop & HP)

Folder ini berisi **halaman pembuka kecil** untuk 2 aplikasi:

| Aplikasi | Alamat setelah upload | Untuk |
|---|---|---|
| **ZIACS** | `https://peutzinus.github.io/ziacs/` | Semua user: Admin, Operation, Guest |
| **ZIACS Investigasi** | `https://peutzinus.github.io/ziacs/inv/` | Petugas lapangan (scan QR + foto) |

Halaman ini membuka ZIACS (Google Apps Script) di dalamnya. Karena itu browser menampilkan tombol **Install**, dan aplikasi terbuka dengan **ikon sendiri** di **jendela sendiri**, tanpa address bar.
Data tetap di Google Sheet ZIACS_DB, dan login tetap memakai akun ZIACS. Folder ini tidak menyimpan data apa pun.

---

## 1. Siapkan Web App ZIACS (sekali)
1. Pastikan kode ZIACS sudah **v1.14.1** atau lebih baru. Versi ini membolehkan ZIACS tampil di dalam aplikasi peluncur dan menambahkan setting `INSTALL_URL`.
2. Buka **Deploy → Manage deployments → Edit (ikon pensil)**, lalu:
   - **Execute as: Me**
   - **Who has access: Anyone** (siapa saja)
   - **Version: New version → Deploy**
3. Salin **Web app URL** (yang berakhiran `/exec`).

> **Mengapa harus "Anyone"?** Halaman login Google tidak bisa tampil di dalam aplikasi yang ter-install. Data tetap terlindungi oleh **login ZIACS** (username, password, role, dan kunci akun setelah 5 kali salah). Pastikan password admin bawaan sudah diganti.

## 2. Upload folder ini ke GitHub Pages (gratis, ±5 menit)
1. Login ke https://github.com dengan akun **peutzinus**, lalu klik **New repository**.
   - Repository name: `ziacs` (huruf kecil)
   - Pilih **Public**, lalu klik **Create repository**.
2. Klik **uploading an existing file** (atau **Add file → Upload files**).
   - Seret **semua isi folder ZIACS_Launcher**, termasuk folder **inv**.
   - Klik **Commit changes**.
3. Buka file **config.js** di GitHub, lalu klik ikon pensil (Edit). Ganti baris ini:
   `var APP_URL = 'PASTE_WEB_APP_URL_HERE';`
   dengan URL `/exec` dari langkah 1, lalu klik **Commit changes**.
   Cukup satu file ini. Folder `inv` juga membaca `config.js` yang sama.
4. Buka **Settings → Pages**, lalu atur:
   - Source: **Deploy from a branch**
   - Branch: **main / (root)**, lalu **Save**
5. Tunggu ±1 menit, lalu buka `https://peutzinus.github.io/ziacs/`. Logo ZIACS tampil sebentar, lalu muncul halaman login.

## 3. Isi Setting di ZIACS (Admin, sekali)
1. Buka **System Settings → Konfigurasi**, cari baris **INSTALL_URL**, lalu isi:
   `https://peutzinus.github.io/ziacs/`
   Kemudian klik **Simpan**.
2. Hasilnya:
   - Tombol **Install App** (kanan atas ZIACS dan header Investigasi) menampilkan kotak **"Install aplikasi (disarankan)"**. Isinya link dan QR menuju aplikasi peluncur.
   - **Link Investigasi untuk petugas lapangan** otomatis menjadi `https://peutzinus.github.io/ziacs/inv/`.
   - Ikon tab browser memakai `favicon-32.png` dari GitHub. Agar ikut berubah, lakukan **Deploy → New version** sekali lagi.

## 4. Install
| Perangkat | Cara |
|---|---|
| **Laptop – Chrome / Edge** | Buka `…/ziacs/`, lalu klik ikon **Install** (⊕) di kanan address bar. Bisa juga lewat menu ⋮ → *Cast, save and share → Install page as app*. Ikon ZIACS muncul di Desktop, Start Menu, dan Taskbar. |
| **Android – Chrome** | Buka link (atau scan QR dari tombol Install App), lalu menu ⋮ → **Install app** / *Add to Home screen*. |
| **iPhone / iPad – Safari** | Buka link di **Safari**, lalu tombol **Share** → **Add to Home Screen** → **Add**. |
| **Petugas lapangan** | Lakukan hal yang sama dengan link `…/ziacs/inv/`. Ikonnya berlencana **scan**, dan aplikasi langsung membuka form Investigasi. |

## 5. Masalah yang mungkin muncul
| Gejala | Solusi |
|---|---|
| Tulisan "URL Web App belum diisi" | `config.js` belum diedit (langkah 2.3). |
| Halaman kosong / *script.google.com refused to connect* | Kode ZIACS di bawah v1.14.1, atau deployment belum **New version**. |
| Muncul halaman login Google | Deployment belum diubah ke **Who has access: Anyone** (langkah 1.2). |
| Tombol Install tidak muncul | Buka link GitHub-nya (bukan link /exec), pakai Chrome atau Edge, lalu tunggu halaman selesai dimuat. Di iPhone harus memakai Safari. |
| Scan QR membuka tab baru | Normal: halaman scanner terbuka di tab sendiri. Setelah QR terbaca, kembali ke aplikasi ZIACS Investigasi. |
| Ikon lama masih muncul | Hapus aplikasi yang sudah ter-install, lalu install ulang. HP kadang menyimpan ikon lama. |

## Isi folder
| File | Fungsi |
|---|---|
| config.js | **Satu-satunya yang diisi:** URL Web App ZIACS (`/exec`). |
| index.html | Halaman pembuka ZIACS (membuka Web App di dalamnya). |
| manifest.webmanifest | Nama, warna, dan ikon aplikasi untuk tombol Install. |
| sw.js | Menyimpan halaman pembuka dan ikon supaya cepat terbuka. Data tidak di-cache. |
| icon-192.png, icon-512.png | Ikon aplikasi (Android / laptop). |
| icon-maskable-512.png | Ikon Android untuk bentuk bulat. |
| apple-touch-icon.png | Ikon iPhone / iPad. |
| favicon.ico, favicon-32.png | Ikon tab browser. |
| logo.svg, logo-1024.png | Logo asli ZIACS (Monogram Z 3D) untuk dokumen / presentasi. |
| inv/ | File yang sama untuk aplikasi **ZIACS Investigasi** (membuka ZIACS dengan `?app=inv`). |
