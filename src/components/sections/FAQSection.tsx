"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";

const FAQS = [
  {
    question: "Apakah materi ini cocok untuk pemula yang belum pernah coding?",
    answer:
      "Sangat cocok! Kurikulum kami dirancang dari level dasar (HTML/CSS) hingga advance. Banyak alumni kami yang berasal dari background non-IT namun kini sukses menjadi developer.",
  },
  {
    question:
      "Berapa lama waktu yang dibutuhkan untuk menyelesaikan program ini?",
    answer:
      "Normalnya memakan waktu 3-6 bulan tergantung dari alokasi waktumu setiap harinya. Kami merekomendasikan komitmen minimal 2 jam per hari untuk hasil optimal.",
  },
  {
    question: "Apakah sistem belajarnya berupa video atau teks?",
    answer:
      "Keduanya! Kami memadukan materi teks komprehensif yang mudah dibaca sebagai referensi utama, dan instruksi step-by-step. Kamu juga akan ditantang dengan latihan praktik di setiap bab.",
  },
  {
    question: "Bagaimana jika saya kesulitan saat belajar?",
    answer:
      "Kamu akan tergabung dalam grup komunitas eksklusif di mana kamu bisa bertanya kapan pun. Mentor kami dan rekan seperjuangan siap membantu menyelesaikan bug atau error yang kamu hadapi.",
  },
  {
    question: "Apakah ada jaminan kerja setelah lulus?",
    answer:
      "Kami tidak memberikan jaminan kerja instan, namun kami memberikan garansi kurikulum berkualitas standar industri dan review langsung atas portofoliomu. Portofolio inilah yang akan menjadi '*senjata ampuh*'-mu melamar kerja.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="FAQ"
            title="Pertanyaan yang Sering Diajukan"
            className="mb-12"
          />
        </ScrollReveal>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                    isOpen
                      ? "bg-primary-light/30 dark:bg-slate-900 border-primary/20 dark:border-primary/30"
                      : "bg-white dark:bg-slate-950 border-gray-200 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/40"
                  }`}>
                  <button
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    onClick={() => toggleFAQ(index)}>
                    <span className="font-semibold text-lg text-dark dark:text-gray-100">
                      {faq.question}
                    </span>
                    <div
                      className={`shrink-0 ml-4 p-1 rounded-full ${isOpen ? "bg-primary text-white" : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400"}`}>
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}>
                    <p className="px-6 pb-6 text-gray-500 dark:text-gray-400 leading-relaxed md:pr-12">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
