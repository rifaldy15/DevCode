import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ProjectCi3() {
  return (
    <>
      <h1>Project CI3: Sistem Data Mahasiswa (CRUD Lengkap)</h1>
      <p>
        Kamu telah membedah seluruh jeroan usus buntu CodeIgniter 3 kuno. Tiba
        saatnya mengikatnya menjadi maha teladan karya Web Klasik legendaris,
        sebuah aplikasi Pendataaan CRUD Sistem (Daftar, Tambah, Sunting,
        Cincang) <strong>Biodata Mahasiswa</strong> Kampus Angkatan Lama.
      </p>

      <h2>1. Pondasi Batu (Struktur Database Tabel MySQL)</h2>
      <p>
        Nyalakan kapalmu (Buka PHPMyAdmin Browser Port 80 Xampp). Bikin Manual
        Kolom Inti nya.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="sql"
        initialCode={`CREATE TABLE tb_mahasiswa (
   nim_id VARCHAR(12) PRIMARY KEY,
   nama_lengkap VARCHAR(60),
   jurusan VARCHAR(30)
);`}
      />

      <h2>
        2. Sang Mandor Database (Model <code>Mahasiswa_model.php</code>)
      </h2>
      <p>
        Tukang pacul spesialis narik data array{" "}
        <i>Database Active Record Builder</i>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
class Mahasiswa_model extends CI_Model {

   public function tarik_semua() {
       return $this->db->get('tb_mahasiswa')->result_array();
   }

   public function masukkan_data($dataPaketanBaru) {
       $this->db->insert('tb_mahasiswa', $dataPaketanBaru);
   }

   public function bakar_data($hancurkan_nimini) {
       $this->db->where('nim_id', $hancurkan_nimini);
       $this->db->delete('tb_mahasiswa');
   }
}
`}
      />

      <h2>
        3. Sang Jenderal Penunjuk Jalan Taktik (Controller{" "}
        <code>Kampus.php</code>)
      </h2>
      <p>
        Satukan kedua kubu View dan Model di tangan wasit Hakim Hakim yang akan
        mengekskusi Pintu Login dan Hiasan.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php

class Kampus extends CI_Controller {

    // Konstruksi Wajiib Load Autopilot Model dan Pembantu
    public function __construct() {
        parent::__construct();
        $this->load->model('Mahasiswa_model');
        // Panggil Alat Bantu Bikin Form dan URL pindah halaman Link HTML
        $this->load->helper(array('form', 'url')); 
    }

    // Aksi 1 : Beranda Menampilkan Semua Muka Anak Kampus Lulusan
    public function index() {
        // Minta Tolong ke Satpam yg kita bikin d file model td
        $isi_kampus['deretan_bocah'] = $this->Mahasiswa_model->tarik_semua();
        
        // Pamerkan lempar ke Kaca Tampilan View Halamannya dpan ('daftar_mhs.php')
        $this->load->view('daftar_mhs', $isi_kampus);
    }

    // Aksi 2 : Tangkap lemparan POST Tombol Daftar Form Tambah Bocah Baru
    public function terima_pendaftaran_gaib() {
        $paketanBaru = [
            'nim_id'       => $this->input->post('ketikan_nim'),
            'nama_lengkap' => $this->input->post('ketikan_nama'),
            'jurusan'      => $this->input->post('pilihan_prodi')
        ];

        // Eksekusi model simpan
        $this->Mahasiswa_model->masukkan_data($paketanBaru);
        
        // Cuss tending dia nge-refresh halamannya kembali ke Index depan Beranda murni Cepat Kaya Kilat!
        redirect('Kampus/index'); 
    }

    // Aksi 3 : Jagal Jagal Cincang Pukul Nim ID dari Link Rute URL 
    public function DO_keluar_kampuskan($nim_target_kritis) {
        $this->Mahasiswa_model->bakar_data($nim_target_kritis);

        // Halaman kembali normal
        redirect('Kampus/index');
    }
}
`}
      />

      <h2>
        4. Pemolesan Wajah Depan Layar (View <code>daftar_mhs.php</code>)
      </h2>
      <p>
        Tidak usah bergaya pakai tailwindcss ataupun bootstrap, mari kita
        rangkai tulang lunak tabel kasar tahun 2004 era warnet!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!DOCTYPE html>
<html>
<head><title>SIAKAD 1999 Kuno Mode</title></head>
<body>

  <h1>Sistem Pendaftaran Manual</h1>
  
  <!-- KOTAK FORM DAFTAR KIRIM. (Ingat Methodnya POST menembak Aksi Fungsi nomor 2!) -->
  <?php echo form_open('Kampus/terima_pendaftaran_gaib'); ?>
      NIM: <input type="text" name="ketikan_nim" required> <br/>
      NAMA: <input type="text" name="ketikan_nama" required> <br/>
      PRODI: 
      <select name="pilihan_prodi">
         <option value="Sastra Mengetik">Sastra Mesin Ketik</option>
         <option value="Filsafat IT">Filsafat Perkomputeran</option>
      </select> 
      <br/>
      <button type="submit">Tambah Didaftarkan</button>
  </form>

  <hr>

  <!-- DAFTAR LIST BAWAHNYA -->
  <h3>Tabel Mahasiswa Nganggur</h3>
  <table border="1" style="border-collapse: collapse;">
      <tr> <th>Nomor Absen</th> <th>Identitas Orangnya</th> <th>Status Jurusan</th> <th>Hukuman</th> </tr>

      <!-- CECERAN PERULANGAN PHP MURNI -->
      <?php foreach($deretan_bocah as $bocil) : ?>
      <tr>
           <td> <?= $bocil['nim_id'] ?> </td>
           <td> <?= $bocil['nama_lengkap'] ?> </td>
           <td> <?= $bocil['jurusan'] ?> </td>
           <td> 
               <!-- Tombol Maut Menuju Fungsi Aksi 3 Pemecatan. Nempelin nim jadi parameter akhir rute URL nya ! -->
               <a href="<?= site_url('Kampus/DO_keluar_kampuskan/'.$bocil['nim_id']) ?>" 
                  onclick="return confirm('Lu serius mau bunuh drop out dia boss?');" 
                  style="color:red; font-weight:bold;">
                  Buang Siswa
               </a>
           </td>
      </tr>
      <?php endforeach; ?>
  </table>

</body>
</html>`}
      />

      <InfoBox type="info" title="Hanya Butuh 3 Pilar Bangunan ini!">
        Luar biasa kawan! Dengan tuntasnya Mini CRUD System ini, Kamu mendadak
        lunas menamatkan kurikulum CI3 Dasar Level Intermediate. Pola
        bolak-balik (Rute ⟶ Controller nerima ⟶ Controller Nyuruh Model Ngambil
        Database ⟶ Balikan model dikasih ke Controller lg ⟶ Controller nendang
        Data ke Layar Kaca View) itu akan meresap di intuisimu seumur hidup
        merakit puluhan website jenis lain.
      </InfoBox>
    </>
  );
}
