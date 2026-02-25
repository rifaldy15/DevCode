import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function DasarJavaScript() {
  const varCode = `// Deklarasi Variabel
let namaSiswa = "Budi";  // let nilainya BISA berubah nanti
const TAHUN_LAHIR = 1999; // const (Konstanta) nilainya SELAMANYA tidak bisa diubah

// Tipe Data dasar
let umur = 24;                 // Number (Angka bulat atau desimal)
let sudahMenikah = false;      // Boolean (Hanya true atau false)
let masaDepan;                 // Undefined (Belum pernah diisi apapun)

console.log("Halo, nama saya " + namaSiswa);
console.log("Tahun lahir:", TAHUN_LAHIR);
console.log("Umur:", umur, "Menikah:", sudahMenikah);`;

  const arrayCode = `// Array (Daftar berurutan)
let hobi = ["Membaca", "Koding", "Berenang"];
console.log("Hobi indeks ke-1 adalah:", hobi[1]); // Output: "Koding" 

// Object (Data berbentuk pasangan Kunci-Nilai / Key-Value Pair)
let profilSiswa = {
  nama: "Siti Rahma",
  profesi: "Web Developer",
  umur: 25,
  skilDasar: ["HTML", "CSS", "JS"]
};

console.log("Nama Object Siswa:", profilSiswa.nama); 
console.log("Skill pertama:", profilSiswa.skilDasar[0]); 
`;

  const opCode = `// Aritmatika Biasa
let hasilTambah = 10 + 5; 
let sisaBagi = 10 % 3; // Modulus (Hasil bagi sisa)
console.log("Hasil 10 + 5 =", hasilTambah);
console.log("Hasil Sisa Bagi 10 % 3 =", sisaBagi);

// Perbandingan (Mengembalikan boolean true atau false)
let a = 10;
console.log("Apakah 10 > 5?", a > 5);   
console.log("Beda operator == dengan === ?");
console.log("5 == '5' ->", 5 == "5");  // Toleran nilai sama walau berbeda tipe (Teks vs Angka)
console.log("5 === '5' ->", 5 === "5"); // Sangat tegas nilainya DAN tipe datanya harus persis!`;

  const ifCode = `let nilaiUjian = 85;
console.log("Mengecek Kelulusan nilai:", nilaiUjian);

if (nilaiUjian >= 90) {
  console.log("Grade A - Luar Biasa!");
} else if (nilaiUjian >= 80) {
  console.log("Grade B - Bagus Sekali!"); 
} else {
  console.log("Perlu Remidial!");
}`;

  const loopCode = `// for(Titik Mulai; Syarat Batas; Kenaikan per Pusingan)
console.log("Mulai mengirim data...");

for (let i = 1; i <= 5; i++) {
  console.log("Pesan berhasil terkirim ke-" + i);
}

console.log("Proses selesai!");`;

  return (
    <>
      <h1>Dasar JavaScript</h1>
      <p>
        Selamat datang di dunia pemrograman yang sebenarnya! Jika HTML dan CSS
        berfungsi mengatur tampilan struktur web,{" "}
        <strong>JavaScript (JS)</strong> adalah otak yang me-<i>nyetir</i> web
        tersebut agar berinteraksi secara cerdas.
      </p>

      <h2>1. Variabel dan Tipe Data</h2>
      <p>
        Variabel adalah seperti kardus penyimpanan yang bisa kamu isi dengan
        nilai data bernama, agar mudah diambil kembali kapan saja. Sejak ES6
        dirilis, kita disarankan menggunakan <code>let</code> atau{" "}
        <code>const</code> (daripada <code>var</code> lama).
      </p>

      <InteractiveCodeEditor initialCode={varCode} language="javascript" />

      <h2>2. Array dan Object</h2>
      <p>
        Seringkali data kita bukanlah tunggal melainkan sekumpulan informasi
        kompleks.
      </p>

      <InteractiveCodeEditor initialCode={arrayCode} language="javascript" />

      <InfoBox type="info" title="Console.log">
        Di JavaScript, <code>console.log()</code> merupakan senjata pelacak
        rahasia. Ketika kodenya dieksekusi, teks hasil akan muncul tersembunyi
        di panel "Inspect Element - Console" Browser-mu. Namun pada editor
        interaktif kita di atas, kami telah membuat panel khusus agar kamu bisa
        langsung melihat apa yang diprint JS ke console secara live!
      </InfoBox>

      <h2>3. Operator</h2>
      <p>
        Javascript mendukung serangkaian operator hitung kalkulasi (Aritmatika)
        dan perbandingan memilah logika (Comparison).
      </p>

      <InteractiveCodeEditor initialCode={opCode} language="javascript" />

      <h2>4. Pengkondisian / Statement If-Else</h2>
      <p>
        Logika cabang pilihan. Sebuah script bisa memilih jalur langkah
        kebenaran lain tergantung situasi syarat kondisi (IF).
      </p>

      <InteractiveCodeEditor initialCode={ifCode} language="javascript" />

      <h2>5. Perulangan Bersiklus (Looping)</h2>
      <p>
        Dapatkah kamu menulis kalimat 1000 kali tanpa kesakitan jari? Komputer
        diciptakan untuk menyelesaikan repetisi membosankan dengan Loop{" "}
        <code>for</code> atau <code>while</code>.
      </p>

      <InteractiveCodeEditor initialCode={loopCode} language="javascript" />

      <InfoBox type="tip" title="Selangkah Demi Selangkah">
        Jika bab ini cukup rumit untuk dipahami, itu sangatlah wajar! Memahami
        bahasa permesinan membutuhkan pembiasaan logika. Jangan ragu untuk
        bereksplorasi dan memodifikasi angka-angka pada editor kode di atas!
      </InfoBox>
    </>
  );
}
