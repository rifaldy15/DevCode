import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function Authentication() {
  return (
    <>
      <h1>Authentication & Middleware: Keamanan Istana</h1>
      <p>
        Tak ada sistem aplikasi Perusahaan, Bank, Kasir, atau e-Commerce yang
        membiarkan pintu depannya menganga bebas diserbu lalat orang pinggir
        jalan. Mereka pasti butuh sebuah Sistem Pendaftaran Akun (Register),
        Sistem Kunci Sandi Masuk (Login), Reset Password Kelupaan Email, Serta
        Lupa Kartu akses Pintu (Logout).
      </p>
      <p>
        <strong>
          Laravel merangkai 95% arsitektur login bertele-tele itu, hanya dengan
          SETENGAH BARIS PERINTAH KLIK!
        </strong>
      </p>

      <h2>1. Laravel Breeze (Sihir Pembuat Register Login Otomatis)</h2>
      <p>
        Jika pada Node.js atau PHP murni kamu dituntut merakit pembuatan Skema
        Token JWT Session Enkripsi Sandi Hash MD5 BCrypt selama 1 Minggu suntuk.
        Laravel menyelesaikannya dalam 1 detik.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# 1. Panggil asisten sedot perpustakaan Starter Kit Authentication
composer require laravel/breeze --dev

# 2. Pasangkan tempelkan ke View Blade aslimu
php artisan breeze:install blade

# 3. Kunci Rilis kompilasi Javascript assetnya
npm install && npm run build

# 4. Tembakkan Tabel User, Password, dsb ke database MySQL mu yg kosong
php artisan migrate`}
      />

      <p>
        Coba nyalakan servermu (<code>php artisan serve</code>) dan saksikan
        mukjizat nyata: Pojok Rute berandamu kini mendadak memunculkan tulisan
        tombol Link Menu <i>"Log in"</i> dan <i>"Register"</i> yang berfungsi
        Tuntas Tanpa Bug lengkap tersetting sistem Keamanan Lupa Email!
      </p>

      <h2>2. Membanteng Rute Penjagaan (Middleware Gatekeeper)</h2>
      <p>
        Kamu sudah punya kunci, tapi pintu Rahasia Halaman Kasir / Halaman
        Akuntan Gaji Manager bos masa dibiarkan telanjang rutenya untuk dilihat
        Orang Belum Punya Akun (<i>Guest</i>) ? Cegat langkah liar mereka dengan
        anjing penjaga anjing satpam galak bernama <strong>Middleware</strong>.
      </p>

      <p>
        Pakaikan saja Kalung Gembok <code>-&gt;middleware('auth')</code> pada
        ujung Route <code>web.php</code> spesifikmu.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// 1. TAMU GUEST SIAPAPUN BEBAS AKSES MUKA DEPAN INI
Route::get('/', function () {
    return view('welcome_belanja');
});

// 2. RUANGAN RAHASIA MANAJER YG DISUPER-Gembok!
Route::get('/dashboard-manager', function () {
    return view('layar_super_rahasia_admin');
})->middleware(['auth']); // KALUNG ANJING SATPAM!`}
      />

      <p>
        Ajaibnya otomatis.. Jika pengguna acak mengetik alamat URL Paksa lewat
        bar <code>www.toko.com/dashboard-manager</code> , Laravel akan
        membloknya berteriak "Anda belum Punya Tiket User Asli!", menendang dan
        mengeksekusi banting arah Bumper Redirect melempar Si Penyusup itu balik
        telak ke halaman Layar Login (<code>/login</code>) ! Aman Sekali Bosku!
      </p>

      <h2>3. The "Auth::user()" Menarik Identitas Korban</h2>
      <p>
        Sesampainya orang di dalam layar Dashboard, kita butuh menyapa "Halo Bro
        Fikar, anda bertugas sebagai KASIR". Mencomot nama User yang saat ini
        sedang Asik Nongkrong (Status Terlogin Session In) di file{" "}
        <i>Controller</i> tak pernah semudah ini.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`namespace App\\Http\\Controllers;
use Illuminate\\Support\\Facades\\Auth; // Selalu import kartu pengenal Intel ini!

class AdminController extends Controller
{
    public function cetakNamaPapan()
    {
       // Tarik Biodata yang barusan mencet tombol Login sukses
       $akunAktifOrangIni = Auth::user();
       
       $namaPanggilan = $akunAktifOrangIni->name;      // Siapa masnya? "Siti"
       $alamatEmailGemboknya = $akunAktifOrangIni->email; // sitihacker@gmail.com

       return view('profil', [
           'namanya' => $namaPanggilan,
           'imel' => $alamatEmailGemboknya
       ]);
    }
}
`}
      />

      <p>Dan di Ujung Mata Layar User View Bladenya:</p>
      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- Blade juga punya Shortcut Gaib Identitas Session loh -->
<div class="header">
   @auth
       <!-- JIKA DIA ORANG DALAM! -->
       <h1>Selamat Bekerja, Tuan {{ Auth::user()->name }} </h1>
       
       <!-- FORMULIR LOG-OUT HARUS MAKE METHOD POST, TIDAK BOLEH A HREF BIASA BIAR GA DISERANG -->
       <form method="POST" action="{{ route('logout') }}">
           @csrf  
           <button type="submit">Klik KELUAR Sistem</button>
       </form>
   @endauth

   @guest
       <!-- JIKA DIA MURNI ORANG Asing NYASAR! -->
       <h1>Hayo mau ngapain nyuri liat kesini lu! Daftar sana!</h1>
   @endguest
</div>`}
      />

      <InfoBox
        type="warning"
        title="Manajemen Level Akses (RBAC / Spatie Permission)">
        Kadang penjagaan rute itu tak hanya antara Orang Berakun VS Tidak. Tapi
        orang BER-AKUN level STAFF KASIR tidak boleh mengakses{" "}
        <i>/hapus-uang-kas</i> milik Level ADMIN KETUA. Jika kamu butuh hal
        hirarki berlipat kompleks tersebut, kamu kelak butuh menyuntikkan
        tambahan Pustaka Pihak ke-3 (Package Extensi Vendor) super legendaris
        bernama <strong>Spatie Laravel Permission (Spatie ACL)</strong> untuk
        memberikan Stempel Role Role Geng Kasta. (Staff, Dosen, CEO, Admin).
      </InfoBox>
    </>
  );
}
