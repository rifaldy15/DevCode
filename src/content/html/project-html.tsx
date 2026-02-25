import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ProjectHTML() {
  const projectCode = `<!-- [TUGAS FINAL] Buat Portofolio Diri Sederhana -->
<!DOCTYPE html>
<html lang="id">
<head>
  <!-- 1. Pastikan meta judul & deskripsi diisi! -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portofolio - John Doe</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 20px; background-color: #f4f4f9; color: #333;">

  <!-- Bagian Header Utama (Semantic tag) -->
  <header style="text-align: center; margin-bottom: 40px;">
    <!-- 2. Beri teks alternatif (A11y) pada foto -->
    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80" alt="..." style="border-radius: 50%; border: 3px solid #3b82f6;">
    <h1>John Doe</h1>
    <p><em>Junior Web Developer</em></p>
  </header>

  <!-- Bagian Video Perkenalan / Showreel -->
  <main style="max-width: 600px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    
    <section style="margin-bottom: 30px;">
      <h2>Tentang Saya</h2>
      <p>Saya adalah pegiat web antusias yang rajin belajar bahasa pemrograman murni.</p>
      
      <!-- 3. Masukkan embed (Iframe) Video YouTube di bawah sini! -->
      <!-- Hint: Gunakan ukuran width="100%" height="250" -->
      
    </section>

    <!-- Bagian Interaktif Formulir Perekrutan -->
    <section>
      <h2>Hubungi Saya</h2>
      <!-- 4. Pautkan (Link) Label yang benar ke Input Id -->
      <form action="#" method="get">
        <div style="margin-bottom: 15px;">
          <label for="...">Nama Perusahaan:</label><br>
          <input type="text" id="..." name="company" style="width: 100%; padding: 8px;" required>
        </div>
        
        <div style="margin-bottom: 15px;">
          <label>Pesan Perekrutan Kerja:</label><br>
          <textarea rows="4" style="width: 100%; padding: 8px;"></textarea>
        </div>
        
        <button type="submit" style="background:#3b82f6; color:white; padding:10px 15px; border:none; border-radius:4px; cursor:pointer;">Kirim Penawaran</button>
      </form>
    </section>
    
  </main>
  
  <footer style="text-align: center; margin-top: 40px; font-size: 12px; color: #666;">
    <p>&copy; 2026 Hak Cipta Milik John Doe.</p>
  </footer>

</body>
</html>`;

  return (
    <>
      <h1>Bab 8: Mini Project (Uji Kemampuan Akhir HTML)</h1>
      <p>
        Selamat! Kamu berhasil menaklukkan seluruh landasan teori Fundamental
        HTML modern. Mulai dari Semantik kerangka bangunan, Sistem Formulir
        Input, Manajemen Media A11y, hingga Metadatanya!
      </p>

      <h2>🔥 Misi Terakhirmu: Pembuatan Halaman Portofolio Pribadi Mandiri</h2>
      <p>
        Buktikan kalau pemahamanmu kini bukan sekadar membaca teori teks semata.
        Di dalam panel latihan di bawah ini sudah tersedia struktur kerangka
        patah sebuah "CV Portofolio Digital".
      </p>

      <InfoBox type="tip" title="📝 Daftar Ceklis Modifikasi Kode">
        Cari baris dalam kolom kode yang dipasangi tanda komentar hijau berisi
        hint, dan selesaikan tantangannya:
        <br />
        <br />
        1. Isi bagian <code>alt="..."</code> pada elemen gambar Profil muka
        pemuda di atas agar websitenya meluluskan standar{" "}
        <i>Assesbilitas (A11y)</i>. <br />
        2. Carikan dan selipkan elemen <code>&lt;iframe&gt;</code> YouTube di
        bawah sub-judul "Tentang Saya". (Gunakan atribut{" "}
        <code>width="100%"</code> agar video menyesuaikan lebar).
        <br />
        3. Rajutlah sistem kaitan Teks Label <i>Nama Perusahaan</i> dengan Kotak
        Input <i>Input Box</i> menggunakan atribut ajaib <code>for=""</code> (ke{" "}
        <code>id=""</code>) seperti yang sudah dibahas di bab Form & Input.
      </InfoBox>

      <InteractiveCodeEditor initialCode={projectCode} />

      <p>
        Bila panel hasil pratinjau (Preview) di atas sudah memperlihatkan sebuah
        kartu Curriculum Vitae yang bersih, ber-profil, punya formulir kontak
        berfungsi dan tak kalah penting{" "}
        <b>
          Menjadikanmu mengerti arti dari setiap barisan tag tanpa kebingungan
        </b>
        ... Maka bersiaplah melompat ke tingkatan penderitaan yang lebih
        menyenangkan selanjutnya:
      </p>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <h2 style={{ color: "#3b82f6" }}>✨ NEXT TRACK: CSS Layouting ✨</h2>
        <p>
          <i>
            (Di mana kita benar-benar memberikan Nyawa Desain Warna & Seni
            Visual ala Web Designer kelas atas untuk HTML mentah ini!)
          </i>
        </p>
      </div>
    </>
  );
}
