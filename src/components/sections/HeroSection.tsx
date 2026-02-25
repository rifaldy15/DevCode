"use client";

import React from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";
import { fadeInRight, fadeInUp } from "@/lib/animations";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-primary-light/40 to-white dark:from-primary-light/10 dark:to-slate-950 -z-10" />

      {/* Decorative Blob */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="max-w-2xl">
            <ScrollReveal delay={0.1}>
              <div className="inline-block mb-4 px-3 py-1 bg-white dark:bg-slate-900 border border-primary/20 dark:border-primary/40 rounded-full text-sm font-semibold text-primary shadow-sm">
                🎉 Batch 15 Dibuka — Diskon 20%
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-dark dark:text-white leading-tight tracking-tight mb-6">
                Berhenti Bingung <br className="hidden md:block" />
                Belajar Otodidak. <br />
                Mulai dengan{" "}
                <span className="text-gradient">Jalur Terukur.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
                Kuasai kurikulum berbasis industri dan bangun portofolio riil
                dalam 3-6 bulan. Jadilah Software Developer yang siap kerja.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base rounded-full shadow-hover px-8">
                  Mulai Belajar Sekarang
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base rounded-full gap-2 border-2 px-8 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                  <PlayCircle size={20} />
                  Lihat Preview
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="flex items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-success text-lg">✓</span>
                  <span>500+ Alumni</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-success text-lg">✓</span>
                  <span>15+ Proyek</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-warning text-lg">★</span>
                  <span>Rating 4.8/5</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Image/Illustration */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full">
            <ScrollReveal
              variants={fadeInRight}
              delay={0.3}
              className="w-full h-full relative">
              {/* Note: We use a placeholder image URL for now until real assets are added */}
              <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent rounded-3xl" />
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Developer working on laptop"
                fill
                priority
                className="object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
              />

              {/* Floating Element 1 */}
              <div
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce"
                style={{ animationDuration: "3s" }}>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">
                  🚀
                </div>
                <div>
                  <p className="font-bold text-dark dark:text-white text-sm">
                    Siap Kerja
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-300">
                    Kurikulum Industri
                  </p>
                </div>
              </div>

              {/* Floating Element 2 */}
              <div
                className="absolute top-12 -right-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce"
                style={{ animationDuration: "4s", animationDelay: "1s" }}>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                  💻
                </div>
                <div>
                  <p className="font-bold text-dark dark:text-white text-sm">
                    Real Projects
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-300">
                    15+ Portofolio
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
