import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function BladeTemplate() {
  return (
    <>
      <h1>Mastering Blade Template Engine (V)</h1>
      <p>
        Sudah saatnya kita memegang abjad huruf{" "}
        <strong>V (View/Tampilan)</strong> dari singkatan konsep{" "}
        <strong>MVC</strong> Laravel. View adalah kulit muka website-mu yang
        ditatap langsung oleh pengunjung di monitor mereka. Semua file
        tampilannya harus ditutup ujungnya dengan ekstensi unik khas yakni{" "}
        <code>.blade.php</code>, tempatnya disimpan suci di dalam folder{" "}
        <code>resources/views</code>.
      </p>

      <h2>Apa itu Blade? (JSX versi PHP)</h2>
      <p>
        Gaya kuno PHP menyangkut pautkan kode pemrograman ke dalam HTML begitu
        lusuh menyiksa lelah perih mata.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<!-- PHP JAMAN BATU DI TAHUN 2012 -->
<h1> <?php echo $judul; ?> </h1>

<?php if(count($daftarOrang) > 0) { ?>
   <p>Kami memiliki <?php echo count($daftarOrang); ?> staf aktif</p>
<?php } else { ?>
   <p>Tidak ada siapapun di kantor bangkrut ini</p>
<?php } ?>`}
      />

      <p>
        <strong>Laravel Blade</strong> mencukur habis kesemerawutan awut-awutan
        di atas dan mendaur ulang bahasa ini menjadi mesin kompilator canggih
        bersintaks "@"!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- PHP BERSIH PAKAI BLADE LARAVEL MODERN -->

<!-- 1. Mencetak variabel langsung ditelan kurung dua kumis! (Mirip React Curly Braces) -->
<h1> {{ $judul }} </h1>

<!-- 2. Directive Pengkondisian Logika pake Logo Keong At @ -->
@if(count($daftarOrang) > 0)
   <p>Kami memiliki {{ count($daftarOrang) }} staf aktif</p>
@else
   <p>Tidak ada siapapun di kantor bangkrut ini</p>
@endif`}
      />

      <InfoBox type="tip" title="Ganda Kumis = Anti Hacker (XSS)">
        Selain agar kodenya pendek <code>&#123;&#123; ... &#125;&#125;</code>,
        keajaiban kurung kurawal ganda Blade adalah dia otomatis MENSTERILKAN
        serangan <i>Cross-Site Scripting (XSS)</i>. Jika pengunjung iseng
        memasukkan kolom nama "Hacker" mereka form input dengan{" "}
        <code>&lt;script&gt;alert('virus')&lt;/script&gt;</code>, sistem Blade
        akan mencetaknya polos sebagai gambar huruf teks aman tanpa memicu
        script virus maling koin aktif.
      </InfoBox>

      <h2>Perulangan Pengulangan (Foreach Blade)</h2>
      <p>
        Me-render daftar list array paketan yang baru saja dibawa disodorkan
        oleh Bapak Controller.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- Menyodorkan baris demi berbaris nama staf dari Array $list_p -->
<ul>
  @foreach ($list_p as $orang)
      <li>
          Tuan {{ $orang['nama'] }} - Menjabat sebagai ({{ $orang['jabatan'] }})
      </li>
  @endforeach
</ul>`}
      />

      <h2>Pewarisan Layout (Extends & Yield Template Utama) 🌟</h2>
      <p>
        Sama persis seperti komponen pembungkus raksasa di Nextjs (
        <code>layout.tsx</code>). Blade memiliki trik pemisah Layout Induk
        Master yang mencegahmu mengkopas kerangka <code>&lt;head&gt;</code> ,{" "}
        <code>Nav Menu</code> dan <code>&lt;Footer Copyright&gt;</code> disetiap
        100 lembar file web mu.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- FILE MASTER (resources/views/tata_letak_utama.blade.php) -->
<html>
  <head> <title>Aplikasi Super Pegawaiku</title> </head>
  <body>
     <nav>Tombol Home - Tombol Login</nav>

     <!-- Ini Lubang Raksasa Tempat Halaman Spesifik dimasukkan Menyodok Nanti! -->
     <main>
        @yield('lubang_konten_isi')
     </main>

     <footer>&copy; Hak Cipta Kominfo</footer>
  </body>
</html>`}
      />

      <p>
        Sekarang rasakan nikmatnya kemalasan membuat Halaman Anaknya spesifik!
        Kamu cuma ngetik sedikit langsung terbungkus baju jubah utuh bapake
        Layoutnya!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- FILE ANAK SPESIFIK: Tentang Kami (resources/views/laman_tentang.blade.php) -->

<!-- 1. Melapor menyedot Ekstensi Baju Jubah Bapaknya yang dipusat Atas (Tarik File bernama tata_letak_utama) -->
@extends('tata_letak_utama')

<!-- 2. Suntik Tembakan Cairan Inject Daging Aslinya ke Lubang Bapaknya -->
@section('lubang_konten_isi')
    <h1>Halo Kami adalah Aplikasi Super Kuat!</h1>
    <p>Kami dibangun di atas pondasi batu marmer baja PHP 8 Blade.</p>
@endsection
`}
      />

      <p>
        Sungguh struktur keindahan kolaborasi hierarki Templating Mesin yang
        sempurna untuk Proyek Skala Menengah.
      </p>
    </>
  );
}
