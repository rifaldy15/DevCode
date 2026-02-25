import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function InterfacesTypes() {
  return (
    <>
      <h1>Interfaces &amp; Types Lanjutan</h1>
      <p>
        Sekarang kita masuk ke senjata yang paling sering kamu gunakan di dunia
        nyata TypeScript: <strong>Interface</strong> dan{" "}
        <strong>Type Alias</strong>. Keduanya memungkinkan kamu mendefinisikan
        &quot;kontrak&quot; bentuk data — seperti membuat cetakan kue: semua kue
        yang keluar harus berbentuk sama persis.
      </p>

      <h2>1. Interface — Kontrak Bentuk Objek</h2>
      <p>
        Interface seperti formulir resmi: ia mendefinisikan properti apa saja
        yang <strong>wajib</strong> dimiliki sebuah objek. Jika ada yang kurang
        atau salah tipe, TypeScript langsung menolak:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Mendefinisikan kontrak bentuk data User
interface User {
  id: number;
  nama: string;
  email: string;
  umur?: number;          // Opsional
  readonly createdAt: Date; // Tidak bisa diubah setelah dibuat
}

// Semua objek bertipe User WAJIB mengikuti kontrak ini
const admin: User = {
  id: 1,
  nama: "Admin Utama",
  email: "admin@devcode.id",
  createdAt: new Date(),
};

// admin.createdAt = new Date(); ← 🚨 Error! readonly!`}
      />

      <h2>2. Extending Interface (Warisan)</h2>
      <p>
        Sama seperti class di OOP, interface bisa <strong>mewarisi</strong>{" "}
        interface lain. Ini sangat berguna untuk membangun tipe data bertingkat
        tanpa duplikasi kode:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Interface bisa mewarisi interface lain (seperti OOP Class!)
interface Biodata {
  nama: string;
  umur: number;
}

interface Kontak {
  email: string;
  telepon: string;
}

// Gabungkan kedua interface dengan extends
interface Karyawan extends Biodata, Kontak {
  jabatan: string;
  gaji: number;
}

// Karyawan WAJIB punya: nama, umur, email, telepon, jabatan, gaji
const staff: Karyawan = {
  nama: "Rina",
  umur: 28,
  email: "rina@perusahaan.com",
  telepon: "+628111222333",
  jabatan: "Frontend Developer",
  gaji: 12000000,
};`}
      />

      <h2>3. Type Alias — Lebih Fleksibel</h2>
      <p>
        Jika Interface khusus untuk bentuk objek, <code>type</code> bisa
        melakukan lebih banyak hal — mulai dari union, intersection, tuple,
        hingga tipe primitif custom:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Type Alias bisa melakukan hal yang interface tidak bisa:

// 1. Union Type
type StatusOrder = "pending" | "diproses" | "dikirim" | "selesai";

// 2. Tipe primitif
type ID = string | number;

// 3. Tuple
type Koordinat = [latitude: number, longitude: number];

// 4. Utility / Mapped Types
type UserPreview = Pick<User, "id" | "nama">; // Ambil properti tertentu saja

// 5. Intersection (gabungan)
type AdminUser = User & { role: "admin"; permissions: string[] };`}
      />

      <h2>4. Utility Types (Senjata Rahasia!)</h2>
      <p>
        TypeScript menyediakan tipe utilitas bawaan yang sangat berguna untuk
        memanipulasi tipe lain tanpa mendefinisikan ulang:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`interface Produk {
  id: number;
  nama: string;
  harga: number;
  stok: number;
  deskripsi: string;
}

// Partial<T> — Semua properti jadi opsional
// Cocok untuk fungsi UPDATE yang hanya kirim field yang berubah
type UpdateProduk = Partial<Produk>;
// Sama dengan: { id?: number; nama?: string; harga?: number; ... }

// Required<T> — Semua properti jadi wajib (kebalikan Partial)
type ProdukWajib = Required<Produk>;

// Pick<T, Keys> — Ambil properti tertentu saja
type ProdukPreview = Pick<Produk, "id" | "nama" | "harga">;
// Sama dengan: { id: number; nama: string; harga: number }

// Omit<T, Keys> — Buang properti tertentu
type ProdukTanpaId = Omit<Produk, "id">;
// Sama dengan: { nama: string; harga: number; stok: number; deskripsi: string }

// Record<Keys, Type> — Membuat tipe objek dari kunci dan nilai
type HargaPerKota = Record<string, number>;
const harga: HargaPerKota = {
  jakarta: 50000,
  bandung: 45000,
  surabaya: 42000,
};

// Readonly<T> — Semua properti jadi readonly
type ProdukBeku = Readonly<Produk>;`}
      />

      <InfoBox type="tip" title="Cheat Sheet Utility Types">
        <code>Partial</code> → Form update (hanya kirim field yang berubah)
        <br />
        <code>Pick</code> → API response preview (hanya field tertentu)
        <br />
        <code>Omit</code> → Form create (tanpa id yang auto-generate)
        <br />
        <code>Record</code> → Mapping/dictionary (nama kota → harga)
        <br />
        <code>Readonly</code> → Config/constant yang tidak boleh berubah
      </InfoBox>

      <h2>5. Index Signature &amp; Mapped Types</h2>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Index Signature — objek dengan kunci dinamis
interface Konfigurasi {
  appName: string;                // Kunci tetap
  [kunci: string]: string;       // Kunci apapun, nilainya string
}

const config: Konfigurasi = {
  appName: "DevCode",
  tema: "gelap",
  bahasa: "id",
  versi: "2.0",
};

// keyof — mengambil semua nama kunci dari sebuah tipe
type KunciProduk = keyof Produk;
// Sama dengan: "id" | "nama" | "harga" | "stok" | "deskripsi"

// Fungsi type-safe untuk mengakses properti objek
function ambilNilai<T, K extends keyof T>(objek: T, kunci: K): T[K] {
  return objek[kunci];
}

const hargaLaptop = ambilNilai({ nama: "Laptop", harga: 15000000 }, "harga");
// TypeScript tahu hasilnya: number`}
      />

      <InfoBox type="info" title="Interface vs Type — Keputusan Final">
        Di project React/Next.js modern, konvensi yang paling umum:
        <br />— Gunakan <code>interface</code> untuk props komponen dan API
        responses
        <br />— Gunakan <code>type</code> untuk union, utility, dan tipe
        kompleks
        <br />
        Keduanya bisa saling menggantikan untuk objek sederhana. Pilih satu
        konvensi dan konsisten!
      </InfoBox>
    </>
  );
}
