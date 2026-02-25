import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function FunctionsGenerics() {
  return (
    <>
      <h1>Functions &amp; Generics</h1>
      <p>
        Jika <em>Interface</em> dan <em>Type</em> adalah cetak biru untuk data,
        maka <strong>Generics</strong> adalah cetak biru untuk cetak biru itu
        sendiri — sebuah &quot;template&quot; yang bisa menerima tipe apapun
        sebagai parameter. Ini adalah fitur paling powerful di TypeScript dan
        digunakan di mana-mana dalam library modern seperti React, Axios, dan
        Prisma.
      </p>

      <h2>1. Function Overloading</h2>
      <p>
        Overloading memungkinkan satu fungsi memiliki{" "}
        <strong>beberapa signature</strong> — masing-masing menangani tipe input
        berbeda. TypeScript akan mencocokkan pemanggilan dengan signature yang
        tepat:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Satu fungsi, banyak signature!
function format(input: string): string;
function format(input: number): string;
function format(input: string | number): string {
  if (typeof input === "string") {
    return input.toUpperCase();
  }
  return \`Rp \${input.toLocaleString("id-ID")}\`;
}

format("hello");  // "HELLO"
format(1500000);  // "Rp 1.500.000"
// format(true);  // 🚨 Error! boolean tidak ada di overload`}
      />

      <h2>2. Generics — Template Tipe</h2>
      <p>
        Bayangkan kamu membuat kotak penyimpanan. Tanpa generics, kamu harus
        membuat kotakString, kotakNumber, kotakUser... Dengan generics, cukup
        buat <strong>satu kotak universal</strong> yang bisa menyimpan apa saja!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// ❌ TANPA Generics — membuat fungsi untuk setiap tipe
function balutString(isi: string): { data: string } {
  return { data: isi };
}
function balutNumber(isi: number): { data: number } {
  return { data: isi };
}

// ✅ DENGAN Generics — satu fungsi untuk SEMUA tipe!
function balut<T>(isi: T): { data: T } {
  return { data: isi };
}

// <T> adalah "Tipe Parameter" — ia diganti otomatis sesuai input!
const hasilA = balut("Halo");     // T = string → { data: string }
const hasilB = balut(42);         // T = number → { data: number }
const hasilC = balut(true);       // T = boolean → { data: boolean }

// Bisa juga eksplisit:
const hasilD = balut<string[]>(["a", "b"]); // T = string[]`}
      />

      <h2>3. Generic Interface &amp; Type</h2>
      <p>
        Generics bukan hanya untuk fungsi — kamu bisa membuat interface dan type
        yang parameternya adalah tipe data. Ini adalah fondasi dari hampir semua
        library TypeScript modern, termasuk standar API response:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Generic Interface — Standar response API
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: Date;
}

// Dipakai untuk berbagai tipe data!
type ResponseProduk = ApiResponse<Produk[]>;
// { success: boolean; data: Produk[]; message: string; timestamp: Date }

type ResponseUser = ApiResponse<User>;
// { success: boolean; data: User; message: string; timestamp: Date }

// Fungsi fetch yang type-safe
async function fetchApi<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  return res.json();
}

// Hasil otomatis ter-type!
const produk = await fetchApi<Produk[]>("/api/produk");
// produk.data → Produk[] (TypeScript tahu tipenya!)
// produk.data[0].nama → string ✅`}
      />

      <h2>4. Generic Constraints (Pembatasan)</h2>
      <p>
        Generics yang terlalu bebas bisa berbahaya — <code>T</code> bisa jadi
        tipe apa saja, termasuk yang tidak punya properti yang kamu butuhkan.
        Constraint <code>extends</code> membatasi T hanya menerima tipe
        tertentu:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// Membatasi T harus punya properti tertentu
interface PunyaId {
  id: number;
}

// T extends PunyaId → T hanya boleh tipe yang PUNYA properti 'id'
function cariById<T extends PunyaId>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

// ✅ User punya id → boleh!
interface User { id: number; nama: string }
const users: User[] = [{ id: 1, nama: "Budi" }];
const found = cariById(users, 1); // found: User | undefined

// ❌ string[] tidak punya id → error!
// cariById(["a", "b"], 1); // 🚨 Type 'string' does not satisfy constraint 'PunyaId'

// Multiple constraints
function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const merged = merge({ nama: "Rina" }, { umur: 25 });
// merged: { nama: string } & { umur: number }
// merged.nama → string ✅
// merged.umur → number ✅`}
      />

      <h2>5. Generics di Kehidupan Nyata</h2>
      <p>
        Generics bukan teori abstrak — kamu akan menggunakannya setiap hari di
        project React/Next.js. Berikut contoh konkret custom hook dan event
        handler yang memanfaatkan Generics:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="typescript"
        initialCode={`// 1. Custom Hook React dengan Generics
function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

// Pemakaian — TypeScript tahu tipe datanya!
const [tema, setTema] = useLocalStorage<"terang" | "gelap">("tema", "gelap");
const [keranjang, setKeranjang] = useLocalStorage<Produk[]>("cart", []);

// 2. Tipe untuk event handler
type EventHandler<E extends React.SyntheticEvent> = (event: E) => void;

const handleClick: EventHandler<React.MouseEvent> = (e) => {
  console.log(e.clientX, e.clientY);
};`}
      />

      <InfoBox type="tip" title="Kapan Pakai Generics?">
        Gunakan Generics saat kamu menulis fungsi/komponen/class yang: <br />
        1. <strong>Bekerja dengan tipe yang berbeda-beda</strong> tapi logikanya
        sama.
        <br />
        2. <strong>Tipe output bergantung pada tipe input</strong>.
        <br />
        3. Kamu ingin <strong>menjaga type safety</strong> tanpa menggunakan{" "}
        <code>any</code>.
        <br />
        <br />
        Jika fungsimu hanya bekerja dengan satu tipe spesifik, Generics tidak
        diperlukan.
      </InfoBox>
    </>
  );
}
