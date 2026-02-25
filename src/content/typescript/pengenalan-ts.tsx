import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function PengenalanTs() {
  return (
    <>
      <h1>Pengenalan TypeScript</h1>
      <p>
        Bayangkan kamu membangun rumah besar bertingkat 10, tapi semua pekerja
        konstruksi tidak punya cetak biru (blueprint) — mereka hanya
        menebak-nebak ukuran tiang, posisi pipa, dan sambungan kabel listrik.
        Hasilnya? Gedung runtuh saat ujian gempa bumi pertama.{" "}
        <strong>Itulah JavaScript tanpa TypeScript.</strong>
      </p>
      <p>
        <strong>TypeScript</strong> adalah JavaScript yang dilengkapi{" "}
        <em>cetak biru tipe data</em>. Ia menambahkan sistem <em>type</em>{" "}
        (tipe) ke JavaScript sehingga errornya tertangkap{" "}
        <strong>saat menulis kode</strong> (compile time), bukan saat user
        menekan tombol di production. TypeScript diciptakan oleh Microsoft dan
        kini menjadi standar industri di React, Next.js, Angular, dan Node.js.
      </p>

      <h2>1. Mengapa TypeScript?</h2>
      <p>
        Lihat perbandingan antara JavaScript biasa dan TypeScript di bawah ini.
        Di JavaScript, bug bisa bersembunyi diam-diam sampai user yang menemukan
        nya. Di TypeScript, editor langsung berteriak merah sebelum kode sempat
        dijalankan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="javascript"
        initialCode={`// ❌ JavaScript Biasa — Error diam-diam tanpa peringatan!
function hitungTotal(harga, jumlah) {
  return harga * jumlah;
}

// BUG: Mengirim STRING, bukan NUMBER!
hitungTotal("seratus", "lima");
// Hasil: NaN (Not a Number) — JavaScript DIAM saja, tidak protes!
// Bug ini baru ketahuan saat user komplain "totalnya aneh di halaman checkout"`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// ✅ TypeScript — Error langsung terdeteksi SEBELUM aplikasi jalan!
function hitungTotal(harga: number, jumlah: number): number {
  return harga * jumlah;
}

// 🚨 TypeScript langsung berteriak MERAH di editor:
// hitungTotal("seratus", "lima");
// Error: Argument of type 'string' is not assignable to parameter of type 'number'

// ✅ Hanya bisa dipanggil dengan benar:
hitungTotal(50000, 3); // 150000`}
      />

      <h2>2. Instalasi &amp; Setup</h2>
      <p>
        Kabar baik: jika kamu menggunakan Next.js atau Vite, TypeScript sudah
        siap pakai tanpa konfigurasi tambahan! Untuk project Node.js atau
        project custom, berikut cara instalasinya:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Di project yang sudah ada (React, Next.js, Node.js):
npm install -D typescript @types/node

# Buat file konfigurasi TypeScript
npx tsc --init
# Hasilnya: tsconfig.json (atur strictness, target, dsb.)

# Compile file .ts → .js
npx tsc namafile.ts

# 💡 Di Next.js dan Vite, TypeScript sudah bawaan tanpa setup tambahan!
# Cukup buat file .tsx dan langsung coding!`}
      />

      <h2>3. Tipe Data Dasar</h2>
      <p>
        TypeScript menambahkan <em>type annotation</em> (anotasi tipe) setelah
        nama variabel menggunakan tanda titik dua <code>:</code>. Berikut semua
        tipe dasar yang perlu kamu kuasai — dari primitif hingga enum:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Annotasi Tipe Dasar TypeScript
let nama: string = "Ahmad";
let umur: number = 22;
let aktif: boolean = true;

// Array
let hobi: string[] = ["coding", "gaming", "baca buku"];
let nilaiUjian: number[] = [95, 88, 72, 100];

// Tuple (array dengan tipe tetap per posisi)
let koordinat: [number, number] = [106.8456, -6.2088]; // [lng, lat]

// Enum (daftar pilihan tetap)
enum StatusPesanan {
  Menunggu = "MENUNGGU",
  Diproses = "DIPROSES",
  Dikirim = "DIKIRIM",
  Selesai = "SELESAI",
}
let status: StatusPesanan = StatusPesanan.Diproses;

// Union Type (bisa salah satu dari beberapa tipe)
let nilaiInput: string | number = "100";
nilaiInput = 100; // Juga valid!

// Literal Type (nilai spesifik yang diizinkan)
let tema: "terang" | "gelap" = "gelap";
// tema = "biru"; ← 🚨 Error! Hanya boleh "terang" atau "gelap"`}
      />

      <h2>4. Fungsi dengan Tipe</h2>
      <p>
        Fungsi di TypeScript bisa diberi tipe pada parameter{" "}
        <strong>dan</strong> return value-nya. Ini menjamin fungsi selalu
        dipanggil dengan argumen yang benar dan selalu mengembalikan tipe data
        yang diharapkan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Fungsi dengan parameter dan return type
function sambut(nama: string, umur: number): string {
  return \`Halo \${nama}, umurmu \${umur} tahun!\`;
}

// Arrow function dengan tipe
const hitungDiskon = (harga: number, persen: number): number => {
  return harga - (harga * persen / 100);
};

// Parameter opsional (tambahkan ?)
function buatProfil(nama: string, bio?: string): string {
  return bio ? \`\${nama}: \${bio}\` : nama;
}
buatProfil("Budi");              // ✅ Valid
buatProfil("Budi", "Developer"); // ✅ Valid juga

// Parameter default
function sapa(nama: string, salam: string = "Halo"): string {
  return \`\${salam}, \${nama}!\`;
}
sapa("Ani");        // "Halo, Ani!"
sapa("Ani", "Hi");  // "Hi, Ani!"`}
      />

      <InfoBox type="info" title="any, unknown, dan never">
        <code>any</code> — Menerima tipe apapun (hindari! Ini mematikan kekuatan
        TypeScript).
        <br />
        <code>unknown</code> — Mirip any, tapi lebih aman karena harus di-cek
        dulu sebelum dipakai.
        <br />
        <code>never</code> — Fungsi yang tidak pernah return (throw error atau
        loop tak terbatas).
        <br />
        <br />
        Aturan emas:{" "}
        <em>
          Jangan pernah pakai <code>any</code> kecuali benar-benar terpaksa.
          Gunakan <code>unknown</code> jika tidak tahu tipenya.
        </em>
      </InfoBox>

      <InfoBox type="tip" title="TypeScript = JavaScript + Superpowers">
        Semua kode JavaScript yang valid adalah kode TypeScript yang valid juga!
        Kamu bisa migrasi secara bertahap — rename <code>.js</code> →{" "}
        <code>.ts</code>, lalu tambahkan tipe sedikit demi sedikit. Tidak perlu
        rewrite dari nol!
      </InfoBox>
    </>
  );
}
