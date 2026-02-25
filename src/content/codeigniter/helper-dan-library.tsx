import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function HelperDanLibrary() {
  return (
    <>
      <h1>Peralatan Tambahan: Helper dan Libraries</h1>
      <p>
        Bapak Controller <code>CI_Controller</code> itu pada dasarnya bodoh. Dia
        tak dikaruniai kapabilitas mengirim SMS Sandi Otp, Bikin Barcode QRCode,
        Upload Fotocopy PDF apalagi ngitung Rupiah. Dia cuma tahu ngelempar
        panggil orang.
      </p>

      <p>
        Agar Controller kita Cerdas dan serba-bisa, kita membekalinya dengan
        Peralatan Senjata luar. Di CodeIgniter ia terbagi dua yakni{" "}
        <strong>Helper (Asisten Mungil)</strong> dan{" "}
        <strong>Library (Lemari Buku Raksasa)</strong>.
      </p>

      <h2>1. Helper (Fungsi Asisten Pendek)</h2>
      <p>
        Ini hanyalah setumpuk Kumpulan Fungsi bahasa PHP lepas biasa yang gak
        pake Struktur Class ribet yang gampang dipanggil kapanpun untuk urusan
        String Cetak Teks remeh temeh. Kamu bisa bikin Asistenmu sendiri!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// BUAT DI application/helpers/rupiah_helper.php

<?php
if (!function_exists('format_uang_indonesia')) 
{
    function format_uang_indonesia($nominalUangIntDolar) 
    {
       $pajakJokowi = $nominalUangIntDolar + 1000;
       return "Rp " . number_format($pajakJokowi, 2, ',', '.');
    }
}`}
      />

      <p>Lalu Cara Panggil Senjata Asisten ini dari Controller:</p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`class GajiController extends CI_Controller {
   public function tampilkan_dompet() 
   {
      // 1. Suruh asisten Mungil ini masuk ruangan
      $this->load->helper('rupiah');

      // 2. Sekarang Seluruh Tubuh Controller dan View mu Mendadak Kesurupan bisa Panggil jurusnya!
      echo format_uang_indonesia(15000); // Keluarnya: Rp 16.000,00
   }
}`}
      />

      <h2>2. Libraries (Pustaka Modul Gajah Raksasa)</h2>
      <p>
        Perpustakaan Library sangat berbeda dari Helper. Ini adalah Modul Besar
        Berbasis Murni OOP CLASS yang terususun rumit mengikat sebuah Instansi
        Objek. Cocok untuk mesin canggih berat seperti (Generator Laporan PDF
        Laporan Akhir Bulan Bos, Alat Unggah Upload File Ribuan Megabyte Foto
        Profile, dan Login Encryption Session FB).
      </p>

      <p>
        Contohnya adalah Library bawaan legendaris <strong>Upload File</strong>{" "}
        (Ngirim Avatar Foto Profil ke Web):
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`class AvatarMuka extends CI_Controller {

    public function aksi_sedot_terima_foto() 
    {
        // 1. Rancang Peta Sasaran Boks Kardus Simpanan Di Server Hardware asli nya! 
        // Bikin folder "postingan_foto/" di luar deket application
        $aturanBoks['upload_path']   = './postingan_foto/'; 
        
        // 2. Hukum Besi! Lu upload Virus Exe Ditolak mampus. Harus pure Fotbar!
        $aturanBoks['allowed_types'] = 'gif|jpg|png|jpeg';

        // 3. Batas Ukuran Gede mb nya, jangan nyepam film 2 gb
        $aturanBoks['max_size']      = 2000; // Kilobytes KB. alias 2 MB max!

        // 4. NYALAKAN MESIN FOTOKOPI UPLOADNNYA SEKARANG!
        $this->load->library('upload', $aturanBoks);

        // 5. Cek! Menang Apa Kalah Si Tersangka Ngirim apa di form kotak 'file_inputan_bro'?
        if ( ! $this->upload->do_upload('file_inputan_bro')) 
        {
             // DITENDANG KARENA GA SESUAI UKURANNYA MUNGKIN TERELEWAT MAX!
             echo "Pesan Eror Menyakitkan: " . $this->upload->display_errors();
        } 
        else 
        {
             // MUATAN BERHASIL NYARANG TERTANGKAP DI SISTEM HDD SERVER
             $berkasDataOpsiLengkap = $this->upload->data();
             
             // Masukkan nama link file fotonya ke kolom MySQL (Terserah kalian modelnya gimana nyavenya)
             $namaTeksStringFotonya = $berkasDataOpsiLengkap['file_name'];
             echo "Sukses Boss! Nama fotomu sekarang terganti jadi: " . $namaTeksStringFotonya;
        }
    }
}
`}
      />

      <InfoBox type="info" title="Session Terkikis Session (Data Mengambang)">
        Pilar Penting dari Library di CI3 adalah{" "}
        <code>$this-&gt;load-&gt;library('session');</code>. Modul Kuda Troya
        ini merampas fitur Cookie Browser Klien dan merakit Sesi Tiket Login.
        Menjadikan web mengenal siapa dirimu setelah login, ketimbang
        melupakanmu setiap detik me-refresh halaman! Penggunaannya semudah
        nyimpan Dompet:
        <br />
        <br />
        <code>$this-&gt;session-&gt;set_userdata('panggilan', 'Ciko');</code>
        <br />
        <br />
        Dan Manggil Dompetnya Cukup:
        <br />
        <br />
        <code>
          echo "Halo Tuan " . $this-&gt;session-&gt;userdata('panggilan');
        </code>
      </InfoBox>
    </>
  );
}
