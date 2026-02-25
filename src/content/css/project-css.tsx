import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ProjectCSS() {
  const cssProjectCode = `/* [TANTANGAN FINAL CSS] Desain Landing Page Responsif */

/* 1. RESET DEFAULT BROWSER DAN TYPOGRAPHY */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

/* 2. HEADER FLEXBOX (Navigasi Sejajar) */
header {
  background-color: #ffffff;
  padding: 1rem 5%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  /* TODO: Buat elemen anak H1 dan ul.nav-links letaknya merenggang berjauhan! */
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: 800;
  color: #2563eb;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
}

.nav-links a {
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #2563eb;
}

/* 3. HERO SECTION (Tengah Terpusat Sepenuh Layar) */
.hero {
  min-height: 80vh;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #1e3a8a;
  max-width: 800px;
}

.hero p {
  font-size: 1.2rem;
  color: #475569;
  max-width: 600px;
  margin-bottom: 2rem;
}

.btn-primary {
  padding: 12px 24px;
  background-color: #2563eb;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
  display: inline-block;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.4);
}

.btn-primary:hover {
  background-color: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.5);
}

/* 4. FITUR KAMI (Grid Column Layout 3 Kolom) */
.features {
  padding: 5rem 5%;
  text-align: center;
}

.features-title {
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #1e293b;
}

.grid-container {
  /* TODO: Aktifkan CSS Grid di sini agar 3 kotak di bawah berjejer rapi 3 Kolom! */
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  transition: transform 0.3s;
  border: 1px solid #e2e8f0;
}

.card:hover {
  transform: translateY(-5px);
}

.card-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #0f172a;
}

/* 5. FOOTER */
footer {
  background-color: #0f172a;
  color: #94a3b8;
  text-align: center;
  padding: 2rem;
}

/* =========================================
   6. RESPONSIVE DESIGN (MEDIA QUERIES) 
   ========================================= */

/* Jika diakses lewat Tablet atau Smartphone (Lebar Mungil) */
@media screen and (max-width: 768px) {
  /* Tumpuk menu Navigasi ke bawah */
  header {
    flex-direction: column;
    gap: 15px;
  }
  
  .hero h1 { font-size: 2rem; }
  
  /* TODO: Jadikan card Grid numpuk 1 kolom di HP ke bawah berderet! */
  .grid-container {
    grid-template-columns: 1fr;
  }
}`;

  const htmlContext = `<!-- Struktur HTML Tidak Perlu Kamu Ubah. Fokus Styling CSS Saja -->
<header>
  <div class="logo">EduTech.</div>
  <ul class="nav-links">
    <li><a href="#">Beranda</a></li>
    <li><a href="#">Fitur</a></li>
    <li><a href="#">Harga</a></li>
    <li><a href="#">Kontak</a></li>
  </ul>
</header>

<section class="hero">
  <h1>Kuasai Keterampilan Digital Era 4.0</h1>
  <p>Tingkatkan karir impianmu belajar membangun website interaktif hanya bermodalkan browser dari ahli industri kami.</p>
  <a href="#" class="btn-primary">Mulai Konsultasi Gratis</a>
</section>

<section class="features">
  <h2 class="features-title">Mengapa Memilih Kami?</h2>
  <div class="grid-container">
    
    <div class="card">
      <div class="card-icon">🚀</div>
      <h3 class="card-title">Kurikulum Cepat</h3>
      <p>Materi di-design padat dan langsung fokus praktek portofolio bukan teori lawas.</p>
    </div>
    
    <div class="card">
      <div class="card-icon">💡</div>
      <h3 class="card-title">Mentor Praktisi</h3>
      <p>Didampingi langsung oleh senior developer dari Unicorn Terkemuka Asia Tenggara.</p>
    </div>
    
    <div class="card">
      <div class="card-icon">💼</div>
      <h3 class="card-title">Penyaluran Kerja</h3>
      <p>Jaminan wawancara ke lebih dari 500+ Hiring Partner eksklusif kami setelah lulus.</p>
    </div>
    
  </div>
</section>

<footer>
  <p>&copy; 2026 EduTech Indonesia. Karya Seni oleh Murid Cerdas.</p>
</footer>`;

  return (
    <>
      <h1>Bab 7: Capstone Project (Landing Page Murni CSS)</h1>
      <p>
        Tiba saatnya ujian kelulusan kelas <b>Styling Mahir Web</b>. Di dunia
        nyata (Dunia kerja agensi digital pembuat web), sebuah kerangka HTML
        kaku takkan pernah dibeli klien sepeserpun. Klien menginginkan desain
        yang interaktif, menawan, dengan komposisi ruang kosong (
        <i>White space</i>) yang estetik.
      </p>

      <h2>🔥 Misi Terakhir CSS: Menyusun Blok Landing Page Modern</h2>
      <p>
        Sebuah kerangka utuh situs pemasaran *(Marketing Landing Page)*
        Perusahaan Fiktif "EduTech" sudah tertuang di panel editor ini. Kabar
        buruknya, saat ini tata letak CSS-nya masih sedikit berantakan di 2
        tempat. Coba periksa kode CSS dan selidiki komentar{" "}
        <code>/* TODO: */</code> yang saya tinggalkan!
      </p>

      <ul>
        <li>
          Praktekkan ilmu Flexbox-mu di bagian <code>header</code>. Semburkan
          daya magnet <code>justify-content: space-between;</code> agar kotak
          logo di kiri pinggir, dan Menu Tautan menempel di bibir kanan layar
          secara paripurna.
        </li>
        <li>
          Suntikkan tenanga ilmu Grid-mu di area class{" "}
          <code>.grid-container</code> agar 3 kotak <i>Card Benefit</i> berjejer
          rata berdampingan 3 petak (Kolom).
        </li>
        <li>
          Pelajaran mahal: Perhatikan blok urutan <b>Nomor 6</b>. Saya
          menggunakan Media Query sakti untuk memerintahkan layar Iframe sempit
          memecah grid 3 kolom tersebut kembali numpuk bertingkat lantai (1
          kolom / 1fr) guna mengamankan keterbacaan ponsel (
          <i>Mobile Responsive</i>).
        </li>
      </ul>

      <InteractiveCodeEditor
        initialCode={cssProjectCode}
        language="css"
        htmlContext={htmlContext}
      />

      <InfoBox type="tip" title="Selamat Tinggal CSS Kuno, Halo Framework?">
        Kamu melihat sendiri bahwa mendesain satu landing page cantik ternyata
        memaksa kita mengetik lebih dari 100+ baris blok kelas CSS mentah dengan
        nama karangan dewa (<code>.hero</code>, <code>.btn-primary</code>)
        secara manual. Pekerjaan ini memakan waktu dan sulit distandardisasi di
        tim yang berisi puluhan Programmer beda gaya bahasa.
      </InfoBox>

      <p>
        Bagaimana jika, kita tidak usah lagi bolak-balik membikin file{" "}
        <code>style.css</code> baru terpisah? Bagaimana jika warna, ukuran, dan
        jarak padding sudah disediakan kodenya dalam bentuk{" "}
        <em>"Utility Classes"</em> super singkat yang tinggal kita Panggil
        instan di HTML kita?
      </p>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <h2 style={{ color: "#0ea5e9" }}>
          ✨ NEXT TRACK: Menguasai TAILWIND CSS ✨
        </h2>
        <p>
          <i>(Dewa Penolong Produktivitas Frontend Modern)</i>
        </p>
      </div>
    </>
  );
}
