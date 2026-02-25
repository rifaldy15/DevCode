import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function DeploymentBasics() {
  return (
    <>
      <h1>Dasar Deployment & DevOps (Mengudara ke Angkasa Asli)</h1>
      <p>
        Codingan Localhost di dalam laptopmu adalah Fatamorgana. Realitanya
        adalah ketika webmu ditendang tayang (Deployed) bisa dibuka URL aslinya
        di HP nenekmu nun jauh di kampung halamannya lewat Browser Google Chrome
        mereka secara mandiri sejati. Inilah peranan agung sang insinyur{" "}
        <strong>DevOps (Developer Operations)</strong>.
      </p>

      <h2>1. The Cloud (Sewa Kamar Peladen Tumpangan)</h2>
      <p>
        Komputer laptop mu kalau layarnya dilipat mati, maka website temen mu
        yang ngakses mati gantung tak jalan kan? Untuk itulah kita butuh PC CPU
        raksasa nyala kipasnya Berputar Kencang 24/7 Tanpa Mati seumur hidup,
        bernama <strong>Server-Cloud</strong>.
      </p>

      <ul>
        <li>
          <strong>Shared Hosting (CPanel Murahan):</strong> Rumah susun sempit.
          Murah meriah setahun seharga beras sekarung. Kalo tetangga kamar
          masang aplikasi berat nyedot AC pendingin Rak (Overload), ikutan lemot
          web kamu karena IP tetangganya dibagi berlima. Cocok buat CI3 &
          Laravel pemula. Ngga cocok buat App Node.js.
        </li>
        <li>
          <strong>VPS (Virtual Private Server - DigitalOcean/AWS):</strong>{" "}
          Kontrakan Kosong Nyaring Murni. Lu nyewa Mentah sepetak Jeroan Ruang
          Tanah Kosong sistem operasi CPU Linux Ubuntu Item pekat CLI! Sangat
          Cepat kencang Mandiri! TAPI lo harus bisa nginstall Apache Nginx
          pasang kabel pipa MySQL nya nyeting Ngetik Manual Berdarah
          berhari-hari.
        </li>
        <li>
          <strong>PaaS (Platform as Service - Vercel/Heroku):</strong> Hotel
          Bintang 5! Harga mahal mahal banget, TAPI.. Lu bener bener tinggal
          klik Import masukin Link Github asik manis 1 detakan nafas beres!
          Servernya auto manjang lentur molor nyesuaiin jumlah pengunjung jutaan
          (Auto-Scalling membelah diri)!
        </li>
      </ul>

      <h2>2. CICD (Continuous Integration & Delivery)</h2>
      <p>
        Bayangin kalau web e-commerce Segede BUKALAPAK. Masak tiap programmernya
        nambah Fitur Menu Tombol merah baru sedikit 1 Biji, Si bos Manajer IT
        kudu masuk manjat Remote Panel VPS malam2 masuk narik rutenya satu satu
        copas? Nggak Jaman Coy!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`// ALUR KEHIDUPAN ROBOT BENGKEL INDUSTRI PINTAR (CI/CD Pipeline)

1. Programmer Fikar Push Kodingannya nuju ke Github.
2. Robot satpam Github Actions tersentak bangun Kaget!
3. Robot ini ngejalankan Murni Mesin Ujian Sidang Tes Skripsi Kelayakan (Testing Automated Test) sendiri ghaib ke File si Fikar tadi. (Continuous Integration).
4. Hasil Ujian = LOLOS AMAN Gada Eror Syntax Bug!
5. Robot kedua ngehubungi WA nyambung ke Server VPS Digital Ocean Asli Raksasa, meng-SSH paksa menyuntikan Cairan Kode si Fikar dan MERESTART PM2 NGINX NYA Detik Itu Juga Sambil Minum Kopi!! (Continuous Deployment).
`}
      />
      <p>
        Inilah kenapa para dewa DevOps kerjaannya cuman minum Es teh manis ngopi
        ongkang ongkang kaki. Sekali ngebangun jalur rel Kereta Otomatis
        (Pipeline YAML Files), selamanya mereka menikmati kebebasan ghaib!
      </p>

      <h2>3. Docker (The Ultimate Kontainer Kargo Ghaib)</h2>

      <p>
        <strong>Penyakit Terkenal IT Abad 20:</strong>{" "}
        <i>
          "Loh Pak Bos, kemaren pas di komputer (Laptop gue) codingan Web ini
          jalan lancar kok! Kenapa pas gue Upload Copas lempar di Komputer
          Server AWS kok malah EROR 500 nolak gabisa?!"
        </i>
      </p>

      <p>
        <strong>Solusi:</strong> Pemicunya adalah BEDA VERSI SISTEM/PHP Nya.
        (Laptop pake PHP 8.1 eh Server Bos PHP Cuma versi 7 uzur).
      </p>

      <p>
        Maka terciptalah paus biru legendaris pengangkut Kargo Baja bernama{" "}
        <strong>Docker Kontainer</strong>! Jangan kirim "Foldernya", tapi
        bungkus kemas bekukan folder itu sekalian lengkap besertakan Jeroan
        Mesin O/S sistem operasinya Linux Mini kedalam kardus peti Baja Hitam
        Terkunci (Container Penuh). Lempar kardus baja kargo itu ke server
        manapun (Gurun, Rawa, Salju AWS). Kardusnya dijabrik Buka... JRENG
        JRENG! ISI Suhu AC di dalam kardusnya mutlak 100% PASTI SAMA PERSIS
        iklim kelembapannya kayak di kosan kamar lu kemaren. Anti rewel Bug
        Inkompatibilitas selamanya!
      </p>
    </>
  );
}
