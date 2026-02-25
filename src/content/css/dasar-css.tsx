import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function DasarCSS() {
  const inlineCode = `<h1 style="color: blue; text-align: center;">Judul Biru di Tengah</h1>`;

  const internalCode = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background-color: linen; }
    h1 { color: maroon; text-align: center; }
  </style>
</head>
<body>
  <h1>Ini Internal CSS</h1>
</body>
</html>`;

  const externalCode = `<!DOCTYPE html>
<html>
<head>
  <!-- Menghubungkan ke file CSS eksternal -->
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>External CSS</h1>
</body>
</html>`;

  const syntaxCode = `h1 {
  color: blue; /* Property: Value */
  font-size: 24px;
}`;

  const syntaxContext = `<h1>Saya adalah Heading 1</h1>
<p>Saya tidak terpengaruh oleh CSS di atas</p>`;

  const bgCode = `body {
  background-color: #f4f4f4; /* Menggunakan kode warna Hexadecimal */
  color: rgb(50, 50, 50);    /* Menggunakan nilai RGB */
}

.box {
  background-image: url("https://www.transparenttextures.com/patterns/cubes.png");
  background-color: #f96302;
  color: white;
  padding: 40px;
  text-align: center;
  border-radius: 8px;
  font-weight: bold;
}`;

  const bgContext = `<div class="box">
  Kotak ini diberi latar belakang pola dan warna hex!
</div>
<p style="margin-top: 10px;">Teks ini menggunakan warna rgb(50,50,50).</p>`;

  return (
    <>
      <h1>Dasar-Dasar CSS</h1>
      <p>
        Jika HTML adalah kerangka dari sebuah rumah, maka{" "}
        <strong>CSS (Cascading Style Sheets)</strong> adalah cat, dekorasi,
        perabotan, dan tata letak rumah tersebut. CSS digunakan untuk mendesain
        halaman web agar terlihat menarik dan profesional.
      </p>

      <h2>Cara Menambahkan CSS ke HTML</h2>
      <p>Ada tiga cara utama untuk menghubungkan CSS ke dokumen HTML Anda:</p>

      <h3>1. Inline CSS</h3>
      <p>
        Menulis gaya langsung di dalam tag HTML menggunakan atribut{" "}
        <code>style</code>. Cara ini tidak disarankan untuk proyek besar karena
        sulit dikelola.
      </p>
      <InteractiveCodeEditor initialCode={inlineCode} />

      <h3>2. Internal CSS</h3>
      <p>
        Menulis aturan CSS di dalam tag <code>&lt;style&gt;</code> yang
        diletakkan pada bagian <code>&lt;head&gt;</code> HTML. Berguna untuk
        website satu halaman (single-page landing).
      </p>
      <InteractiveCodeEditor initialCode={internalCode} />

      <h3>3. External CSS (Paling Direkomendasikan)</h3>
      <p>
        Membuat file terpisah dengan ekstensi <code>.css</code> (contoh:{" "}
        <code>style.css</code>) dan menautkannya ke HTML menggunakan tag{" "}
        <code>&lt;link&gt;</code> di dalam <code>&lt;head&gt;</code>.
      </p>
      <InteractiveCodeEditor initialCode={externalCode} hidePreview={true} />
      <p>
        <em>
          (Preview dimatikan karena mensimulasikan file eksternal membutuhkan
          pengaturan server khusus)
        </em>
      </p>

      <h2>Sintaks Dasar CSS</h2>
      <p>
        Sebuah aturan CSS terdiri dari <strong>Selector</strong> dan{" "}
        <strong>Declaration Block</strong>.
      </p>

      <InteractiveCodeEditor
        initialCode={syntaxCode}
        language="css"
        htmlContext={syntaxContext}
      />

      <ul>
        <li>
          <strong>
            Selector (<code>h1</code>):
          </strong>{" "}
          Menentukan elemen HTML mana yang ingin diubah gayanya.
        </li>
        <li>
          <strong>
            Property (<code>color</code>):
          </strong>{" "}
          Aspek visual yang ingin diubah (misalnya warna, ukuran, margin).
        </li>
        <li>
          <strong>
            Value (<code>blue</code>):
          </strong>{" "}
          Nilai dari properti tersebut.
        </li>
      </ul>

      <h2>CSS Selectors yang Umum</h2>
      <p>
        Bagaimana cara kita menargetkan elemen tertentu tanpa mengubah elemen
        lainnya? Kita menggunakan selector spesifik.
      </p>

      <ul>
        <li>
          <strong>Element Selector:</strong> Menargetkan berdasarkan tag HTML.
          (Contoh: <code>p &#123; color: red; &#125;</code>)
        </li>
        <li>
          <strong>
            Class Selector (menggunakan titik <code>.</code>):
          </strong>{" "}
          Menargetkan elemen yang memiliki atribut class tertentu. Sering
          dipakai karena bisa digunakan berulang kali. (Contoh:{" "}
          <code>.tombol-merah &#123; background: red; &#125;</code>)
        </li>
        <li>
          <strong>
            ID Selector (menggunakan tagar <code>#</code>):
          </strong>{" "}
          Menargetkan satu elemen unik dengan id tertentu. Hanya boleh digunakan
          satu kali per halaman. (Contoh:{" "}
          <code>#header-utama &#123; margin-top: 50px; &#125;</code>)
        </li>
      </ul>

      <InfoBox type="warning" title="Kekuatan Cascading">
        Kata "Cascading" pada CSS berarti urutan dan spesifisitas sangat
        penting. Jika kamu menulis dua aturan yang bertentangan untuk elemen
        yang sama, CSS yang ditulis paling bawah (atau yang selector-nya paling
        spesifik seperti ID) yang akan menang dan diterapkan oleh browser.
      </InfoBox>

      <h2>Warna dan Latar Belakang (Background)</h2>
      <p>
        Dalam CSS, kamu bisa mengatur warna teks menggunakan properti{" "}
        <code>color</code> dan warna latar belakang menggunakan{" "}
        <code>background-color</code>.
      </p>

      <InteractiveCodeEditor
        initialCode={bgCode}
        language="css"
        htmlContext={bgContext}
      />

      <p>
        Format warna yang sering digunakan adalah Keyword (<code>red</code>),
        Hex (<code>#FF0000</code>), RGB (<code>rgb(255, 0, 0)</code>), dan HSL.
      </p>
    </>
  );
}
