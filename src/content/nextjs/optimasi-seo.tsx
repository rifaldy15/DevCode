import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function OptimasiSeo() {
  return (
    <>
      <h1>Optimasi SEO Tingkat Dewa</h1>
      <p>
        Pernahkah kamu membagikan (Share) link halaman web murni React-mu yang
        baru selesai ke grup WhatsApp, lalu mendapati{" "}
        <i>Preview Card Thumbnail</i>-nya Kosong melompong tanpa gambar, tanpa
        judul yang relevan, dan hanya bertuliskan "React App"?
      </p>
      <p>
        Next.js punya sihir penangkal terhebat di lini sejarah meta-tag. SEO
        sangat dipuja-puja oleh perusahaan Startup karena posisi kemunculan
        Link-mu di halaman muka Mesin Pencarian Google adalah mata uang
        sesungguhnya di internet.
      </p>

      <h2>1. Meta-data Global (Metadata Object)</h2>
      <p>
        Cukup taruh benda ekspor ajaib ini di File <code>layout.tsx</code>{" "}
        tertinggi Root mu, secara otomatis satu buah Kerajaan Website kamu akan
        ditutupi payung Meta Label Induk!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="typescript"
        initialCode={`// File: src/app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DevCode Platform - Belajar Koding Indonesia",
  description: "Platform kursus online terlengkap bahasa Nusantara.",
  keywords: ["Belajar Koding", "Nextjs", "React Indonesia", "Javascript"],
  authors: [{ name: "Ahli Web Nusantara" }],
};

export default function RootLayout({ children }) {
  // ...
}`}
      />

      <h2>2. Meta-data Dinamis (Dynamic SEO)</h2>
      <p>
        Kasus rumit: Kita punya 1000 artikel Blog Kucing di Web kita. Link{" "}
        <code>/kucing-oren</code> harus memunculkan judul "Karakter Kucing
        Oren", sedangkan Link <code>/kucing-hitam</code> harus berbeda "Mitos
        Kucing Hitam". Ingat kan kalau Folder mereka adalah 1 Folder Template
        Dinamis yang sama, <code>/blog/[slug]/page.tsx</code>?
        <br />
        Lantas, bagaimana membelah otaknya satu per satu halamannya?
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="typescript"
        initialCode={`// File: src/app/blog/[slug]/page.tsx
import type { Metadata } from 'next';

type PropertiKita = {
  params: { slug: string };
};

// Next.js akan memanggil Dukun ini dulu sebelum memunculkan Halamaan ke Bot Google!
export async function generateMetadata({ params }: PropertiKita): Promise<Metadata> {
  // Misal panggil API ke Database berdasarkan namanya (slug)
  const artikelYgDiKlik = await fetch(\`https://api.kucingindonesia.com/cari/\${params.slug}\`).then((res) => res.json());

  // Return balik ke Kepala HTML nya BOT Google
  return {
    title: artikelYgDiKlik.judulBercetakTebal,
    description: artikelYgDiKlik.ringkasanSingkat,
    // Kita juga bisa mensetting THUMBNAIL WhatsApp / Twitter / Facebook (Open Graph / OG Image)
    openGraph: {
      images: [artikelYgDiKlik.urlGambarSampul],
    },
  };
}

// Bawahnya barulah komponen fungsional yang asli...
export default function BlogPostDetail({ params }) {
   return <h1>...</h1>
}`}
      />

      <h2>3. Komponen Gambar "Image" Pintar</h2>
      <p>
        Masalah lain di HTML biasa adalah tag{" "}
        <code>&lt;img src="..." /&gt;</code> membunuh skor Loading Performa
        Website bila fotonya kegedean.
      </p>
      <p>
        Next.js memaksa kita menggunakan komponen ketatnya sendiri yakni{" "}
        <code>&lt;Image /&gt;</code>. Apa keajaibannya?
      </p>

      <ul>
        <li>
          <strong>Auto-Format WebP:</strong> Jika kamu menyisipkan Foto PNG 5
          MB, server Nextjs akan mengubah belah badannya menjadikannya file WebP
          mungil 100 KB otomatis tanpa pecah saat dimunculkan ke user.
        </li>
        <li>
          <strong>Lazy-Loading Bawaan:</strong> Gambarnya TIDAK akan disedot
          kuotanya kalau usernya belum Scroll-down ke posisinya!
        </li>
        <li>
          <strong>Blur-Up Placeholder:</strong> Sebelum Foto Asli terdownload
          penuh (bila sinyal HP lemot kuning), bakal muncul animasi efek kaca
          buram kotak sebagai pengganjal UI Layoutnya agar rangka tulisan
          website tidak mendadak anjlok patah ambyar (Mencegah penyakit{" "}
          <i>Cumulative Layout Shift - CLS</i>).
        </li>
      </ul>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`import Image from "next/image";
import KucingProfile from "@/public/kucing-oyen.png"; // Import foto dari hardiskmu

function Biodata() {
  return (
    <Image 
       src={KucingProfile}
       alt="Foto Majikan Kucing Menggendong Salmon"
       placeholder="blur" 
       width={300}
    />
  )
}`}
      />
    </>
  );
}
