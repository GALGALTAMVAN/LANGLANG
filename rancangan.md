Berikut adalah rancangan profesional untuk website profile X TJKT SMKN 2 Marabahan:

### 1. Arsitektur Sistem & Alur Data
Untuk menjaga tampilan tetap profesional dan performa cepat, kita akan menggunakan skema JAMstack (JavaScript, API, & Markup).
- **Frontend:** HTML5, Tailwind CSS (untuk desain modern), dan Vanilla JS.
- **Hosting:** GitHub Pages (Gratis dan stabil).
- **Database:** Google Sheets.
- **Backend/Bridge:** Google Apps Script (sebagai API penengah yang mengubah data Sheet menjadi format JSON).

### 2. Struktur Konten (Sitemap)
Agar terlihat profesional, website harus memiliki navigasi yang jelas:
- **Hero Section:** Foto gedung sekolah atau foto bersama kelas dengan tipografi yang kuat: "Welcome to X TJKT - The Future of Networking."
- **Profil Kelas:** Visi, misi, dan perkenalan singkat mengenai jurusan Teknik Jaringan Komputer dan Telekomunikasi.
- **Struktur Organisasi:** Menampilkan Wali Kelas, Ketua Kelas, dsb (Data ini diambil dari Spreadsheet).
- **Daftar Siswa:** Galeri foto siswa dengan kartu (card) yang berisi nama dan keahlian.
- **Jadwal & Kegiatan:** Jadwal pelajaran dan agenda kegiatan kelas terdekat.
- **Galeri:** Dokumentasi kegiatan praktik di lab atau kegiatan sekolah.

### 3. Desain UI/UX (Visual Style)
- **Palet Warna:** Gunakan kombinasi Biru Navy (#1e3a8a) dan Putih untuk kesan teknologi/jaringan, serta sedikit aksen Oranye atau Kuning untuk energi.
- **Tipografi:** Gunakan font modern seperti Inter atau Roboto.
- **Komponen:**
  - **Navbar:** Sticky (tetap di atas saat scroll) dengan efek glassmorphism.
  - **Cards:** Gunakan box-shadow lembut dan rounded corners (sudut membulat) pada setiap profil siswa.
- **Responsif:** Pastikan tampilan nyaman dibuka di HP maupun Laptop.

### 4. Skema Database (Google Sheets)
Buat satu spreadsheet dengan beberapa sheet (tab) berikut:
- **Siswa:** Nama Lengkap, Jabatan, Foto (Link Drive/URL), Motto, Keahlian
- **Jadwal:** Hari, Mata Pelajaran, Jam, Guru
- **Pengumuman:** Judul, Isi Berita, Tanggal

### 5. Rencana Pengembangan (Roadmap)
- **Fase 1: Persiapan Data & API**
  - Input data teman-teman ke Google Sheets.
  - Tulis kode Google Apps Script (doGet) untuk membagikan data Sheet sebagai JSON URL.
- **Fase 2: Pengembangan Frontend**
  - Coding struktur HTML dan styling menggunakan Tailwind CSS.
  - Gunakan fetch() di JavaScript untuk mengambil data dari URL Apps Script tadi.
  - Tampilkan data ke dalam elemen HTML secara dinamis.
- **Fase 3: Deployment**
  - Upload kode ke repositori GitHub.
  - Aktifkan fitur GitHub Pages di pengaturan repositori.
  - Cek koneksi data agar tersinkronisasi dengan baik.