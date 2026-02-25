import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function StateManagement() {
  return (
    <>
      <h1>Perang State Management (Konteks Global)</h1>
      <p>
        Sekarang bayangkan kamu membangun e-commerce raksasa bertingkat 5
        lapisan pohon komponen (App ➝ Halaman Toko ➝ Etalase ➝ Rak Barang ➝
        Kartu Produk ➝ Tombol "Masukkan Keranjang"). Jika datanya dititipkan
        estafet merosot lewat <strong>Props</strong> tangga ke tangga, maka itu
        menjadi pengalaman estafet <strong>"Prop Drilling"</strong> meletihkan
        dan mengerikan (Titipan tidak butuh di level tengah, tapi terpaksa harus
        lewat saja).
      </p>
      <p>
        Maka itu lahirlah sekte aliran sihir pengawal{" "}
        <strong>Global State Management</strong> (Penyimpan Data Awan Melayang),
        dimana komponen di dasar terdalam Palung Laut Mariana tidak perlu
        mengemis data lewat Ibunya, ia cukup "Tangan menengadah menjulur ke Awan
        mencomot Nilai Keranjang".
      </p>

      <h2>1. Context API (Teknologi Bawaan React Murni)</h2>
      <p>
        Untuk level web ukuran Kecil-Menengah, kelebihan ini sudah tertanam
        sakti di bawaan react tanpa perlu memohon pustaka luar npm. Polanya:
        Kita bungkus Pohon Induk dari pucuk paling atas (Provider), lalu kita
        selami palungnya pakai pemanggil khusus (useContext).
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// 1. BUAT AWAN KERANJANGAN BELANJA-NYA DULU DI FILE TERPISAH (CartContext.jsx)
import { createContext } from 'react';
// export Awan nya 
export const KeranjangContext = createContext();

// ==========================================
// 2. DI PUNCAK TERTINGGI APLIKASI WEB KITA (App.jsx)
import { KeranjangContext } from './CartContext';

function WebUtama() {
  const [jumlahBeli, setJumlahBeli] = useState(15); // Disimpan dan di Update disini

  return (
     // Balut dengan Kertas Pelindung Kado .Provider
     <KeranjangContext.Provider value={jumlahBeli}> 
        <HeaderPojokKananAtas />
        <TokoBarangSangatDalam />
     </KeranjangContext.Provider>
  )
}

// ==========================================
// 3. DI KOMPONEN PALING UJUNG DALAM BUMI (TombolGembira.jsx)
import { useContext } from 'react';
import { KeranjangContext } from './CartContext'; // Cukup Import satu AWAN ini doang!

function LabelBeliIcon() {
  // Langsung Hisap Tarik Awan nya! Selesaii!!
  const hasilSedotan = useContext(KeranjangContext); // Keluarnya: 15

  return <span className="icon-cart">🛒 = {hasilSedotan}</span>;
}`}
      />

      <h2>2. Redux Toolkit (Raja Klasik Skala Enterprise)</h2>
      <p>
        Context API ternyata rapuh. Bila ada secuil perubahan State saja di atas
        udaranya, IA AKAN MENGAMUK MERENDER ULANG (Re-Render) semua seluruh
        Komponen Anak Kecil di seantero Web yang tidak berniat berlangganan!
        Maka perusahaan Raksasa berskala Startup Unicorn selalu menuntut ilmu
        dewa bernama <strong>Redux</strong>.
      </p>

      <ul>
        <li>
          <strong>Store:</strong> Bangunan Gudang Penyimpanan Pusat Semesta
          globalnya.
        </li>
        <li>
          <strong>Slice (Reducer):</strong> Pemotong Pembagi Satpam. (Bagian
          data Profil Akun khusus sendiri, bagian data Keranjang Cart Belanja
          terpisah rapi sendiri biliknya).
        </li>
        <li>
          <strong>Dispatch Action:</strong> Surat perintah resmi bermaterai ke
          pihak Gudang pusat untuk menyuntikkan dan merubah Nilai Data lewat
          pintu depan dengan taat (Dilarang menimpa merusak ubah data secara
          barbar lewat dinding belakang tanpa ijin!).
        </li>
      </ul>

      <h2>3. Trend Modern: Zustand & Jotai (Satria Lincah Baru)</h2>
      <p>
        Bila melihat boilerplate instalasi awal Redux yang puluhan file rumit
        dan membosankan, sebuah kaum gerakan revolusioner Jerman bernama{" "}
        <strong>Zustand</strong> hadir menghancurkan dominasi Redux. Zustand
        adalah beruang coklat lucu minimalis imut yang menyelesaikan Global
        State cuma cukup 1 lembar Script mini berukuran 5 baris doang!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="javascript"
        initialCode={`// Menggunakan Zustand? Ini sungguh sangat instan dan asik!!
import { create } from 'zustand';

// Bikin Tong Gudang Store-Utamanya
const useStoreBeruang = create((set) => ({
  ikanSalmon: 0,
  tambahIkan: () => set((stateSebelumnya) => ({ ikanSalmon: stateSebelumnya.ikanSalmon + 1 })),
  buangSemuaIkan: () => set({ ikanSalmon: 0 }),
}));

// CARA MAKE DI KOMPONEN JSX TERPISAH...
function LaporanGudang() {
  // Hisap data saja
  const jumlahIkan = useStoreBeruang((gudangnya) => gudangnya.ikanSalmon);
  return <p>Punya {jumlahIkan} Ekor Salmon</p>
}

// CARA MAKE TOMBOL PUMP TANGKAP UBAH-UBAH DATA GUDANG DI KOMPONEN LAIN
function TombolKolam() {
  // Panggil Pistol set pengubah ikannya
  const tembakTambah = useStoreBeruang((gudangnya) => gudangnya.tambahIkan);
  return <button onClick={tembakTambah}>TANGKAP IKAN SALMON NYA!</button>;
}
`}
      />

      <InfoBox
        type="tip"
        title="Mana yang Harus Kamu Pilih Jika Ditanya HRD Tim Senior?">
        1. Context API bawaan jika sekadar untuk urusan Warna Tema Terang/Gelap
        atau Autentifikasi User Sesi Login Token biasa. <br />
        2. Pelajari "Zustand" mulai hari ini. Mudah dimengerti untuk Proyek
        Menengah! <br />
        3. Persiapkan dan pelajari "Redux Toolkit" jika mendaftar rekrutmen
        kerja lowongan raksasa Gojek, Tokopedia, Bank Digital, dsb. Karena
        warisan kunonya sudah mengakar kuat dan andal terpercaya.
      </InfoBox>
    </>
  );
}
