import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function InstalasiLaravel() {
  return (
    <>
      <h1>Membangun Backend dengan Laravel</h1>
      <p>
        Selamat datang di dunia server-side programming yang kuat, aman, dan
        elegan. <strong>Laravel</strong> adalah kerangka kerja (Framework)
        bahasa pemrograman <strong>PHP</strong> yang paling merajai pangsa pasar
        pembuatan website Perusahaan/Kampus di seluruh dunia (khususnya amat
        mendominasi sangat kuat di pasar kerja Indonesia).
      </p>

      <h2>Kenapa Harus Laravel? Bukankah PHP Sudah Kuno?</h2>
      <p>
        Mitos bahwa PHP sudah mati adalah pernyataan basi dari dekade 2010 awal.
        Faktanya, Laravel yang menggunakan mesin rilis PHP modern versi 8.0 ke
        atas sangat ngebut kencang, dilengkapi sistem Security keamanan dari
        serangan Hacker level tinggi secara otomatis (CSRF/XSS Proteksi Bawaan),
        dan sintak tata bahasa pemrogramannya paling asik dibaca mata seperti
        puisi sastra Inggris dibandingkan sintak kacau Java Springboot maupun
        kesemerawutan konfigurasi kuno CodeIgniter.
      </p>

      <p>
        Laravel menyusun proyekmu dalam arsitektur yang sangat disiplin rapi
        bernama <strong>MVC (Model - View - Controller)</strong>.
      </p>
      <ul>
        <li>
          <strong>Model:</strong> Satpam & Pengelola Data (Hanya dia yang boleh
          menyentuh brankas Database MySQL).
        </li>
        <li>
          <strong>View:</strong> Wajah Website Layar Depan si Front-End
          (Biasanya menggunakan bahasa templating spesial pabrikan Laravel
          bernama <i>Blade</i>).
        </li>
        <li>
          <strong>Controller:</strong> Otak Jembatan Kasir sang wasit logika
          Bisnis. (Menerima request User dari View, memproses keuangannya,
          menanyakan stok ke Model, lalu mengembalikan Struk bayar layarnya
          untuk dilukis balik oleh si View).
        </li>
      </ul>

      <h2>Syarat Persiapan Instalasi </h2>
      <p>
        Karena PHP berjalan di Mesin Server (Bukan hidup secara alami di Browser
        Komputermu seperti Javascript Murni), kamu BUTUH mensimulasikan server
        Web asli (<code>Apache / Nginx</code>) dan Database{" "}
        <code>MariaDB/MySQL</code> lokal di Flashdisk/Laptopmu. Orang biasanya
        membungkus sepaket aplikasi berat ini dengan nama XAMPP, Laragon,
        ServerPress, atau secara modern menggunakan Laravel Herd atau Docker
        Sail.
      </p>

      <h3>1. Instal PHP & Composer</h3>
      <p>
        Kamu butuh aplikasi bernama <code>Composer</code>. Ini persis seperti{" "}
        <code>NPM</code> milik javascript, ini alatnya PHP buat mendownload
        pustaka buatan orang dari internet.
      </p>

      <h3>2. Proses Pemasangan (Nuklir)</h3>
      <p>
        Buka terminal-mu di folder kosong (Misalkan XAMPP htdocs), dan ketik
        mantera:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`composer create-project laravel/laravel namaproyek-saya`}
      />

      <p>
        Tunggu dia mendownload jantung raksasa laravel yang puluhan MegaByte
        beratnya selama beberapa menit.
      </p>

      <h3>3. Menghidupkan Mesin Mesin Pembakaran</h3>
      <p>
        Lalu masuk ke dalam foldernya dan picu pemantik Api server artisan
        bawaan Laravel:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`cd namaproyek-saya
php artisan serve`}
      />

      <p>
        Tadaa!! Mesin terminal akan memunculkan tulisan{" "}
        <i>"Server running on [http://127.0.0.1:8000]"</i>. Buka alamat tersebut
        di Google Chrome dan kamu akan disambut halaman putih megah mendarat
        selamat datang bawaan Laravel 10/11 Merah Putih.
      </p>

      <InfoBox type="info" title="Artisan si Asisten Setia">
        Di Next.js kita serba ngetik file kosong secara capek manual (Membuat
        komponen dari 0).
        <br />
        <br />
        Keunggulan Laravel memiliki Robot Ajaib bernama{" "}
        <strong>"php artisan"</strong>.
        <br />
        <br />
        Mau bikin file baru untuk Controller? Ga usah main klik Kanan New
        File... Cukup ngetik di terminal{" "}
        <code>php artisan make:controller BarangGudang</code>. Ntar dicarikan
        Folder terbaiknya dimana sama si robot, diisikan juga kodingan template
        standarnya sampai penuh jadi sendiri di detik itu juga! Sangat enak dan
        manja!
      </InfoBox>
    </>
  );
}
