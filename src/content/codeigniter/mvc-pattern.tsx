import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function MvcPattern() {
  return (
    <>
      <h1>MVC Murni Ciptaan Masa Lalu</h1>
      <p>
        Tak ada sistem Route File terpusat kayak di NextJS/Laravel. Di{" "}
        <strong>CodeIgniter 3</strong>, pola alamat Website urlmu ditebak dan
        dipecah otomatis 3 suku kata langsung menuju ke file letak{" "}
        <strong>Controller</strong> nya (
        <code>namadomain.com/classController/NamaFungsinya/Parameter/</code>).
      </p>

      <h2>1. Membuat Bapak Controller (Sang Wasit)</h2>
      <p>
        Mari buat file <code>application/controllers/Pegawai.php</code>. Wajib
        diawali huruf kapital besar untuk namanya!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Pegawai extends CI_Controller {

   // 1. Fungsi Bawaan Wajib klo User cuma ngetik polosan /Pegawai doang!
   public function index()
   {
       $paketArray = [
          'judul_atas' => "Website Absensi Staff 1999"
       ];

       // Sembur isinya oper menuju file Muka Depan HTML Nya (View)
       $this->load->view('layar_utama_pegawai', $paketArray);
   }

   // 2. Fungsi bebas, diakses klo di URL webnya ditambah /Pegawai/gajian
   public function gajian()
   {
       echo "Horee hari ini kita makan Sate Kambing Boss!";
   }
   
   // 3. Menangkap Parameter Belakang (Contoh URL: /Pegawai/kenalan/Ronaldo)
   public function kenalan($namaOrangnyaLuar)
   {
       echo "Halo tuanku " . $namaOrangnyaLuar;
   }
}
`}
      />

      <h2>2. Mengelola Muka Depan (View HTML Biasa)</h2>
      <p>
        Tidak ada ilmuhir{" "}
        <i>
          sihir Blade <code>&#123;&#123; &#125;&#125;</code> ghaib
        </i>
        . Di CI3 kamu benar-benar masih menusuk nyisir nge-splicing nyelipin
        bahasa tag keriting PHP murni polosan langsung tembus kemeja HTML kulit
        aslinya.
      </p>

      <p>
        Bikinkan File tujuannya di tempat{" "}
        <code>application/views/layar_utama_pegawai.php</code> :
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<!DOCTYPE html>
<html>
<head>
    <!-- Menerima paketan lemparan Variabel $judul_atas dari Bapaknya (Controller) -->
    <title> <?php echo $judul_atas; ?> </title>
    
    <!-- Memanggil file CSS estetikmu yang ditaruh di folder luar /assets/style.css pake bantuan Helper URL -->
    <link rel="stylesheet" href="<?php echo base_url('assets/style.css'); ?>">
</head>
<body>

    <h1>Selamat Pagi Tuan Administrator!</h1>
    
    <button>Klik Tautan Menuju Gajian Laman Lainya</button> 
    <!-- Pindah halamannya kita pake Fungsi site_url pembantu! Biar dinamis base urlnya ngikut domainnya kalo ganti -->
    <a href="<?php echo site_url('Pegawai/gajian'); ?>">Coba Klik Arah Gajian</a>

</body>
</html>`}
      />

      <h2>3. The Header Footer Pemotongan Kulit Ganda (Layout Sederhana)</h2>
      <p>
        Sayangnya karena tidak punya sistem perwarisan Extends Layout Blade yang
        canggih modern, Orang Jaman Dulu di CI3 menyiasati hal me-render HTML
        raksasa berulang cukup dengan membedah file itu menjadi potongan Atas
        dan potongan Bawah secara harfiah pakai parang golok gergaji bedah
        belah!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// DI FILE MANA SAJA CONTROLLER, JIKA KITA MAU MEREKENG HALAMAN... KITA HARUS LOAD 3 KETUKAN SEKALI NGEGAS GINIIII!

class HalamanBiasa extends CI_Controller {
  
  public function detail_staff() {
     // 1. Muncruk Tiba Header Atap (Tag <head> CSS File dan Tulisan Navbar Navigasi)
     $this->load->view('tampilan_header_kepala_bocor');
     
     // 2. Isi Tulang Daging Aslinya! (Gambar, Tabel, tulisan konten dsbnya)
     $this->load->view('halaman_isi_dagingnya');
     
     // 3. Ditutup Segel Ulang Rapet Kunci Sleting Belakang dari Bawah pakai tag Script JS dan Kaki Footer
     $this->load->view('tampilan_sleting_footer_bawah');
  }

}
`}
      />

      <InfoBox type="warning" title="Sistem Pembatas Terbuka">
        Tidak sama dengan Nextjs / Laravel yang memaksa ketat orang membuang
        file aset di Public, menembak Router secara manual. CodeIgniter 3
        membiarkan lu bebas lepas sebebas alam liar burung terbang.
        <br />
        <br />
        Ini enak untuk pemula tapi Berbahaya bila Arsitek kodinganmu cacat
        karena bakal berantakan parah tanpa panduan batas aturan tembok modern!
      </InfoBox>
    </>
  );
}
