<div align="center">
  <img src="https://img.shields.io/badge/Next.js_15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</div>

<h1 align="center">DevCode - Platform Belajar Koding Interaktif</h1>

<p align="center">
  <strong>Tingkatkan skill coding kamu dengan kurikulum yang disusun secara sistematis dan berbasis proyek nyata.</strong>
</p>

<p align="center">
  <a href="#-fitur-utama">Fitur Utama</a> •
  <a href="#-teknologi-yang-digunakan">Teknologi</a> •
  <a href="#-cara-menjalankan-aplikasi-lokal">Instalasi Lokal</a> •
  <a href="#-kontribusi">Kontribusi</a>
</p>

## 📸 Cuplikan Aplikasi

<!-- TODO: Silakan ambil screenshot aplikasi yang sedang berjalan (localhost:3000) dan simpan sebagai 'demo.png' di folder 'public/' lalu hapus komentar ini. -->
<div align="center">
  <img src="/demo.png" alt="Cuplikan Sistem DevCode" width="80%" />
</div>

## ✨ Fitur Utama

DevCode adalah platform e-learning modern yang dirancang untuk memberikan pengalaman belajar terbaik dari fundamental HTML/CSS hingga Full Stack.

- 📚 **Katalog Materi Komprehensif:** Modul belajar mencakup HTML, CSS, JavaScript, React, Next.js, Database SQL, DevOps (Git), CodeIgniter, dan Laravel.
- 🎮 **Interactive Playground (Baru!):** Kamu tidak cuma membaca teori. Langsung ketik kodemu (HTML/CSS/JS) di editor _built-in_ dan lihat hasilnya _real-time_ di dalam browser!
- 📊 **Progress Tracking:** Pantau progres penyelesaian setiap bab dan materi belajarmu secara visual.
- 🚀 **Performa Tinggi:** Dibaca super cepat tanpa jeda karena dirender menggunakan _Static Site Generation_ (SSG) berbasis App Router Next.js 15.

## 🏗️ Gambaran Sistem Arsitektur

Berikut adalah gambaran ringkas bagaimana komponen-komponen di DevCode berinteraksi satu sama lain (dirender langsung oleh GitHub!):

```mermaid
graph TD
    User([👨‍💻 Pengguna]) --> |"Akses Web"| Browser[Browser Web]

    subgraph Frontend ["Next.js App Router (React)"]
        Browser --> |"Route /materi"| MateriHub[Materi Hub & Kurikulum]
        Browser --> |"Route /playground"| Playground[Coding Playground]

        MateriHub --> |"Baca"| Modul[Halaman Modul .tsx]
        Modul --> |"Menampilkan"| CodePreview[Code Snippet & Editor]

        Playground --> |"Input Kode"| SimpleEditor[React Simple Code Editor]
        SimpleEditor --> |"Live Reload"| IframePreview[Iframe Sandbox Preview]
    end

    subgraph DataLayer ["Local Data Source"]
        Modul -.-> |"Metadata"| MateriIndex[("materiIndex.ts")]
        Playground -.-> |"Tantangan"| ChallengeIndex[("challengesIndex.ts")]
    end

    classDef nextjs fill:#000,stroke:#fff,stroke-width:2px,color:#fff;
    classDef react fill:#61DAFB,stroke:#333,stroke-width:2px,color:#000;
    classDef data fill:#f97316,stroke:#333,stroke-width:2px,color:#fff;

    class Frontend nextjs;
    class SimpleEditor,IframePreview react;
    class MateriIndex,ChallengeIndex data;
```

## 🛠️ Teknologi yang Digunakan

- **Frontend Framework:** [Next.js 15](https://nextjs.org/) (React 18/19, App Router)
- **Styling UI:** [Tailwind CSS](https://tailwindcss.com/)
- **Bahasa Utama:** [TypeScript](https://www.typescriptlang.org/)
- **Ikon Set:** [Lucide React](https://lucide.dev/)
- **Editor Koding (Playground):** [React Simple Code Editor](https://github.com/satya164/react-simple-code-editor) + PrismJS

## 🚀 Cara Menjalankan Aplikasi Lokal

Jika kamu ingin menjalankan atau memodifikasi platform DevCode secara lokal di komputermu, ikuti langkah berikut:

### Prasyarat

- [Node.js](https://nodejs.org/) (versi 18.17.0 ke atas direkomendasikan)
- Menguasai dasar-dasar perintah terminal

### Langkah Pemasangan

1. **Clone repositori ini**  
   Buka terminal/Command Prompt dan jalankan:

   ```bash
   git clone https://github.com/rifaldy15/DevCode.git
   cd DevCode
   ```

2. **Instal dependensi**  
   Tunggu hingga proses instalasi npm _package_ selesai.

   ```bash
   npm install
   ```

3. **Jalankan _development server_**  
   Ini akan mengaktifkan _Hot Module Replacement_ agar setiap perubahan kode langsung otomatis termuat ulang.

   ```bash
   npm run dev
   ```

4. Buka **[http://localhost:3000](http://localhost:3000)** di peramban web (browser) favoritmu untuk melihat hasilnya.

---

## 🤝 Kontribusi

Aplikasi ini bersifat _open-source!_ Kamu sangat bebas untuk melakukan **fork** repositori ini dan menambahkan fitur, perbaikan _typo_ di materi pembelajaran, ataupun menambah materi baru!

Untuk mempermudah:

1. Buat _branch_ baru khusus kodemu: `git checkout -b fitur-kerenku`
2. Kirim perbaikan (commit): `git commit -m 'feat: nambah modul python'`
3. Dan _Push_ kodemu: `git push origin fitur-kerenku`
4. Terakhir, buka **Pull Request** ke repositori asli.

---

<div align="center">
Dibuat dengan ❤️ oleh <a href="https://github.com/rifaldy15">Rifaldy15</a>
</div>
