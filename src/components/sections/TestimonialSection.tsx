"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";

const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "Frontend Developer di TechCorp",
    content:
      "Kurikulumnya sangat terstruktur. Dulu saya bingung belajar React dari mana, tapi di sini diajarkan step-by-step sampai bisa bikin web E-commerce sendiri. Sangat recommended buat pemula!",
    image: "https://i.pravatar.cc/150?u=budi",
  },
  {
    name: "Siti Rahmawati",
    role: "Fullstack Engineer di StartupX",
    content:
      "Materi Laravel dan Next.js-nya juara. Bukan sekadar teori, tapi best practices yang memang dipakai di industri. Berkat portfolio dari DevCode, saya berhasil dapat pekerjaan pertama.",
    image: "https://i.pravatar.cc/150?u=siti",
  },
  {
    name: "Ahmad Fauzi",
    role: "Web Developer Freelance",
    content:
      "Gak nyesel ikut program ini. Mentornya responsif dan komunitasnya hidup. Project-project yang dikerjakan sangat relevan dengan kebutuhan klien saya sekarang.",
    image: "https://i.pravatar.cc/150?u=ahmad",
  },
];

export function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((curr) =>
      curr === 0 ? TESTIMONIALS.length - 1 : curr - 1,
    );
  };

  const next = () => {
    setCurrentIndex((curr) =>
      curr === TESTIMONIALS.length - 1 ? 0 : curr + 1,
    );
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-gray-50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="Testimoni"
            title="Cerita Sukses Alumni Kami"
            description="Ribuan orang telah membuktikan bahwa siapapun bisa belajar coding dan sukses berkarier di bidang teknologi bersama DevCode."
            className="mb-16"
          />
        </ScrollReveal>

        <div className="max-w-4xl mx-auto relative mt-16">
          <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-card border border-gray-100 dark:border-slate-800 p-8 md:p-12 relative">
            <Quote
              className="absolute top-8 left-8 text-primary/10 rotate-180"
              size={80}
            />

            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className="w-full shrink-0 flex flex-col items-center text-center relative z-10">
                  <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 italic leading-relaxed mb-8 max-w-2xl">
                    "{t.content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <h4 className="font-bold text-dark dark:text-white">
                        {t.name}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-6">
              <button
                onClick={prev}
                className="p-2 md:p-3 rounded-full bg-white dark:bg-slate-800 border dark:border-slate-700 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-6">
              <button
                onClick={next}
                className="p-2 md:p-3 rounded-full bg-white dark:bg-slate-800 border dark:border-slate-700 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === currentIndex
                    ? "w-8 h-2.5 bg-primary"
                    : "w-2.5 h-2.5 bg-gray-300 dark:bg-slate-700 hover:bg-gray-400 dark:hover:bg-slate-600"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
