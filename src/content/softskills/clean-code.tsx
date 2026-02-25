import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function CleanCode() {
  const codeBad = `// ❌ KODE KOTOR YANG BIKIN PUSING KEPALA!

function f(x) {
  let y = 0.1;
  let z = x - (x * y);
  return z;
}

const u = { n: "Suparman", s: 1 };
if(u.s == 1) {
  console.log(f(50000));
}

// Bisakah kamu menebak angka 50000 itu mewakili apa? 
// Mengapa 0.1? Vulerabilitas dan teka-teki tak berujung!`;

  const codeGood = `// ✅ CLEAN CODE (Dokumentasi Murni Tanpa Harus Ada Penjelasan Teks Komentar!)

const PAJAK_PPN = 0.1;

// Naming Convention: Menggunakan Kata Kerja untuk Fungsi
function hitungHargaSetelahPajak(hargaAwal) {
  const potonganPajak = hargaAwal * PAJAK_PPN;
  const hargaAkhir = hargaAwal - potonganPajak;
  
  return hargaAkhir;
}

const pelanggan = { 
  namaLengkap: "Suparman", 
  statusMember: "AKTIF" 
};

const HARGA_BELANJA_KOTOR = 50000;

if (pelanggan.statusMember === "AKTIF") {
  const tagihanBersih = hitungHargaSetelahPajak(HARGA_BELANJA_KOTOR);
  console.log(\`Tagihan Saudara \${pelanggan.namaLengkap} adalah sebesar: Rp \${tagihanBersih}\`);
}
`;

  return (
    <>
      <h1>Bab 1: Clean Code & Seni Refactoring</h1>
      <p>
        Banyak programmer pemula bangga jika mereka bisa merancang sebaris kode
        rumit nan pendek, layaknya mantra gaib yang tak dimengerti oleh kawan
        sebelahnya. Padahal, di industri nyata (Tim Startup / Enterprise
        Korporat), kode tersebut dinilai sebagai "Sampah" *(Technical Debt)*.
      </p>

      <h2>Kode Dibaca 10x Lebih Sering Daripada Ditulis</h2>
      <p>
        Prinsip Clean Code *(Kode yang Bersih)* pertama dicetuskan oleh Paman
        Bob (Robert C. Martin). Ia berpendapat bahwa kode yang ideal adalah
        baris bahasa mandiri yang dapat membacakan dirinya sendiri seperti koran
        tanpa perlu menyisipkan banyak paragraf komentar penjelas.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          margin: "20px 0",
          flexWrap: "wrap",
        }}>
        <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
          <h3
            style={{
              color: "#ef4444",
              borderBottom: "2px solid #ef4444",
              paddingBottom: "10px",
            }}>
            Contoh Spaghetti Mistis 🍝
          </h3>
          <InteractiveCodeEditor
            initialCode={codeBad}
            language="javascript"
            hidePreview={true}
          />
        </div>

        <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
          <h3
            style={{
              color: "#10b981",
              borderBottom: "2px solid #10b981",
              paddingBottom: "10px",
            }}>
            Contoh Mahakarya Sastra 📖
          </h3>
          <InteractiveCodeEditor
            initialCode={codeGood}
            language="javascript"
            hidePreview={true}
          />
        </div>
      </div>

      <InfoBox type="tip" title="Apa Itu Refactoring?">
        Proses merombak tulang belakang barisan <i>Kodingan Buruk</i> yang ada
        di kiri layar menjadi sebuah <i>Struktur Profesional Baru</i> (Gambar
        Kanan Layar) tanpa merubah/merusak hasil layar output di mata User,
        itulah yang dinamakan dengan aktivitas <strong>Refactoring</strong>.
      </InfoBox>

      <h2>Prinsip Penamaan Elegan (Naming Conventions)</h2>
      <p>
        Pemberian nama *(Identifer)* menyumbang 80% kebersihan aplikasi kerjamu:
      </p>
      <ul>
        <li>
          <strong>Fungsi: Harus Sebuah KATA KERJA Tumbuk.</strong> (Misalnya
          `tarikDana`, `renderHalaman`, `hapusKomentar`. Jangan beri nama `uang`
          atau `proses`).
        </li>
        <li>
          <strong>
            Boolean (True/False): Harus Bersifat Menjawab YA/TIDAK.
          </strong>{" "}
          (Misal: `isLulus`, `hasPassword`, `canDelete`).
        </li>
        <li>
          <strong>Variabel: Harus Jelas Identitas Benda.</strong> (Hindari
          singkatan singkatan 1 huruf `x, y, data, id, user123`. Gunakanlah
          `emailPengguna`, `nomorPencarian`).
        </li>
      </ul>

      <h2>Prinsip S.O.L.I.D. (Single Responsibility)</h2>
      <p>
        Satu buah fungsi / *function* haram hukumnya mengerjakan segalanya.
        Fungsi memecahkan telor ya hanya fokus meremukkan cangkang telur, jangan
        fungsi telor juga ikut di dalamnnya ditumpangi perintah memasak nasi dan
        menanak lauk!
      </p>
      <p>
        Jika blok panjang kodemu sudah melewati 50 - 100 baris ke bawah, saatnya
        kamu merangkumnya memecahkannya menjadi 3 bongkahan fungsi yang berbeda
        yang saling bantu *(Functions chaining)*.
      </p>
    </>
  );
}
