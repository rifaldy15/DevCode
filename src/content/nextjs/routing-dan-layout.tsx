import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function RoutingDanLayout() {
  return (
    <>
      <h1>Routing Ajaib Berbasis Folder (App Router)</h1>
      <p>
        Ucapkan selamat tinggal pada susunan file <code>App.js</code> yang
        isinya deretan panjang membosankan instalasi impor{" "}
        <code>&lt;Route path="/about" ...&gt;</code> milik React Router! Next.js
        memiliki File-System Based Routing. Artinya, membuat rute halaman baru
        semudah membuat folder baru di komputermu. Memukau, sungguh.
      </p>

      <h2>1. Membuat Halaman Biasa (Static Route)</h2>
      <p>
        Kamu ingin punya halaman url <code>www.webtoko.com/tentang</code> dan{" "}
        <code>www.webtoko.com/kontak</code>? Cukup buat foldernya di dalam
        folder <code>src/app/</code> lalu isi dengan file spesifik bernamakan{" "}
        <code>page.tsx</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`src/
└── app/
    ├── page.tsx          <-- Halaman / (Homepage)
    ├── tentang/
    │   └── page.tsx      <-- Halaman /tentang
    └── kontak/
        └── page.tsx      <-- Halaman /kontak`}
      />

      <h2>2. Komponen Khusus Penjaga Layout</h2>
      <p>
        Bagaimana jika kamu punya Navbar atas dan Footer bawah yang ingin selalu
        ditunjukkan pada seluruh halaman <code>/dashboard</code>,{" "}
        <code>/dashboard/setting</code>, <code>/dashboard/profile</code> tanpa
        mengkopas kodenya berkali-kali? Gunakan saja file magis bernama{" "}
        <code>layout.tsx</code>!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// File: src/app/dashboard/layout.tsx

export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
       {/* Sidebar ini akan diam terus menempel kaku, tidak akan kereload! */}
       <aside className="w-64 bg-gray-900 text-white">
          <nav>Menu 1</nav>
       </aside>

       {/* Sisa halamannya (Children) akan berganti-ganti di sebelah kirinya */}
       <main className="flex-1 p-10">
          {children} 
       </main>
    </div>
  )
}`}
      />

      <h2>3. Routing Dinamis (Dynamic Segments)</h2>
      <p>
        Semisal kita punya artikel blog, tidak mungkin kan kita membuat 1.000
        folder manual bernama <code>/artikel/cara-mandi</code>,{" "}
        <code>/artikel/cara-makan</code>. Kita butuh sebuah alamat penampung
        Dinamis yang akan menangkap apapun <i>slug</i> dari Databasenya!
      </p>

      <p>
        Gunakan tanda Kurung Siku Khusus: <code>[slug]</code> sebagai nama
        foldermu!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`src/
└── app/
    └── blog/
        └── [slug]/
            └── page.tsx   <-- Menangkap URL /blog/123 atau /blog/apa-saja`}
      />

      <p>
        Lalu cara menangkap tulisan urlnya di dalam file kodingan halamannya:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// File: src/app/blog/[slug]/page.tsx
export default function DetailArtikel({ params }) {
  // Akan menterjemahkan URL www.kita.com/blog/belajar-next !
  return (
    <div>
      <h1>Pos Postingan: {params.slug}</h1> 
    </div>
  )
}`}
      />

      <InfoBox type="info" title="Pindah Halaman">
        Sekilas info, untuk berpindah halaman di Next.js menggunakan tombol Text
        tautan, jangan gunakan elemen <code>&lt;a href=""&gt;</code> HTML
        klasik, gunakanlah komponen bawaan{" "}
        <code>import &#123; Link &#125; from "next/link"</code>.
      </InfoBox>
    </>
  );
}
