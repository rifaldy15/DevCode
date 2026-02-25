import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ApiRoutes() {
  return (
    <>
      <h1>API Routes (Backend di dalam Frontend)</h1>
      <p>
        Next.js bukan sekadar kerangka kerja Front-End penampil gambar,
        melainkan sebuah <strong>Full-Stack Framework</strong>. Itu artinya,
        kamu TIDAK perlu lagi menyewa Hosting terpisah untuk menyalakan kodingan
        Backend Node.js Express atau PHP Laravel. Keduanya, Front-End dan
        Back-End bisa menyatu harmonis di dalam satu wadah payung Folder Next.js
        milikmu!
      </p>

      <h2>Membuat API Sendiri (Route Handlers)</h2>
      <p>
        Sama seperti membuat halaman UI React dengan file sakti{" "}
        <code>page.tsx</code>, Next.js menyediakan file khusus bernama{" "}
        <code>route.ts</code> untuk membuat lalu lintas data API (JSON
        Endpoint). Mari kita asumsikan kita ingin membuat url{" "}
        <code>www.webtoko.com/api/produk</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`src/
└── app/
    └── api/
        └── produk/
            └── route.ts  <-- HATI-HATI: Jangan pakai nama page.tsx di sini!`}
      />

      <p>
        Di dalam file <code>route.ts</code> tersebut, kita bisa merespon
        permintaan dari mesin klien (GET, POST, PUT, DELETE).
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="typescript"
        initialCode={`// File: src/app/api/produk/route.ts
import { NextResponse } from 'next/server';

// Menangkap Metode "GET" (Saat browser memanggil alamat URL ini)
export async function GET(request: Request) {
  // Disini kamu BEBAS ngoding sambungan ke Database asli kayak MySQL, MongoDB, Firebase.
  const dataPalsuDB = [
     { id: 1, nama: "Sepatu Kaca Cinderella", harga: 999000 },
     { id: 2, nama: "Baju Zirah Baja", harga: 50000 }
  ];

  // Kembalikan Datanya Dibalut dalam Format JSON yang aman.
  return NextResponse.json(dataPalsuDB);
}`}
      />

      <p>
        Setelah di Deploy, jika orang luar mengetik alamat url Web servermu
        ditambah akhiran <code>/api/produk</code>, browser mereka akan terunduh
        sebuah blok tulisan Kode JSON mentahan siap saji.
      </p>

      <h2>Menerima Data Lemparan Pengunjung (POST Request)</h2>
      <p>
        Lalu, bagaimana logikanya jika pengunjung me-klik tombol{" "}
        <strong>"Bayar Checkout"</strong> dan mengirimkan Kartu Kredit mereka
        untuk kita validasi saldonya dan kita catat ke Database kita?
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="typescript"
        initialCode={`// File: src/app/api/pembayaran/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
     // 1. Ekstrak data paketan yang dibawa disembunyikan pengunjung
     const isiPaketBody = await request.json();
     
     // 2. Misal kita sedot saldo namanya
     const nomorKartu = isiPaketBody.kk;

     // 3. (Ceritanya ngoding Validasi Server-Side yang sangat aman menunjuk Bank)
     if (!nomorKartu) {
        return NextResponse.json(
            { pesan: "Gagal: Tolong Masukkan Angkanya Bos" },
            { status: 400 } // Kembalikan kode Error Merah!
        );
     }

     // 4. Sukses...
     return NextResponse.json(
         { pesan: "Berhasil Dipotong Lunas!", resi: "TRX-94827598" },
         { status: 200 }
     );

  } catch (errorPusat) {
     return NextResponse.json({ pesan: "Server Bank Meledak", errorPusat }, { status: 500 });
  }
}`}
      />

      <InfoBox type="info" title="Hanya Bisa Diakses Server?">
        Benar! Isi file <code>route.ts</code> sama sekali tidak akan pernah ikut
        tercetak dan terlempar ke layar Client (Inspek Elemen Browser User).
        Kode rahasia (Password DB, Token API Kunci Rahasia Pembayaran
        Stripe/Midtrans) akan mati dan aman selamanya dipendam di mesin peladen
        (Server) Vercel.
      </InfoBox>
    </>
  );
}
