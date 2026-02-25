import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function FinalisasiDemo() {
  return (
    <>
      <h1>Finalisasi &amp; Demo Project</h1>
      <p>
        Selamat! 🎉 Kamu sudah berhasil membangun aplikasi fullstack dari nol.
        Di bab terakhir ini, kita akan melakukan finishing touch — memastikan
        semuanya terhubung sempurna, menambahkan halaman checkout, polesan UI,
        dan mempersiapkan project untuk dipresentasikan atau di-deploy.
      </p>

      <h2>1. Halaman Checkout (Menggabungkan Semuanya)</h2>
      <p>
        Halaman checkout adalah puncak integrasi — menggabungkan data keranjang
        (Zustand), autentikasi (AuthContext), dan API call (React Query
        mutation) dalam satu alur:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/app/checkout/page.tsx
"use client";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/context/AuthContext";
import { orderApi } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

export default function CheckoutPage() {
  const { items, totalHarga, kosongkanKeranjang } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [alamat, setAlamat] = useState("");

  const mutation = useMutation({
    mutationFn: () =>
      orderApi.create({
        alamat,
        items: items.map(i => ({
          produk_id: i.produk.id,
          jumlah: i.jumlah,
        })),
      }),
    onSuccess: () => {
      kosongkanKeranjang();
      router.push("/orders?sukses=true");
    },
  });

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Keranjang Kosong</h2>
        <p className="text-gray-500 mb-6">
          Tambahkan produk terlebih dahulu sebelum checkout.
        </p>
        <a href="/produk" className="text-orange-500 underline">
          ← Lihat Produk
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      {/* Ringkasan Pesanan */}
      <div className="bg-gray-50 rounded-xl p-6 mb-6">
        <h3 className="font-bold mb-4">Ringkasan Pesanan</h3>
        {items.map(item => (
          <div key={item.produk.id} className="flex justify-between py-2 border-b">
            <span>{item.produk.nama} × {item.jumlah}</span>
            <span>Rp {(item.produk.harga * item.jumlah).toLocaleString("id-ID")}</span>
          </div>
        ))}
        <div className="flex justify-between py-3 font-bold text-lg">
          <span>Total</span>
          <span className="text-orange-500">
            Rp {totalHarga().toLocaleString("id-ID")}
          </span>
        </div>
      </div>

      {/* Form Alamat */}
      <textarea placeholder="Alamat pengiriman lengkap..." value={alamat}
        onChange={(e) => setAlamat(e.target.value)} required rows={3}
        className="w-full border rounded-lg px-4 py-3 mb-6" />

      <button onClick={() => mutation.mutate()}
        disabled={!alamat || mutation.isPending}
        className="w-full bg-orange-500 text-white py-4 rounded-xl text-lg
                   font-bold hover:bg-orange-600 disabled:opacity-50">
        {mutation.isPending ? "⏳ Memproses..." : "🛒 Buat Pesanan"}
      </button>

      {mutation.isError && (
        <p className="text-red-500 mt-4 text-center">
          Gagal membuat pesanan. Coba lagi.
        </p>
      )}
    </div>
  );
}`}
      />

      <h2>2. Checklist Sebelum Deploy</h2>
      <p>
        Sebelum mempublikasikan project ke internet, pastikan semua item dalam
        checklist ini tercentang. Ini mencegah bug dan kerentanan keamanan di
        production:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`✅ CHECKLIST FINALISASI PROJECT

BACKEND (Laravel):
  □ Semua endpoint API berfungsi (test dengan Postman)
  □ Validasi input di semua endpoint POST/PUT
  □ CORS configured untuk domain frontend
  □ .env production: APP_ENV=production, APP_DEBUG=false
  □ Database migration & seeder siap
  □ Password di-hash, tidak pernah disimpan mentah
  □ Rate limiting aktif di API

FRONTEND (Next.js):
  □ Semua halaman terender tanpa error
  □ Loading states & error handling di setiap fetch
  □ Responsive di mobile & desktop
  □ Form validasi di sisi client
  □ Protected routes untuk halaman yang butuh login
  □ Environment variables dikonfigurasi (.env.local)
  □ Meta tags & SEO dasar

KEAMANAN:
  □ CSRF protection aktif
  □ XSS prevention (escape output)
  □ SQL injection prevention (Eloquent/Query Builder)
  □ Token disimpan aman (httpOnly cookie di production)
  □ HTTPS di production

DEPLOYMENT:
  □ Backend → VPS / Shared Hosting / Railway / Render
  □ Frontend → Vercel / Netlify
  □ Database → PlanetScale / Railway / VPS MySQL
  □ Domain & SSL certificate configured`}
      />

      <h2>3. Opsi Deployment</h2>
      <p>
        Ada dua tingkatan deployment — gratis untuk portfolio/demo dan berbayar
        untuk aplikasi production serius:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`GRATIS & MUDAH (Untuk Demo/Portfolio):
┌────────────────┬──────────────────────────────────────┐
│ Komponen       │ Platform Gratis                      │
├────────────────┼──────────────────────────────────────┤
│ Frontend       │ Vercel (tinggal push ke GitHub!)     │
│ Backend API    │ Railway / Render (free tier)         │
│ Database       │ PlanetScale / Railway MySQL          │
└────────────────┴──────────────────────────────────────┘

PRODUCTION (Untuk Aplikasi Serius):
┌────────────────┬──────────────────────────────────────┐
│ Komponen       │ Platform                             │
├────────────────┼──────────────────────────────────────┤
│ Frontend       │ Vercel Pro / AWS CloudFront          │
│ Backend API    │ VPS (DigitalOcean, Contabo, IDCloudH)│
│ Database       │ Managed MySQL/PostgreSQL             │
│ Storage        │ AWS S3 / Cloudflare R2 (untuk gambar)│
└────────────────┴──────────────────────────────────────┘`}
      />

      <h2>4. Deploy Frontend ke Vercel</h2>
      <p>
        Vercel adalah platform deployment tercepat untuk Next.js — tinggal
        hubungkan dengan GitHub dan klik Deploy:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# 1. Push kode frontend ke GitHub
cd frontend
git init
git add .
git commit -m "Initial commit - TokoKu Frontend"
git remote add origin https://github.com/username/tokoku-frontend.git
git push -u origin main

# 2. Buka vercel.com → "New Project" → Pilih repo GitHub
# 3. Set Environment Variables di dashboard Vercel:
#    NEXT_PUBLIC_API_URL = https://api.tokoku.com/api
# 4. Klik Deploy!
# ✅ Frontend live di: https://tokoku.vercel.app`}
      />

      <h2>5. Tips Presentasi Demo</h2>
      <ul>
        <li>
          <strong>Siapkan data dummy yang rapi</strong> — Buat 10-15 produk
          dengan gambar, nama, dan harga yang masuk akal. Jangan pakai
          &quot;test123&quot; atau &quot;asdfgh&quot;.
        </li>
        <li>
          <strong>Siapkan 2 akun</strong> — Satu akun admin (untuk demo CRUD),
          satu akun user biasa (untuk demo belanja).
        </li>
        <li>
          <strong>Tunjukkan flow lengkap</strong> — Register → Login → Browse
          Produk → Tambah ke Keranjang → Checkout → Lihat Riwayat.
        </li>
        <li>
          <strong>Tunjukkan responsivitas</strong> — Buka di mobile atau resize
          browser untuk menunjukkan website responsif.
        </li>
        <li>
          <strong>Jelaskan arsitektur</strong> — Gambar diagram Frontend ↔ API ↔
          Database saat presentasi.
        </li>
      </ul>

      <InfoBox
        type="info"
        title="🎓 Selamat! Kamu Telah Menyelesaikan Capstone!">
        Dengan menyelesaikan project ini, kamu telah membuktikan kemampuanmu
        membangun aplikasi fullstack dari nol — mulai dari desain database,
        backend API, hingga frontend interaktif. Ini adalah kompetensi yang
        dicari oleh perusahaan teknologi di seluruh Indonesia. Tambahkan project
        ini ke <strong>portfolio GitHub</strong>-mu dan jadikan bahan presentasi
        saat melamar kerja!
      </InfoBox>
    </>
  );
}
