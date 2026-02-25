import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ApiDevelopment() {
  return (
    <>
      <h1>Laravel Sebagai Mesin API (API Development)</h1>
      <p>
        Bagaimana bila bosmu memanggil suatu hari dan berkata:{" "}
        <i>
          "Fikar, saya mau kamu bikin aplikasi Kasir Android dan Ios HP Apple
          dari project web kita kemaren."
        </i>
        ?
      </p>
      <p>
        Aplikasi Mobile aslinya (Kotlin/Swift){" "}
        <strong>TIDAK BISA MEMBACA LAYAR PHP VIEW TEMPLATE BLADE!</strong>{" "}
        Sistem React Native dan Flutter cuma Buta Huruf menginginkan Data Susu
        Kental Mentah murni berformat JSON. Untuk itulah Laravel bisa bermutasi
        merubah jubahnya dari <i>"Pemberi Tampilan Layar Web Monolith"</i>{" "}
        menjadi <strong>"API Backend Headless Penghasil Data Mentahan"</strong>.
      </p>

      <h2>
        1. The Headless Routing (File <code>api.php</code>)
      </h2>
      <p>
        Bila aplikasi Web reguler Rutenya dideklarasikan di{" "}
        <code>routes/web.php</code>. Sistem Pembangkit layanan API mentah akan
        didaftarkan ke jalan tol khusus yakni di <code>routes/api.php</code>.
      </p>

      <p>
        Semua nama jalan di file rute tersebut otomatis ketempelan Prefix
        (Bemper Awalan kata) <code>/api/...</code> oleh penambal middleware
        sentral. Contoh jika ditaruh jalan rute tulisan <code>/barang</code>.
        Hasil mutlak Url pengaksesannya harus wajib menjadi{" "}
        <code>www.domain-anda.com/api/barang</code>.
      </p>

      <h2>2. Mengeluarkan Tuntutan Berlendir Mentah JSON</h2>
      <p>
        Jika web biasa mengakhiri Return Balikan Controller menggunakan{" "}
        <code>return view('tabel')</code>, Backend sejati menutup karirnya
        dengan semburat peluru <code>return response()-&gt;json()</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// File: app/Http/Controllers/BarangApiController.php
namespace App\\Http\\Controllers;
use App\\Models\\LaptopMerek;

class BarangApiController extends Controller
{
    // Aksi Menghibahkan seluruh rak display data (Untuk HP Android si Klien)
    public function ambilKoleksiSemuaDataKatalog()
    {
       // Sang Akuntan Nyedot Gudang Model via ORM
       $deretanLaptopDiRak = LaptopMerek::all(); 

       // Cek cek dulu om klo perusahaannya kemalingan..
       if($deretanLaptopDiRak->isEmpty()) {
           return response()->json([
              'status' => false,
              'pesan' => 'Oalah Gudang Kosong Blong Boss!'
           ], 404); // Stempel Merah
       }

       // Semburan sukses Hijau Emas Berkilau Menyilaukan Mata Programmer Klien Front-End
       return response()->json([
           'status' => true,
           'pesan'  => 'Ini Pak Paket Data Tarikannya Success 100%',
           'data_l' => $deretanLaptopDiRak
       ], 200);
    }
}
`}
      />

      <h2>
        3. Validasi & Memasukkan Barang Baru dari Klien JS Luar (POST API)
      </h2>
      <p>
        Ini adalah kejadian bila aplikasi React/Next.js UI Front-End terpisah
        mencoba Menekan Tombol Keranjang Bayar mengirimkan Formulirnya menerobos
        melempar muatan barang kepada Peladen Mesin Belakang Laravel kita.
      </p>

      <p>
        Server PHP Laravel kita{" "}
        <strong>
          TIDAK BOLEH MEMPERCAYAI KIRIMAN FILE FRONTEND SECARA POLOS BUTA-BUTA
          ASAL TERIMA
        </strong>
        . Karena kalau yang nerima barangnya salah bentuk (Bukan Angka melainkan
        Teks Gambar Virus), Error Gudang Database akan meledak dan PHP macet.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// FILE DI API Controller Aksi POST Request Create Baru
use Illuminate\\Http\\Request;

public function tambah_laptop_baru(Request $barangBawaanSiKlienReact) 
{
    // 1. CEK METAL DETECTOR! Saring Kekerasan Validasi Tembok Berlin
    // Apabila si React di seberang sana ngirim "harga" kosong angin/bawah Nol.. Sistem LARAVEL Mengunci Keras Pintu dan menendang mental Balik Peringatan Validasi secata otomatis!
    $kertasRancanganBersih = $barangBawaanSiKlienReact->validate([
        'merek_namanya' => 'required|string|max:50',
        'harganya_rp'   => 'required|numeric|min:1000'
    ]);

    // 2. Kertasnya ternyata Lolos 100% Valid.. Okey Silahkan Insert!
    $alatBaru = new LaptopMerek();
    $alatBaru->merek = $kertasRancanganBersih['merek_namanya'];
    $alatBaru->harga = $kertasRancanganBersih['harganya_rp'];
    
    // Taruh di meja rak Gudang sejati
    $alatBaru->save();

    // Pulangkan konfirmasi SMS Berhasilnya ke HP pelanggan React nya!
    return response()->json([
         'pesan_keberhasilan' => 'Horee Laptop sudah kecatat ya bang!',
         'barang_yg_barusan_dibuat' => $alatBaru
    ], 201); // 201 Kode HTTP Tandanya Created
}
`}
      />

      <InfoBox type="info" title="Keamanan Labil API via Sanctum Token">
        Tentu rute API mematikan seperti "Hapus Akun Pengguna" tidak boleh
        diletakkan dipinggir jalan umum <i>public API</i> bebas siapapun boleh
        nyenggol! Di Web konvensional kita punya Session Login. Tapi HP
        (Aplikasi Mobile) tidak kenal Cookie Web. Maka Laravel punya solusi
        hebat pemuntah ID Tiket Kartu Cerdas bernama{" "}
        <strong>Laravel Sanctum API Tokens</strong> yang memagari jalur api.php
        mu dari penyusup tanpa Token Key.
      </InfoBox>
    </>
  );
}
