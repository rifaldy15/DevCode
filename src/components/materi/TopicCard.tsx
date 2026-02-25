import React from "react";
import Link from "next/link";
import { type MateriTrack } from "@/data/materiIndex";
import * as LucideIcons from "lucide-react";

interface TopicCardProps {
  track: MateriTrack;
}

export function TopicCard({ track }: TopicCardProps) {
  // Dynamically resolve the icon from lucide-react based on the string name
  const IconComponent =
    (LucideIcons as any)[track.icon] || LucideIcons.BookOpen;

  // Render badge colors based on level (PEMULA = blue, MENENGAH = yellow/orange)
  const isPemula = track.level === "PEMULA";
  const badgeColors = isPemula
    ? "bg-blue-50 text-blue-600"
    : "bg-orange-50 text-orange-600";

  // Dynamic background style for the top half
  // Since we accept arbitrary tailwind bg colors like "bg-orange-500", we apply it to the container.

  return (
    <Link href={`/materi/${track.id}/${track.items[0]?.slug || ""}`}>
      <div className="bg-white dark:bg-slate-900 rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col group border border-gray-100 dark:border-slate-800">
        {/* TOP COLORED HALF */}
        <div
          className={`h-[140px] ${track.color} relative overflow-hidden flex items-center justify-center`}>
          {/* Decorative overlapping circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl transform translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-md transform -translate-x-8 translate-y-8"></div>

          <div className="z-10 text-white relative">
            <IconComponent
              size={56}
              strokeWidth={1.5}
              className="group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          <div className="absolute bottom-4 right-4 text-white/40 font-black text-4xl uppercase tracking-tighter mix-blend-overlay">
            {track.id.substring(0, 4)}
          </div>
        </div>

        {/* BOTTOM CONTENT HALF */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`text-[10px] font-bold px-2 py-1 uppercase rounded tracking-widest ${
                isPemula
                  ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400"
              }`}>
              {track.level}
            </span>
            <span className="text-sm font-medium text-gray-400 dark:text-gray-500">
              {track.items.length} Chapter
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
            {track.title}
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed line-clamp-3 flex-1">
            {track.shortDesc}
          </p>

          <div className="mt-auto">
            <button className="w-full py-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 font-semibold rounded-xl text-sm border border-slate-100 dark:border-slate-700/50 group-hover:border-slate-200 dark:group-hover:border-slate-600">
              Mulai Belajar
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
