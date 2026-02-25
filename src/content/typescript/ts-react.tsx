import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function TsReact() {
  return (
    <>
      <h1>TypeScript di React</h1>
      <p>
        Inilah momen di mana semua ilmu TypeScript yang kamu pelajari bersatu
        dengan React! Mengetikkan komponen React dengan TypeScript membuat
        aplikasimu jauh lebih aman, autocomplete editor jadi super cerdas, dan
        bug tertangkap sebelum masuk production. Mari kita lihat pola-pola
        penting yang pasti kamu pakai setiap hari.
      </p>

      <h2>1. Mengetikkan Props Komponen</h2>
      <p>
        Setiap komponen React menerima props — dan TypeScript memastikan props
        yang dikirim <strong>selalu sesuai kontrak</strong>. Definisikan
        interface untuk props, lalu ReactScript akan jadi bodyguard-mu:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// Definisikan tipe props dengan interface
interface KartuProdukProps {
  nama: string;
  harga: number;
  gambar: string;
  diskon?: number;           // Opsional
  onBeli: (id: number) => void; // Callback function
}

// Komponen dengan typed props
function KartuProduk({ nama, harga, gambar, diskon, onBeli }: KartuProdukProps) {
  const hargaFinal = diskon ? harga - (harga * diskon / 100) : harga;

  return (
    <div className="kartu">
      <img src={gambar} alt={nama} />
      <h3>{nama}</h3>
      {diskon && <span className="diskon">-{diskon}%</span>}
      <p>Rp {hargaFinal.toLocaleString("id-ID")}</p>
      <button onClick={() => onBeli(1)}>Beli</button>
    </div>
  );
}

// Pemakaian — TypeScript memaksa semua props wajib terisi!
<KartuProduk
  nama="Laptop Gaming"
  harga={15000000}
  gambar="/laptop.jpg"
  onBeli={(id) => console.log("Beli produk:", id)}
/>`}
      />

      <h2>2. Props dengan Children</h2>
      <p>
        Untuk komponen wrapper yang menerima elemen anak di dalamnya, gunakan
        tipe <code>React.ReactNode</code> untuk properti <code>children</code>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// Komponen wrapper yang menerima children
interface KotakProps {
  judul: string;
  warna?: "merah" | "biru" | "hijau";
  children: React.ReactNode; // Tipe untuk children!
}

function Kotak({ judul, warna = "biru", children }: KotakProps) {
  return (
    <div className={\`kotak kotak-\${warna}\`}>
      <h2>{judul}</h2>
      {children}
    </div>
  );
}

// Pemakaian:
<Kotak judul="Info Penting" warna="merah">
  <p>Ini adalah konten dalam kotak!</p>
  <button>Tombol di dalam kotak</button>
</Kotak>`}
      />

      <h2>3. useState dengan Type</h2>
      <p>
        TypeScript otomatis menebak tipe state dari nilai awal. Tapi untuk state
        yang nilainya bisa <code>null</code> atau bertipe kompleks, berikan
        Generic secara eksplisit:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`import { useState } from "react";

// TypeScript menebak tipe dari nilai awal (type inference)
const [jumlah, setJumlah] = useState(0);        // number
const [nama, setNama] = useState("");            // string
const [aktif, setAktif] = useState(false);       // boolean

// Untuk tipe kompleks atau null, berikan Generic secara eksplisit!
interface User {
  id: number;
  nama: string;
  email: string;
}

// State yang awalnya null lalu diisi setelah fetch
const [user, setUser] = useState<User | null>(null);

// Saat menggunakan:
if (user) {
  console.log(user.nama); // ✅ TypeScript tahu user bukan null di sini!
}

// State dengan array
const [keranjang, setKeranjang] = useState<Produk[]>([]);
setKeranjang(prev => [...prev, produkBaru]); // TypeScript cek tipenya!`}
      />

      <h2>4. Event Handler Types</h2>
      <p>
        React menyediakan tipe event yang spesifik untuk setiap jenis interaksi.
        Mengetahui tipe yang tepat membuat event handler-mu 100% type-safe:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`// Event handler di React + TypeScript
function FormLogin() {
  const [email, setEmail] = useState("");

  // ChangeEvent untuk input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  // FormEvent untuk submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login:", email);
  };

  // MouseEvent untuk click
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Diklik di posisi:", e.clientX, e.clientY);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Email"
      />
      <button type="submit" onClick={handleClick}>
        Login
      </button>
    </form>
  );
}

// 💡 TIP: Hover mouse di atas onChange/onSubmit di VSCode
// untuk melihat tipe event yang dibutuhkan secara otomatis!`}
      />

      <h2>5. Custom Hooks dengan TypeScript</h2>
      <p>
        Inilah momen di mana Generics bertemu React hooks — membuat custom hook
        yang type-safe dan reusable. Contoh klasik: hook untuk data fetching:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="tsx"
        initialCode={`import { useState, useEffect } from "react";

// Generic custom hook untuk data fetching
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then((json: T) => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Pemakaian — type-safe secara otomatis!
function HalamanProduk() {
  const { data: produk, loading, error } = useFetch<Produk[]>("/api/produk");

  if (loading) return <p>Memuat...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {produk?.map(p => (
        <li key={p.id}>{p.nama}</li> // ← Autocomplete nama, harga, stok!
      ))}
    </ul>
  );
}`}
      />

      <InfoBox type="info" title="React.FC — Pakai atau Tidak?">
        Kamu mungkin melihat komponen ditulis sebagai{" "}
        <code>{`const Comp: React.FC<Props> = (props) => ...`}</code>. Gaya ini
        sudah <strong>tidak direkomendasikan</strong> lagi karena secara
        implisit menambahkan <code>children</code> ke props (padahal belum tentu
        dibutuhkan). Cukup tulis parameter props secara langsung:{" "}
        <code>{`function Comp(props: Props) {...}`}</code>
      </InfoBox>

      <InfoBox type="tip" title="Tips Produktivitas TS + React">
        1. Hover di atas props/state di VSCode untuk melihat tipenya.
        <br />
        2. Tekan <code>Ctrl+Space</code> untuk autocomplete properti.
        <br />
        3. Gunakan <code>Cmd/Ctrl+Click</code> pada tipe untuk melompat ke
        definisinya.
        <br />
        4. Install ekstensi <strong>Pretty TypeScript Errors</strong> di VSCode
        agar pesan error lebih mudah dibaca!
      </InfoBox>
    </>
  );
}
