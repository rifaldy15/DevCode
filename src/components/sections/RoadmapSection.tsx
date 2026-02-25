import React from "react";
import {
  CheckCircle2,
  Code,
  LayoutTemplate,
  Server,
  Database,
  GitBranch,
  Rocket,
} from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const ROADMAP_STEPS = [
  {
    title: "1. Dasar Frontend",
    description:
      "Kuasai struktur web dengan HTML5, styling responsif dengan CSS3 & Tailwind, serta interaktivitas logika dasar dengan JavaScript DOM.",
    icon: <LayoutTemplate size={24} className="text-blue-500" />,
    techs: ["HTML5", "CSS3", "JavaScript", "Tailwind"],
  },
  {
    title: "2. React & SPA",
    description:
      "Pahami konsep komponen, state & props, hooks, ruting klien, dan state management global untuk membangun Single Page Application yang interaktif.",
    icon: <Code size={24} className="text-cyan-500" />,
    techs: ["React.js", "Context API", "Zustand", "React Router"],
  },
  {
    title: "3. Fullstack Next.js",
    description:
      "Beralih ke framework modern: App Router, Server Components (RSC), SSR/SSG, Data Fetching, dan optimasi performa serta SEO.",
    icon: <Rocket size={24} className="text-black" />,
    techs: ["Next.js 14+", "Server Actions", "API Routes"],
  },
  {
    title: "4. Backend Dasar (CI3)",
    description:
      "Kenalan dengan konsep MVC klasik melalui CodeIgniter 3. Pahami Request-Response cycle, Routing, Database Query Builder, dan templating.",
    icon: <Server size={24} className="text-orange-600" />,
    techs: ["PHP", "CodeIgniter 3", "MySQL", "MVC"],
  },
  {
    title: "5. Backend Modern (Laravel)",
    description:
      "Tingkatkan skill backend dengan Laravel. Pelajari Eloquent ORM, Middleware, Authentication, REST API, dan sistem Blade template tingkat lanjut.",
    icon: <Database size={24} className="text-red-500" />,
    techs: ["Laravel 11", "Eloquent", "Sanctum API"],
  },
  {
    title: "6. Git & DevOps Dasar",
    description:
      "Belajar version control, branching strategy, kolaborasi via GitHub PR, CI/CD standar, dan cara mendeploy aplikasi ke Vercel maupun VPS.",
    icon: <GitBranch size={24} className="text-orange-500" />,
    techs: ["Git", "GitHub", "Vercel", "VPS Deployment"],
  },
];

export function RoadmapSection() {
  return (
    <section id="roadmap" className="py-24 bg-white dark:bg-slate-950 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Kurikulum"
          title="Roadmap Terstruktur 6 Bulan"
          description="Dari dasar hingga deployment. Setiap tahap dirancang berkesinambungan dengan project di akhir modul."
          className="mb-16"
        />

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-1 bg-gray-100 dark:bg-slate-800 -translate-x-1/2 rounded-full" />

          <div className="flex flex-col gap-12 relative z-10">
            {ROADMAP_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-6 group`}>
                  {/* Left Column (Empty for odd, Content for even) */}
                  <div
                    className={`hidden md:block w-1/2 ${isEven ? "text-right pr-12" : "order-last pl-12"}`}>
                    {isEven && (
                      <div className="bg-white dark:bg-slate-900 border dark:border-slate-800 hover:border-primary/50 transition-colors p-6 rounded-2xl shadow-sm hover:shadow-md ml-auto max-w-sm">
                        <h3 className="text-xl font-bold text-dark dark:text-white mb-3">
                          {step.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <div className="flex flex-wrap gap-2 justify-end">
                          {step.techs.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs rounded-md font-semibold">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-white dark:bg-slate-900 border-4 border-gray-100 dark:border-slate-800 rounded-full flex items-center justify-center shadow-sm group-hover:border-primary dark:group-hover:border-primary group-hover:scale-110 transition-all z-20">
                    {step.icon}
                  </div>

                  {/* Mobile Content + Right Column for odd */}
                  <div
                    className={`w-full md:w-1/2 pl-24 md:pl-0 ${!isEven ? "md:pr-12" : ""}`}>
                    {/* Mobile Card OR Right Column Desktop Card */}
                    {(!isEven || true) && ( // Always show on mobile, hide on desktop if even
                      <div
                        className={`bg-white dark:bg-slate-900 border dark:border-slate-800 hover:border-primary/50 transition-colors p-6 rounded-2xl shadow-sm hover:shadow-md max-w-sm ${isEven ? "md:hidden" : ""}`}>
                        <h3 className="text-xl font-bold text-dark dark:text-white mb-3">
                          {step.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {step.techs.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs rounded-md font-semibold">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
