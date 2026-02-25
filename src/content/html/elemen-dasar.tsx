import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ElemenDasarHTML() {
  const headingCode = `<h1>Judul Utama (Heading 1)</h1>
<h2>Sub Judul (Heading 2)</h2>
<h3>Sub-sub Judul (Heading 3)</h3>`;

  const paraCode = `<p>Ini adalah sebuah paragraf biasa.</p>

<p>
  Teks ini <strong>dicetak tebal</strong> karena sangat penting.<br><br>
  Teks ini <i>dicetak miring</i> untuk penekanan.<br> 
  Dan teks ini <u>digarisbawahi</u>.
</p>`;

  const linkCode = `<!-- Link ke halaman web lain -->
<a href="https://google.com" target="_blank" style="color: blue; text-decoration: underline;">Buka Google</a>
<br><br>
<!-- Link yang terbuka di tab baru -->
<a href="https://wikipedia.org" target="_blank" style="color: blue; text-decoration: underline;">Buka Wikipedia di Tab Baru</a>`;

  const imgCode = `<img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop" alt="Foto Kucing Oren Sedang Tidur" width="300" style="border-radius: 12px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">`;

  const audioVideoCode = `<!-- Memasukkan Audio -->
<audio controls style="width: 100%; border-radius: 8px; margin-bottom: 16px;">
  <!-- Menggunakan audio placeholder karena file asli tidak ada di server -->
  <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
  Browser Anda tidak mendukung elemen audio.
</audio>

<!-- Memasukkan Video -->
<video width="100%" controls style="border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
  <!-- Menggunakan video placeholder gratis -->
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  Browser Anda tidak mendukung elemen video.
</video>`;

  return (
    <>
      <h1>Elemen Dasar dalam HTML</h1>
      <p>
        Setelah mengetahui struktur dasar halaman web, kita akan menyelami "batu
        bata" penyusunnya: tag dan elemen.
      </p>

      <h2>Tag HTML: Pembungkus Konten</h2>
      <p>
        Hampir semua elemen HTML terdiri dari tag pembuka, konten, dan tag
        penutup. Tag pembuka dibungkus tanpa garis miring, sedangkan tag penutup
        ditambahkan garis miring <code>/</code>.
      </p>

      <p>
        Namun, ada beberapa elemen "mandiri" (<i>self-closing tags</i>) yang
        tidak membutuhkan tag penutup karena tidak membungkus konten langsung,
        seperti <code>&lt;img&gt;</code> untuk gambar atau{" "}
        <code>&lt;br&gt;</code> untuk baris baru.
      </p>

      <h2>Heading (Judul)</h2>
      <p>
        HTML menyediakan 6 level heading, mulai dari <code>&lt;h1&gt;</code>{" "}
        hingga <code>&lt;h6&gt;</code>. Tag <code>&lt;h1&gt;</code> digunakan
        untuk judul paling utama (biasanya hanya ada satu di setiap halaman),
        sedangkan <code>&lt;h6&gt;</code> untuk sub-judul terkecil.
      </p>

      <InteractiveCodeEditor initialCode={headingCode} />

      <h2>Paragraf dan Pemformatan Teks</h2>
      <p>
        Untuk membuat paragraf biasa, gunakan tag <code>&lt;p&gt;</code>. Kamu
        juga bisa membuat teks menjadi <strong>tebal</strong>, <i>miring</i>,
        atau <mark>di-highlight</mark> menggunakan tag pemformatan:
      </p>

      <InteractiveCodeEditor initialCode={paraCode} />

      <InfoBox type="warning" title="Perbedaan Bold dan Strong">
        Terdapat tag <code>&lt;b&gt;</code> dan <code>&lt;strong&gt;</code> yang
        sama-sama menebalkan teks. Bedanya, <code>&lt;strong&gt;</code> membawa
        makna "penting" untuk screen reader (pembaca layar bagi tunanetra) dan
        SEO, sedangkan <code>&lt;b&gt;</code> sekadar visual. Gunakan{" "}
        <code>&lt;strong&gt;</code> untuk konten yang memang bermakna penting.
      </InfoBox>

      <h2>Membuat Tautan (Hyperlink)</h2>
      <p>
        Kekuatan super dari HTML adalah menghubungkan satu dokumen dengan
        dokumen lainnya di internet (itulah kenapa disebut HyperText). Kita
        menggunakan tag <code>&lt;a&gt;</code> (Anchor) untuk membuat link atau
        tautan. Atribut <code>href</code> digunakan untuk menentukan URL tujuan.
      </p>

      <InteractiveCodeEditor initialCode={linkCode} />

      <InfoBox type="tip" title="Atribut Tambahan">
        Atribut <code>target="_blank"</code> sangat berguna jika kamu tidak
        ingin pengunjung "meninggalkan" websitemu saat mengklik link eksternal.
        Namun, di dunia modern sering kali direkomendasikan menambahkan{" "}
        <code>rel="noopener noreferrer"</code> demi keamanan.
      </InfoBox>

      <h2>Memasukkan Gambar</h2>
      <p>
        Visual adalah bagian penting dari web. Gunakan tag{" "}
        <code>&lt;img&gt;</code> untuk menyisipkan gambar. Seperti yang dibahas
        sebelumnya, tag ini merupakan elemen mandiri. Ia membutuhkan dua atribut
        penting: <code>src</code> (sumber/lokasi gambar) dan <code>alt</code>{" "}
        (teks alternatif jika gambar gagal dimuat).
      </p>

      <InteractiveCodeEditor initialCode={imgCode} />

      <p>
        Selalu gunakan atribut <code>alt</code>. Ini tidak hanya berguna saat
        koneksi internet lambat sehingga gambar tidak muncul, tetapi juga sangat
        penting untuk aksesibilitas dan mesin pencari (SEO Image).
      </p>

      <h2 className="mt-12">Memasukkan Audio dan Video</h2>
      <p>
        HTML modern (HTML5) memungkinkan kita memasukkan file suara (seperti
        lagu <strong>Bernadya - Satu Bulan</strong>) dan video langsung ke dalam
        website tanpa menggunakan aplikasi tambahan pihak ketiga.
      </p>
      <ul>
        <li>
          <code>&lt;audio&gt;</code>: Untuk suara/musik. Pastikan menambahkan
          atribut <strong>controls</strong> agar muncul tombol play/pause.
        </li>
        <li>
          <code>&lt;video&gt;</code>: Untuk gambar bergerak/video. Format paling
          umum adalah MP4.
        </li>
      </ul>
      <p>
        <strong>
          Coba tekan tombol Play pada editor interaktif di bawah ini!
        </strong>{" "}
        Kamu juga bisa iseng mencoba menghapus kata "controls" pada kode di
        bawahnya untuk melihat apa yang terjadi.
      </p>

      <InteractiveCodeEditor initialCode={audioVideoCode} />
    </>
  );
}
