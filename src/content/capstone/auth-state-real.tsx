import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function AuthStateReal() {
  return (
    <>
      <h1>Auth &amp; State Management di Aplikasi Nyata</h1>
      <p>
        Sekarang kita akan menangani bagian paling krusial dari aplikasi
        fullstack: <strong>autentikasi</strong> (siapa yang login?) dan{" "}
        <strong>state management</strong> (keranjang belanja, data user). Di bab
        ini kita akan membangun sistem login, proteksi halaman, dan keranjang
        belanja yang persisten.
      </p>

      <h2>1. Auth Context (Global State Login)</h2>
      <p>
        Kita buat Context yang menyimpan data user dan token secara global.
        Semua komponen bisa mengakses status login tanpa prop drilling:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/context/AuthContext.tsx
"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authApi, User } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cek token saat pertama kali load
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      authApi.getUser()
        .then(setUser)
        .catch(() => {
          localStorage.removeItem("token");
          setToken(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    localStorage.setItem("token", res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const logout = async () => {
    await authApi.logout().catch(() => {});
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook untuk akses auth
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus di dalam AuthProvider");
  return ctx;
};`}
      />

      <h2>2. Halaman Login</h2>
      <p>
        Form login yang memanggil <code>useAuth().login()</code> dan mengarahkan
        user ke homepage setelah berhasil. Error dari API ditampilkan langsung
        di form:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/app/login/page.tsx
"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/"); // Redirect ke homepage setelah login
    } catch (err: any) {
      setError(err.message || "Login gagal. Periksa email dan password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6">
      <h1 className="text-2xl font-bold mb-6">Login ke TokoKu</h1>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
          className="w-full border rounded-lg px-4 py-2" />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required
          className="w-full border rounded-lg px-4 py-2" />
        <button type="submit" disabled={loading}
          className="w-full bg-orange-500 text-white py-3 rounded-lg
                     hover:bg-orange-600 disabled:opacity-50">
          {loading ? "Memproses..." : "Login"}
        </button>
      </form>
    </div>
  );
}`}
      />

      <h2>3. Proteksi Halaman (Route Guard)</h2>
      <p>
        Komponen wrapper yang secara otomatis meredirect user ke halaman login
        jika belum terautentikasi. Bungkus halaman yang butuh login dengan
        komponen ini:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/components/ProtectedRoute.tsx
"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login"); // Redirect jika tidak login
    }
  }, [user, isLoading, router]);

  if (isLoading) return <p className="text-center py-20">Memuat...</p>;
  if (!user) return null;

  return <>{children}</>;
}

// Pemakaian di halaman yang butuh login:
// File: src/app/checkout/page.tsx
// export default function Checkout() {
//   return (
//     <ProtectedRoute>
//       <FormCheckout />
//     </ProtectedRoute>
//   );
// }`}
      />

      <h2>4. Keranjang Belanja (Cart dengan Zustand)</h2>
      <p>
        Untuk data yang sering berubah seperti keranjang, Zustand lebih efisien
        daripada Context. Middleware <code>persist</code> memastikan isi
        keranjang tersimpan meski halaman di-refresh:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// File: src/hooks/useCart.ts
import { create } from "zustand";
import { persist } from "zustand/middleware"; // Data tersimpan di localStorage!
import { Produk } from "@/lib/api";

interface CartItem {
  produk: Produk;
  jumlah: number;
}

interface CartStore {
  items: CartItem[];
  tambahKeKeranjang: (produk: Produk) => void;
  hapusDariKeranjang: (produkId: number) => void;
  updateJumlah: (produkId: number, jumlah: number) => void;
  kosongkanKeranjang: () => void;
  totalHarga: () => number;
  totalItem: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      tambahKeKeranjang: (produk) =>
        set((state) => {
          const existing = state.items.find(i => i.produk.id === produk.id);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.produk.id === produk.id
                  ? { ...i, jumlah: i.jumlah + 1 }
                  : i
              ),
            };
          }
          return { items: [...state.items, { produk, jumlah: 1 }] };
        }),

      hapusDariKeranjang: (produkId) =>
        set((state) => ({
          items: state.items.filter(i => i.produk.id !== produkId),
        })),

      updateJumlah: (produkId, jumlah) =>
        set((state) => ({
          items: jumlah <= 0
            ? state.items.filter(i => i.produk.id !== produkId)
            : state.items.map(i =>
                i.produk.id === produkId ? { ...i, jumlah } : i
              ),
        })),

      kosongkanKeranjang: () => set({ items: [] }),

      totalHarga: () =>
        get().items.reduce((sum, i) => sum + i.produk.harga * i.jumlah, 0),

      totalItem: () =>
        get().items.reduce((sum, i) => sum + i.jumlah, 0),
    }),
    { name: "tokoku-cart" } // Nama key di localStorage
  )
);`}
      />

      <InfoBox type="tip" title="Mengapa Zustand untuk Cart?">
        Context API bagus untuk auth (data jarang berubah), tapi{" "}
        <strong>keranjang belanja</strong> sering berubah dan diakses dari
        banyak komponen. Zustand lebih efisien karena hanya me-render komponen
        yang benar-benar menggunakan data yang berubah. Plus,{" "}
        <code>persist</code> middleware otomatis menyimpan data ke localStorage
        sehingga keranjang tidak hilang saat refresh halaman!
      </InfoBox>
    </>
  );
}
