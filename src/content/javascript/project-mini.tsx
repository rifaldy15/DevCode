import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function JSProjectMini() {
  const htmlContext = `<!-- Struktur UI HTML Aplikasi -->
<div id="calculator-app" style="font-family: sans-serif; background: #f8fafc; padding: 20px; border-radius: 12px; max-width: 400px; margin: 0 auto; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">
  <h2 style="color: #334155; text-align: center; margin-top: 0;">Kalkulator Patungan Nongkrong ☕️</h2>
  
  <div style="margin-bottom: 12px;">
    <label style="display: block; font-size: 14px; font-weight: bold; color: #64748b; margin-bottom: 4px;">Total Harga Makanan (Rp):</label>
    <input type="number" id="input-bill" placeholder="Misal: 150000" style="width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
  </div>

  <div style="margin-bottom: 12px;">
    <label style="display: block; font-size: 14px; font-weight: bold; color: #64748b; margin-bottom: 4px;">Bonus Tip Pelayan (%):</label>
    <input type="number" id="input-tip" placeholder="Misal: 10" style="width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
  </div>

  <div style="margin-bottom: 16px;">
    <label style="display: block; font-size: 14px; font-weight: bold; color: #64748b; margin-bottom: 4px;">Berapa Orang Yang Patungan?:</label>
    <input type="number" id="input-people" placeholder="Misal: 3" style="width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
  </div>

  <button id="btn-hitung" style="width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 16px;">Hitung Beban Bayar</button>

  <div id="hasil-box" style="margin-top: 20px; padding: 15px; background: #dbf4ff; border-radius: 8px; border: 1px solid #bae6fd;">
    <h3 style="margin-top: 0; color: #0284c7;">Hasil Tagihan:</h3>
    <p style="margin: 5px 0; color: #334155;">Total Penuh + Tip: <strong id="output-total" style="color: #0f172a;">Rp 0</strong></p>
    <p style="margin: 5px 0; color: #334155;">Beban Per Orang (Split): <strong id="output-split" style="font-size: 18px; color: #b91c1c;">Rp 0</strong></p>
  </div>
</div>`;

  const htmlCode = `<!-- Kamu bebas mengedit HTML ini jika panel hasil di bawah ingin diubah warnanya! -->
${htmlContext}`;

  const jsCode = `// 1. TANGKAP SEMUA ELEMEN HTML KE VARIABEL PENGUBUNG
const btnHitung = document.getElementById("btn-hitung");
const inBill = document.getElementById("input-bill");
const inTip = document.getElementById("input-tip");
const inPeople = document.getElementById("input-people");

const teksTotalUtuh = document.getElementById("output-total");
const teksBebanIndividu = document.getElementById("output-split");

// 2. FUNGSI LOGIKA UTAMA RUMUS APLIKASI
function jalankanRumusPerhitungan() {
   // Tarik angkanya (Karena HTML Input bentuknya Teks String, bungkus pakai Number biar dihitung valid!)
   const tagihanDasar = Number(inBill.value);
   const persenTip = Number(inTip.value);
   const jumlahTeman = Number(inPeople.value);

   console.log("Menghitung Tagihan:", tagihanDasar, "Tip:", persenTip + "%", "Orang:", jumlahTeman);

   // Jika Ngawur (Dibagi 0 orang tidak mungkin atau kosong minus), usir dengan peringatan.
   if(tagihanDasar <= 0 || jumlahTeman <= 0) {
      console.error("Kesalahan: Masukkan nilai transaksi yang benar!");
      return; 
   }

   // Rumus Keuangan Nominal Sub-total
   const nominalTip = tagihanDasar * (persenTip / 100);    // Misal: 100rb x 10% = 10Ribu
   const totalAkhir = tagihanDasar + nominalTip;           // 100Ribu + 10Ribu Tip = 110Ribu.

   const potonganPerOrang = totalAkhir / jumlahTeman;      // 110Ribu / 2 = 55Ribu/orang bayar

   // Tancapkan Hasil Nominal Kalkulasi Matematikanya Tampil Kembali Menimpa Teks Layar HTML!
   // Pakai metode toFixed(0) supaya tidak ada pecahan angka desimal koma tak wajar (15.342340 rupiah..), paksa jadi bulat (0 di belakang koma).
   teksTotalUtuh.textContent = "Rp " + totalAkhir.toFixed(0);
   teksBebanIndividu.textContent = "Rp " + potonganPerOrang.toFixed(0);
   
   console.log("Kalkulasi Selesai! Rp", potonganPerOrang.toFixed(0), "Per-orang.");
}

// 3. PASANG TELINGA PENDENGAR KE SAKLAR
btnHitung.addEventListener("click", jalankanRumusPerhitungan);
`;

  return (
    <>
      <h1>Project Mini: Kalkulator Tip dan Split Bill</h1>
      <p>
        Selamat! Kamu berhasil menaklukkan seluruh teori dan pondasi dari
        JavaScript—mulai dari memori fundamental, membolak-balikkan kontrol
        tampilan HTML via DOM manipulasi, menangani asinkron Fetch koneksi tak
        terduga, hingga penulisan Class modern. Saatnya menyatukan kesaktian itu
        membuat aplikasi utilitas kecil-kecilan.
      </p>

      <h2>Spesifikasi Project</h2>
      <p>
        Kasus: Kamu dan teman-temanmu sehabis nongkrong pusing menghitung
        patungan di restoran yang menerapkan sistem Pajak dan Biaya Layan Tip
        Pelayan rumit secara terpisah.
      </p>

      <ul>
        <li>Input Total Tagihan Makanan Restoran.</li>
        <li>Input Berapa % Persentase Tip ke Pelayan yang ditambahkan.</li>
        <li>
          Input Ada berapa teman Orang yang ikut nongkrong untuk membagi
          patungannya.
        </li>
        <li>Output 1: Total Penuh Struk (Beserta tip).</li>
        <li>
          Output 2: Beban biaya patungan 1 Individu masing-masing yang harus
          dibayar adil.
        </li>
      </ul>

      <h2>Kode Aplikasi Web (Penyatuan HTML, CSS, JS)</h2>

      <h3>1. Kerangka GUI HTML (index.html)</h3>
      <InteractiveCodeEditor initialCode={htmlCode} language="html" />

      <h3>2. Otak Mesinnya Javascript (app.js)</h3>
      <p>
        Kita akan menangkap tag <code>&lt;button&gt;</code> dan menyetel
        pendengar Sensor
        <code>click</code> untuk mengambil nilai ketiga formulir di atas. Kita
        ubah angka tip persen menjadi pecahan, mencari sub-tagihan total, lalu
        membaginya (Split) ke kolom Hasil!
      </p>

      <p>
        Cobalah inputkan angka di simulasi aplikasi lalu jalankan tombol 'Hitung
        Beban Bayar'!
      </p>

      <InteractiveCodeEditor
        initialCode={jsCode}
        language="javascript"
        htmlContext={htmlContext}
      />

      <InfoBox type="tip" title="Tugas Praktik Pribadi Dirumah">
        Buat struktur <i>file</i> ini di komputermu dan bereksperimenlah di
        dalamnya! Cobalah mengubah script di atas atau merekayasa fitur baru
        seperti mensplit diskon voucher promo.
      </InfoBox>
    </>
  );
}
