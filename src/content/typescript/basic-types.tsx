import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function BasicTypes() {
  return (
    <>
      <h1>Basic Types: Menguasai Tipe Data TypeScript</h1>
      <p>
        Di bab sebelumnya kamu sudah berkenalan dengan <code>string</code>,{" "}
        <code>number</code>, dan <code>boolean</code>. Sekarang kita akan
        menyelami tipe data yang lebih kaya dan canggih — fondasi yang akan
        membuat kodemu jauh lebih aman dan ekspresif.
      </p>

      <h2>1. Object Type</h2>
      <p>
        Objek di TypeScript tidak hanya menyimpan data — ia punya{" "}
        <strong>bentuk (shape)</strong> yang harus dipatuhi. Kamu bisa
        menentukan properti apa saja yang wajib ada, mana yang opsional, dan
        mana yang tidak boleh diubah setelah dibuat:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Mendefinisikan bentuk (shape) dari sebuah objek
let mahasiswa: {
  nama: string;
  umur: number;
  aktif: boolean;
  jurusan?: string; // Opsional (boleh ada, boleh tidak)
} = {
  nama: "Siti Nurhaliza",
  umur: 21,
  aktif: true,
  // jurusan tidak diisi — tidak masalah karena opsional!
};

// ⚠️ Menambahkan properti yang tidak didefinisikan → ERROR!
// mahasiswa.ipk = 3.9; ← 🚨 Property 'ipk' does not exist`}
      />

      <h2>2. Array &amp; Tuple</h2>
      <p>
        Array di TypeScript memastikan semua elemen bertipe sama. Sedangkan{" "}
        <strong>Tuple</strong> adalah array spesial yang menentukan tipe{" "}
        <em>per posisi</em> — cocok untuk data yang punya urutan bermakna
        seperti koordinat atau record database:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Array — kumpulan tipe yang sama
let buah: string[] = ["Apel", "Mangga", "Jeruk"];
let skorUjian: number[] = [95, 88, 72];

// Alternatif penulisan (Generic syntax)
let warna: Array<string> = ["merah", "biru", "hijau"];

// Array multi-tipe (Union)
let campuran: (string | number)[] = ["Ahmad", 22, "coding", 95];

// Tuple — array dengan tipe TETAP per posisi dan jumlah pasti
let userRecord: [string, number, boolean] = ["Budi", 25, true];
//                nama     umur    aktif

// ❌ Error jika tipe posisinya salah:
// let broken: [string, number] = [42, "oops"]; ← 🚨

// readonly Tuple — tidak bisa diubah setelah dibuat
let titikAwal: readonly [number, number] = [0, 0];
// titikAwal[0] = 5; ← 🚨 Cannot assign to '0' because it is a read-only property`}
      />

      <h2>3. Union &amp; Intersection Types</h2>
      <p>
        Union (<code>|</code>) dan Intersection (<code>&amp;</code>) adalah dua
        operator tipe paling powerful di TypeScript. Union berarti{" "}
        <em>"bisa salah satu"</em>, sedangkan Intersection berarti{" "}
        <em>"harus punya semuanya"</em>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// UNION TYPE ( | ) — "bisa tipe A ATAU tipe B"
type StatusPembayaran = "pending" | "sukses" | "gagal" | "refund";

function prosesStatus(status: StatusPembayaran) {
  switch (status) {
    case "sukses": return "✅ Pembayaran berhasil!";
    case "pending": return "⏳ Menunggu konfirmasi...";
    case "gagal": return "❌ Pembayaran gagal";
    case "refund": return "💰 Dana dikembalikan";
  }
}

// INTERSECTION TYPE ( & ) — "gabungkan tipe A DAN tipe B"
type Biodata = { nama: string; umur: number };
type Kontak = { email: string; telepon: string };

type ProfilLengkap = Biodata & Kontak;
// ProfilLengkap WAJIB punya: nama, umur, email, DAN telepon

const profil: ProfilLengkap = {
  nama: "Dewi",
  umur: 23,
  email: "dewi@mail.com",
  telepon: "+628123456789",
};`}
      />

      <h2>4. Type Narrowing (Penyempitan Tipe)</h2>
      <p>
        Saat menggunakan Union Type, TypeScript perlu tahu tipe pastinya sebelum
        kamu bisa menggunakannya. Proses ini disebut <strong>narrowing</strong>:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`function prosesInput(input: string | number) {
  // TypeScript belum tahu apakah ini string atau number...

  if (typeof input === "string") {
    // ✅ Di sini, TypeScript PASTI tahu input = string
    console.log(input.toUpperCase()); // Method string aman dipakai!
  } else {
    // ✅ Di sini, TypeScript PASTI tahu input = number
    console.log(input.toFixed(2)); // Method number aman dipakai!
  }
}

// Narrowing dengan 'in' operator (untuk objek)
type Kucing = { mengeong: () => void };
type Anjing = { menggonggong: () => void };

function suaraBinatang(hewan: Kucing | Anjing) {
  if ("mengeong" in hewan) {
    hewan.mengeong(); // TypeScript tahu ini Kucing
  } else {
    hewan.menggonggong(); // TypeScript tahu ini Anjing
  }
}`}
      />

      <h2>5. Type Assertion</h2>
      <p>
        Kadang <em>kamu</em> lebih tahu tipe data yang sebenarnya daripada
        TypeScript — misalnya saat mengambil elemen DOM. Type Assertion
        memungkinkanmu memberitahu compiler:{" "}
        <em>"Percayalah, saya tahu ini bertipe apa"</em>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Kadang KAMU lebih tahu tipe datanya daripada TypeScript
// (misalnya saat mengambil elemen DOM)

// Cara 1: keyword 'as'
const inputNama = document.getElementById("nama") as HTMLInputElement;
inputNama.value = "Budi";  // Aman! TypeScript tahu ini HTMLInputElement

// Cara 2: angle bracket (tidak bisa di file .tsx / React)
const inputEmail = <HTMLInputElement>document.getElementById("email");

// ⚠️ PERINGATAN: Type Assertion TIDAK mengubah nilai di runtime!
// Ini hanya memberitahu TypeScript untuk "percaya" kepadamu.
// Jika kamu salah, bug-nya akan muncul di runtime!`}
      />

      <InfoBox type="info" title="Type Alias vs Interface — Mana yang Dipakai?">
        Keduanya bisa mendefinisikan bentuk objek, tapi ada perbedaan halus:
        <br />
        <code>type</code> — Bisa untuk union, intersection, primitive, tuple.
        Lebih fleksibel.
        <br />
        <code>interface</code> — Khusus untuk objek dan class. Bisa di-extend
        dan di-merge.
        <br />
        <br />
        Aturan praktis: Gunakan <code>interface</code> untuk bentuk objek dan
        API contract. Gunakan <code>type</code> untuk segala hal lainnya (union,
        utility types, dsb).
      </InfoBox>
    </>
  );
}
