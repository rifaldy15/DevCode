import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function LogicFetch() {
  const fetchCode = `// 1. CONTOH LOGIKA ARRAY METHOD MODERN (Map & Filter)
const muridKelas = [
  { nama: "Andi", nilai: 85, lulus: true },
  { nama: "Budi", nilai: 40, lulus: false },
  { nama: "Siti", nilai: 95, lulus: true }
];

// Alih-alih pakai For-Loop kuno, gunakan Filter & Map!
const namaMuridLulus = muridKelas
  .filter(murid => murid.lulus === true)
  .map(murid => murid.nama.toUpperCase());

console.log("Murid Pintar: ", namaMuridLulus); // HANYA ANDI & SITI

// ============================================

// 2. FETCH API: Mengambil Data dari Internet (Server Orang Lain)
console.log("⏳ Sedang memanggil data pengguna dari internet...");

fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => {
    // Memastikan koneksi berhasil (Status 200 OK)
    if (!response.ok) {
      throw new Error("Waduh, Jaringan Error nih!");
    }
    // Mengubah paket teks murni menjadi JSON Object Javascript
    return response.json(); 
  })
  .then(dataUser => {
    // Yeay! Data berhasil sampai di tangan kita
    console.log("✅ Berhasil Dapat Data!");
    console.log("Nama: " + dataUser.name);
    console.log("Email: " + dataUser.email);
    console.log("Berasal dari Kota: " + dataUser.address.city);
  })
  .catch(error => {
    console.error("Gagal Total: " + error);
  });
`;

  return (
    <>
      <h1>Bab 2: Logika Tingkat Lanjut & Fetch API</h1>
      <p>
        Kamu sudah menguasai variabel, fungsi dasar, dan perulangan. Kini kita
        memasuki "Alam Gaib" sesungguhnya dari pekerjaan Web Developer:{" "}
        <b>
          Mengolah Data Kompleks (Array/Object) dan menyerap Data lewat Internet
          (API)
        </b>
        .
      </p>

      <h2>Array Methods yang Wajib Hafal Mati</h2>
      <p>
        Di dunia korporat yang menggunakan React atau Vue, kamu akan dilarang
        menggunakan fungsi perulangan usang <code>for(let i=0)!!</code>.
        Kuasailah Tiga Pasukan Elit ini:
      </p>
      <ul>
        <li>
          <code>.map()</code>: Merubah setiap isi daftar array menjadi bentuk
          baru (Sangat vital untuk me-render daftar List di React).
        </li>
        <li>
          <code>.filter()</code>: Menyaring/Membuang isi array berdasarkan
          syarat kondisi (Misal: mencari produk harga murah).
        </li>
        <li>
          <code>.reduce()</code>: Meringkas seluruh array menjadi 1 ketukan
          nilai (Misal: Menjumlahkan total harga di Keranjang Belanja).
        </li>
      </ul>

      <h2>
        Bercakap dengan Server Asing via <code>fetch()</code> API
      </h2>
      <p>
        Website modern tidak akan menyimpan database daftar jutaan Katalog
        Youtube di dalam file HTML-nya sendiri. Mereka menyedot datanya di balik
        layar secara transparan tanpa perlu mereload ulang halaman tab browser
        Anda.
      </p>
      <p>
        Teknologi sihir pemanggil data jarak jauh ini dipegang oleh fungsi
        bawaan mesin peramban bernama <strong>Fetch API</strong>. Ia ibarat
        mengirim seorang kurir paket secara Asinkron (<i>Asynchronous</i>).
      </p>

      <InteractiveCodeEditor initialCode={fetchCode} language="javascript" />

      <InfoBox type="tip" title="Memahami Janji (Promises) .then()">
        Karena memanggil data dari Server Amerika Serikat butuh waktu delay
        beberapa milidetik/detik, Javascript tidak mau menunda kodingan berhenti
        menunggu! <br />
        <br />
        Fungsi <code>fetch()</code> menerbitkan sebuah <b>"Janji" (Promise)</b>.
        Baris penahan <code>.then()</code> akan tidur menunggu, dan baru akan
        diluruskan (dieksekusi isinya) HANYA KETIKA paket data dari internet
        telah selamat sampai kembali ke laptopmu. Jika putus jaringan / gagal,
        blok <code>.catch()</code> akan berteriak melaporkan erornya.
      </InfoBox>
    </>
  );
}
