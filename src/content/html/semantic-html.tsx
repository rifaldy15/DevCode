import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function SemanticHTML() {
  const semanticCode = `<body style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
  <header style="background-color: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border: 1px solid #e2e8f0;">
    <h1 style="margin: 0; color: #f96302; font-size: 1.5rem;">Blog Perjalananku</h1>
    <nav style="margin-top: 0.5rem;">
      <ul style="list-style: none; padding: 0; display: flex; gap: 1.5rem; margin: 0;">
        <li><a href="#" style="color: #475569; text-decoration: none; font-weight: bold; font-size: 0.9rem;">Beranda</a></li>
        <li><a href="#" style="color: #475569; text-decoration: none; font-weight: bold; font-size: 0.9rem;">Destinasi</a></li>
      </ul>
    </nav>
  </header>

  <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
    <main style="flex: 1; min-width: 250px;">
      <article style="background-color: white; padding: 1.25rem; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
        <header>
          <h2 style="margin-top: 0; color: #1e293b; font-size: 1.25rem;">Perjalanan ke Gunung Bromo</h2>
          <p style="color: #64748b; font-size: 0.75rem; margin-top: -0.5rem;">Dipublikasi pada 12 Agustus 2023</p>
        </header>
        <p style="color: #334155; line-height: 1.6; font-size: 0.9rem;">Gunung Bromo sangat indah di pagi hari. Saya berangkat jam 3 pagi untuk melihat matahari terbit...</p>
      </article>
    </main>

    <aside style="width: 200px; background-color: #f1f5f9; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0; height: fit-content;">
      <h3 style="margin-top: 0; color: #1e293b; font-size: 0.9rem;">Baca Juga</h3>
      <ul style="padding-left: 1.25rem; color: #f96302; margin-bottom: 0; font-size: 0.875rem;">
        <li><a href="#" style="color: #f96302; text-decoration: none;">Pendakian Rinjani</a></li>
        <li style="margin-top: 0.5rem;"><a href="#" style="color: #f96302; text-decoration: none;">Eksplorasi Sumba</a></li>
      </ul>
    </aside>
  </div>

  <footer style="margin-top: 1.5rem; text-align: center; color: #94a3b8; font-size: 0.75rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
    <p style="margin: 0;">&copy; 2023 Blog Perjalananku. Built with Semantic HTML.</p>
  </footer>
</body>`;

  return (
    <>
      <h1>Semantic HTML: Kode yang Bermakna</h1>
      <p>
        Di awal-awal sejarah web, developer sering membungkus segala sesuatu
        menggunakan elemen penyusun generik, yaitu <code>&lt;div&gt;</code> dan{" "}
        <code>&lt;span&gt;</code>. Ratusan baris kode yang isinya hanya tumpukan{" "}
        <i>div</i> dikenal dengan istilah <strong>"Div Soup"</strong>.
      </p>
      <p>
        Hal ini buruk karena mesin pembaca layar (untuk orang buta) dan Search
        Engine (seperti Google Bot) tidak tahu bagian mana yang merupakan menu
        navigasi, judul artikel, kolom pinggir, atau catatan kaki.
      </p>

      <h2>Apa itu HTML Semantik?</h2>
      <p>
        HTML Semantik adalah elemen HTML yang namanya dengan jelas
        mendeskripsikan <strong>maknanya</strong> kepada browser dan developer.
        Semantik membuat kodingan lebih mudah dibaca dan meningkatkan SEO
        (Search Engine Optimization).
      </p>

      <h3>Elemen Struktural HTML5</h3>
      <p>
        Untuk menggantikan penggunaan <code>&lt;div id="header"&gt;</code>,{" "}
        <code>&lt;div class="footer"&gt;</code>, HTML5 memperkenalkan beberapa
        elemen semantik baru:
      </p>

      <ul>
        <li>
          <code>&lt;header&gt;</code>: Bagian kepala (header) dari halaman web
          atau artikel. Biasanya berisi logo dan navigasi utama.
        </li>
        <li>
          <code>&lt;nav&gt;</code>: Spesifik untuk area navigasi atau daftar
          link utama.
        </li>
        <li>
          <code>&lt;main&gt;</code>: Konten utama dari halaman tersebut. Hanya
          boleh ada satu <code>main</code> di setiap halaman.
        </li>
        <li>
          <code>&lt;article&gt;</code>: Konten yang bisa berdiri sendiri
          (independen), seperti postingan blog, berita, atau komentar pengguna.
        </li>
        <li>
          <code>&lt;section&gt;</code>: Untuk mengelompokkan konten yang
          memiliki tema yang sama. Biasa digunakan di dalam <code>main</code>.
        </li>
        <li>
          <code>&lt;aside&gt;</code>: Konten yang diletakkan "di samping"
          (seperti sidebar). Bisa berupa menu samping, iklan, atau link terkait.
        </li>
        <li>
          <code>&lt;footer&gt;</code>: Catatan kaki dari halaman atau section,
          biasanya berisi hak cipta, informasi kontak, dan tautan sosial media.
        </li>
      </ul>

      <h2>Contoh Struktur Dokumen Semantik</h2>

      <InteractiveCodeEditor initialCode={semanticCode} />

      <InfoBox type="info" title="Keuntungan Semantic HTML">
        Selain SEO, kode semantik membuat kolaborasi tim lebih mudah karena kode
        bersifat <i>self-documenting</i> (bisa menjelaskan dirinya sendiri).
        Struktur halaman juga ter-render lebih baik di berbagai perangkat
        non-desktop (seperti Apple Watch atau mode reader di browser).
      </InfoBox>
    </>
  );
}
