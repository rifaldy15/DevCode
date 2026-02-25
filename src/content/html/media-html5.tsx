import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function HTML5Media() {
  const audioVideoCode = `<!-- Memasukkan Audio Sederhana -->
<audio controls style="width: 100%; border-radius: 8px; margin-bottom: 20px;">
  <!-- Source adalah lokasi file MP3 internet atau lokal -->
  <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
  Browser Anda tidak mendukung elemen audio.
</audio>

<hr style="border:1px solid #e2e8f0; margin: 20px 0;"/>

<!-- Memasukkan Video -->
<!-- Atribut 'muted' dan 'autoplay' sering dikombinasikan untuk video background hero section -->
<video width="100%" controls poster="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop" style="border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  Kata sandi gagal dimuat karena peramban Anda sangat jadul.
</video>`;

  const iframeCode = `<!-- Memasukkan Video YouTube via Iframe -->
<iframe 
  width="100%" 
  height="315" 
  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0" 
  title="YouTube video player" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
  allowfullscreen
  style="border-radius: 12px; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);">
</iframe>`;

  return (
    <>
      <h1>Bab 5: Media HTML5 (Audio, Video, & Iframe)</h1>
      <p>
        Website modern tidak lagi sekadar teks statis. Mereka penuh dengan
        interaksi audiovisual. Berterima kasihlah pada era{" "}
        <strong>HTML5</strong>, kini kamu tidak perlu menginstall plugin ribet
        (seperti Adobe Flash zaman dulu) untuk memutar lagu atau menonton
        cuplikan video di internet.
      </p>

      <h2>
        1. Elemen Audio (<code>&lt;audio&gt;</code>)
      </h2>
      <p>
        Elemen <code>&lt;audio&gt;</code> digunakan untuk menyisipkan konten
        suara (seperti musik, podcast, atau efek <i>click</i>).
      </p>
      <ul>
        <li>
          <code>controls</code>: Memunculkan antarmuka bawaan browser (tombol
          Play, Pause, dan Volume).
        </li>
        <li>
          <code>autoplay</code>: Memutar suara secara otomatis (Catatan:
          Kebanyakan browser memblokir ini jika user belum klik apapun di
          halaman).
        </li>
        <li>
          <code>loop</code>: Mengulangi lagu terus-menerus tanpa henti.
        </li>
      </ul>

      <h2>
        2. Elemen Video (<code>&lt;video&gt;</code>)
      </h2>
      <p>
        Bekerja sangat persis dengan audio. Atribut spesifik tambahannya yang
        sangat berguna adalah <code>poster</code>, yakni menampilkan gambar
        "Thumbnail" pengganti sementara sebelum pengunjung menekan tombol putar.
      </p>

      <InteractiveCodeEditor initialCode={audioVideoCode} />

      <InfoBox type="info" title="Keamanan Autoplay">
        Jika kamu berencana membuat video yang otomatis berputar saat website
        dibuka (misal untuk video estetik di halaman depan), pastikan
        menambahkan dua atribut ini bersamaan: <code>autoplay muted</code>.
        Browser modern melarang kerask-keras video bersuara (tanpa mute) memutar
        dirinya sendiri yang mana dapat mengagetkan atau merasa terganggu bagi
        si pengunjung.
      </InfoBox>

      <h2>3. Iframe (Jendela Menembus Dimensi Lain)</h2>
      <p>
        <code>&lt;iframe&gt;</code> adalah elemen sakti yang memungkinkanmu
        menempelkan <b>halaman website orang lain</b> berdiri mandiri di dalam
        website buatanmu!
      </p>
      <p>Penggunaan paling umum iframe di perusahaan nyata saat ini adalah:</p>
      <ul>
        <li>Menyisipkan (Embed) Video Player YouTube murni.</li>
        <li>Menyisipkan Playlist Spotify.</li>
        <li>Menempelkan Google Maps penanda lokasi kantor Toko Fisik.</li>
      </ul>

      <InteractiveCodeEditor initialCode={iframeCode} />

      <InfoBox type="warning" title="Keamanan menggunakan Iframe">
        Membuka jendela asing di dalam halamanmu bisa memancing resiko
        pembobolan data <i>(Clickjacking)</i>. Gunakanlah atribut{" "}
        <code>sandbox="allow-scripts"</code> jika kamu memasukkan widget dari
        sumber misterius agar tidak mengambil alih kode Javascript aslimu. Untuk
        layanan raksasa seperti Apple Music atau Youtube biasa cukup abaikan dan
        *Copy Paste* kode Embed resmi yang telah mereka susun.
      </InfoBox>
    </>
  );
}
