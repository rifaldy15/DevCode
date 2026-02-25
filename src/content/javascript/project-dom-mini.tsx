import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ProjectDOMMini() {
  const domProjectCode = `// [MINI PROJECT] To-Do List (Manipulasi DOM Murni)

// 1. MENANGKAP ELEMEN DARI ALAM HTML
const formInput = document.getElementById('todo-form');
const inputKotak = document.getElementById('todo-input');
const daftarList = document.getElementById('todo-list');

// 2. MENDENGARKAN EVENT SUBMIT (Saat Tombol Enter/Tambah Ditekan)
formInput.addEventListener('submit', function(event) {
  // Mencegah halaman Browser me-refresh / reload berkedip putih!
  event.preventDefault();

  const teksTugas = inputKotak.value.trim();
  
  // Validasi jangan sampai inputan kosong lolos
  if (teksTugas === '') {
    alert("Eh, ketik dulu dong kegiatannya!");
    return;
  }

  // 3. MENCIPTAKAN ELEMEN BARU KE ALAM HTML (createElement)
  const elemenLi = document.createElement('li');
  // Styling sedikit lewat JS (Class Tailwind)
  elemenLi.className = 'flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-md mb-2 shadow-sm font-medium';
  
  // Masukkan teks ke dalam <li>
  elemenLi.innerHTML = \`
    <span>\${teksTugas}</span>
    <button class="hapus-btn text-red-500 hover:text-red-700 font-bold px-2 py-1 bg-red-100 rounded">X</button>
  \`;

  // 4. PASANG LISTENER TOMBOL HAPUS DI ELEMEN YANG BARU DIBUAT TERSEBUT
  const tombolHapus = elemenLi.querySelector('.hapus-btn');
  tombolHapus.addEventListener('click', function() {
    // Animasi kabur sebelum dihapus
    elemenLi.style.opacity = '0';
    setTimeout(() => {
      // Pembunuhan Karakter: Singkirkan diri sendiri dari Induknya!
      elemenLi.remove();
    }, 200);
  });

  // 5. MENANAM ELEMEN KE DALAM WEBSITE (APPEND)
  elemenLi.style.transition = 'all 0.3s ease';
  daftarList.appendChild(elemenLi);

  // 6. BERSIHKAN KEMBALI KOTAK INPUT UNTUK KATA SELANJUTNYA
  inputKotak.value = '';
});`;

  const htmlContext = `<!-- Struktur HTML To-Do List (Tailwind) -->
<script src="https://cdn.tailwindcss.com"></script>

<div class="bg-gray-100 p-8 font-sans h-full min-h-[400px]">
  <div class="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
    
    <!-- Bagian Header -->
    <div class="bg-indigo-600 p-4 text-white text-center">
      <h2 class="text-xl font-bold">Catatan Tugas Harian</h2>
      <p class="text-indigo-200 text-sm">Target Hari Ini Pasti Tuntas!</p>
    </div>

    <!-- Bagian Form Input Murni HTML -->
    <div class="p-5 border-b border-gray-100">
      <form id="todo-form" class="flex gap-2">
        <input 
          type="text" 
          id="todo-input" 
          placeholder="Mau ngerjain apa hari ini?" 
          class="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
        >
        <button type="submit" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition drop-shadow-md">
          Tambah
        </button>
      </form>
    </div>

    <!-- Area Penampungan Daftar yang masih KOSONG akan Diisi lewat JS Murni -->
    <div class="p-5 h-64 overflow-y-auto bg-slate-50">
      <ul id="todo-list">
        <!-- Nanti <li> baru akan bermunculan menyisip ke sini akibat perintah Append JS! -->
      </ul>
    </div>

  </div>
</div>`;

  return (
    <>
      <h1>Bab 4: Project DOM Manipulation Mini</h1>
      <p>
        Kamu telah mempelajari bagaimana Javascript menyentuh elemen (DOM) di
        bab sebelumnya. Kini saatnya merajut kepingan teori tersebut menjadi
        sebuah bentuk interaksi aplikasi dua arah utuh:{" "}
        <strong>Aplikasi Catatan To-Do List Murni (Vanilla).</strong>
      </p>

      <h2>Memahami Alur Pola Pikir (Mental Model)</h2>
      <p>
        Cara berpikir sebuah skrip Javascript dalam memanipulasi layarnya selalu
        diulang pada 3 ritme pasti berikut (Tolong Hafalkan Siklus Ini!):
      </p>
      <ol>
        <li>
          <strong>Select (Tangkap):</strong> JS menarget Elemen HTML yang mau
          dirubah (memakai <code>getElementById</code> atau{" "}
          <code>querySelector</code>).
        </li>
        <li>
          <strong>Listen (Dengarkan Aksi):</strong> JS menyuruh elemen tadi
          bersiaga <i>(Event Listener)</i> menunggu tindakan klik / entekan /
          scroll dari Pengguna.
        </li>
        <li>
          <strong>Mutate (Ubah):</strong> Setelah tindakan pengguna terjadi, JS
          baru menyuntikkan <i>class</i> baru, mengubah teks HTML, atau
          melenyapkan elemen dari muka bumi.
        </li>
      </ol>

      <InfoBox type="warning" title="Waspada Perilaku Asli Formulir (Form)">
        Cobalah menekan tombol <i>Tambah</i> di kodingan bawah dengan menghapus
        sesaat baris ajaib <code>event.preventDefault()</code>! Apa yang
        terjadi? <br />
        <br />
        Layar akan berkedip putih sekejap dan seluruh datamu mereset angus. Hal
        ini akibat sifat alamiah turun temurun <code>&lt;form&gt;</code> era
        90-an yang selalu memuat ulang *Refresh Web browser* kala mendeteksi
        tombol Submit. Padahal di era sekarang (Sistem SPA modern), kita benci
        layar berkedip ulang dan kita mau seluruh kendali dipegang halus via JS!
      </InfoBox>

      <InteractiveCodeEditor
        initialCode={domProjectCode}
        language="javascript"
        htmlContext={htmlContext}
      />
    </>
  );
}
