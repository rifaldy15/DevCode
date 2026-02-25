import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ES6Modern() {
  const letConstCode = `const NAMA_APLIKASI = "DevCode Platform";
console.log("Nama Aplikasi:", NAMA_APLIKASI);

// Coba HAPUS komentar di bawah ini lalu lihat error yang terjadi!
// NAMA_APLIKASI = "ErrorApp"; 

let jumlahPengunjung = 0;
console.log("Pengunjung Awal:", jumlahPengunjung);

jumlahPengunjung = 1; // Ini diperbolehkan karena memakai 'let'
console.log("Pengunjung Baru:", jumlahPengunjung);`;

  const arrowCode = `// Cara Baru (ES6) Arrow Function
const sapaOrang = (nama) => {
  return "Halo " + nama + ", Selamat Pagi!";
}

// Jika isinya KODE SEBARIS langsung mereturn (Implied Return)! 😱
const sapaBanyakOrang = nama => "Halo " + nama + " dari fungsi implisit!";

console.log(sapaOrang("Budi"));
console.log(sapaBanyakOrang("Siti"));`;

  const literalCode = `const namaBarang = "Laptop SSD";
const harga = 5000;

// Cara Lama: Ribet spasi tertinggal di koma, dll.
console.log("Kamu membeli " + namaBarang + " seharga $" + harga + " rupiah.");

// Template Literals (ES6) - Perhatikan penggunaan tanda kutip miring (Backtick)
console.log(\`Kamu membeli \${namaBarang} seharga $\${harga} rupiah. Keren kan!\`);`;

  const destructureCode = `const user = {
  nama: "Ahmad",
  pekerjaan: "Programmer",
  umur: 28,
  lokasi: "Jakarta"
};

// Daripada: const nama = user.nama; const pekerjaan = user.pekerjaan...
// Ganti Menjadi:
const { nama, pekerjaan, lokasi } = user;

console.log("Nama User:", nama); 
console.log("Pekerjaannya:", pekerjaan); 
console.log("Lokasi saat ini:", lokasi);`;

  const spreadCode = `// Menggabungkan 2 keranjang Array
const sayur = ["Bayam", "Wortel"];
const buah = ["Apel", "Jeruk"];

const rakKulkasPenuh = [...sayur, ...buah, "Susu Kotak Baru"];
console.log("Isi Kulkas 1:", rakKulkasPenuh);

// Meng-kloning atau Merubah 1 sifat saja di Object Raksasa
const dataPegawai = { id: 10, jabatan: "Kasir", gaji: 4000 };

const naikPangkat = {
   ...dataPegawai,       // Buka kotak datanya dan Salin tuangkan semuanya PERSIS SAMA
   jabatan: "Manajer",   // KECUALI yang ini... kita Timpa Edit isinya.
   gaji: 8000
};

console.log("Data Pegawai Asli:", dataPegawai);
console.log("Data Setelah Naik Pangkat:", naikPangkat);`;

  const ternaryCode = `const nilaiUjian = 80;

// Apakah nilainya mencapai 75?
// Rumus: Kondisi ? "Jika Benar" : "Jika Salah";
const hasilLulus = nilaiUjian >= 75 ? "Lulus Cumlaude!" : "Suruhan Orang Tua Untuk Mengulang Semester";

console.log("Nilai Kamu: " + nilaiUjian);
console.log("Keputusan: " + hasilLulus);`;

  return (
    <>
      <h1>ES6+ Modern JavaScript</h1>
      <p>
        JavaScript telah berkembang pesat sejak tahun 2015 ketika rilis besar
        bernama ECMAScript 6 (ES6) diluncurkan. Fitur-fitur baru ini dirancang
        untuk membuat penulisan kode menjadi lebih bersih, ringkas, dan minim
        bug. Memahami ES6+ adalah syarat mutlak sebelum kamu melompat ke
        framework modern seperti React atau Next.js!
      </p>

      <h2>1. Let dan Const (Pengganti Var)</h2>
      <p>
        Dulu, kita mendeklarasikan variabel menggunakan kata kunci{" "}
        <code>var</code>. Sayangnya, <code>var</code> memiliki masalah "bocor" (
        <i>hoisting</i> dan <i>scope</i> yang tidak terprediksi). Sekarang kita{" "}
        <strong>wajib</strong> menggunakan kumpulan standar blok lingkup baru
        ini:
      </p>

      <ul>
        <li>
          <code>let</code> : Gunakan jika nilai variabel mungkin akan berubah di
          masa depan (contoh: skor game, umur).
        </li>
        <li>
          <code>const</code> : Gunakan jika nilai variabel tidak boleh berubah
          sama sekali (contoh: URL API server, rumus matematika pi).
        </li>
      </ul>

      <InteractiveCodeEditor initialCode={letConstCode} language="javascript" />

      <h2>2. Arrow Functions (Fungsi Panah)</h2>
      <p>
        Fungsi Panah adalah cara yang lebih pendek dan elegan untuk menulis
        fungsi, serta memiliki perilaku yang berbeda terkait konteks kata kunci{" "}
        <code>this</code>. Sangat populer dalam callback <i>Array Methods</i>.
      </p>

      <InteractiveCodeEditor initialCode={arrowCode} language="javascript" />

      <h2>3. Template Literals (String Interpolation)</h2>
      <p>
        Menggabungkan teks string dengan variabel menggunakan tanda tambah{" "}
        <code>+</code> sangat merepotkan, apalagi kalau kalimatnya panjang dan
        memiliki spasi atau HTML. Sekarang kita pakai tanda kutip miring (
        <i>Backtick / Grave accent</i> <code>\`</code>) letaknya di bawah tombol
        ESC keyboardmu.
      </p>

      <InteractiveCodeEditor initialCode={literalCode} language="javascript" />

      <h2>4. Destructuring Assignment (Membongkar Isi Objek)</h2>
      <p>
        Teknik jitu untuk "mengekstrak" dan mengeluarkan properti-properti yang
        berlindung di dalam suatu Object / Array ke variabel-variabel satuan
        yang mandiri.
      </p>

      <InteractiveCodeEditor
        initialCode={destructureCode}
        language="javascript"
      />

      <InfoBox type="tip" title="Sangat Kuat Untuk Mengimpor Module!">
        Konsep destructuring{" "}
        <code>import &#123; useState, useEffect &#125; from "react"</code> akan
        terus menerus kamu pakai setiap detik di masa depan.
      </InfoBox>

      <h2>5. Spread Operator (...) Titik Tiga</h2>
      <p>
        Bila Destructuring sifatnya "mengeluarkan" perabotan, Spread Operator{" "}
        <code>...</code> sifatnya "membongkar/menabur" kepingan dari satu kardus
        array ke kardus lain.
      </p>

      <InteractiveCodeEditor initialCode={spreadCode} language="javascript" />

      <h2>6. Ternary Operator (If Sebaris)</h2>
      <p>
        Merampingkan logika If-Else tradisional yang memakan 5 baris kode
        menjadi satu pertanyaan tanya jawab singkat. Pola formasi:{" "}
        <code>Kondisi ? "Benar" : "Salah"</code>
      </p>

      <InteractiveCodeEditor initialCode={ternaryCode} language="javascript" />
    </>
  );
}
