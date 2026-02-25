import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function AsyncProgramming() {
  const callbackCode = `// Contoh: Menunda waktu timer.
console.log("Mulai Eksekusi: Satu");

// Penundaan Async (Lewati dulu, lanjut ngerender ke bawah!)
// Perintah SetTimeout tidak akan menghalangi eksekusi baris 10
setTimeout(function() {
  console.log("Ini teks ke Dua! (Meskipun posisinya di atas, dipanggil telat 2 detik)");
}, 2000); 

console.log("Turun ke Tiga");

// Hasil print konsol berurutan di layarnya bukannya 'Satu Dua Tiga', melainkan:
// 1. Satu
// 2. Tiga
// 3. Dua! (Ini telat)`;

  const promiseCode = `// Sebuah simulasinya Promise peminjaman buku
function cariBukuPerpustakaan(judul) {
  return new Promise((resolve, reject) => {
    let adaSinyal = true; // Coba ganti nilainya jadi false untuk mensimulasikan kegagalan jaringan

    setTimeout(() => { // Simulasi lama mencari di gudang 1 detik
      if(adaSinyal) {
        resolve("BUKUNYA INI NIH KETEMU: " + judul); // Berhasil balikin sukses!
      } else {
        reject("WIFI SERVER MATI TOTAL!"); // Alasan Gagal!
      }
    }, 1000);
  })
}

// CARA PEMANGGILAN-nya BERANTAI-MANIS!
console.log("Memulai Pencarian Buku...");

cariBukuPerpustakaan("Kambing Jantan Raditya")
  .then((pesanSukses) => {
     console.log("✅ Hore Cepat Dapet: " + pesanSukses);
  })
  .catch((pesanGagalBot) => {
     console.error("❌ Yahh Error: " + pesanGagalBot);
  })
  .finally(() => {
     console.log("🏁 Operasi Promise Perpustakaan Selesai dieksekusi!");
  });`;

  const asyncCode = `// Kita pakai fungsi bohongan Promise yang tadi
function cariBukuPerpustakaan(judul) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("BUKU " + judul), 1500); // Tunggu 1.5 detik
  });
}

// 1. WAJIB Kasih label async di luar penutup function
async function prosesPeminjaman() {
  try {
     console.log("1. Siap-siap pasang tulisan loading...");

     // 2. Tulis kata sakti "await" di belakang fungsi Promise / Fetch Internet lambatnya
     // Skrip akan JEDA diam santai menunggu balasan resolve sebelum maju ke baris 18!
     const lembarAwal = await cariBukuPerpustakaan("JavaScript Untuk Pemula");
     
     console.log("2. Jeng Jeng!! Hasil Downloadnya dapet: " + lembarAwal);

  } catch (jebakanError) {
     // Semua kegagalan di try, akan memancar belok ke sini:
     console.log("3. Gagal fatal kawan: " + jebakanError);
  }
}

console.log("Mulai Eksekusi Tunggal:");
prosesPeminjaman();`;

  return (
    <>
      <h1>Asynchronous Programming (Sync Vs Async)</h1>
      <p>
        Bagian ini adalah pintu masuk sesungguhnya di mana seorang pemula
        (Beginner) berevolusi menyentuh kemahiran kelas pelayan data mahir
        (Intermediate) di Javascript. Sebelum membahas <i>Fetch API</i>, kamu
        harus pahami jantung aliran pengeksekusian kodenya!
      </p>

      <h2>Sifat Dasar Mesin Synchronous (Sinkronisasi)</h2>
      <p>
        Secara <i>default</i> sejati, engine Javascript berjalan dengan antrian
        memanjang satu arah saja (<code>Single Thread</code> / Synchronous).
        Baris 1 dijalankan, tunggu beres. Lanjut turuni Baris 2 eksekusi
        selesai, turun lagi Baris 3.
      </p>

      <p>
        Lalu bagaimana bila di BARIS 2 ternyata web kita sedang men-
        <i>download</i> file gambar sangat raksasa (ukuran 100 MegaByte) dari
        Server negara seberang?
      </p>
      <p>
        Jika kita bersikap Sinkronisasi "Tunggu beres",{" "}
        <strong>
          maka halamannya AKAN MACET MEMBEKU (Freeze Not Responding)
        </strong>{" "}
        menahan proses rendering Baris 3. Pengalaman situs menjadi buruk. Itulah
        alasannya kita mendelegasikan perintah yang bertendensi lambat dan butuh
        makan-waktu tersebut (Sistem File, Sensor, Koneksi DB) ke proses
        ASYNCHRONOUS.
      </p>

      <h2>Mendelegasikan ke "Async" (Asinkron)</h2>
      <p>
        Asinkron mirip kita menaruh pesanan Bakso. Abang penjualnya mencetak
        bakso merebus keliling butuh waktu 5 menit lama. Daripada kita diam
        menganga berdiri menantinya, Mesin Browser akan membiarkan kita melaju
        (Lanjut duduk cari bangku ke Baris 3 kode) lalu 5 menit kemudian
        abangnya kembali sambil berteriak pesanannya Beres (Sistem merepet
        fungsi kebalikannya).
      </p>

      <h2>1. The Callbacks Tradisional</h2>
      <p>
        Pola paling jadul dan klasik. Kita titip menyelipkan fungsi di dalam
        pemanggilan fungsi awal. "Tolong jalankan balasan (callback) script ini
        HANYA JIKA proses lambatnya selesai."
      </p>

      <InteractiveCodeEditor initialCode={callbackCode} language="javascript" />

      <p>
        Terkadang proses di masa depan yang lama itu menuntut syarat beruntun,
        disebut tragedi jebakan panjang "Callback Hell", piramida rantai
        memusarkan kebodohan yang sulit dipahami.
      </p>

      <h2>2. Era Cerah: Promise (Sebuah Janji yang Ditepati)</h2>
      <p>
        Sebuah perbaikan baru ECMAScript untuk mengatasi rumitnya{" "}
        <i>Callback</i>. Ketika kamu mengabsen tugas asinkron, Mesin tidak
        memberikan wujud Datanya, melainkan mengembalikan sebuah kertas kontrak
        JANJI kosong.
      </p>

      <ul>
        <li>
          <code>Pending</code> = Proses pemrosesan lama sedang masih berjalan...
        </li>
        <li>
          <code>Fulfilled (.then)</code> = Sukses!! Data janjinya ditepati.
          Silahkan Ambil.
        </li>
        <li>
          <code>Rejected (.catch)</code> = Janji Batal Ingkar! Koneksi error
          internet putus.
        </li>
      </ul>

      <InteractiveCodeEditor initialCode={promiseCode} language="javascript" />

      <h2>3. Era Mewah Modern: Async / Await</h2>
      <p>
        Rilis terbaru sintaks gula buatan, membuat pembacaan koding Asinkron
        seperti sedang membaca buku cerpen prosedur (Synchronous semu) rata atas
        ke bawah nan elegan.
      </p>

      <InteractiveCodeEditor initialCode={asyncCode} language="javascript" />

      <InfoBox type="info" title="Yang Mana Sebaiknya Yang Digunakan?">
        Kemampuan mengaplikasikan <code>async/await</code> saat ini adalah
        mutlak kewajiban Standar Operasional di semua Perusahaan Start-Ups
        modern! Jadi usahakan perbanyak literatur ke konsep{" "}
        <i>TryCatch-Await</i>.
      </InfoBox>
    </>
  );
}
