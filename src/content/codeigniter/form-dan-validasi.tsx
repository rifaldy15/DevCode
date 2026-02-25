import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function FormDanValidasi() {
  return (
    <>
      <h1>Form dan Validasi Inputan Jahat</h1>
      <p>
        Bagian terpenting dari Website adalah Form (Kolom isian Register,
        Formulir Pendaftaran, Mesin Pencari dll). Kamu tidak boleh secara naif
        mempercayai ketikan user pengunjung (Misal Form Umur wajib angka tapi
        dia malah ngetik huruf <i>"Hahaha"</i>, ini bisa merusak database MySQL
        berantakan total menolak menyimpan!).
      </p>
      <p>
        CodeIgniter 3 memiliki Satpam Galak bernama{" "}
        <strong>Form Validation Library</strong>.
      </p>

      <h2>1. Membuat Halaman Kotak Kulit Formnya (View)</h2>
      <p>
        Pergi ke folder <code>application/views/</code> dan mari kita rajut
        pahat UI pendaftaran bernama file <code>form_buku.php</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<html>
<body>

  <!-- Jika Si Satpam Validasi Mengecam ada Error, Munculkan Peringatan Merah! -->
  <?php echo validation_errors('<div style="color:red; font-weight:bold;">', '</div>'); ?>

  <!-- Membuka Gerbang Form, menembakkan isinya ke rute 'BukuKontroler/aksi_pendaftaran' pakai method POST Rahasia. Pastikan Helper "form" idup di autoload -->
  <?php echo form_open('BukuKontroler/aksi_pendaftaran'); ?>

    <label>Judul Buku Wajib Isi (Text Biasa):</label><br/>
    <input type="text" name="input_tulis_judul" value="<?php echo set_value('input_tulis_judul'); ?>" />
    <br/><br/>

    <label>Harganya Berapa Coba (Minimal Banget cepek 100 rupiah):</label><br/>
    <input type="number" name="input_harga" value="<?php echo set_value('input_harga'); ?>" />
    <br/><br/>
    
    <label>Kamu Robot Bukan? Jawab Email:</label><br/>
    <input type="email" name="input_imel" value="<?php echo set_value('input_imel'); ?>" />
    <br/><br/>

    <!-- Tombol Jebakan Eksekusinya (Submit) -->
    <input type="submit" value="Daftarkan Ke Gudang!">

  </form>

</body>
</html>`}
      />

      <InfoBox type="tip" title="Repotnya set_value() untuk Bumper Pengingat">
        Pernahkah kamu ngisi form panjang 12 Kolom Nama KTP, Alamat Desa
        panjang... eh Tiba tiba eror krn lupa 1 baris, ntar pas halamannya
        Kereload Ulang <strong>SEMUA 12 KOLOMNYA HILANG KOSONG BERSIH?</strong>{" "}
        Gondok kan? Kesel kan?
        <br />
        <br />
        Fungsi sakti <code>set_value('nama_inputan_tadi')</code> bertugas
        sebagai Lem stiker pengingat di HTML atribut <code>value="..."</code>.
        Kalau Form tertolak Gagal karena ada kurang validasi, teks kelirumu
        tetep <i>NYANGKUT</i> masih nempel aman disitu, ga ke-reset nyapu bersih
        memalukan!
      </InfoBox>

      <h2>2. Mempasang Dinding Tembok Pemeriksaan (Controller)</h2>
      <p>
        Beralih kita melangkah menyusun strategi barisan anjing Satpam di Wasit
        Pengendali <code>application/controllers/BukuKontroler.php</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
class BukuKontroler extends CI_Controller {

   // Metode Pembuka Pintu Halaman (Menampilkan UI Formulirnya aja)
   public function liat_form_daftar() {
       $this->load->view('form_buku');
   }


   // Metode AKSI YANG PALING MENEGANGKAN SAAT FORM DISUBMIT
   public function aksi_pendaftaran() 
   {
       // Nyalakan Sihir Alat Validasi!
       $this->load->library('form_validation');

       // 1. PASANG JEBAKAN PERTAMAX! (Nama Tali Input, Label Pesan Bebas, Aturan Pengekekan)
       $this->form_validation->set_rules('input_tulis_judul', 'Nama Bukunya Lurd', 'required|min_length[5]|max_length[10]');
       
       // 2. PASANG JEBAKAN HARGA! Wajib Angka int! Trus Minimal bgt Ngetik 100 perak (gak boleh Minus - Nol!)
       $this->form_validation->set_rules('input_harga', 'Harga Modal', 'required|numeric|greater_than_equal_to[100]');
       
       // 3. PASANG JEBAKAN EMAIL! Haram pake Spasi dan Wajib ada Keong Atsign @ nya!
       $this->form_validation->set_rules('input_imel', 'Imel Aktip', 'required|valid_email');


       // SIAPAKAH YANG MENANG?! APAKAH USERNYA JEBOL LOLOS (TRUE)? 
       if ($this->form_validation->run() == FALSE) 
       {
           // GAGAL! KETANGKAP SATPAM (Tembok runtuh). TENDANG KEMBALIKAN KE LAYAR SEBELUMNYA BLOKIR!
           $this->load->view('form_buku');
       } 
       else 
       {
           // MANTAP BENAR 100%! Data Murni Suci. TARIK DAFTARKAN SEMUANYA!
           $lembaranPaketBersih = array(
               // Comot hisap kiriman Method POST form Nya Satu2
              'judul' => $this->input->post('input_tulis_judul'),
              'duit' => $this->input->post('input_harga'),
              'kontak' => $this->input->post('input_imel')
           );

           // Anggap kita punya model Simpen aja dah Kelar.
           $this->db->insert('gudang_buku', $lembaranPaketBersih);

           echo "<h3>Tembus Yey Data Telah Bersih dan Resmi Tersimpan!</h3>";
       }
   }
}
`}
      />

      <p>
        Jika validasimu Gagal (Contoh lu masukin form bukunya harga Rp 50
        padahal syarat minimalnya Rp 100 perak). Si CI3 otomatis nendang Layar
        Nge-refresh kembali Form mu sambil nunjukin Eror tulisan bahasa inggris
        kecil dibagian tas{" "}
        <span style={{ color: "red" }}>
          The Harga Modal field must contain a number greater than or equal to
          100.
        </span>
      </p>
    </>
  );
}
