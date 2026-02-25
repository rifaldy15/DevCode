export type MateriItem = {
  id: string;
  title: string;
  slug: string;
};

export type MateriTrack = {
  id: string;
  title: string;
  icon: any; // We'll pass Lucide component strings or just string identifiers
  color: string;
  category:
    | "Frontend"
    | "Backend"
    | "Mobile"
    | "DevOps"
    | "Database"
    | "Soft Skills";
  shortDesc: string;
  level: "PEMULA" | "MENENGAH" | "LANJUTAN" | "SEMUA LEVEL";
  items: MateriItem[];
};

export const MATERI_INDEX: MateriTrack[] = [
  {
    id: "html",
    title: "HTML Dasar",
    icon: "CodeXml",
    color: "bg-orange-500",
    category: "Frontend",
    shortDesc:
      "Belajar struktur dasar web dengan tag HTML5 modern dan best practices.",
    level: "PEMULA",
    items: [
      { id: "html-1", title: "Bab 1: Pengenalan HTML", slug: "pengenalan" },
      { id: "html-2", title: "Bab 2: Elemen Dasar", slug: "elemen-dasar" },
      { id: "html-3", title: "Bab 3: Form & Input", slug: "form-dan-input" },
      { id: "html-4", title: "Bab 4: Semantic HTML", slug: "semantic-html" },
      { id: "html-5", title: "Bab 5: Media HTML5", slug: "media-html5" },
      {
        id: "html-6",
        title: "Bab 6: Aksesibilitas (A11y)",
        slug: "aksesibilitas",
      },
      { id: "html-7", title: "Bab 7: SEO & Metadata", slug: "seo-metadata" },
      {
        id: "html-8",
        title: "Bab 8: Mini Project (Skill Test)",
        slug: "project-html",
      },
    ],
  },
  {
    id: "css",
    title: "CSS Layouting",
    icon: "Palette",
    color: "bg-blue-500",
    category: "Frontend",
    shortDesc:
      "Kuasai Flexbox dan Grid untuk membuat layout responsif dan interaktif.",
    level: "PEMULA",
    items: [
      { id: "css-1", title: "Bab 1: Dasar CSS", slug: "dasar-css" },
      { id: "css-2", title: "Bab 2: Flexbox Layout", slug: "layout-flexbox" },
      { id: "css-3", title: "Bab 3: Grid Layout", slug: "layout-grid" },
      {
        id: "css-4",
        title: "Bab 4: Responsive Design",
        slug: "responsive-design",
      },
      {
        id: "css-5",
        title: "Bab 5: Animasi & Transisi",
        slug: "animasi-dan-transisi",
      },
      { id: "css-6", title: "Bab 6: CSS Modern", slug: "css-modern" },
      {
        id: "css-7",
        title: "Bab 7: Project Landing Page",
        slug: "project-css",
      },
    ],
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    icon: "Wind",
    color: "bg-sky-400",
    category: "Frontend",
    shortDesc:
      "Styling website super cepat dengan utility-first framework CSS terbaik.",
    level: "PEMULA",
    items: [
      { id: "tw-1", title: "Bab 1: Setup & Konsep Dasar", slug: "setup-dasar" },
      { id: "tw-2", title: "Bab 2: Layout & Spacing", slug: "layout-spacing" },
      {
        id: "tw-3",
        title: "Bab 3: Tipografi & Warna",
        slug: "tipografi-warna",
      },
      {
        id: "tw-4",
        title: "Bab 4: Responsif di Tailwind",
        slug: "responsif-tailwind",
      },
      { id: "tw-5", title: "Bab 5: Komponen Kustom", slug: "komponen-kustom" },
      {
        id: "tw-6",
        title: "Bab 6: Project Clone UI",
        slug: "project-tailwind",
      },
    ],
  },
  {
    id: "javascript",
    title: "JavaScript Modern",
    icon: "Braces",
    color: "bg-yellow-400",
    category: "Frontend",
    shortDesc: "Pahami ES6+, Async/Await, dan manipulasi DOM secara mendalam.",
    level: "MENENGAH",
    items: [
      {
        id: "js-1",
        title: "Bab 1: Dasar JavaScript",
        slug: "dasar-javascript",
      },
      { id: "js-2", title: "Bab 2: Logic & Fetch API", slug: "logic-fetch" },
      {
        id: "js-3",
        title: "Bab 3: DOM Manipulation",
        slug: "dom-manipulation",
      },
      {
        id: "js-4",
        title: "Bab 4: Project DOM Mini",
        slug: "project-dom-mini",
      },
      {
        id: "js-5",
        title: "Bab 5: Async Programming",
        slug: "async-programming",
      },
      { id: "js-6", title: "Bab 6: ES6+ Modern", slug: "es6-modern" },
      { id: "js-7", title: "Bab 7: OOP JavaScript", slug: "oop-javascript" },
      { id: "js-8", title: "Bab 8: Final Project JS", slug: "project-mini" },
    ],
  },
  {
    id: "typescript",
    title: "TypeScript Dasar",
    icon: "FileCode2",
    color: "bg-blue-600",
    category: "Frontend",
    shortDesc:
      "Tingkatkan keamanan dan skalabilitas kode JS dengan TypeScript.",
    level: "MENENGAH",
    items: [
      {
        id: "ts-1",
        title: "Bab 1: Pengenalan TypeScript",
        slug: "pengenalan-ts",
      },
      { id: "ts-2", title: "Bab 2: Basic Types", slug: "basic-types" },
      {
        id: "ts-3",
        title: "Bab 3: Interfaces & Types",
        slug: "interfaces-types",
      },
      {
        id: "ts-4",
        title: "Bab 4: Functions & Generics",
        slug: "functions-generics",
      },
      { id: "ts-5", title: "Bab 5: TS di React", slug: "ts-react" },
    ],
  },
  {
    id: "react",
    title: "React Framework",
    icon: "Layers",
    color: "bg-cyan-400",
    category: "Frontend",
    shortDesc:
      "Bangun aplikasi web deklaratif dengan komponen dan state management.",
    level: "MENENGAH",
    items: [
      {
        id: "react-1",
        title: "Bab 1: Pengenalan React",
        slug: "pengenalan-react",
      },
      {
        id: "react-2",
        title: "Bab 2: Komponen & Props",
        slug: "komponen-dan-props",
      },
      { id: "react-3", title: "Bab 3: State & Hooks", slug: "state-dan-hooks" },
      { id: "react-4", title: "Bab 4: Routing", slug: "routing-react" },
      {
        id: "react-5",
        title: "Bab 5: Context & Global State",
        slug: "state-management",
      },
      {
        id: "react-6",
        title: "Bab 6: React Query & Fetching",
        slug: "react-query-fetching",
      },
      {
        id: "react-7",
        title: "Bab 7: Project Dashboard",
        slug: "project-react",
      },
    ],
  },
  {
    id: "nextjs",
    title: "Next.js Advanced",
    icon: "Zap",
    color: "bg-slate-800",
    category: "Frontend",
    shortDesc:
      "Optimasi SEO, SSR, dan App Router dengan framework React terpopuler.",
    level: "MENENGAH",
    items: [
      { id: "next-1", title: "Bab 1: Memulai Next.js", slug: "memulai-nextjs" },
      {
        id: "next-2",
        title: "Bab 2: Routing & Layout",
        slug: "routing-dan-layout",
      },
      {
        id: "next-3",
        title: "Bab 3: Data Fetching & RSC",
        slug: "data-fetching-rsc",
      },
      {
        id: "next-4",
        title: "Bab 4: API Routes & Actions",
        slug: "api-routes-actions",
      },
      { id: "next-5", title: "Bab 5: SEO Optimasi", slug: "optimasi-seo" },
      { id: "next-6", title: "Bab 6: Deployment", slug: "deployment" },
    ],
  },
  {
    id: "database",
    title: "Database & SQL",
    icon: "Database",
    color: "bg-emerald-500",
    category: "Database",
    shortDesc:
      "Pahami fundamental Relational Database lengkap dengan DDL, DML, dan JOIN.",
    level: "PEMULA",
    items: [
      {
        id: "db-1",
        title: "Bab 1: Pengenalan RDBMS",
        slug: "pengenalan-rdbms",
      },
      { id: "db-2", title: "Bab 2: DDL (Data Definition)", slug: "ddl" },
      { id: "db-3", title: "Bab 3: DML (Data Manipulation)", slug: "dml" },
      { id: "db-4", title: "Bab 4: Relasi & JOIN", slug: "relasi-join" },
      {
        id: "db-5",
        title: "Bab 5: Normalisasi & Skema",
        slug: "normalisasi-skema",
      },
    ],
  },
  {
    id: "laravel",
    title: "Laravel 11",
    icon: "Flame",
    color: "bg-rose-500",
    category: "Backend",
    shortDesc:
      "Framework PHP paling populer untuk artisan. Bangun aplikasi backend solid.",
    level: "MENENGAH",
    items: [
      {
        id: "lar-1",
        title: "Bab 1: Instalasi & Setup",
        slug: "instalasi-laravel",
      },
      {
        id: "lar-2",
        title: "Bab 2: Routing & Controller",
        slug: "routing-dan-controller",
      },
      { id: "lar-3", title: "Bab 3: Blade Template", slug: "blade-template" },
      { id: "lar-4", title: "Bab 4: Eloquent ORM", slug: "eloquent-orm" },
      { id: "lar-5", title: "Bab 5: Authentication", slug: "authentication" },
      { id: "lar-6", title: "Bab 6: API Development", slug: "api-development" },
      {
        id: "lar-7",
        title: "Bab 7: Project Web Lanjut",
        slug: "project-laravel",
      },
    ],
  },
  {
    id: "codeigniter",
    title: "CodeIgniter 4",
    icon: "Rocket",
    color: "bg-pink-500",
    category: "Backend",
    shortDesc:
      "Belajar framework ringan dan modern untuk pembuatan aplikasi web yang cepat.",
    level: "PEMULA",
    items: [
      { id: "ci-1", title: "Bab 1: Setup CI4", slug: "setup-ci4" },
      {
        id: "ci-2",
        title: "Bab 2: MVC Pattern & Routes",
        slug: "mvc-routes-ci4",
      },
      { id: "ci-3", title: "Bab 3: Model & Database", slug: "model-db-ci4" },
      {
        id: "ci-4",
        title: "Bab 4: Form & Validasi",
        slug: "form-validasi-ci4",
      },
      {
        id: "ci-5",
        title: "Bab 5: Filters & Security",
        slug: "filters-security-ci4",
      },
      { id: "ci-6", title: "Bab 6: Project CRUD", slug: "project-ci4" },
    ],
  },
  {
    id: "git-devops",
    title: "Git & DevOps",
    icon: "GitBranch",
    color: "bg-violet-500",
    category: "DevOps",
    shortDesc:
      "Kelola source code dengan Git dan otomasi deployment ke server.",
    level: "MENENGAH",
    items: [
      { id: "git-1", title: "Bab 1: Dasar Git", slug: "dasar-git" },
      {
        id: "git-2",
        title: "Bab 2: Branching Strategy",
        slug: "branching-strategy",
      },
      {
        id: "git-3",
        title: "Bab 3: GitHub Collab",
        slug: "github-collaboration",
      },
      {
        id: "git-4",
        title: "Bab 4: Deployment Basics",
        slug: "deployment-basics",
      },
    ],
  },
  {
    id: "capstone",
    title: "Fullstack Capstone Project",
    icon: "Trophy",
    color: "bg-indigo-600",
    category: "Frontend", // Setting as Frontend visually or Backend, though it spans both
    shortDesc:
      "Gabungkan React/Next.js frontend dengan API modern Laravel ke dalam satu aplikasi nyata.",
    level: "LANJUTAN",
    items: [
      {
        id: "cap-1",
        title: "Bab 1: Requirement & Perencanaan",
        slug: "requirement-planning",
      },
      {
        id: "cap-2",
        title: "Bab 2: Setup REST API Backend",
        slug: "setup-api-backend",
      },
      {
        id: "cap-3",
        title: "Bab 3: API Integration di Frontend",
        slug: "api-integration",
      },
      {
        id: "cap-4",
        title: "Bab 4: Auth & State Management Real",
        slug: "auth-state-real",
      },
      {
        id: "cap-5",
        title: "Bab 5: Finalisasi & Demo",
        slug: "finalisasi-demo",
      },
    ],
  },
  {
    id: "softskills",
    title: "Soft Skills Teknikal",
    icon: "Brain",
    color: "bg-fuchsia-500",
    category: "Soft Skills",
    shortDesc:
      "Tingkatkan standar profesionalismemu dengan Clean Code, optimasi performa, dan debugging mantap.",
    level: "SEMUA LEVEL",
    items: [
      {
        id: "soft-1",
        title: "Bab 1: Clean Code & Refactoring",
        slug: "clean-code",
      },
      {
        id: "soft-2",
        title: "Bab 2: Web Performance",
        slug: "web-performance",
      },
      {
        id: "soft-3",
        title: "Bab 3: Chrome DevTools",
        slug: "chrome-devtools",
      },
      { id: "soft-4", title: "Bab 4: Etika Kode Bersama", slug: "etika-kode" },
    ],
  },
];

// Helper to find flat list of all nodes for prev/next calculation
export const getFlatMateriLinks = () => {
  const flat: {
    trackId: string;
    trackTitle: string;
    item: MateriItem;
    url: string;
  }[] = [];
  MATERI_INDEX.forEach((track) => {
    track.items.forEach((item) => {
      flat.push({
        trackId: track.id,
        trackTitle: track.title,
        item,
        url: `/materi/${track.id}/${item.slug}`,
      });
    });
  });
  return flat;
};

export const findMateriItem = (trackId: string, slug: string) => {
  const track = MATERI_INDEX.find((t) => t.id === trackId);
  if (!track) return null;
  const item = track.items.find((i) => i.slug === slug);
  if (!item) return null;
  return { track, item };
};
