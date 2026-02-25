import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function PengenalanReact() {
  return (
    <>
      <h1>Pengenalan React.js</h1>
      <p>
        Membangun UI interaktif menggunakan JavaScript Murni (Vanilla JS) sangat
        sulit ketika aplikasimu membesar. Kamu harus menangkap elemen,
        merubahnya, menangkap elemen lain, lalu memantau sinkronisasi antara
        satu data ke data lain secara manual (Imperative DOM Manipulation).{" "}
        <strong>React.js</strong> diciptakan oleh Facebook untuk me-
        <i>revolusi</i> paradigma ini ke arah pemrograman{" "}
        <strong>Deklaratif</strong>.
      </p>

      <h2>Apa itu React?</h2>
      <p>
        React bukanlah sebuah kerangka kerja (Framework) utuh seperti Laravel
        atau Angular, melainkan sekadar "Library JavaScript" pihak ketiga yang
        dikhususkan khusus hanya untuk merender Antarmuka Pengguna/UI. Ia tidak
        peduli dari mana datamu berasal (Database, Sinyal Socket TCP, atau API
        biasa), tugas React hanyalah bereaksi menampilkan data tersebut sesuai{" "}
        <i>state</i> saat itu secara <i>Real-time</i>.
      </p>

      <h2>Komponen (Cara Berpikir React)</h2>
      <p>
        Alih-alih membuat rancangan halaman HTML penuh sepanjang 10.000 baris,
        React memaksa seorang Programmer untuk mecacah website menjadi puluhan
        bagian bongkar pasang layaknya permainan balok LEGO. Blok LEGO kecil ini
        disebut <strong>Component</strong>.
      </p>

      <ul>
        <li>
          Komponen Tombol Merah (Independen: Punya Logika &amp; CSS Sendiri).
        </li>
        <li>Komponen Input Pencarian (Independen).</li>
        <li>Komponen Header Navbar (Independen).</li>
        <li>
          Semua disusun di komponen wadah besar{" "}
          <code>&lt;BagianAtasUtama/&gt;</code>.
        </li>
      </ul>

      <h2>JSX (JavaScript Syntax Extension)</h2>
      <p>
        Senjata sakti React adalah kemampuan menggabungkan kode HTML utuh
        langsung di Momen yang persis sama dengan logika file JavaScript (file
        .jsx). Tak ada lagi kasta dan batas pemisah File Templating!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// Deklarasi Komponen Dasar React
function Sapaan() {
  const jamSekarang = new Date().getHours();
  let salam = jamSekarang < 12 ? "Pagi" : "Sore";

  // Me-return Tampilan wujud JSX "HTML" Langsung!
  return (
    <div className="kotak-sapa">
      <h1>Halo, Selamat {salam}!</h1>
      <p>Senang sekali menggunakan React.</p>
    </div>
  );
}`}
      />

      <InfoBox type="info" title="className vs class">
        Karena kata <code>class</code> di file .js sudah dipesan oleh mesin
        Browser untuk membuat struktur "OOP Class", maka penulisan atribut kelas
        CSS dalam JSX wajib diubah namanya menjadi camelCase{" "}
        <code>className</code>.
      </InfoBox>

      <h2>Virtual DOM</h2>
      <p>
        Menghancurkan & merangkai ulang elemen di Layar Asli memakan tenaga
        komputer CPU sangat tinggi. React menggunakan ilusi memori cermin
        (Virtual DOM). Jika ada 1 tombol yang ganti warna merah, React
        menghitung perbedaannya di alam batin, barulah secara presisi mengganti
        1 tombol warna kemerahan itu ke Layar Asli tanpa memuat ulang satupun
        tetangga elemen di sampingnya. Ini yang membuat React sangat cepat!
      </p>
    </>
  );
}
