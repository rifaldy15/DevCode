"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getFlatMateriLinks } from "@/data/materiIndex";

export function MateriNavigation() {
  const pathname = usePathname();
  const flatLinks = getFlatMateriLinks();

  const currentIndex = flatLinks.findIndex((link) => link.url === pathname);

  if (currentIndex === -1) return null; // Not on a materi page

  const prev = currentIndex > 0 ? flatLinks[currentIndex - 1] : null;
  const next =
    currentIndex < flatLinks.length - 1 ? flatLinks[currentIndex + 1] : null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-20 pt-10 border-t border-slate-100 dark:border-slate-800">
      {prev ? (
        <Link href={prev.url} className="w-full sm:w-auto">
          <button className="w-full h-14 sm:w-auto flex items-center px-8 border border-slate-200 dark:border-slate-700/50 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 group shadow-sm bg-white dark:bg-slate-900">
            <ArrowLeft
              size={18}
              className="mr-3 group-hover:-translate-x-1 transition-transform"
            />
            <div className="flex flex-col items-start leading-tight">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-[2px]">
                Sebelumnya
              </span>
              <span className="text-sm font-semibold">
                {prev.item.title.replace(/Bab \d+:\s/, "")}
              </span>
            </div>
          </button>
        </Link>
      ) : (
        <div className="w-full sm:w-auto" />
      )}

      {next && (
        <Link href={next.url} className="w-full sm:w-auto">
          <button className="w-full h-14 sm:w-auto flex items-center px-8 bg-[#fff0e5] dark:bg-orange-500/10 border border-[#ffdbbc] dark:border-orange-500/20 rounded-full hover:bg-[#ffe3cc] dark:hover:bg-orange-500/20 transition-colors text-[#f96302] dark:text-orange-400 group shadow-sm">
            <div className="flex flex-col items-end leading-tight">
              <span className="text-[10px] font-extrabold tracking-wider uppercase mb-[2px]">
                Selanjutnya
              </span>
              <span className="text-sm font-bold">
                {next.item.title.replace(/Bab \d+:\s/, "")}
              </span>
            </div>
            <ArrowRight
              size={18}
              className="ml-3 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </Link>
      )}
    </div>
  );
}
