import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function GithubCollaboration() {
  return (
    <>
      <h1>GitHub: Berkolaborasi Awan Antar Benua</h1>
      <p>
        Pernahkah lu terfikirkan? Git itu ternyata cuma aplikasi offline buta
        yang duduk manis di sudut hardisk sempit C:\ Windows laptop lu sendiri
        loh. Gimana cara Anak Jakarta pamer nyombong ngirim file Kodingan file
        zipnya itu bareng Anak Bandung secara Real-time?
      </p>

      <p>
        Disinilah peran Dewa Penolong <strong>GitHub</strong>. Github itu ibarat
        "Google Drive" / "Instagram" Sosial Medianya Tumpukan Folder Kode Git.
        Bukannya nyimpan foto Kucing, dia bertugas menampung ngehosting seluruh
        file kodingan proyek lu mentah-mentah disana di server langit Internet
        California. (Gratis tak terhingga!).
      </p>

      <h2>1. The Push (Melempar ke Langit)</h2>
      <p>
        Ini cara melempar hasil pengerjaan koding lokalanmu ke Langit setelah
        kau sukses bikin Save Memory <code>git commit</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# 1. Daftarkan URL Ruang Awan Punya Mu yg di Website (Cuma Sekali Awal Bikin Seumur idup)
git remote add origin https://github.com/NamaBagusMu/TokoOnlineSakti.git

# 2. LEMPAR ROKET TERBANNGOO KE ANGKASAAAA WUSSHHH!
git push -u origin main
`}
      />
      <p>Hore, file mu kini nangkring ganteng terpublish nyebar di internet!</p>

      <h2>2. The Clone & Pull (Menyedot Ke Bumi Pijakan)</h2>
      <p>
        Kamu barusan ngetik di warnet Komputer Kantor (Pusat Jakarta). Giliran
        pulang rumah di Kosan HP lu (Bandung). Lu pengen Ngetik Nglanjutin
        Codingan yg belom beres tadi Sore. Tapi HDD Komputer kerjanya kan
        dikunci Satpam? Sedot ajah dari Awan!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# Sedot Total Ng-Download Bikin Folder Raksasa Baru (Narik di Kosan Jam 9 Malem perdana)
git clone https://github.com/NamaBagusMu/TokoOnlineSakti.git

# Misal Besok Pagi pas dikantor lu udah jalan jauh lanjut nambah Fitur. 
# Trus Malamnya pas Pulang lu pengen Nyamain Narik (Nyedot Update Terbaru Sinkronisasi nya Aja Sejemput! Bukan Download Ulang semua file GigaBte nya!)
git pull origin main
`}
      />

      <h2>3. Budaya Sakral "Pull Request (PR)"</h2>
      <p>
        Sering denger kata-kata keramat keren,{" "}
        <i>
          "Eh bro, tolong lu review kerkerjaan dan ACC Pull-Request PR gw di
          github yeu, pengen nge-Merge nih gue!"
        </i>
        ?
      </p>

      <ul>
        <li>
          Kamu, programmer Junior, men-<code>git push</code> kodingann cabang
          palsumu (Feature Branch) pelan-pelan ke Awan Github.
        </li>
        <li>
          TAPI, Web aslinya gakan berubah. Kenapa? Karena di alam Github, Tombol
          Ijin Peleburan Gabung ke Alam Nyata (Merge) itu Dikunci Rantai oleh{" "}
          <strong>Senior Tech-Leads</strong>.
        </li>
        <li>
          Kamu harus mengetok merangkak memohon pintu (Membuat{" "}
          <i>Pull Request</i>) memanggil para Sepuh. Menyertakan surat pengajuan
          Skripsi{" "}
          <i>
            "Wahai Senior Tua, gue udah nambah Fitur Kasir baru di cabang ini.
            Tolong Izinkan Gabung dong (Request to Pull ke Main)".
          </i>
        </li>
        <li>
          Bila hasil kodingan mu dinilai Ampas Sampah, Senior akan menekan
          tombol Reject Merah dan memberikan caki maki komentar pedas di Github.
          Jika Keren Tuntas, Dia Klik Tombol ACC Hijau (MERGE!).
        </li>
      </ul>

      <InfoBox type="info" title="Hati-hati Folder Sampah!">
        Tolong banget.. Jangan Pernah lu nge-Push melempar folder raksasa
        rendaman Nodejs <code>node_modules/</code> Atau folder bungkusan
        Framework <code>vendor/</code> php ke Angkasa Github Angkasa! Kapasitas
        servernya akan nangis memuat jutaan file ampas.
        <br />
        <br />
        Wajib bikinin Bumper Portal yang gahaib namanya Bikin file{" "}
        <strong>.gitignore</strong>. Ntar list ketik tuh disitu daftar hitam
        hitam folder apa aja yang Haram Ikut terbang melesat di bawa Roket Push
        lu!
      </InfoBox>
    </>
  );
}
