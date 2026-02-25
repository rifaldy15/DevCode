import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function HTML5API() {
  const mediaRawCode = `<!-- Pemutar Video -->
<video width="640" height="360" controls autoplay muted>
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  Maaf, browser Anda tidak mendukung tag video.
</video>

<hr style="margin: 20px 0; border: 0; border-top: 1px solid #ccc;">

<!-- Pemutar Audio -->
<audio controls>
  <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg">
  Maaf, browser Anda tidak mendukung tag audio.
</audio>`;

  const iframeRawCode = `<!-- Iframe Youtube API -->
<iframe 
  width="100%" 
  height="315" 
  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0" 
  title="YouTube video player" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
  allowfullscreen>
</iframe>`;

  return (
    <>
      <h1>Fitur Modern dan HTML5 API</h1>
      <p>
        HTML5 tidak hanya sekedar menyusun teks dan gambar. Rilis HTML5
        memperkenalkan fitur multimedia canggih serta Application Programming
        Interface (API) yang memungkinkan website berinteraksi dengan hardware
        layaknya aplikasi <i>native</i> (seperti akses kamera, geolokasi, dan
        kemampuan berjalan offline).
      </p>

      <h2>Audio dan Video</h2>
      <p>
        Dulu memutar video di web memerlukan plugin berat seperti Adobe Flash
        Player. Sekarang kita bisa melakukannya secara langsung melalui tag
        bawaan HTML5.
      </p>

      <InteractiveCodeEditor initialCode={mediaRawCode} />

      <p>
        Atribut <code>controls</code> akan memunculkan tombol play/pause dari
        browser bawaan.
      </p>

      <h2>Tag &lt;iframe&gt; (Menyisipkan Web di dalam Web)</h2>
      <p>
        Iframe kepanjangan dari <i>inline frame</i>. Fungsinya adalah
        menyisipkan halaman web lain ke dalam halaman web kita. Ini sangat
        sering digunakan untuk me-<i>embed</i> video YouTube, peta Google Maps,
        atau plugin komentar.
      </p>

      <InteractiveCodeEditor initialCode={iframeRawCode} />

      <InfoBox type="tip" title="Atribut Loading: Lazy">
        Jika kamu punya banyak gambar atau iframe, tambahkan atribut{" "}
        <code>loading="lazy"</code>. Ini akan membuat browser hanya mengunduh
        gambar/iframe tersebut saat pengunjung men-<i>scroll</i> ke arah
        elemennya. Website-mu akan load berkali-kali lipat lebih cepat!
      </InfoBox>

      <h2>Sekilas tentang HTML5 APIs</h2>
      <p>
        Meskipun elemen HTML-nya sangat sederhana, di belakang layar fitur-fitur
        ini membutuhkan JavaScript agar dapat berfungsi secara pintar. Beberapa
        contoh HTML5 API populer:
      </p>

      <ul>
        <li>
          <strong>Geolocation API:</strong> Meminta akses lokasi (GPS) pengguna
          untuk memberikan rekomendasi konten lokal.
        </li>
        <li>
          <strong>
            Canvas API (<code>&lt;canvas&gt;</code>):
          </strong>{" "}
          Area di mana JavaScript bisa "menggambar" grafis 2D dan 3D. Digunakan
          luas untuk membuat game browser.
        </li>
        <li>
          <strong>Web Storage (Local & Session):</strong> Menyimpan data
          pengguna langsung di browser mereka dalam jumlah besar, jauh lebih
          baik daripada Cookies tradisional.
        </li>
        <li>
          <strong>Drag and Drop:</strong> Fitur seret dan lepas komponen
          (seperti mengunggah file) secara interaktif.
        </li>
      </ul>

      <p>
        Kamu akan sering mengkombinasikan API ini dengan JavaScript di jenjang
        pembelajaran selanjutnya!
      </p>
    </>
  );
}
