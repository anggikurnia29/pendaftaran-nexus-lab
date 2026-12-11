# Sistem Pendaftaran Anggota Organisasi Mahasiswa (UKM Nexus Lab)

Aplikasi web statis interaktif yang dirancang untuk mendigitalisasi proses rekrutmen anggota baru di lingkungan organisasi mahasiswa secara mandiri, tervalidasi, dan terstruktur.

## Tujuan Proyek
Menggantikan pencatatan pendaftaran manual (kertas/formulir tidak terstruktur) menjadi sistem digital berbasis web yang memvalidasi kelengkapan data calon anggota secara otomatis serta memudahkan panitia merekapitulasi data pendaftar.

## Fitur Utama
- **Informasi Organisasi:** Menampilkan profil UKM Nexus Lab, tujuan organisasi, dan agenda kegiatan rutin dalam tata letak Bento Grid.
- **Formulir Pendaftaran Tervalidasi:** Input Nama Lengkap, NIM (validasi angka), Program Studi, Email (validasi format email), dan Alasan Bergabung.
- **Live Preview Kartu Calon Anggota:** Pratinjau kartu identitas sementara secara real-time saat calon anggota mengisi formulir.
- **Notifikasi Pendaftaran & Kode Registrasi:** Memberikan umpan balik visual instan beserta kode registrasi unik setelah data berhasil dikirim.
- **Rekapitulasi & Ekspor CSV:** Menyimpan data sementara menggunakan `localStorage` dan menyediakan fitur unduh data ke format `.csv` untuk panitia.
- **Desain Responsif:** Menyesuaikan tampilan secara optimal di layar desktop, tablet, maupun smartphone.

## Teknologi yang Digunakan
- **HTML5:** Struktur semantik dokumen (`header`, `main`, `section`, `article`, `aside`, `footer`).
- **CSS3:** Tata letak CSS Grid & Flexbox, variabel tema modern, serta Media Queries untuk responsivitas.
- **JavaScript (ES6+):** Manipulasi DOM, validasi formulir real-time, penyimpanan `localStorage`, dan ekspor file CSV.

## Cara Menjalankan Website
1. Unduh atau clone repository ini ke komputer lokal.
2. Buka folder proyek dan pastikan seluruh file (`index.html`, `style.css`, `script.js`, `README.md`) berada dalam satu direktori yang sama.
3. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox), atau gunakan ekstensi **Live Server** pada Visual Studio Code.