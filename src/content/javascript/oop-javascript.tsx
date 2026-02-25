import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function OOPJavaScript() {
  const classCode = `class MobilSport {
  // Constructor = Fungsi yang OTOMATIS BERJALAN PERTAMA KALI ketika pabrik mencetak objek baru.
  // Gunakan kata "this" untuk menyimpan memori sifat barang (Property) kepada miliknya Sendiri.
  constructor(pemilikAwal, merkAwal, bensinAwal) {
    this.pemilik = pemilikAwal;
    this.merk = merkAwal;
    this.bensin = bensinAwal;
  }

  // Method = Kemampuan/Tindakan yang bisa dilakukan oleh Si Produknya.
  bunyikanKlakson() {
     console.log(\`Teeettt!!! Minggir dari jalan, lewatlah \${this.merk} milik \${this.pemilik}\`);
  }

  berjalan(jarakKm) {
     this.bensin = this.bensin - (jarakKm * 2); 
     console.log("Mobil Melaju " + jarakKm + "km! Sisa bensin: " + this.bensin + " Liter.");
  }
}

// MEMULAI MENCETAK OBJEK (MENGGUNAKAN KEYWORD NEW)
console.log("--- Pabrik Mencetak Mobil ---");
const mobilBudi = new MobilSport("Budi", "Ferrari", 100);
const mobilSiti = new MobilSport("Siti", "Porsche", 200);

mobilBudi.bunyikanKlakson(); 
mobilBudi.berjalan(10); 
mobilSiti.berjalan(50);`;

  const inheritCode = `class MobilSport {
  constructor(pemilik, merk, bensin) {
    this.pemilik = pemilik;
    this.merk = merk;
    this.bensin = bensin;
  }
  bunyikanKlakson() {
     console.log("Teeett biasa!");
  }
}

// Turunan Klas Super (Child Inheritance)
class MobilTerbang extends MobilSport {
  
  constructor(pemilik, merk, jumlahSayap) {
    // keyword "super" dipakai untuk melempar argumen ke Konstruktor Ayahnya (Pemilik & Merk).
    super(pemilik, merk, 0); 
    
    // Skill kekuatan unik spesifik anak turunannya sendiri
    this.sayap = jumlahSayap;
  }

  // Override = Anak bisa MENGUBAH / MEMBANTAH aturan metode aksi ketetapan ayahnya
  bunyikanKlakson() {
     console.log(\`Swooshhhhh whuushhh terbang menembus awan dengan \${this.sayap} sayap turbo!\`);
  }

  terbangModeDewa() {
     console.log("Auto-pilot GPS terbang aktif ketinggian 2000 meter ke luar angkasa🚀!");
  }
}

const hyperCarAhmad = new MobilTerbang("Ahmad Elon", "Tesla Model Sky X", 4);

// Coba aksi unik sang Anak Murni
hyperCarAhmad.terbangModeDewa(); 

// Memanggil Klakson tapi suara efek sudah terganti "Overriden" (Mengalahkan aturan lama Induk)
hyperCarAhmad.bunyikanKlakson();`;

  return (
    <>
      <h1>Object-Oriented Programming (OOP) di JavaScript</h1>
      <p>
        Seiring dengan membesarnya kode aplikasimu menjadi ribuan baris, menulis
        kumpulan fungsi yang tercecer dan berserakan (<i>Spaghetti Code</i>)
        akan membuatmu sakit kepala dalam merawatnya.{" "}
        <strong>Object-Oriented Programming (OOP)</strong> adalah gaya desain
        arsitektur yang menstrukturkan kode menjadi perpaduan cetak biru
        objek-objek diskrit mandiri layaknya barang-barang dunia nyata.
      </p>

      <h2>1. Apa Itu 'Class' (Cetak Biru Fabrik)</h2>
      <p>
        Dalam OOP, <code>Class</code> adalah skema/desain cetak biru pabrik,
        sedangkan "Object" disebut (<code>Instance</code>) yakni produk cetakan
        hasil pabrikan dari Class tersebut.
      </p>

      <p>
        Contoh: Pabrik memiliki cetak biru rangka Mobil. Mesin cetaknya membuat
        dua produk mobil: "Mobil BMW Merah" milik Budi, dan "Mobil Honda Hitam"
        milik Siti.
      </p>

      <h2>2. Mendeklarasikan Class</h2>
      <p>
        Sejak ECMAScript 6, JavaScript menyuguhkan penulisan Class modern yang
        sangat elegan yang mirip dengan bahasa Java/C++.
      </p>

      <InteractiveCodeEditor initialCode={classCode} language="javascript" />

      <h2>3. Pewarisan Turunan Garis Darah (Inheritance)</h2>
      <p>
        Kehebatan inti arsitektur Class. Bagaimana bila kita ingin memproduksi{" "}
        <strong>Mobil Terbang Listrik</strong>? Dia juga berwujud Mobil beroda
        empat, tapi bedanya tanpa bensin, dan punya sayap. Daripada menulis
        kodenya dari awal ulang, cukup Wariskan (Extend) saja kekuatannya dari
        generasi Class pendahulu Induknya (Base Class).
      </p>

      <InteractiveCodeEditor initialCode={inheritCode} language="javascript" />

      <InfoBox type="warning" title="Peringatan untuk Pengembang JavaScript">
        Konsep OOP sangat kental dipakai di framework berbasis OOP seperti{" "}
        <strong>Angular</strong> dan framework Backend Node.js{" "}
        <strong>NestJS</strong>. Namun, dalam ekosistem React belakangan ini,
        faksi pemrograman bernama <i>Functional Programming (Hooks Paradigm)</i>{" "}
        jauh lebih mendominasi daripada pemakaian Classes. Namun konsep Class
        tetap wajib kamu kuasai logikanya.
      </InfoBox>
    </>
  );
}
