import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function Aksesibilitas() {
  const formA11yCode = `<!-- ❌ CARA BURUK (Label hilang & buta warna sulit menebak) -->
<div style="margin-bottom: 30px;">
  <input type="text" placeholder="Masukkan Nomor HP Anda">
  <button style="background: green; color: white;">✔</button>
</div>

<!-- ✅ CARA STANDAR AKSESIBILITAS YANG BENAR -->
<div style="margin-bottom: 10px;">
  <!-- Mengaitkan id input dengan label via property 'for' -->
  <label for="no_hp" style="display:block; font-weight: bold;">
    Nomor Handphone yang Aktif:
  </label>
  <input 
    type="tel" 
    id="no_hp" 
    placeholder="Contoh: 0812345678" 
    aria-required="true" 
    style="padding: 8px; width: 200px;">
    
  <button 
    aria-label="Kirim Formulir Pendaftaran Handphone"
    style="background: #2563eb; color: white; padding: 9px; cursor: pointer;">
    Submit
  </button>
</div>`;

  const ariaCode = `<!-- Menu Dropdown Buatan Sendiri (Custom) -->

<button 
  aria-expanded="false" 
  aria-controls="menu-dropdown-id"
  aria-haspopup="true"
  style="padding: 10px 20px; font-weight: bold; cursor: pointer;">
  Buka Pengaturan Menu
</button>

<ul id="menu-dropdown-id" style="display: none;" aria-hidden="true">
  <li>Profil</li>
  <li>Keamanan</li>
  <li>Log Out</li>
</ul>

<!-- Penjelasan Pekerja Layar Tuna Netra (Screen Reader):
  > "Sistem menemukan tombol BUKA PENGATURAN MENU. 
  > Saat ini statusnya sedang TERTUTUP (aria-expanded false). 
  > Jika ditekan akan MEMBUKA POPUP (aria-haspopup true)."
-->`;

  return (
    <>
      <h1>Bab 6: Prinsip Aksesibilitas (A11y) Web</h1>
      <p>
        Banyak programmer pemula hanya fokus membuat website yang indah di mata
        "orang normal". Namun, perusahaan besar raksasa internasional memiliki{" "}
        <i>Standar Inklusi</i> ketat:
        <strong>
          Bagaimana agar website e-commerce milik kita bisa dibelanjai (dipakai)
          secara mandiri oleh saudara kita penyandang tunanetra (buta), buta
          warna, maupun tremor?
        </strong>
      </p>
      <p>
        Itulah yang melandasi pergerakan <strong>Web Accessibility</strong>{" "}
        (Sering disingkat numerik manjadi <code>A11y</code>).
      </p>

      <h2>1. Etika Dasar: Penggunaan Semantic & Media</h2>
      <p>
        Sebenarnya jika kamu sudah mengikuti tata aturan "Semantic HTML" dengan
        patuh, websitemu sudah 70% lulus A11y secara alamiah tanpa menambahkan
        atribut mistik apapun!
      </p>
      <ul>
        <li>
          <strong>Teks Alt Gambar:</strong> Jangan tinggalkan atribut{" "}
          <code>alt=""</code> di gambar menjadi kosong. Suara robot Google
          (Screen Reader VoiceOver) akan membacakan teks ini untuk ditafsirkan
          ke pengguna tunanetra.
        </li>
        <li>
          <strong>Warna Kontras:</strong> Pastikan warna teks sangat kontras
          dengan <i>background</i>-nya agar penderita mata minus dan katarak
          bisa membaca tanpa perlu menyipitkan mata.
        </li>
      </ul>

      <h2>2. Jebakan "Div" Button dan Label Input</h2>
      <p>
        Kesalahan terbesar programmer zaman *Now* adalah menyulap sekedar Kotak
        kosong div <code>&lt;div class="tombol"&gt;Klik Saya&lt;/div&gt;</code>{" "}
        untuk bertindak menjadi tombol asil klik pendaftaran karena mereka
        merasa bentuknya keren bisa dimodif sana sini.
      </p>
      <p>
        Padahal, elemen kotak murni tidak akan pernah bisa{" "}
        <strong>"Tertangkap Navigasi Tombol Tab Keyboard"</strong>. Orang dengan
        gangguan saraf/tremor yang tidak bisa memegang tetikus (Mouse), murni
        hanya menekan layar navigasi manual memakai tombol *Tab* & *Space* di
        keyboard komputernya.
      </p>

      <InteractiveCodeEditor initialCode={formA11yCode} />

      <h2>
        3. Berkenalan dengan Senjata ARIA (Accessible Rich Internet
        Applications)
      </h2>
      <p>
        Adakalanya kamu dituntut majikan membuat elemen "Kustomisasi" tingkat
        dewa yang diluar spesifikasi HTML klasik (Misal: Akordion geser,
        Drag-and-Drop, Loading Spinner mutar yang tak ada di HTML Asli).
      </p>
      <p>
        Disinilah jubah atribut <code>aria-*</code> hadir sebagai penyambung
        lidah rahasia yang ditempel di HTML agar ditafsirkan oleh Alat Pembaca
        Mesin milik disabilitas.
      </p>

      <InteractiveCodeEditor initialCode={ariaCode} />

      <InfoBox type="warning" title="Hukum 1 Aksesibilitas: Jangan Pakai ARIA">
        Kutipan asli The First Rule of ARIA: *"Jika kamu bisa menggunakan elemen
        standar asli bawaan HTML yang fungsinya sudah sama persis dengan
        kemauanmu (Misal pakai tag <code>&lt;nav&gt;</code> alih-alih{" "}
        <code>&lt;div role="navigation"&gt;</code>),{" "}
        <strong>
          maka gunakanlah tag asli HTML tersebut ketimbang memperban kodingan
          pakai ARIA!
        </strong>
        "*
      </InfoBox>
    </>
  );
}
