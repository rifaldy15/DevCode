import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";

export default function EtikaKode() {
  return (
    <>
      <h1>Bab 4: Etika Kode Bersama & Git Kolaborasi</h1>
      <p>
        Bekerja sendirian di kamar (<i>Solo Developer</i>) sangat amat jauh
        berbeda auranya dengan <i>Team Player</i> di mana satu proyek (
        <i>Repository</i>) dipahat bersama-sama oleh 5 hingga 10 Kepala
        Programmer secara simultan.
      </p>
      <p>
        Inilah sebabnya, puluhan calon pelamar gagal bukan karena mereka tidak
        pintar algoritma melainkan kemampuan kerja tim mereka *(Soft skill)*
        sangat egois alias kacau.
      </p>

      <h2>1. The Art of Commit Messages (Seni Menulis Sejarah Git)</h2>
      <p>
        Saat kita mengetik log perubahan sejarah ke mesin mesin{" "}
        <code>git commit -m</code>, jangan pernah menulis kata konyol dan
        memalukan seperti:
        <br />
        <br />
        <strong
          style={{
            color: "red",
            background: "#fee2e2",
            padding: "4px",
            borderRadius: "4px",
          }}>
          ❌ "Benerin bug"
        </strong>
        <br />
        <strong
          style={{
            color: "red",
            background: "#fee2e2",
            padding: "4px",
            borderRadius: "4px",
          }}>
          ❌ "Update file lagi"
        </strong>
        <br />
        <strong
          style={{
            color: "red",
            background: "#fee2e2",
            padding: "4px",
            borderRadius: "4px",
          }}>
          ❌ "Aduhhh finally selesai 10 Hari Gilaaakk!!"
        </strong>
      </p>

      <p>
        Apa yang salah? Kalau bos di masa depan (2 tahun lagi) menemukan fitur
        itu meledak rusak, dia akan memeriksa catatan waktumu. Membaca "benerin
        bug" tidak menceritakan konteks apa yang dirubah!
      </p>

      <pre className="bg-slate-900 text-green-300 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          {`// Tuliskan Konvensi Pesan Profesional (Conventional Commits Standar)

✅ "fix(cart): mencegah tombol bayar gandakan saldo jika di-klik 2 kali"
✅ "feat(auth): menambah gerbang login autentikasi pakai Google OAuth"
✅ "docs(readme): merapikan panduan gambar instalasi proyek lokal"
✅ "chore(deps): memperbarui versi perpustakaan React ke paling mutakhir 19"`}
        </code>
      </pre>

      <InfoBox type="tip" title="Kamus Prefix Commit Modern">
        Gunakan awalan: <br />
        <b>feat:</b> (Fitur Baru), <b>fix:</b> (Membasmi Bug), <b>docs:</b>{" "}
        (Urusan Ketikan Dokumentasi Teks PDF Bantuan), <b>style:</b> (Hal yang
        tidak mengubah Logika Mesin: Spasi Kosong, Titik Koma, Rapikan Tab),{" "}
        <b>refactor:</b> (Rombak jeroan Mesin tapi Tak Mengubah Penampilan
        Luar), <b>test:</b> (Urusan Ujian Tes Komputerisasi).
      </InfoBox>

      <h2>2. Tata Krama Mengajukan Pull Request (Review Sejawat)</h2>
      <p>
        Di tempat beradab, anda tidak dibenarkan menusuk langsung pedang
        perubahan kode ke jantung (<i>Branch Master/Main</i>). Anda akan membuka
        dahan *Branch* (Ranting) bayangan terpisah{" "}
        <i>(e.g., `feat/halaman-profil`)</i>.
      </p>
      <p>
        Setelah kodinganmu jadi, kamu harus membukan Pengajuan Proposal *(PULL
        REQUEST)* ke Github agar Senior/Rekan kerjamu membacanya dulu. Saat
        inilah, **Buang Ego Jauh-Jauh**. Bila temanmu berkomentar *(Code
        Review)*:{" "}
        <i>
          "Bro, kayanya fungsi IF ini terlalu panjang, tolong dibuat Switch Case
          aja biar memori RAM nya hemat"
        </i>
        .
      </p>
      <p>
        Jangan membalas marah:{" "}
        <i>
          "Biarin aja elah, yang penting layarnya jalan normal kan! Bacot bet lu
          Bang!"
        </i>
        .
        <br />
        Terimalah masukan Logis dengan Kepala Dingin:{" "}
        <i>
          "Siap, masukan bagus. Sedang saya kerjakan perbaikan (Refactor) siang
          ini lalu saya setor lagi kodeny (Push)."
        </i>
      </p>

      <h2>3. The Boy Scout Rule (Aturan Anak Pramuka Kebersihan)</h2>
      <p>
        Aturan yang diilhami perkemahan Kepanduan Pramuka Dunia:
        <strong>
          "Selalu Tinggalkan Tempat Perkemahan Jauh Lebih Rapih Bersih Ketimbang
          Saat Kamu Datang Kesana Tadi Pagi!"
        </strong>
      </p>
      <p>
        Jika kamu dapet tugas mengganti Warna Teks di file{" "}
        <code>keranjang.js</code>, dan di baris sebelahnya (Nomor 10) kamu tak
        sengaja melihat sebuah Kode Fungsi usang tidak berguna atau Variabel
        typo / ngawur yang dibuat programmer 3 Tahun yang lalu.. <br />{" "}
        <strong>RAPINKANLAH MEREKA SEKALIAN DIHARI ITU JUGA.</strong> Jangan
        masa bodo (<i>"Bukan urusanku, tugasku cuma ganti warna Teks"</i>).
      </p>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <h2 style={{ color: "#d946ef" }}>🎓 SELAMAT KAMU TELAH LULUS 🎓</h2>
        <p>
          <i>
            (Dunia Pemasaran Kerja Front-End Software Engineer Global,
            Menerimamu!)
          </i>
        </p>
      </div>
    </>
  );
}
