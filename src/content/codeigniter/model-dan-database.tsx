import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ModelDanDatabase() {
  return (
    <>
      <h1>Model & Query Builder: Menyedot MySQL</h1>
      <p>
        Tidak ada Sihir gaib Eloquent (dimana barusan diklaim{" "}
        <i>'kura-kura memanggil mobil boneka lalu ngesave table'</i>)!
        CodeIgniter 3 Menganut Query Builder Semi-mentah bernama "Active
        Record". Kita masih harus menebalkan muka mengetik barisan Fungsi
        Rangkai Bahasa Inggris untuk mendekati kalimat alamiah Query MySQL
        aslinya.
      </p>

      <h2>1. Membuat Penjaga Pos Satpam Modelnya</h2>
      <p>
        Masuklah ke Folder <code>application/models/</code> dan rajut rajah
        pahat File bertajukkan <code>Kendaraan_model.php</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
class Kendaraan_model extends CI_Model {

   // Metode MENGHISAP SEMUA MOBIL
   public function ambil_banyak_data()
   {
       // Bahasa CI: Tarik ambil jaring get dari lautan db table bernama "toko_mobil"
       // Hasilnya dikembalikan Return sebagai Tumpukan List Array Obyek Utuh Mateng
       return $this->db->get('toko_mobil')->result_array(); 
   }

   // Metode MENCARI MOBIL SESUAI PLAT NOMER SAJA!
   public function cari_plat_kuning($plat_id) 
   {
       // 1. Where() Syarat kuncian sebelum ditarik jaringnya
       $this->db->where('id_plat', $plat_id);
       
       // 2. Narik GET sebiji Doang (row_array).
       return $this->db->get('toko_mobil')->row_array(); 
   }

   // Aksi BARANG BARU DATANG DISITA TAMBAH INPUT (INSERT DB)
   public function tambah_insert_barang($dataArrayBawaanLuar)
   {
       $this->db->insert('toko_mobil', $dataArrayBawaanLuar);
   }

   // Aksi MENGHAPUS MENCINCANG DATA
   public function hapus_aja_musnah($id_sasaran) 
   {
       // Sasar kuncil sasaran yg platnya idnya segini...
       $this->db->where('id_plat', $id_sasaran);
       
       // Ledakkan HAPUSS dari alam daftar DB Toko Mobil
       $this->db->delete('toko_mobil');
   }

}
`}
      />

      <h2>2. Mengutus Perintah dari Controller</h2>
      <p>
        Setelah Model kita cerdas, bapak Kasir Pengendali Controller wajib mem-
        <code>load</code> model tersebut di rahim kontruksinya, kemudian
        menyuruh manggil salah satu nama fungsi tugasnya.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php

class Garasi extends CI_Controller {

   // FUNGSI INIT PENAMBAL AWAL (KONSTRUKTOR WAJIB CI3) JIKA MAU NGELOYOD MODEL
   public function __construct()
   {
       // Restui warisan keturunan tetua Controller Inti
       parent::__construct();
       
       // Sodor Panggil Model Satpam Kita diatas tadi supaya idup standby di File ini
       $this->load->model('Kendaraan_model'); 
   }

   // ===== AKSI AMBIL LIHAT DATABASE =====
   public function liat_koleksi()
   {
       // Kita suruh satpam nya tadi bertugas make fungsinya dia!
       $arrayTangkapanMobil = $this->Kendaraan_model->ambil_banyak_data();

       // Oper barang mobilnya ke Tampilan Kulit Html View Pemirsa!
       $this->load->view('tabel_mobil_viewer', [
            'daftarList' => $arrayTangkapanMobil
       ]);
   }

   // ===== AKSI NGAPUS PAKAI DATABASE =====
   public function hapus_mobil($id_tangkap_bawaan_dri_url)
   {
       // Pergi nyuruh satpam tadi apus idnya kawan!
       $this->Kendaraan_model->hapus_aja_musnah($id_tangkap_bawaan_dri_url);

       // JIKA SUDAH BERES NYURUH SATPAM NYA? Kita arahin Alihkan (Redirect) user ke halaman utama aja!
       redirect('Garasi/liat_koleksi'); // redirect itu bahasa pembantu helper!
   }

}
`}
      />

      <h2>3. Menampilkan Perulangan Menjahit Arraynya di View</h2>
      <p>
        Nah saat datanya diludahkan sampai tumpah di tangan HTML (
        <code>application/views/tabel_mobil_viewer.php</code>). Gimana merajut
        Perulangan Klasiknya?
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<table border="2">
  <tr> <th>PLAT</th> <th>MERK</th> <th>HARGA</th> </tr>

  <?php foreach($daftarList as $satu_unit) { ?>
      <tr>
         <td> <?php echo $satu_unit['id_plat']; ?> </td>
         <td> <?= $satu_unit['merknya']; ?> </td> <!-- Logo KurungTanya= Sama aja kaya PHP Echo pendek! -->
         <td> Rp <?= number_format($satu_unit['harganya_bpkb']); ?> </td>
      </tr>
  <?php } ?>

</table>`}
      />

      <InfoBox type="tip" title="Tidak Perlu Migrations?">
        Iya kamu benar. Di CodeIgniter 3 kuno, cara kita membikin nama tabel
        beserta Kolom Varchar int Databasenya adalah dengan membuat Langsung
        Kasaran Mengukir PHPMyAdmin pake kursor mouse klik-klik GUI nya! Beda
        dengan kultur Modern zaman sekarang (Nextjs Prisma / Laravel) yang
        menuntut semuanya harus didokumentasikan tertulis lewat file kodingan{" "}
        <i>Migrations Code.</i>
      </InfoBox>
    </>
  );
}
