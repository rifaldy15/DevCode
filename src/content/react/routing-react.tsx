import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function RoutingReact() {
  return (
    <>
      <h1>Membangun Routing di React (SPA)</h1>
      <p>
        Sebuah website yang lahir murni berkat balutan Javascript Front-End
        disebut sebagai <strong>Single Page Application (SPA)</strong>. Tidak
        seperti website kuno zaman dulu yang memaksa Browsermu kedip layar nge-
        <i>blank</i> me-<i>reload</i> keseluruhan rangka setiap kita klik link
        halaman baru. Aplikasi React SPA terasa seperti meluncur kilat pindah
        tab di aplikasi Dekstop sungguhan secara instan mulus tanpa jeda muat
        ulang.
      </p>

      <h2>React Router DOM</h2>
      <p>
        Sayangnya, fungsi ajaib <i>routing pindah alamat URL</i> tersebut belum
        ada semenjak awal kita menginstall framework murni React. Itulah
        sebabnya alat pihak ketiga legendaris bernama{" "}
        <code>React Router DOM</code> selalu wajib diunduh pertama kali di
        setiap awal proyek.
      </p>

      <h2>1. Instalasi dan Setup Root Router</h2>
      <p>
        Buka terminal-mu dan ketik perintah NPM instalasi:{" "}
        <code>npm install react-router-dom</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// Di dalam file paling sakral utama index.js / main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom'; // 1. Import Bungkusan Intinya

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // 2. Bungkus Komponen Induk Aplikasi kita dengan pelindung BrowserRouter!
  <BrowserRouter>
    <App />
  </BrowserRouter>
);`}
      />

      <h2>2. Mendaftarkan Rute Halaman (Routes)</h2>
      <p>
        Lalu masuk ke file <code>App.jsx</code>, ibarat seorang petugas lalu
        lintas, kita akan mendeklarasikan peta "Jika linknya A arahkan ke
        Komponen A, jika linknya /B arahkan ke komponen B!".
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import { Routes, Route } from "react-router-dom";
// Anggap kita sudah import 3 halaman Komponen File terpisah ini
import Home from "./pages/Home";
import Tentang from "./pages/Tentang";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div>
      {/* Navbar Statis, Muncul di Muka Terus-menerus! */}
      <h1 className="judul-web">Website Saya</h1>
      
      {/* DISINI PORTAL GERBANG NYA... */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tentang" element={<Tentang />} />
        
        {/* Rute Sakti (Bintang Asterisk *) Jika Orang ngetik ngawur /halaman-kucing di URLnya */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
export default App;`}
      />

      <h2>3. Tombol Pindah Halaman Ajaib (Link)</h2>
      <p>
        Penting! Jangan pernah mau menggunakan tag link tradisional{" "}
        <code>&lt;a href="/tentang"&gt;</code> lagi di React! Hal itu akan
        memaksa browser memuat ulang secara kuno dan semua Variabel
        Data/State-mu hancur tereset! Gantilah dengan Komponen{" "}
        <code>&lt;Link&gt;</code> super canggih.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import { Link } from "react-router-dom";

function NavigasiMenu() {
   return (
      <nav>
         <ul>
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/tentang">Profil Kami</Link></li>
            <li><Link to="/kontak">Hubungi Kami</Link></li>
         </ul>
      </nav>
   );
}`}
      />

      <InfoBox type="warning" title="Routing Next.js vs React">
        Jika kamu menggunakan React biasa (Vite/CRA), seluruh tutorial
        pengaturan <i>React Router</i> yang rumit ini mutlak diaplikasikan
        tangan kosong. TAPI, jika kamu merantau ke Dunia{" "}
        <strong>Next.js App Router</strong> (framework lanjutan dari React),
        selamat! Tidak perlu install router apalagi bungkus-membungkus lagi!
        Cukup klik buat file baru di folder <code>app/tentang/page.tsx</code>{" "}
        maka otomatis Next.js mengenali link URL tersebut secepat mantra ajaib.
        (Kita akan bahas itu detailnya di materi Trek Spesialisasi Selanjutnya!)
      </InfoBox>
    </>
  );
}
