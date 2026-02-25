"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { TopicCard } from "./TopicCard";
import type { MateriTrack } from "@/data/materiIndex";

const CATEGORIES = [
  "Semua",
  "Frontend",
  "Backend",
  "Mobile",
  "DevOps",
  "Database",
];

interface CatalogGridProps {
  tracks: MateriTrack[];
}

export function CatalogGrid({ tracks }: CatalogGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredTracks = tracks.filter((track) => {
    const matchesSearch =
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "Semua" || track.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full">
      {/* 1. ORANGE HERO HEADER */}
      <div className="bg-[#f96302] rounded-3xl p-8 md:p-12 mb-8 text-white shadow-lg relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl transform translate-y-1/2"></div>

        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-heading tracking-tight">
            Katalog Materi Pemrograman
          </h1>
          <p className="text-orange-50 md:text-lg mb-8 max-w-2xl text-opacity-90">
            Tingkatkan skill coding kamu dengan kurikulum yang disusun secara
            sistematis dan berbasis proyek nyata.
          </p>

          <div className="relative max-w-3xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-orange-400">
              <Search size={22} />
            </div>
            <input
              type="text"
              placeholder="Cari topik belajar (HTML, React, Laravel...)"
              className="w-full pl-12 pr-4 py-4 rounded-full border border-orange-500/20 shadow-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-orange-300 dark:focus:ring-orange-500/30 transition-shadow text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 2. CATEGORY FILTERS */}
      <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shadow-sm ${
              activeCategory === category
                ? "bg-[#f96302] text-white shadow-md shadow-orange-500/20"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800"
            }`}>
            {category}
          </button>
        ))}
      </div>

      {/* 3. GRID OF CARDS */}
      {filteredTracks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTracks.map((track) => (
            <TopicCard key={track.id} track={track} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="text-gray-400 dark:text-gray-600 mb-4 flex justify-center">
            <Search size={48} />
          </div>
          <h3 className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-2">
            Pencarian Tidak Ditemukan
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Materi dengan kata kunci "{searchQuery}" tidak tersedia di kategori{" "}
            {activeCategory}.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("Semua");
            }}
            className="mt-6 px-6 py-2 bg-orange-100 dark:bg-orange-900/30 text-[#f96302] dark:text-orange-400 font-semibold rounded-full hover:bg-orange-200 dark:hover:bg-orange-800/40 transition-colors">
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
}
