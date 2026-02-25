export type ChallengeDifficulty = "Mudah" | "Menengah" | "Sulit";
export type ChallengeCategory = "HTML & CSS" | "JavaScript" | "React" | "SQL";

export interface ChallengeData {
  id: string;
  slug: string;
  title: string;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  description: string;
  instructions: string[];
  initialCode: {
    html?: string;
    css?: string;
    js?: string;
  };
  expectedOutput?: string; // Optional: For future auto-grading
}

export const CHALLENGES: ChallengeData[] = [
  {
    id: "c-1",
    slug: "tengah-sempurna",
    title: "Tengah Sempurna (Perfect Center)",
    category: "HTML & CSS",
    difficulty: "Mudah",
    description:
      "Tantangan klasik CSS: Menempatkan sebuah elemen persis di tengah layar baik secara horizontal maupun vertikal.",
    instructions: [
      "Gunakan Flexbox pada class `.container` untuk memusatkan kotak hijau.",
      "Pastikan `.box` berada di tengah atas, bawah, kiri, dan kanan area putih.",
    ],
    initialCode: {
      html: `<div class="container">\n  <div class="box"></div>\n</div>\n\n<!-- Hint: Kamu bisa menggunakan properti display, justify-content, dan align-items -->`,
      css: `body { margin: 0; }\n\n.container {\n  width: 100vw;\n  height: 100vh;\n  background-color: #f3f4f6;\n  /* Tambahkan kode Flexbox di sini! */\n\n}\n\n.box {\n  width: 100px;\n  height: 100px;\n  background-color: #10b981; /* Emerald green */\n  border-radius: 12px;\n  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);\n}`,
      js: "",
    },
  },
  {
    id: "c-2",
    slug: "tombol-interaktif",
    title: "Buat Tombol Interaktif",
    category: "JavaScript",
    difficulty: "Mudah",
    description:
      "Latihan DOM Manipulation dasar: Ubah teks dan warna saat tombol diklik.",
    instructions: [
      "Buat event listener 'click' pada tombol berlD 'myButton'.",
      "Saat diklik, ubah teks tombol menjadi 'Terkilik!'",
      "Ubah warna background tombol menjadi merah (red).",
    ],
    initialCode: {
      html: `<div style="padding: 50px; text-align: center;">\n  <button id="myButton" class="btn">Klik Saya!</button>\n</div>`,
      css: `.btn {\n  padding: 12px 24px;\n  font-size: 16px;\n  font-weight: bold;\n  color: white;\n  background-color: #3b82f6;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n\n.btn:hover {\n  opacity: 0.9;\n}`,
      js: `// Pilih elemen tombol\nconst btn = document.getElementById("myButton");\n\n// Tambahkan Event Listener di bawah ini:\n`,
    },
  },
  {
    id: "c-3",
    slug: "grid-gallery",
    title: "Galeri Foto Grid",
    category: "HTML & CSS",
    difficulty: "Menengah",
    description: "Gunakan CSS Grid untuk membuat layout galeri foto responsif.",
    instructions: [
      "Gunakan property `display: grid` pada `.gallery`",
      "Atur grid agar menghasilkan 3 kolom sama besar menggunakan `grid-template-columns`",
      "Berikan jarak antar kotak sebesar 16px menggunakan `gap`.",
    ],
    initialCode: {
      html: `<div class="gallery">\n  <div class="photo">1</div>\n  <div class="photo">2</div>\n  <div class="photo">3</div>\n  <div class="photo">4</div>\n  <div class="photo">5</div>\n  <div class="photo">6</div>\n</div>`,
      css: `body {\n  padding: 20px;\n  background: #1f2937;\n  color: white;\n}\n\n.gallery {\n  /* Tambahkan kode CSS Grid di sini */\n\n}\n\n.photo {\n  background: #374151;\n  height: 150px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2rem;\n  font-family: sans-serif;\n}`,
    },
  },
];

export const getChallengeBySlug = (slug: string): ChallengeData | undefined => {
  return CHALLENGES.find((c) => c.slug === slug);
};
