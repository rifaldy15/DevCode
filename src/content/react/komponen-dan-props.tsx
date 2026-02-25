import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function KomponenDanProps() {
  return (
    <>
      <h1>Komponen &amp; Pembagian Props</h1>
      <p>
        Sebuah komponen di React secara harfiah tidak lebih dari sekadar{" "}
        <strong>fungsi JavaScript biasa</strong> yang wajib mengembalikan (meng-
        <i>return</i>) blok perancahan kode JSX.
      </p>

      <h2>Membuat Komponen yang Re-useable</h2>

      <p>
        Bayangkan kamu sedang menjual banyak produk di toko onlinemu. Daripada
        menulis HTML panjang masing-masing buat barang A, Barang B, C. Lebih
        baik kita buat Papan Kosong (Komponen template) satu, dan mencetaknya
        berulang kali dengan Isi Data berbeda.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// Cetak Biru (Komponen Anak)
function KartuProduk() {
  return (
     <div className="card">
        <h3>Nama Barang KOSONG</h3>
        <p>Harga: 0</p>
        <button>Beli</button>
     </div>
  );
}

// Komponen Induk (App)
function AppRakToko() {
  return (
    <div>
      <KartuProduk />   {/* Memanggil Fungsi ke 1 */}
      <KartuProduk />   {/* Memanggil Fungsi ke 2 */}
      <KartuProduk />   {/* Memanggil Fungsi ke 3 */}
    </div>
  )
}`}
      />

      <h2>Props (Properties / Titipan Barang)</h2>
      <p>
        Namun tunggu dulu, dari kode sampel atas tadi 3 produknya akan tercetak
        kembar persis tertulis <i>"Nama Barang KOSONG"</i> semua. Di sinilah
        peran <strong>Props</strong> tiba!
      </p>

      <p>
        Props digunakan oleh Komponen Induk untuk menyuapkan menyuntikkan data
        argumen ke dalam Komponen Anak. Sifat Props ini ibarat Air terjun
        (One-Way Data Flow), hanya mengalir ke bawah dari atas, dan anak yatim
        tidak bisa menolak apalagi mengganti props titipan ibunya.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// 1. Komponen Anak MENANGKAP argumen yang dilempar dari tas obyek bernama "props"
function KartuProduk(props) {
  return (
     <div className="card">
        {/* Mengeluarkan dan mencetak jeroannya dengan kurung kurawal Kumis { } */}
        <h3>{props.judul}</h3>
        <p>Harga: Rp {props.harga}</p>
        <button>Beli</button>
     </div>
  );
}

// 2. Komponen Induk melempar Argumen dengan gaya mirip memberikan Atribut class HTML
function AppRakToko() {
  return (
    <div className="rak-etalase">
      <KartuProduk judul="Laptop" harga="15.000.000" />
      <KartuProduk judul="Mouse Gaming" harga="500.000" />
      <KartuProduk judul="Keyboard Mekanik" harga="1.200.000" />
    </div>
  )
}`}
      />

      <InfoBox type="tip" title="Jurus ES6 Destructuring">
        Pro Programmer sangat benci mengetik <code>props.xxx</code>{" "}
        berulangulang ratusan kali di layarnya. Maka di posisi penangkapan
        kurung, mereka membedah langsung dengan Destructuring:
        <br />
        <br />
        <code>
          function KartuProduk(&#123; judul, harga &#125;) &#123; return
          &lt;h1&gt;&#123;judul&#125;&lt;/h1&gt; &#125;
        </code>
        .
      </InfoBox>

      <h2>Children Props</h2>
      <p>
        Selain titipan variabel biasa, ada satu Props siluman misterius bernama{" "}
        <code>children</code>. Ia menyerap "konten Tag JSX" apapun yang
        diselipkan hidup-hidup di antara mulut tag pembuka dan penutup sang
        komponen anak. Berguna untuk membuat Bungkusan pelindung Layout seperti
        pembungkus Box Modal Pop-up atau Kolom Sidebar.
      </p>
    </>
  );
}
