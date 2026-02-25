import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ReactQueryFetching() {
  return (
    <>
      <h1>React Query &amp; Data Fetching Profesional</h1>
      <p>
        Setelah kamu menguasai <code>useState</code>, <code>useEffect</code>,
        dan Context API, sekarang saatnya mengetahui rahasia kotor terbesar di
        dunia React:{" "}
        <strong>fetching data pakai useEffect itu menyakitkan</strong>. Kamu
        harus mengatur state <code>loading</code>, <code>error</code>, dan{" "}
        <code>data</code> secara manual, menangani race condition, caching,
        refetching, pagination… semuanya sendiri. Melelahkan!
      </p>
      <p>
        Maka lahirlah pustaka penyelamat bernama{" "}
        <strong>TanStack Query (React Query)</strong> — sebuah library yang
        mengurus semua kerumitan data fetching, caching, sinkronisasi, dan
        background update secara otomatis untukmu.
      </p>

      <h2>1. Masalah useEffect Fetching (Cara Lama)</h2>
      <p>
        Sebelum kita melihat solusinya, mari kita pahami dulu sakitnya cara
        lama. Perhatikan betapa banyak <em>boilerplate</em> yang harus kita
        tulis hanya untuk mengambil satu data saja:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// ❌ CARA LAMA: Manual pakai useEffect (melelahkan!)
import { useState, useEffect } from 'react';

function DaftarProduk() {
  const [produk, setProduk] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let batal = false; // Cegah race condition!

    fetch("/api/produk")
      .then(res => res.json())
      .then(data => {
        if (!batal) {
          setProduk(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!batal) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => { batal = true; }; // Cleanup!
  }, []);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p>Gagal: {error}</p>;
  return <ul>{produk.map(p => <li key={p.id}>{p.nama}</li>)}</ul>;
}`}
      />

      <p>
        Lihat? 30+ baris kode hanya untuk <em>satu panggilan API</em>. Belum
        termasuk caching, refetch otomatis saat tab kembali aktif, retry saat
        gagal, pagination, dsb. Bayangkan jika aplikasimu punya 20 halaman
        dengan 20 endpoint berbeda!
      </p>

      <h2>2. Solusi: TanStack Query (React Query)</h2>
      <p>
        Dengan <strong>React Query</strong>, kode 30 baris tadi menguap hanya
        menjadi <strong>5 baris</strong> saja, dan kamu mendapatkan semua fitur
        canggih secara gratis — caching, deduplikasi, background refresh, retry
        otomatis, window focus refetching.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Instalasi TanStack Query
npm install @tanstack/react-query`}
      />

      <h3>Setup Provider (Sekali Saja di Root)</h3>
      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// Di file utama App.jsx atau layout.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SemuaHalamanAplikasimu />
    </QueryClientProvider>
  );
}`}
      />

      <h3>Mengambil Data dengan useQuery</h3>
      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// ✅ CARA BARU: Pakai React Query (5 baris saja!)
import { useQuery } from '@tanstack/react-query';

function DaftarProduk() {
  const { data: produk, isLoading, isError, error } = useQuery({
    queryKey: ['produk'],          // Kunci unik cache (seperti label toples)
    queryFn: () =>                 // Fungsi pengambil data
      fetch("/api/produk").then(res => res.json()),
  });

  if (isLoading) return <p>Memuat...</p>;
  if (isError) return <p>Gagal: {error.message}</p>;

  return (
    <ul>
      {produk.map(p => <li key={p.id}>{p.nama}</li>)}
    </ul>
  );
}`}
      />

      <InfoBox type="info" title="Apa itu queryKey?">
        <code>queryKey</code> adalah identitas unik dari data yang kamu ambil.
        Seperti label pada toples di dapur — React Query menggunakan ini untuk
        menyimpan, meng-cache, dan meng-invalidasi data. Jika dua komponen
        memakai <code>queryKey</code> yang sama, mereka{" "}
        <strong>berbagi cache yang sama</strong> tanpa fetch ganda!
      </InfoBox>

      <h2>3. Mengirim Data dengan useMutation</h2>
      <p>
        Jika <code>useQuery</code> adalah tukang <em>mengambil</em> data (GET),
        maka <code>useMutation</code> adalah tukang <em>mengirim</em> data
        (POST, PUT, DELETE). Ia juga otomatis menangani loading, error, dan bisa
        secara cerdas meng-refresh cache data lama setelah berhasil.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`import { useMutation, useQueryClient } from '@tanstack/react-query';

function FormTambahProduk() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (produkBaru) =>
      fetch("/api/produk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produkBaru),
      }),
    onSuccess: () => {
      // 🎯 Setelah berhasil tambah, otomatis refresh daftar produk!
      queryClient.invalidateQueries({ queryKey: ['produk'] });
    },
  });

  const handleSubmit = () => {
    mutation.mutate({ nama: "Laptop Baru", harga: 15000000 });
  };

  return (
    <div>
      <button onClick={handleSubmit} disabled={mutation.isPending}>
        {mutation.isPending ? "Menyimpan..." : "Tambah Produk"}
      </button>
      {mutation.isError && <p>Gagal: {mutation.error.message}</p>}
      {mutation.isSuccess && <p>✅ Produk berhasil ditambahkan!</p>}
    </div>
  );
}`}
      />

      <h2>4. Keajaiban Caching &amp; Stale Time</h2>
      <p>
        Secara default, React Query menyimpan hasil fetch di memori (cache).
        Saat user berpindah halaman lalu kembali, data <em>langsung muncul</em>{" "}
        dari cache tanpa loading — lalu di belakang layar React Query diam-diam
        mengecek ulang apakah datanya masih segar. Canggih!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// Atur berapa lama data dianggap "masih segar" (tidak perlu refetch)
const { data } = useQuery({
  queryKey: ['profil-user'],
  queryFn: fetchProfil,
  staleTime: 5 * 60 * 1000,   // 5 menit (data dianggap fresh selama 5 menit)
  gcTime: 30 * 60 * 1000,     // 30 menit (cache dihapus setelah 30 menit tidak dipakai)
  refetchOnWindowFocus: true,  // Auto-refresh saat tab kembali aktif (default: true)
  retry: 3,                   // Coba ulang 3x jika gagal
});`}
      />

      <InfoBox type="tip" title="Kapan Pakai React Query vs useEffect?">
        Gunakan <strong>React Query</strong> untuk semua interaksi dengan
        server/API (GET, POST, PUT, DELETE). Gunakan <code>useEffect</code>{" "}
        hanya untuk efek samping lokal yang tidak melibatkan server — misalnya
        menambahkan event listener keyboard, mengubah{" "}
        <code>document.title</code>, atau integrasi pustaka pihak ketiga
        non-API.
      </InfoBox>
    </>
  );
}
