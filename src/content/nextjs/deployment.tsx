import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function Deployment() {
  return (
    <>
      <h1>Deployment Next.js: Meluncur ke Server Asli</h1>
      <p>
        Kamu sudah membangun Aplikasi Web Full-Stack di localhost memori
        komputermu sendiri. Tibalah saat menakutkan: Mengunggahnya dan
        menjadikannya URL Publik nyata (www.aplisaya.com) agar dinikmati Jutaan
        Umat Manusia. Inilah babak <strong>Deployment</strong>.
      </p>

      <h2>The Vercel Ecosystem (Rumah Kandang Aslinya)</h2>
      <p>
        Karena Next.js diciptakan oleh perusahaan Amerika raksasa bernama{" "}
        <strong>Vercel</strong>, tentu saja mereka menyediakan wadah Server
        Inang yang paling 100% sempurna kompatibel untuk Next.js dengan
        arsitektur sakti peladen satelit tepi bumi di berbagai negara (Edge
        Network). <br />
        Bagian terbaiknya?{" "}
        <strong>Vercel Gratis Gila-gilaan (Hobby Tier)</strong> untuk pemula
        portofolio.
      </p>

      <h3>Langkah Instan Deploy Vercel (Hanya Klik-Klik GUI):</h3>
      <ol>
        <li>
          Buka website Papan Kendali (Dashboard) Github.com, bikin Repository
          Kosong baru.
        </li>
        <li>
          Buka terminal kodemu (VSCode), ketik serangkaian perintah memanjat Git
          Pusher{" "}
          <code>
            git init ... git commit -m "Upload" ... git push origin main
          </code>{" "}
          agar melempar total kode foldermu masuk ke Awan Github.
        </li>
        <li>
          Kunjungi website{" "}
          <strong>
            <a
              href="https://vercel.com/login"
              target="_blank"
              className="font-bold underline text-blue-500 hover:text-blue-600">
              Vercel.com
            </a>
          </strong>{" "}
          dan Login Sign-up pencet tombol lewat Akun Githubmu tadi!
        </li>
        <li>
          Di Vercel dasbor barunya, klik tulisan tombol hitam "Add New Project"
          ➝ Import nama Proyek Repository mu yang tadi baru turun dari awan.
        </li>
        <li>
          Klik Deploy (Selesai! Gak nyampe 3 Menit Webmu Online di Dunia).
        </li>
      </ol>

      <InfoBox
        type="info"
        title="Keajaiban CI/CD (Bikin Males Kodingan Manual)">
        Coba tebak apa yang terjadi setelah kamu mendeploy Vercel Pertama
        kalinya. Apabila besok besoknya kamu mengubah warna Tombol Biru ke
        tombol Pink muda, begitu kamu ngetik perintah{" "}
        <code>git push origin main</code> dari terminal VS Code laptopmu..{" "}
        <br />
        SEKETIKA ITU JUGA Bot Robot Vercel akan menarik script editanmu Otomatis
        dan ME-RESTART ulang server Live Aslimu secara gaib tanpa kamu perlu
        ngapa-ngapain buka browser web vercelnya. Mantap jiwa! Vercel memanjakan
        Developer! (Ini namanya Workflow <i>CI/CD Pipeline</i>).
      </InfoBox>

      <h2>2. Jika ingin di VPS Independen (VPS Linux Ubuntu/CentOS)</h2>
      <p>
        Terkadang perusahaan Boss tempatmu bekerja anti menyewa Cloud orang lain
        karena takut data dirampok Amerika. Mereka mau Website ini ditanam ke
        Mesin Hardware Kulkas Kotak Server Logam milik Bosnya sendiri di gudang
        Indonesia. Ini Deployment Tradisional (Self Hosting).
      </p>

      <p>
        1. Bangun Skrip Mentah (Compile HTML Production Build). Bukalah Terminal
        ketik:
      </p>
      <InteractiveCodeEditor hidePreview={true} language="bash" initialCode={`npm run build`} />
      <p>
        Perintah super berat itu akan memeras dan melipat menggencet Next.js mu
        menjadi saripati kode sangat ringkas kejut optimal ke folder rahasia{" "}
        <code>.next</code>.
      </p>

      <p>2. Menyalakan Ulang Mesin Starter-nya.</p>
      <InteractiveCodeEditor hidePreview={true} language="bash" initialCode={`npm run start`} />
      <p>
        Perintah <code>start</code> berbeda dengan <code>dev</code> localhost
        mainan. <code>start</code> adalah mode Siaga Perang berdarah untuk dunia
        aslinya. Dan jangan lupa, di server Boss Linux kamu nanti harus
        didampingi Satpam Abadi penjaga Proses <i>Daemon</i> bernama{" "}
        <strong>PM2</strong> atau memakai penahan pelabuhan Kontainer{" "}
        <strong>Docker</strong> agar webnya tidak mati listrik saat aplikasi
        term-shell Linuxnya di exit layarnya.
      </p>
    </>
  );
}
