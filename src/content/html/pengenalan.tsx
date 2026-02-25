import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function PengenalanHTML() {
  const basicHtmlCode = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Halaman Pertamaku</title>
</head>
<body style="font-family: sans-serif; text-align: center; margin-top: 2rem;">
    <h1 style="color: #f96302;">Hello World!</h1>
    <p>Ini adalah halaman web pertamaku.</p>
</body>
</html>`;

  return (
    <>
      <h1>Apa itu HTML?</h1>
      <p>
        <strong>HTML (HyperText Markup Language)</strong> adalah bahasa markup
        standar yang digunakan untuk membuat dan menyusun struktur halaman web.
        Bayangkan HTML sebagai kerangka tulang dari sebuah situs web. Berbeda
        dengan bahasa pemrograman seperti JavaScript atau Python yang memiliki
        "logika" (seperti perulangan atau pengkondisian), HTML hanya berfungsi
        untuk "memberi label" pada konten sehingga browser tahu cara
        menampilkannya.
      </p>

      <h2>Sejarah Singkat HTML</h2>
      <p>
        HTML pertama kali diciptakan oleh <strong>Tim Berners-Lee</strong> pada
        tahun 1991. Seiring berjalannya waktu, HTML terus berevolusi untuk
        memenuhi kebutuhan web yang semakin kompleks.
      </p>
      <ul>
        <li>
          <strong>HTML 1.0 hingga 4.0:</strong> Era awal web yang dominan teks
          dan gambar statis.
        </li>
        <li>
          <strong>XHTML:</strong> Versi HTML yang sangat ketat terhadap aturan
          markup.
        </li>
        <li>
          <strong>HTML5 (2014 - Sekarang):</strong> Versi modern yang mendukung
          multimedia bawaan (seperti <code>&lt;video&gt;</code> dan{" "}
          <code>&lt;audio&gt;</code>), grafis interaktif (Canvas), serta fitur
          semantik yang lebih baik untuk mesin pencari (SEO) dan aksesibilitas.
        </li>
      </ul>

      <h2>Struktur Dasar Dokumen HTML</h2>
      <p>
        Setiap halaman web HTML harus mengikuti struktur dasar tertentu agar
        dapat dibaca dengan benar oleh <i>browser</i> seperti Chrome, Firefox,
        atau Safari. Berikut adalah anatomi dasar dokumen HTML5:
      </p>

      <InteractiveCodeEditor initialCode={basicHtmlCode} />

      <h3>Penjelasan Struktur:</h3>
      <ul>
        <li>
          <code>&lt;!DOCTYPE html&gt;</code>: Memberitahu browser bahwa dokumen
          ini menggunakan HTML5. Aturan ini sangat penting dan selalu diletakkan
          paling atas.
        </li>
        <li>
          <code>&lt;html lang="id"&gt;</code>: Elemen akar (root) dari seluruh
          dokumen HTML. Atribut <code>lang="id"</code> menandakan konten
          berbahasa Indonesia.
        </li>
        <li>
          <code>&lt;head&gt;</code>: Menyimpan "meta-informasi" tentang halaman
          web yang tidak akan terlihat langsung di layar. Di sini kita menaruh
          konfigurasi, judul, link ke file CSS, dan script.
        </li>
        <li>
          <code>&lt;meta charset="UTF-8"&gt;</code>: Memastikan browser
          mengenali hampir semua karakter, teks, dan simbol (termasuk emoji 👋)
          di seluruh dunia.
        </li>
        <li>
          <code>&lt;title&gt;</code>: Menentukan judul tab browser dan nama
          halaman saat disimpan di bookmark.
        </li>
        <li>
          <code>&lt;body&gt;</code>: Wadah untuk isi <strong>utama</strong>{" "}
          konten yang akan dilihat oleh pengunjung website (teks, gambar,
          tombol, dll).
        </li>
      </ul>

      <InfoBox type="info" title="Tools yang Dibutuhkan">
        Untuk mulai coding HTML, Anda hanya butuh dua hal:
        <strong>Web Browser</strong> (seperti Google Chrome atau Microsoft Edge)
        untuk melihat hasilnya, dan
        <strong>Text Editor</strong> (kami sangat merekomendasikan{" "}
        <strong>Visual Studio Code</strong>) untuk menulis kodenya.
      </InfoBox>

      <h2>Latihan: "Hello World" Pertamamu</h2>
      <p>Sekarang saatnya praktik! Mari kita buat file HTML pertamamu.</p>
      <ol>
        <li>
          Buka aplikasi <strong>Visual Studio Code</strong>.
        </li>
        <li>
          Buat folder baru di komputermu (misalnya: <code>belajar-html</code>),
          lalu buka folder tersebut di VS Code.
        </li>
        <li>
          Buat file baru bernama <code>index.html</code>.
        </li>
        <li>
          Ketikkan tanda seru <code>!</code> lalu tekan <strong>Tab</strong>{" "}
          atau <strong>Enter</strong>. VS Code akan secara otomatis meng-
          <i>generate</i> struktur dasar HTML untukmu (berkat ekstensi Emmet
          bawaan).
        </li>
        <li>
          Ubah konten di dalam tag <code>&lt;body&gt;</code> menjadi seperti
          contoh "Hello World" di atas.
        </li>
        <li>Simpan file (Ctrl+S atau Cmd+S).</li>
        <li>
          Buka file <code>index.html</code> tersebut dengan cara{" "}
          <i>double-click</i> dari komputermu, atau <i>drag-and-drop</i> file
          tersebut ke dalam browser.
        </li>
      </ol>

      <InfoBox type="tip" title="Pro Tip: Live Server">
        Menyimpan file lalu me-<i>refresh</i> browser secara manual bisa jadi
        merepotkan. Pasang ekstensi <strong>Live Server</strong> di VS Code.
        Dengan begitu, setiap kali kamu menekan save (Ctrl+S), halaman di
        browser akan otomatis berubah seketika!
      </InfoBox>
    </>
  );
}
