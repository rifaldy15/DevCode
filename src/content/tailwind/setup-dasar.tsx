import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function SetupDasar() {
  const tailwindCode = `<!-- Menggunakan Tailwind via CDN untuk bereksperimen -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Tidak ada sebaris pun tag <style> khusus! -->
<div class="bg-blue-600 text-white p-6 rounded-xl shadow-lg max-w-sm mx-auto mt-10 text-center font-sans">
  <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=150&h=150&q=80" alt="Logo" class="w-24 h-24 rounded-full mx-auto border-4 border-white mb-4">
  <h2 class="text-2xl font-bold mb-2">Selamat Datang!</h2>
  <p class="text-blue-100 mb-6">Kamu baru saja membuat kartu ini tanpa menulis satu baris CSS mentah pun. Ajaib bukan?</p>
  <button class="bg-white text-blue-600 font-semibold py-2 px-6 rounded-full hover:bg-blue-50 transition-colors duration-300">
    Pelajari Lebih Lanjut
  </button>
</div>`;

  return (
    <>
      <h1>Bab 1: Evolusi CSS & Utility-First Tailwind</h1>
      <p>
        Selamat datang di dunia nyata alat bantu Frontend Developer! Di kelas
        CSS dasar sebelumnya, kamu merasakan penderitaan{" "}
        <strong>"Tradisional CSS"</strong>: Bolak-balik dua file berbeda (HTML &
        CSS), pusing memberi nama kelas (BEM metodologi seperti{" "}
        <code>.card__header--red</code>), dan kebingungan menghapus file CSS
        usang sisa proyek lama.
      </p>

      <h2>Paradigma Utility-First CSS</h2>
      <p>
        Tailwind CSS hadir bak pahlawan super. Ia mengusung pendekatan{" "}
        <i>Utility-First</i>. Ketimbang menyediakan komponen rakitan seperti
        Framework <i>Bootstrap</i>, Tailwind memberikanmu ratusan kotak lego
        atomik bernama <i>Utility Classes</i>.
      </p>
      <ul>
        <li>
          Alih-alih mengetik <code>display: flex;</code>, kamu cukup melempar
          kelas <code>flex</code> di elemen HTML mu.
        </li>
        <li>
          Alih-alih mengetik <code>padding: 1rem;</code>, kamu cukup menggunakan
          kelas <code>p-4</code>.
        </li>
        <li>
          Alih-alih mengetik <code>border-radius: 9999px;</code>, gunakan saja{" "}
          <code>rounded-full</code>.
        </li>
      </ul>

      <h2>Buktikan Kecepatannya!</h2>
      <p>
        Cobalah perhatikan blok kode di bawah. Bandingkan jika kamu disuruh
        membuat kartu Profil Karyawan ini memakai cara CSS Tradisional. Butuh 40
        baris CSS dan memutar otak memikirkan nama Class, bukan?
      </p>

      <InteractiveCodeEditor initialCode={tailwindCode} />

      <InfoBox type="warning" title="Mitos Tailwind yang Menakutkan Pemula">
        <strong>
          "Tapi kelasku jadi kotor dan panjang keriting seperti mie berjejal!
          HTML-ku jadi jelek!"
        </strong>
        <br />
        <br />
        Ini adalah keluhan wajar pertama semua orang. Faktanya, di tempat kerja
        *enterprise*, kita nantinya menggunakan <i>React atau Vue.js</i> dimana
        elemen Tombol ini akan 'dibungkus' menjadi alat satu komponen mandiri.
        Praktis HTML kotormu itu cuma ditulis & dilihat satu kali sumur hidup!
        Kecepatan rilis tim pengembangmu akan meningkat 500% lebih gila
        dibanding mengetik CSS klasik.
      </InfoBox>

      <h2>Cara Menginstal Tailwind CSS</h2>
      <p>
        Di latihan *Live Editor* di atas, kita menggunakan{" "}
        <strong>CDN Script</strong> (Menempelkan satu baris link JS). Cara ini
        sangat bagus untuk sekedar bermain santai. Namun, ketika membikin proyek
        asli di dunia nyata (<i>Production Mode</i>), CDN sangat diharamkan
        karena berat lambat dan rawan dibajak hacker.
      </p>
      <p>
        Pengembang asli memasang Tailwind via serangkaian perintah terminal yang
        kuat (NPM):
      </p>
      <pre className="bg-slate-900 text-green-400 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          # 1. Unduh paket ajaibnya dari awan npm install -D tailwindcss postcss
          autoprefixer # 2. Cetak buku panduan setting awal npx tailwindcss init
          -p
        </code>
      </pre>
      <p>
        Berita gembiranya? Karena sekarang kamu menumpang di infrastruktur
        Next.js platform ini, semuanya sudah aku aturkan konfigurasinya 100% dan
        kamu tinggal murni belajar merakit lego utilitasnya di bab-bab
        selanjutnya.
      </p>
    </>
  );
}
