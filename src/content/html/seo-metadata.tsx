import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function SEOMetadata() {
  const headCode = `<!DOCTYPE html>
<html lang="id">
<head>
    <!-- 1. Mengharamkan Karakter Aneh Berantakan -->
    <meta charset="UTF-8">
    
    <!-- 2. Meta Responsif Layar HP (Wajib Ada!) -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- 3. Judul Biru Tebal di Hasil Pencarian Mbah Google -->
    <title>Jual Sepatu Roda Murah | Toko Budi Sport</title>
    
    <!-- 4. Deskripsi Abu-abu panjang di bawah Judul Pencarian Google -->
    <meta name="description" content="Temukan sepatu roda kualitas terbaik dengan harga miring di Toko Budi Sport Jakarta. Diskon hingga 50% khusus hari ini!">
    
    <!-- 5. Siapa Penulis Aslinya? -->
    <meta name="author" content="Budi Setiawan">
    
    <!-- TAG KHUSUS SOSIAL MEDIA (Open Graph untuk FB & WA, Twitter Cards untuk X) -->
    <!-- Jika link web kamu di-paste ke chat WA, gambar dan judul ini yang akan muncul! -->
    <meta property="og:title" content="Promo Gila Sepatu Roda Budi Sport">
    <meta property="og:description" content="Diskon 50% sepatumu sekarang juga. Cek katalognya!">
    <meta property="og:image" content="https://tokobudi.com/promo-sepatu.jpg">
    <meta property="og:url" content="https://tokobudi.com/promo">
    <meta name="twitter:card" content="summary_large_image">
</head>
<body>
    <h1>Toko Budi Sport</h1>
    <p>Selamat datang di beranda kami!</p>
</body>
</html>`;

  return (
    <>
      <h1>Bab 7: SEO Khusus Pemula & Metadata Web</h1>
      <p>
        Pernahkah kamu mengirim sebuah <i>link web</i> (tautan domain) ke dalam
        obrolan grup WhatsApp, lalu keajaiban terjadi! Tiba-tiba secara otomatis
        muncul "Kartu Bayangan" berisi kotak gambar sampul (Thumbnail) webnya,
        teks judul tebal webnya, dan deksripsi mini ringkasan artikelnya?
      </p>
      <p>
        Bagaimana robot WhatsApp dan Mesin Pencari{" "}
        <strong>Google (SEO - Search Engine Optimization)</strong> bisa membaca
        informasi web itu padahal halamannya belum dibuka sama sekali?
        Jawabannya adalah Ilmu Sihir bernama{" "}
        <strong>
          Tag Metadata <code>&lt;head&gt;</code>
        </strong>
        !
      </p>

      <h2>Anatomi Kepada Sebuah Web (Head)</h2>
      <p>
        Bagian <code>&lt;head&gt;</code> HTML adalah otak tak kasat mata dari
        sebuah web. Isinya dibaca murni oleh Mesin (Robot Peramban),{" "}
        <strong>tidak pernah</strong> dijabarkan ke layar putih untuk manusia.
        Kumpulan kode di dalamnya bernama Meta Tags.
      </p>

      <InteractiveCodeEditor initialCode={headCode} hidePreview={true} />

      <h2>Pilar Penting dari Title dan Description</h2>
      <p>
        Panjang karakter maksimal <code>&lt;title&gt;</code> yang dianjurkan
        pakar Ahli SEO dunia adalah antara <strong>50 - 60 huruf</strong>.
        Sementara untuk dekskripsinya{" "}
        <code>&lt;meta name="description"&gt;</code> paling ideal dipatok batas
        maksimal tidak melebihi <strong>155 - 160 karakter</strong> agar tidak
        terpotong tulisan titik-titik (Truncated) oleh mesin pencarian Google.
      </p>

      <InfoBox type="info" title="Hati-hati Praktek Keyword Stuffing">
        Di rentang tahun 2005-2010, programmer curang suka menjejali meta
        description dengan pengulangan kata ("Sepatu murah, beli sepatu, sepatu
        Jakarta, sepatu sport, diskon sepatu"). Bila web sekarang kodingan
        kalian pakai cara kuno seperti itu,{" "}
        <strong>
          Sistem Robot AI Google akan mem-Banned domain (Hukuman Penalty Hitam)
        </strong>{" "}
        dari hasil pencarian karena dianggap Spam murahan!
      </InfoBox>

      <h2>Manfaat Menguasai Open Graph (OG)</h2>
      <p>
        Metadata bersawalan <code>og:</code> yang kamu tebar di kode atas
        diciptakan oleh perusahaan Facebook, yang lalu disepakati jutaan
        perusahaan lain (seperti WhatsApp, Line, LinkedIn) untuk distandarisasi
        secara industri.
      </p>
      <p>
        Pastikan Gambar Thumbnail Thumbnail pada link yang disebar (Atribut{" "}
        <code>og:image</code>), menembak langsung URL mutlak sebuah JPG/PNG
        resolusi tinggi dengan minimum bentangan 1200 x 630 piksel. Ini rahasia
        terbesar mengapa link buatan Website Kantoran / Profesional tampak
        sangat megah dipamerkan di media sosial ketimbang link jualan gratisan
        pada umumnya.
      </p>
    </>
  );
}
