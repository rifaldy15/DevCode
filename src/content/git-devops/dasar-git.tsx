import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function DasarGit() {
  return (
    <>
      <h1>Dasar Git: Mesin Waktu Kodingan</h1>
      <p>
        Pernahkah kamu membuat skripsi atau tugas akhir, lalu menyimpan filenya
        dengan nama berantakan seperti:
        <br />
        <code>Tugas_Web.zip</code> , <code>Tugas_Web_Revisi1.zip</code> ,{" "}
        <code>Tugas_Web_ACC_Final_Beneran.zip</code>?
      </p>

      <p>
        Di dunia korporat profesional, membuat sampah duplikasi ZIP seperti itu
        adalah aib. Untuk mengatur versi dari ratusan ribu baris kode tanpa
        harus meng-<i>copy-paste</i> folder manual, seluruh dewa koding di dunia
        menggunakan mesin waktu bernama <strong>Git</strong>.
      </p>

      <h2>1. Konsep Ruang Tiga Dimensi Git</h2>
      <p>
        Aplikasi ajaib bernama Git ini membelah folder di laptopmu menjadi 3
        Ruang Ghaib Dimensi:
      </p>

      <ol>
        <li>
          <strong>Working Directory (Meja Kerja Biasa):</strong> Folder alam
          sadarmu di Komputer Windows/Mac. Tempat kamu bebas corat-coret mencet
          Save file di text editor VSCode.
        </li>
        <li>
          <strong>Staging Area (Ruang Tunggu Sidang):</strong> Tempat menampung
          file-file yang BARUSAN AJA KAMU RUBAH (Edit), diseleksi dan ditandai
          pake spidol stabilo hijau menandakan "Hei, file a.php dan b.js ini
          sudah beres diedit dan SIAP direkam permanen".
        </li>
        <li>
          <strong>Repository / Commit (Brankas Mesin Waktu):</strong> Lemari
          besi rahasia yang mencatat (Bekerja Persis seperti titik SAVE STATE di
          Game PS2) foto memori wujud filemu detik itu!
        </li>
      </ol>

      <h2>2. Ritual Sehari-hari Menyalakan Save State (Commit)</h2>

      <h3>Langkah 0: Menciptakan Nyawa Mesin Waktu</h3>
      <p>
        Buka Terminal di foldermu, cukup tembak pertama kalinya perintah ini
        biar Git nya Bangkit mengawasi folder itu:
      </p>
      <InteractiveCodeEditor hidePreview={true} language="bash" initialCode={`git init`} />

      <h3>Langkah 1: Menandai Semua File Baru ke Ruang Tunggu (Staging)</h3>
      <p>
        Setelah kamu capek ngetik berjam-jam menambahkan file{" "}
        <code>Home.tsx</code>. Suruh Git nandain semua file gres ini:
      </p>
      <InteractiveCodeEditor hidePreview={true} language="bash" initialCode={`git add .`} />
      <p>
        Titik ( <code>.</code> ) itu artinya Jaring sapu bersih Semuanya tanpa
        terkecuali.
      </p>

      <h3>Langkah 2: Menjepret Foto Kamera (Menyimpan Checkpoint Save 1)</h3>
      <p>
        File ini kita bungkus permanently ke Boks Besi <i>Repository</i> pake
        lakban stiker berpesan tulisan:
      </p>
      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`git commit -m "Hore Barusan Nambahin Halaman Home.tsx yey"`}
      />

      <InfoBox type="info" title="Keajaiban Kembali ke Masa Lalu">
        Nanti suatu saat (2 Tahun depan), jika kodingan mu dikeroyok virus atau
        hancur acak-acakan karena lu ga sengaja nghapus folder penting. Lu cukup
        ngetik <code>git checkout ...</code> menunjuk kode ID memori masa lalu
        mu, dan BLAMMM! SELURUH FOLDER ISI KOMPUTERMU di layar seketika berubah
        mundur secara gaib berbentuk persis dengan isi foto di masa lalu itu.
        Keren kan?
      </InfoBox>

      <h2>3. Melihat Riwayat Daftar Memori (Log)</h2>
      <p>Pengen nostalgia mengenang perjuangan lu ngoding 6 bulan lalu?</p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# Mencetak jejak sejarah silsilah panjang Keturunan dari masa lalu ke Sekarang!
git log`}
      />
      <p>
        Nanti Terminal CLI nya akan ngeprint rentetan log panjang: <br />
        <i>"Budi, Tanggal 15 Maret 2005 - Merubah warna navbar"</i> <br />{" "}
        <i>"Budi, Tanggal 10 May 2005 - Memblokir ip mantan"</i>
      </p>
    </>
  );
}
