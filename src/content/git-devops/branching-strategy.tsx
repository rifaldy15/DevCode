import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function BranchingStrategy() {
  return (
    <>
      <h1>Branching Strategy (Cabang Realita)</h1>
      <p>
        Kamu sudah jago mainan <code>git commit</code>. Tapi di luar sana,
        Start-Up Unicorn mempekerjakan 100 Manusia dalam satu File Project.
        Kebayang nggak rusuhnya gimana kalau 100 orang ngedit dan nge-savenya
        nimpa nimpa barbar di titik waktu file yang sama? Bentrok berdarah men!
      </p>

      <p>
        Untuk itulah Git memiliki fitur mutakhir ala Dr.Strange Marvel Universe,
        yaitu membelah diri (
        <strong>
          Pencabangan Garis Waktu Alam Semesta Alternatif / BRANCHING
        </strong>
        ).
      </p>

      <h2>Konsep Realita (Branch Master Utama)</h2>
      <p>
        Cabang kodrat sakral saat pertama kali webmu lahir bernama The Holy{" "}
        <code>main</code> (atau dulu disebut <code>master</code>). Ini adalah
        dimensi wujud yang tampil lurus murni utuh Live dipake jutaan orang
        nyenyak jualan duit.
      </p>
      <p>
        Dilarang keraaas Haram Hukumnya mengutak-ngatik bereksperimen koding
        percobaan meraba-raba di dalam cabang Suci <code>main</code>.
      </p>

      <h2>1. Membuat Cabang Garis Waktu Palsu (Feature Branch)</h2>
      <p>
        Pak bosmu minta bikinin "Sistem Diskon". Ketimbang nyentuh cabang suci,
        kita bikin garis kloningan realita paralel baru yang mem-Foto Copy
        dimensi <i>main</i> suci itu kesebelah kanan!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# 1. Bikin Cabang Alam Baru (Sekaligus langsung Pindah masaknya ke sana!) 
git checkout -b "fitur-kasir-diskon" 

# KITA SEKARANG BERMUKIM DI DIMENSI Kloningan Bawah NAMANYA: "fitur-kasir-diskon"
# 2. Silahkan ngetik-ngetik ngedit File yang lu suka.. ga akan ngerusak yang asli di atas sana!

# 3. Kucing gue nginjek keyboard Error Hancur File foldernya... 
# Gapapa santai save commit aja! Ga ngaruh ke Web Aslinya si Bos!
git add .
git commit -m "Diskonnya Error 500 parah mwehehe"`}
      />

      <h2>2. Mengawinkan Penggabungan Dua Realita (The Git Merge)</h2>
      <p>
        Oke, seminggu berlalu kodingan diskon mu udah beres sempurna jalan asik
        100%. Lu minta ACC Bos nya ijin masang naruh hasil curian lu ke Alam
        Nyata.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# 1. Pulang Kampung Dulu Lapor.. Pindah kembali ke jalan The Holy Main
git checkout main

# 2. Tarik Paksa Tarik Kerah Bajunya Kloningan kita itu (Merge), Jadikan Menyatu Satu Tubuh denganku ke realita Asli Ini! BUMM!
git merge fitur-kasir-diskon`}
      />

      <p>
        Selamat. Kini Fitur Diskonmu telah terlahir dipeluk menyatu sempurna di
        pelukan Web Nyata (Main)! File cabangan eksperimen jelekmu tadi mending
        dibakar bunuh saja biar rapi folder ga menuhi debu:
      </p>

      <InteractiveCodeEditor hidePreview={true} language="bash" initialCode={`git branch -d fitur-kasir-diskon`} />

      <InfoBox type="warning" title="TERJADI BENTROK KIAMAT (MERGE CONFLICT)">
        Ini yang paling ditakuti. Bagaimana jika pas lu Gabungin Narik (Merge).
        Tersentak Merah Eror karena ternyata sewaktu lu pergi ke alam gaib
        seminggu, ada temen kerja kantor mu yang lain udah duluan ngedit
        NGERUBAH baris kode baris nomor 15 yang SAMA PERSIS dengan baris inceran
        yg lu modif juga?!
        <br />
        <br />
        Git akan PANIK MENJERIT! (Merge Conflict). Dia stop mendadak. Membuka
        layar Merah Hijau di VScode memberikan pilihan nyawa ala Game RPG
        Kepadamu:{" "}
        <strong>
          "Ampun tuan Hakim, Mau milih nyimpen Tulisan Punya Temen Loe, atau
          Nimpa Egois maksa Make Tulisan Bikinan Loe Sendiri tadi? Accept Both
          (Simpen Keduanya) tumpuk bawah?"
        </strong>
        . Inilah seninya!
      </InfoBox>
    </>
  );
}
