import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function StateDanHooks() {
  return (
    <>
      <h1>State &amp; Hooks Dasar</h1>
      <p>
        Jika Props digunakan untuk memuntahkan data titipan dari orang tua ke
        anak (Data Pasif yang tidak bisa diotak-atik), bagaimana jika Anak
        tersebut mempunyai ingatannya sendiri? Bagaimana kalau ada nilai jumlah
        keranjang (Counter) yang terus berubah tiap kali tombol di-klik? Nilai
        "Memori Diri Singgah" mandiri inilah yang disebut <strong>State</strong>
        .
      </p>

      <h2>Kenalan dengan Hooks</h2>
      <p>
        Di masa kelam pra-2018, wujud State sangat rumit hingga menuntutmu
        menulis pondasi Class ber-ratus baris panjangnya hanya demi menyimpan
        satu teks form inputan kecil. Lalu, terbitlah mukjizat bernama React
        Hooks. <i>Hook</i> adalah fungsi ghaib spesial awalan kata{" "}
        <code>use</code> yang "mengail" dan membangkitkan keajaiban mesin inti
        React dari dalam komponen Function biasa semata.
      </p>

      <h2>1. useState (Ingatan Variabel Reaktif)</h2>
      <p>
        Fungsi yang menciptakan sebuah Variabel dan sebuah Dispenser Penimba
        (Fungsi setter) untuk mengubahnya. Saat mesin menyadari nilai
        Dispensernya itu berganti isinya, ia akan otomatis menyuruh bagian layar
        UI komponen yang menampilkannya untuk merekayasa tampilan (Re-render)
        detik itu juga, tanpa campur paksa perintahmu dari luar.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import { useState } from "react"; // 1. Wajib import dulu dari kardusnya!

function TombolCounter() {
  // 2. Destructuring array kembar [NilainyaBerapa, FungsiPerubahNya]. Dimulai dari angka 0 awal
  const [angka, setAngka] = useState(0);

  function tambahSatu() {
    setAngka(angka + 1); // Meminta State bertambah
  }

  return (
    <div>
      <p>Kamu sudah klik sebanyak: {angka} kali!</p>
      
      {/* 3. Colokan fungsi Perubah itu saat Event Klik mouse turun tangan */}
      <button onClick={tambahSatu}>Klik Nambahin</button>
    </div>
  );
}`}
      />

      <InfoBox type="warning" title="Bukan Variabel Biasa!">
        Mengubah <code>angka = angka + 1</code> langsung lewat manipulasi murni
        javascript seperti variabel <code>let</code> tidak akan mengubah dan
        membangkitkan apapun di layar UI tampilan. Ingatan React sangat
        protektif mengharamkan interupsi manual, ia harus disuapi lewat
        Dispenser Perubah-nya (<code>setAngka()</code>).
      </InfoBox>

      <h2>2. useEffect (Merespon Siklus Hidup dan Efek Sampingluar)</h2>
      <p>
        Jika komponenmu butuh berhubungan ke server API cuaca internet luar sana
        (dimana itu sangat melambat-lambatkan UI tampilan jikalau kelamaan
        nungguin), atau butuh berurusan mensetup waktu Timer (Interval Detik).
        Jangan lakukan di sekujur badan asli fungsi render React! Lakukan dari
        bilik belakang ghaib <strong>useEffect</strong>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import { useState, useEffect } from "react";

function DataRamalanCuaca() {
  const [suhu, setSuhu] = useState("Loading geter-geter...");

  // Hanya Akan dieksekusi diam diam sekali (SAAT PERTAMA KALI KOMPONEN MUNCUL DI LAYAR MATA) 
  useEffect(() => {
     // Karena async menunda proses...
     fetch("https://api-cuaca.com/jakarta")
       .then(balasan => balasan.json())
       .then(data => {
          // Begitu beres menungu 3 detik, tembakan Dispensernya!
          setSuhu(data.derajat);
       });
  }, []); // <-- Array kosong di akhir itu saklar kuncian "Jalankan Sekali Saja!"

  return <p>Suhu Jakarta hari ini: {suhu}</p>;
}`}
      />

      <p>
        Bila blok Array Kosong akhir tadi kita isikan variabel State tertentu
        seperti <code>[namaKota]</code>, artinya kita menugaskan satpam React:{" "}
        <i>
          "Hehe satpam, tolong jalankan Tembakan fungsi Fetch cuaca di atas
          lagi... TAPI KALO state pilihan kotanya itu dia ganti ya! Kl ga ganti
          jangan!"
        </i>
        .
      </p>
    </>
  );
}
