"use client";

import React from "react";
import { Compass, Hammer, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";

const VALUES = [
  {
    icon: <Compass size={32} className="text-white" />,
    title: "Structured Roadmap",
    description:
      "Jalur belajar dari nol hingga siap kerja. Tidak perlu bingung mau belajar apa dulu, kami sudah siapkan rute terbaiknya.",
    delay: 0.1,
    bgColor: "bg-blue-500",
  },
  {
    icon: <Hammer size={32} className="text-white" />,
    title: "Real Projects",
    description:
      "Bangun aplikasi nyata seperti E-commerce, Chat App, dan Dashboard. Bukan sekadar tutorial 'hello world' tanpa konteks.",
    delay: 0.2,
    bgColor: "bg-primary",
  },
  {
    icon: <Users size={32} className="text-white" />,
    title: "Community Support",
    description:
      "Akses eksklusif ke komunitas dan mentor. Kapanpun kamu stuck, ada yang siap bantu diskusi dan review kodemu 24/7.",
    delay: 0.3,
    bgColor: "bg-purple-500",
  },
];

export function ValueProposition() {
  return (
    <section
      id="value-proposition"
      className="py-24 bg-gray-100 dark:bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="Kenapa Memilih Kami"
            title="Kami tidak hanya mengajar. Kami memandu."
            description="DevCode dirancang khusus untuk memberikan pengalaman belajar terbaik dengan fokus pada portofolio dan kesiapan kerja."
            className="mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((val) => (
            <ScrollReveal key={val.title} delay={val.delay}>
              <Card className="h-full border-transparent hover:-translate-y-2 group dark:bg-slate-800/50">
                <CardHeader className="gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${val.bgColor}`}>
                    {val.icon}
                  </div>
                  <CardTitle className="text-xl mt-2 dark:text-gray-100">
                    {val.title}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                    {val.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
