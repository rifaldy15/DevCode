import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ApiIntegration() {
  return (
    <>
      <h1>API Integration di Frontend</h1>
      <p>
        Backend API sudah siap! Sekarang saatnya menghubungkan frontend Next.js
        ke Laravel API. Di bab ini kamu akan belajar membuat{" "}
        <strong>API helper library</strong>, mengkonsumsi endpoint dengan{" "}
        <strong>React Query</strong>, dan menampilkan data produk secara nyata
        dari database.
      </p>

      <h2>1. Setup API Helper (lib/api.ts)</h2>
      <p>
        Alih-alih menulis <code>fetch()</code> berulang-ulang di setiap
        komponen, kita buat satu file pusat yang menangani semua panggilan API —
        termasuk menyertakan token otomatis dan error handling:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// File: src/lib/api.ts
// Satu file pusat untuk semua panggilan API

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Helper fetch yang otomatis menyertakan token & handle error
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

  const res = await fetch(\`\${API_BASE}\${endpoint}\`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token && { Authorization: \`Bearer \${token}\` }),
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || \`API Error: \${res.status}\`);
  }

  return res.json();
}

// ============ AUTH API ============
export const authApi = {
  register: (data: RegisterInput) =>
    apiFetch<AuthResponse>("/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data: LoginInput) =>
    apiFetch<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  logout: () =>
    apiFetch("/logout", { method: "POST" }),
  getUser: () =>
    apiFetch<User>("/user"),
};

// ============ PRODUK API ============
export const produkApi = {
  getAll: (params?: string) =>
    apiFetch<PaginatedResponse<Produk>>(\`/produk?\${params || ""}\`),
  getBySlug: (slug: string) =>
    apiFetch<Produk>(\`/produk/\${slug}\`),
};

// ============ ORDER API ============
export const orderApi = {
  create: (data: CreateOrderInput) =>
    apiFetch<Order>("/orders", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getAll: () =>
    apiFetch<Order[]>("/orders"),
};

// ============ TYPES ============
export interface User {
  id: number; name: string; email: string; role: string;
}
export interface Produk {
  id: number; nama: string; slug: string; harga: number;
  stok: number; deskripsi: string; gambar: string;
  kategori: { id: number; nama: string } | null;
}
export interface AuthResponse { user: User; token: string; }
export interface LoginInput { email: string; password: string; }
export interface RegisterInput extends LoginInput {
  nama: string; password_confirmation: string;
}
interface PaginatedResponse<T> {
  data: T[]; current_page: number; last_page: number; total: number;
}
interface CreateOrderInput {
  alamat: string; catatan?: string;
  items: { produk_id: number; jumlah: number }[];
}
interface Order {
  id: number; total: number; status: string; created_at: string;
}`}
      />

      <h2>2. Menampilkan Produk dengan React Query</h2>
      <p>
        Dengan API helper siap, sekarang kita konsumsi data produk di halaman
        menggunakan React Query. Fitur pagination dan pencarian langsung
        terintegrasi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/app/produk/page.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import { produkApi, Produk } from "@/lib/api";
import { useState } from "react";

export default function HalamanProduk() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["produk", search, page],
    queryFn: () => produkApi.getAll(\`search=\${search}&page=\${page}\`),
  });

  if (isLoading) return <SkeletonGrid />;
  if (isError) return <p>Gagal memuat produk.</p>;

  return (
    <div>
      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Cari produk..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="border rounded-lg px-4 py-2 w-full mb-6"
      />

      {/* Grid Produk */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.data.map((produk) => (
          <KartuProduk key={produk.id} produk={produk} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex gap-2 justify-center mt-8">
        {Array.from({ length: data?.last_page || 1 }, (_, i) => (
          <button key={i} onClick={() => setPage(i + 1)}
            className={\`px-3 py-1 rounded \${page === i + 1 ? "bg-orange-500 text-white" : "bg-gray-200"}\`}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}`}
      />

      <h2>3. Halaman Detail Produk</h2>
      <p>
        Halaman dinamis yang menampilkan detail satu produk berdasarkan slug
        dari URL. Tombol "Tambah ke Keranjang" langsung terhubung ke cart store:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/app/produk/[slug]/page.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import { produkApi } from "@/lib/api";
import { useParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export default function DetailProduk() {
  const { slug } = useParams<{ slug: string }>();
  const { tambahKeKeranjang } = useCart();

  const { data: produk, isLoading } = useQuery({
    queryKey: ["produk", slug],
    queryFn: () => produkApi.getBySlug(slug),
  });

  if (isLoading || !produk) return <p>Memuat...</p>;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={produk.gambar || "/placeholder.jpg"} alt={produk.nama}
           className="rounded-xl w-full" />

      <div>
        <span className="text-sm text-gray-500">
          {produk.kategori?.nama || "Tanpa Kategori"}
        </span>
        <h1 className="text-3xl font-bold mt-2">{produk.nama}</h1>
        <p className="text-2xl font-bold text-orange-500 mt-4">
          Rp {produk.harga.toLocaleString("id-ID")}
        </p>
        <p className="text-gray-600 mt-4">{produk.deskripsi}</p>
        <p className="text-sm text-gray-400 mt-2">Stok: {produk.stok}</p>

        <button
          onClick={() => tambahKeKeranjang(produk)}
          disabled={produk.stok === 0}
          className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg
                     hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed">
          {produk.stok > 0 ? "🛒 Tambah ke Keranjang" : "Stok Habis"}
        </button>
      </div>
    </div>
  );
}`}
      />

      <h2>4. Environment Variables</h2>
      <p>
        URL API disimpan sebagai environment variable agar mudah diganti saat
        deploy ke production. Di Next.js, gunakan prefix
        <code>NEXT_PUBLIC_</code> agar accessible di browser:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# File: frontend/.env.local (Next.js)
# Prefix NEXT_PUBLIC_ agar bisa diakses di browser!
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# File: backend/.env (Laravel)
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000`}
      />

      <InfoBox
        type="warning"
        title="Jangan Simpan Token di localStorage untuk Production!">
        Menyimpan JWT token di <code>localStorage</code> rentan terhadap
        serangan XSS. Untuk production, gunakan{" "}
        <strong>httpOnly cookies</strong> via Laravel Sanctum SPA
        Authentication. Di bab ini kita menggunakan localStorage untuk kemudahan
        belajar, tapi ingat untuk selalu menggunakan cookies di aplikasi nyata!
      </InfoBox>
    </>
  );
}
