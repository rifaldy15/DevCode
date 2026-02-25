import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function FormDanInputHTML() {
  const formBasicCode = `<form action="/login" method="POST">
  <!-- Elemen input akan diletakkan di sini -->
</form>`;

  const inputsCode = `<form style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px; margin: 0 auto; text-align: left; font-family: sans-serif;">
  <div style="display: flex; flex-direction: column; gap: 0.25rem;">
    <label for="nama" style="font-weight: 500; color: #334155; font-size: 14px;">Nama Lengkap</label>
    <input type="text" id="nama" placeholder="Masukkan nama Anda" style="padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem;">
  </div>
  
  <div style="display: flex; flex-direction: column; gap: 0.25rem;">
    <label for="email" style="font-weight: 500; color: #334155; font-size: 14px;">Email (akan divalidasi)</label>
    <input type="email" id="email" placeholder="contoh@email.com" style="padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem;">
  </div>

  <div style="display: flex; flex-direction: column; gap: 0.25rem;">
    <label for="password" style="font-weight: 500; color: #334155; font-size: 14px;">Password</label>
    <input type="password" id="password" placeholder="Min. 8 karakter" style="padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem;">
  </div>

  <div style="display: flex; flex-direction: column; gap: 0.25rem;">
    <label style="font-weight: 500; color: #334155; font-size: 14px;">Gender</label>
    <div style="display: flex; gap: 1rem;">
      <label style="display: flex; align-items: center; gap: 0.25rem; font-size: 14px;">
        <input type="radio" name="gender" id="pria"> Pria
      </label>
      <label style="display: flex; align-items: center; gap: 0.25rem; font-size: 14px;">
        <input type="radio" name="gender" id="wanita"> Wanita
      </label>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
    <input type="checkbox" id="setuju">
    <label for="setuju" style="color: #475569; font-size: 13px;">Saya setuju dengan syarat & ketentuan</label>
  </div>
</form>`;

  const selectCode = `<div style="display: flex; flex-direction: column; gap: 0.25rem; max-width: 400px; margin: 0 auto; text-align: left; font-family: sans-serif;">
  <label for="kota" style="font-weight: 500; color: #334155; font-size: 14px;">Pilih Kota Asal:</label>
  <select id="kota" name="kota" style="padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem; background-color: white;">
    <option value="jakarta">Jakarta</option>
    <option value="bandung">Bandung</option>
    <option value="surabaya">Surabaya</option>
    <option value="medan">Medan</option>
  </select>
</div>`;

  const buttonCode = `<div style="text-align: center; font-family: sans-serif;">
  <button type="submit" style="background-color: #f96302; color: white; border: none; padding: 0.75rem 1.5rem; font-weight: bold; border-radius: 0.5rem; cursor: pointer; transition: all 0.2s;">
    Daftar Sekarang
  </button>
</div>`;

  return (
    <>
      <h1>Form dan Input di HTML</h1>
      <p>
        Form adalah cara utama bagi website untuk menerima data dari
        pengguna—mulai dari form login, pendaftaran, baris pencarian, hingga
        formulir <i>checkout</i> di toko online.
      </p>

      <h2>Elemen &lt;form&gt;</h2>
      <p>
        Semua input, tombol, dan opsi pilihan harus dibungkus di dalam tag{" "}
        <code>&lt;form&gt;</code>. Tag ini memberitahu browser ke mana data
        harus dikirim setelah tombol submit ditekan.
      </p>

      <InteractiveCodeEditor initialCode={formBasicCode} />
      <ul>
        <li>
          <code>action</code>: URL tujuan tempat data form akan dikirim
          (biasanya ke backend server).
        </li>
        <li>
          <code>method</code>: Cara pengiriman data. Biasanya menggunakan{" "}
          <code>GET</code> (untuk pencarian, data terlihat di URL) atau{" "}
          <code>POST</code> (untuk data sensitif seperti password, data
          tersembunyi).
        </li>
      </ul>

      <h2>Macam-macam &lt;input&gt;</h2>
      <p>
        Garis depan dari interaksi pengguna adalah tag{" "}
        <code>&lt;input&gt;</code>. Tag ini sangat fleksibel dan bentuknya bisa
        berubah-ubah hanya dengan mengganti atribut <code>type</code>.
      </p>

      <InteractiveCodeEditor initialCode={inputsCode} />

      <InfoBox type="tip" title="Label vs Placeholder">
        Sebaiknya hindari mengganti elemen label dengan <code>placeholder</code>
        . Placeholder akan menghilang saat pengguna mulai mengetik, sehingga
        pengguna bisa lupa apa yang sedang mereka isi. Kombinasikan tag{" "}
        <code>&lt;label&gt;</code> bersama setiap input untuk aksesibilitas yang
        baik!
      </InfoBox>

      <h2>Elemen Dropdown (&lt;select&gt;)</h2>
      <p>
        Jika kamu memiliki banyak opsi namun ingin menghemat ruang di layar,
        gunakan elemen dropdown.
      </p>

      <InteractiveCodeEditor initialCode={selectCode} />

      <h2>Tombol Submit</h2>
      <p>
        Setelah semua diisi, kita perlu tombol untuk memicu pengiriman data.
        Gunakan tag <code>&lt;button type="submit"&gt;</code> di dalam form.
      </p>

      <InteractiveCodeEditor initialCode={buttonCode} />

      <InfoBox type="info" title="Tag input submit VS button">
        Kamu mungkin akan melihat kode lama yang menggunakan{" "}
        <code>&lt;input type="submit" value="Daftar"&gt;</code>. Saat ini
        disarankan menggunakan <code>&lt;button&gt;</code> karena jauh lebih
        mudah untuk dimodifikasi dengan CSS atau disisipi icon/gambar di
        dalamnya.
      </InfoBox>
    </>
  );
}
