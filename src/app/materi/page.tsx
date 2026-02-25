import React from "react";
import { MATERI_INDEX } from "@/data/materiIndex";
import { CatalogGrid } from "@/components/materi/CatalogGrid";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Katalog Materi Pemrograman | DevCode",
  description:
    "Pilh materi dan mulai perjalanan codingmu dari level mana saja. Tersedia ratusan bab HTML, CSS, React, dan Framework lainnya.",
};

export default function MateriIndexPage() {
  return (
    <>
      <main className="flex-1 bg-[#f4f7f6] dark:bg-slate-950 py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <CatalogGrid tracks={MATERI_INDEX} />
        </div>
      </main>
      <Footer />
    </>
  );
}
