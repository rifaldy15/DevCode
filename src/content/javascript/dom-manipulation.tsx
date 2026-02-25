import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function DOMManipulation() {
  const domHtmlContext1 = `<!-- Di bawah ini adalah wadah simulasi HTML -->
<h1 id="judul-utama" style="font-family:sans-serif; color:#3b82f6;">Website Portofolio</h1>
<button class="btn-baca" style="padding:10px 20px; background:#ef4444; color:white; border:none; border-radius:6px; margin:5px;">Baca 1</button>
<button class="btn-baca" style="padding:10px 20px; background:#ef4444; color:white; border:none; border-radius:6px; margin:5px;">Baca 2</button>
`;

  const domCode1 = `// Mengambil DOM dari HTML di atas (atas garis)
const judulWebsite = document.querySelector("#judul-utama");
console.log("Text Asli Judulnya:", judulWebsite.textContent);

// Merubah teks dengan Javascript!
judulWebsite.textContent = "Hacked by Javascript 👾!";
console.log("Text Berhasil diganti!");

// Merubah Warna
judulWebsite.style.color = "#10b981";

// Menghitung berapa tombol yang punya class btn-baca
const semuaTombol = document.querySelectorAll(".btn-baca");
console.log("Jumlah tombol yang terdeteksi:", semuaTombol.length);`;

  const domHtmlContext3 = `<!-- Simulasi Kotak Peringatan -->
<div class="alert-box" style="padding:20px; text-align:center; font-family:sans-serif; background:#fef08a; border:2px solid #eab308; border-radius:8px;">
  <h3 style="margin:0;">Saya kotak Peringatan ⚠</h3>
</div>`;

  const domCode3 = `const kotakPeringatan = document.querySelector(".alert-box");

// Perhatikan bahwa di dalam JS, CSS menggunakan penulisan camelCase (bukan tanda strip "-" css kebab-case)
kotakPeringatan.style.backgroundColor = "#fbbf24"; /* Berubah lebih orange */
kotakPeringatan.style.color = "white";
kotakPeringatan.style.border = "4px dashed red";

// Coba Hapus tanda "/*" dan "*/" di bawah ini untuk melihat kotaknya hilang:
/* kotakPeringatan.style.display = "none"; */
console.log("Selesai memanipulasi CSS dari sisi Javascript");`;

  const domHtmlContext5 = `<!-- Simulasi Tombol Interaktif -->
<div style="font-family:sans-serif; text-align:center;">
  <button id="btn-like" style="padding:15px 30px; background:#e2e8f0; color:#334155; border:none; border-radius:8px; font-weight:bold; cursor:pointer; font-size:16px; transition:0.3s;">
    👍 KLIK SAYA (Belum Sukai)
  </button>
</div>

<style>
/* CSS bawaan untuk kelas baru */
.warna-merah-maroon {
  background-color: #ef4444 !important;
  color: white !important;
  transform: scale(1.1);
}
</style>`;

  const domCode5 = `const tombolSuka = document.querySelector("#btn-like");

// Pasang telinga mesin yang memantau interaksi "click"
tombolSuka.addEventListener("click", function() {
   // Blok program logika balasan ini akan langsung berjalan saat layar menerima KLIK!
   console.log("Tombol berhasil di klik!");
   
   tombolSuka.textContent = "Ditekan! (Tersukai ❤️)";
   
   // Toggle artinya, bila class tidak terpasang dipasang, bila terpasang maka dicopot
   tombolSuka.classList.toggle("warna-merah-maroon");
});

console.log("Mesin Event Listener siap memantau klik...");`;

  return (
    <>
      <h1>DOM Manipulation: Mengendalikan HTML</h1>
      <p>
        Bila kita sudah belajar pilar bahasa <strong>JavaScript</strong>,
        pertanyaan besarnya adalah: Lalu, bagaimana caranya ia bisa
        menghubungkan atau mengontrol Web <strong>HTML</strong> yang tadi kita
        rancang? Jawabannya ada pada sistem bernama DOM (
        <i>Document Object Model</i>).
      </p>

      <h2>Apa Itu DOM?</h2>
      <p>
        Mekanisme antarmuka struktural milik browser yang mengubah seluruh file
        HTML panjangmu menjadi wujud objek-objek "Pohon Hierarki (Tree)".
        Nantinya JavaScript tinggal menunjuk (memanggil) dahan ID dan Kelas yang
        dituju untuk dicabut, diganti warnanya, dimatikan sementara, hingga
        diubah kalimat laporannya secepat kilat.
      </p>

      <h2>1. Mengambil & Merubah Isi Elemen HTML via JS</h2>
      <p>
        Kita harus menangkap ikan (HTML) itu dari dalam akuarium DOM-nya, lalu
        menyimpannya di toples (Variabel Javascript) sebelum kita goreng (ubah
        text/warnanya)!
      </p>

      <InteractiveCodeEditor
        initialCode={domCode1}
        language="javascript"
        htmlContext={domHtmlContext1}
      />

      <h2>2. Memodifikasi Gaya Murni via Javascript (CSS Styles)</h2>
      <p>
        Tanpa menyematkan nama kelas ke CSS External, kita juga mampu membalut
        wujud fisik DOM langsung lewat jalinan saraf Javascript <i>style</i>{" "}
        property loh!
      </p>

      <InteractiveCodeEditor
        initialCode={domCode3}
        language="javascript"
        htmlContext={domHtmlContext3}
      />

      <h2>3. Menambah / Menghapus Class Baru Secara Saklar</h2>
      <p>
        Memodifikasi sebaris-baris styling via <code>.style</code> tentu lambat
        jika butuh merubah total komponen. Praktik modern adalah kita sediakan
        satu wadah baru (Misal class <code>.dark-mode</code>). Lalu Javascript
        bertugas memasang dan mencabut <i>post-it</i> CLASS tersebut via{" "}
        <code>classList.toggle</code> layaknya saklar dinding.
      </p>

      <h2>4. Events (Event Listeners: Tombol Pemicu Interaktivitas)</h2>
      <p>
        Script hanya melintas satu detik sejak direfresh halaman selesai. Supaya
        webnya "SIAGA MENUNGGU" intruksi user (Menunggu Mouse Klik / Scroll
        layar / Mengetik Keyboard), kita harus memberinya alat perangkap
        kepekaan <strong>EventListener</strong>. Coba tes memencet tombol
        Interaktif di bawah:
      </p>

      <InteractiveCodeEditor
        initialCode={domCode5}
        language="javascript"
        htmlContext={domHtmlContext5}
      />

      <InfoBox type="warning" title="Posisi Script HTML">
        Agar DOM Selection bisa mengambil DOM elemen yang eksis, pastikan file
        tag masuk &lt;script src="app.js"&gt;&lt;/script&gt; diletakkan di
        lantai paling BARIS BAWAH sebelum penutup &lt;/body&gt; di dalam HTML
        asli kamu. Atau tambahkan deklarasi atribusi &lt;script defer
        src="app.js"&gt;&lt;/script&gt; di Header atas.
      </InfoBox>
    </>
  );
}
