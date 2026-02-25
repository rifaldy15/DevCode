import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ApiRoutesActions() {
  return (
    <>
      <h1>API Routes &amp; Server Actions</h1>
      <p>
        Next.js bukan cuma framework frontend — ia juga bisa menjadi{" "}
        <strong>backend API sekaligus</strong>! Kamu tidak perlu membuat server
        Express.js terpisah untuk endpoint sederhana. Cukup buat file khusus di
        dalam folder <code>app/api/</code>, dan boom — jadilah REST API.
      </p>

      <h2>1. Route Handlers (REST API di Next.js)</h2>
      <p>
        Route Handler adalah cara Next.js App Router membuat endpoint API. Cukup
        buat file bernama <code>route.ts</code> di dalam folder{" "}
        <code>app/api/</code>, dan ekspor fungsi sesuai HTTP method-nya.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// File: app/api/produk/route.ts
import { NextResponse } from "next/server";

// 📦 Data sementara (di project nyata, ini dari Database)
let produkList = [
  { id: 1, nama: "Laptop Gaming", harga: 15000000 },
  { id: 2, nama: "Mouse Wireless", harga: 350000 },
];

// GET /api/produk — Ambil semua produk
export async function GET() {
  return NextResponse.json(produkList);
}

// POST /api/produk — Tambah produk baru
export async function POST(request: Request) {
  const body = await request.json();
  const produkBaru = {
    id: produkList.length + 1,
    nama: body.nama,
    harga: body.harga,
  };
  produkList.push(produkBaru);

  return NextResponse.json(produkBaru, { status: 201 });
}`}
      />

      <h3>Dynamic Route API</h3>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// File: app/api/produk/[id]/route.ts
import { NextResponse } from "next/server";

// GET /api/produk/1 — Ambil produk by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  const produk = produkList.find(p => p.id === Number(id));

  if (!produk) {
    return NextResponse.json(
      { error: "Produk tidak ditemukan" },
      { status: 404 }
    );
  }
  return NextResponse.json(produk);
}

// DELETE /api/produk/1 — Hapus produk by ID
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  // ... logika hapus dari database
  return NextResponse.json({ message: "Produk berhasil dihapus" });
}`}
      />

      <h2>2. Server Actions (Revolusi Pengganti API)</h2>
      <p>
        Inilah fitur paling revolusioner di Next.js modern:{" "}
        <strong>Server Actions</strong>. Bayangkan kamu bisa memanggil fungsi
        server langsung dari form HTML tanpa membuat endpoint API, tanpa fetch,
        tanpa useState loading — semuanya ditangani Next.js secara otomatis!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: app/kontak/page.tsx
// Server Action langsung didefinisikan di Server Component!

import { revalidatePath } from "next/cache";

// Fungsi ini berjalan 100% di SERVER, bukan di browser!
async function kirimPesan(formData: FormData) {
  "use server"; // ← Tanda sakti! Fungsi ini jadi Server Action

  const nama = formData.get("nama") as string;
  const pesan = formData.get("pesan") as string;

  // Simpan ke database (contoh: Prisma, Drizzle, dsb)
  await db.pesan.create({ data: { nama, pesan } });

  // Refresh halaman agar data terbaru muncul
  revalidatePath("/kontak");
}

export default function HalamanKontak() {
  return (
    <form action={kirimPesan}> {/* ← Langsung panggil fungsi server! */}
      <input name="nama" placeholder="Nama kamu" required />
      <textarea name="pesan" placeholder="Tulis pesan..." required />
      <button type="submit">Kirim Pesan</button>
    </form>
  );
}

// ✨ TIDAK ADA: useState, useEffect, fetch(), try-catch, loading state
// ✨ Next.js mengurus SEMUANYA di balik layar!`}
      />

      <InfoBox type="info" title="Server Action vs Route Handler — Pilih Mana?">
        <strong>Server Actions</strong> cocok untuk: form submission, CRUD
        operasi dari UI, mutasi data yang terikat langsung dengan halaman.
        <br />
        <strong>Route Handlers</strong> cocok untuk: REST API yang dikonsumsi
        oleh pihak luar (mobile app, webhook), endpoint yang tidak terikat UI.
        <br />
        <br />
        Aturan sederhana: Jika datanya dari <em>form di halamanmu sendiri</em>,
        pakai Server Action. Jika datanya untuk <em>konsumen luar</em>, pakai
        Route Handler.
      </InfoBox>

      <h2>3. useFormStatus &amp; useActionState (UX Halus)</h2>
      <p>
        Untuk memberikan feedback loading saat Server Action berjalan, React
        menyediakan hooks khusus yang bisa kamu pakai di Client Component:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: components/TombolSubmit.tsx
"use client";
import { useFormStatus } from "react-dom";

export function TombolSubmit() {
  const { pending } = useFormStatus(); // Otomatis tahu form sedang diproses!

  return (
    <button type="submit" disabled={pending}>
      {pending ? "⏳ Mengirim..." : "Kirim Pesan"}
    </button>
  );
}

// Cara pakai di Server Component form:
// <form action={kirimPesan}>
//   <input name="nama" />
//   <TombolSubmit />  ← Client Component kecil di dalam Server Component
// </form>`}
      />

      <InfoBox type="tip" title="Revalidasi: Senjata Penyegar Data">
        Setelah Server Action berhasil, gunakan{" "}
        <code>revalidatePath(&quot;/halaman&quot;)</code> untuk menyegarkan
        cache halaman tertentu, atau{" "}
        <code>revalidateTag(&quot;produk&quot;)</code> untuk menyegarkan semua
        fetch yang ditandai tag tersebut. Data lama akan otomatis diganti data
        baru tanpa perlu reload halaman!
      </InfoBox>
    </>
  );
}
