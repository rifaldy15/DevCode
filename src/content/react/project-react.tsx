import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ProjectReact() {
  return (
    <>
      <h1>Mini Project: Aplikasi Todo List Interaktif</h1>
      <p>
        Buktikan penguasaanmu atas Hook dasar State dengan membangun aplikasi
        abadi "To-Do List" yang bisa melakukan <strong>CRUD</strong> sederhana
        murni dengan React.
      </p>

      <h2>Rancangan Komponen Utama (App.jsx)</h2>

      <p>
        Kita hanya akan menggunakan satu kotak alat ingatan{" "}
        <code>useState</code> untuk daftar array aktivitas. Sebuah kotak input
        pencatat tulisan sementara, dan Map rendering array data mencetak kartu
        UI JSX HTML nya berjajar berurutan ke bawah secara cantik.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import { useState } from 'react';
import './App.css'; // Opsional jika kamu bikin css estetik nyeni sendiri

export default function TodoApp() {
  // 1. STATE UNTUK DATA LIST KEGIATAN HARIANNYA (Array Object)
  const [tugasHarian, setTugasHarian] = useState([
    { id: 1, judul: "Belajar Javascript", selesai: true },
    { id: 2, judul: "Tidur Siang Sebentar Saja", selesai: false }
  ]);

  // 2. STATE UNTUK INPUTAN TULISAN TEXT SEMENTARA DARI KOTAK KEYBOARD
  const [teksKetikan, setTeksKetikan] = useState("");

  // 3. FUNGSI UNTUK MENAMBAH TUGAS (Mengeksekusi tombol Submit Form ENTER)
  function handleTambahBaru(eventForm) {
    eventForm.preventDefault(); // Mencegah website nge-refresh muter loading saat tombol di Enter!

    if (teksKetikan.trim() === "") {
        console.log("Jangan ngawur masukin angin kosong dong bro!");
        return; 
    }

    const tugasMentahanBaru = {
       id: Date.now(), // Meminjam detikan Waktu sekarang untuk membikin id KTP acak nan unik
       judul: teksKetikan,
       selesai: false // Default centangan list adalah belumm kelar.
    };

    // TABURKAN Spread Kloning Operator
    setTugasHarian([...tugasHarian, tugasMentahanBaru]);
    
    // Habis beres disuntik tambah ke ingatan Listnya, Kosongkan bilik input box putih teks kembalinya bersih nyapu.
    setTeksKetikan(""); 
  }

  // 4. FUNGSI UNTUK MENGHAPUS BERDASARKAN FILTER ID
  function hapusTerpilih(idBuang) {
    // Array Method sakti "Filter": Saring kembalikan hanya yang KTP ID-nya GAK SAMA dengan id target sasaran yang mau dibuang.
    const ampasTersisihkan = tugasHarian.filter((item) => item.id !== idBuang);
    setTugasHarian(ampasTersisihkan); // Taburkan hasil sulingan filter yang udah bersih ke ingatan Dispenser ulang.
  }

  // 5. MENGGANTI STATUS CENTANGAN CORET CORET SELESAI (Toggle Boolean)
  function centrangKelakuan(idTargetCari) {
     const ramuanEditan = tugasHarian.map((item) => {
         if(item.id === idTargetCari) {
             return { ...item, selesai: !item.selesai } // Menimpa balik sifat true jadi false, false jadi true
         }
         return item; // Kalo beda id, biarkan jalan ngelewatin utuh.
     });
     setTugasHarian(ramuanEditan);
  }

  // 6. RENDER U.I ANTARMUKA HTML
  return (
    <div className="wadah-kontainer" style={{ maxWidth: '500px', margin: '40px auto' }}>
      <h1>Misi Hari Ini 🎯</h1>

      {/* RANGKA FORMULIR KOTAK */}
      <form onSubmit={handleTambahBaru} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
         <input 
            type="text" 
            placeholder="Ketik rutinitas misimu disini..."
            value={teksKetikan}
            onChange={(e) => setTeksKetikan(e.target.value)} // Memasang telinga pendengar perekam setiap detuman tombol klak-klik bunyi keyboard diketik berubah.
            style={{ flex: 1, padding: '8px' }}
         />
         <button type="submit" style={{ padding: '8px 16px', background: '#333', color: 'white' }}>Tambah!</button>
      </form>

      {/* AREA RENDER ARRAY BERBARIS MAP() */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tugasHarian.map((itemTugas) => (
          <li 
             key={itemTugas.id} 
             style={{ 
               display: 'flex', 
               justifyContent: 'space-between',
               padding: '12px',
               borderBottom: '1px solid #ddd',
               backgroundColor: '#fafafa',
               // Bila item list nya sudah punya sifat Tanda Centang selesai (True), kasih CSS Coretan text merah garis penutup!
               textDecoration: itemTugas.selesai ? 'line-through' : 'none',
               color: itemTugas.selesai ? 'coral' : 'black'
             }}
          >
             {/* Textnya di klik saklar ganti Boolean */}
             <span onClick={() => centrangKelakuan(itemTugas.id)} style={{ cursor: 'pointer', flex: 1 }}>
                {itemTugas.selesai ? "✅ " : "⬜ "} 
                {itemTugas.judul}
             </span>

             <button onClick={() => hapusTerpilih(itemTugas.id)} style={{ padding: '4px 8px', background: 'maroon', color: 'white' }}>Buang 🗑</button>
          </li>
        ))}
      </ul>

      {/* STATISTIK BANNER PERKEMBANGAN JUMLAH DATA MENGAMBANG */}
      {tugasHarian.length === 0 && (
         <p style={{ textAlign: 'center', color: '#888' }}>Wah selamat kamu libur bersantai total hari ini, nggak ada tugas!</p>
      )}
    </div>
  );
}
`}
      />

      <InfoBox type="info" title="Hati-hati Kekuatan Array Map Key!">
        Saat mecacah perulangan data dalam metode JSX <code>.map()</code>, kamu
        wajib super patuh tunduk menambahkan tali atribut khusus{" "}
        <code>key=&#123;id_X&#125;</code> (batu nisan penanda ID unik barisan)
        di tag wadah elemen induk terluarnya. Tanpa hal ini, React akan
        kebingungan linglung secara fatal mana saja urutan yang duluan berubah
        jikalau di re-render dom nya ulang dan mendemo kemarahan error kuning
        peringatan di terminal konsolmu!
      </InfoBox>
    </>
  );
}
