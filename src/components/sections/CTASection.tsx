"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

export function CTASection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative rounded-[2.5rem] bg-dark dark:bg-slate-900 overflow-hidden shadow-2xl dark:border dark:border-slate-800">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary rounded-full blur-[120px] opacity-30 -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500 rounded-full blur-[100px] opacity-20 translate-y-1/3 -translate-x-1/3" />

            <div className="relative px-6 py-16 md:py-20 md:px-12 lg:px-20 text-center flex flex-col items-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-6 leading-tight max-w-2xl">
                Saatnya Berhenti Menunda Impian Menjadi Developer.
              </h2>

              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
                Bergabunglah dengan ratusan alumni sukses kami hari ini. Mulai
                pelajari kurikulum industri dan bangun portofoliomu.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto mb-8">
                <Button
                  size="lg"
                  className="rounded-full text-lg px-8 py-6 h-auto shadow-hover shadow-primary/30 w-full sm:w-auto">
                  Daftar Kelas Sekarang
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full text-lg px-8 py-6 h-auto w-full sm:w-auto border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-500 bg-transparent dark:border-slate-700 dark:hover:bg-slate-800">
                  Konsultasi Gratis
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-success" />
                  Akses Seumur Hidup
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-success" />
                  Sertifikat Penyelesaian
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-success" />
                  Jaminan Update Kurikulum
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
