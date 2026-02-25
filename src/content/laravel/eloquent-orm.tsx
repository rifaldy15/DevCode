import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function EloquentORM() {
  return (
    <>
      <h1>Eloquent ORM: Sihir Pemanggil Database Berbicara</h1>
      <p>
        Sudah saatnya kita membongkar singkatan Huruf <strong>M (Model)</strong>{" "}
        pada <strong>MVC</strong>. M-Model adalah penjaga gudang Database yang
        tugasnya bercengkrama tarik-tarikan tali dengan Basis Data seperti
        MySQL, PostgreSQL, atau SQL Server. <br />
        Hebatnya, Laravel punya mesin penerjemah database kelas kakap bernama{" "}
        <strong>Eloquent ORM</strong> (Object Relational Mapping).
      </p>

      <h2>Apa Hebatnya ORM Daripada SQL Mentah (Raw Native)?</h2>
      <p>
        Bila di PHP Kuno Native tradisional kamu tersiksa harus mengetik teks
        mentah panjang berbahaya nan rentan diretas injeksi seperti ini:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Kuno Membosankan 
$query = "SELECT * FROM daftar_pegawai WHERE kelamin = 'Wanita' AND gaji > 5000000 ORDER BY umur DESC";
$hasil = mysqli_query($koneksi, $query);`}
      />

      <p>
        Maka saat mualaf ke agama Laravel Eloquent, kamu akan menangis bahagia
        menuliskan bait sajak literatur yang sangat puitis bagai bahasa Inggris
        sehar-hari:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Anggunnya Laravel Eloquent 
$perempuanKaya = Pegawai::where('kelamin', 'Wanita')
                        ->where('gaji', '>', 5000000)
                        ->orderBy('umur', 'desc')
                        ->get();`}
      />

      <InfoBox type="warning" title="Anti SQL Injeksi 100% Otomatis">
        Setiap kamu menggunakan metode <code>Pegawai::where()</code>, Eloquent
        mengurung data inputan user ke sarung tangan{" "}
        <i>Back-end PDO Parameter Binding</i> di belakang layar, melenyapkan
        maling Hacker perusak database (
        <i>Bobby Tables Drop Database SQL Injection</i>) tanpa perlu kamu
        memfilternya sendiri sehelai koding pun.
      </InfoBox>

      <h2>The CRUD (Operasi Data Rutin 4 Pilar)</h2>

      <h3>1. Mengambil Baca Data (Read)</h3>
      <p>
        Model Pegawai kita otomatis melingkarkan lengannya ke nama tabel jamak{" "}
        <code>pegawais</code> di database mu pakai sihir (
        <i>Assumption Mapping</i>).
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`use App\\Models\\Pegawai;

// AMBIL SEMUANYA Array
$semuaStaf = Pegawai::all(); 

// AMBIL 1 ORANG KHUSUS TERTENTU (Cari KTP ID nomor urut 10 Utama Primary Key)
$bosSatu = Pegawai::find(10); 

if (!$bosSatu) {
   return "Waduh Bosnya gak ada di sistem!";
}`}
      />

      <h3>2. Memasukkan Buat Data Baru (Create / Insert)</h3>
      <p>
        Alih-alih ngetik Query Insert lurus yang bisa kepeleset kurang koma.
        Cukup asumsikan ia sebagai perumpamaan Benda Mobil Mainan. Titipkan
        nilainya ke rodanya, lalu pencet Simpan (Save) ke rak lemarinya
        (Database)!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Bikin boneka kotak mainan orang Kosong
$karyawanMuda = new Pegawai();

// Kasih properti label stiker 
$karyawanMuda->nama_lengkap = "Budi Hartanto";
$karyawanMuda->kelamin = "Pria";
$karyawanMuda->gaji = 4500000;

// Suruh dia pergi simpan daftarkan diri lari ke Database Rak
$karyawanMuda->save(); `}
      />

      <p>
        Seketika Laravel meng-Insert orang ini dan meng-isikan tabel waktu Cap
        Tanggal Kapan dia Dibuat persis hingga ketelitian detiknya secara gaib
        sakti mandraguna lewat kolom <code>created_at</code> dan{" "}
        <code>updated_at</code>.
      </p>

      <h3>3. Mengubah Edit Tulisan (Update)</h3>
      <p>
        Hanya berlaku bila kamu menangkapnya dan menemukannya di alam Gudang
        (Database) dahulu! Jika ketemu, ubah tempelan lamanya, lalu lempar tarik
        pelatuknya lagi untuk ditaruh ulang.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`$siKaryawanTeladan = Pegawai::find(10); // Dicari.. Ketemu Eko!
$siKaryawanTeladan->gaji = 8000000;     // Hore saya naik gaji Bos

$siKaryawanTeladan->save(); // Menimpa update catatannya`}
      />

      <h3>4. Mehapus Hilang Bakar Menjauh (Delete / Destroy)</h3>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Mencari buronan nomer urut 12 absennya
$orangNakalPencuriLaptop = Pegawai::find(12);

// Lempar hapus ke laut!
$orangNakalPencuriLaptop->delete();`}
      />

      <h2>Migrations (Catatan Skema Biru Beton Bangunan)</h2>
      <p>
        Seusai kamu tahu nikmatnya menarik ulur data, di benakmu pasti muncul
        tanya{" "}
        <strong>
          "Terus gimana cara awal merancang bikin Kolom Tabel Database-nya si
          phpmyadmin-nya boss?!"
        </strong>
      </p>

      <p>
        Kamu TIDAK BOLEH merakit tabel secara manual menembus portal PhpMyAdmin!
        Laravel memiliki rahasia bernama <strong>Migrations</strong>. Lembar
        cetak biru yang dikirim berantai menyebar ke tim sesama Programmer lain
        lewat <i>Git</i> File kodingan riwayat sejarah bangunan tabel.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`public function up() {
  Schema::create('daftar_pegawai', function (Blueprint $table) {
     $table->id();                                  // Bikin kolom id auto-nambah (1,2,3,4)
     $table->string('nama_lengkap', 100);          // Bikin tipe Varchar Maksimal Seratus huruf
     $table->integer('gaji')->default(0);          // Tipe Int bulat (Defalt Nggak Bergaji klo awal masuk)
     $table->boolean('sudah_menikah')->nullable(); // Kolom Status boleh Kosong (NULL) tak terisi.
     $table->timestamps();                          // Nyiptain kolom created_at kapan db dibikin!
  });
}`}
      />

      <p>
        Sangat-sangat sakti ketika tim lu me-ngunduh kode project mu di mesin
        laptopnya, dia tinggal meledakkan barisan peluncur rudal eksekusi:{" "}
        <code>php artisan migrate</code> dan "BUMM!" 10 Tabel Database terangkai
        mendadak rapi secara ajaib kosong di hadapan mesin laptop rekan kerjamu!
        Selamat datang di level Profesional!
      </p>
    </>
  );
}
