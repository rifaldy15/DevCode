"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { ScrollReveal } from "../ui/ScrollReveal";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function Counter({ end, suffix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px 0px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing out function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end); // ensure it ends exactly
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const STATS = [
  { label: "Alumni Sukses", value: 500, suffix: "+" },
  { label: "Jam Materi Video & Teks", value: 120, suffix: "+" },
  { label: "Proyek Portofolio", value: 15, suffix: "+" },
  { label: "Rating Course", value: 4.8, suffix: "/5" },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-dark dark:bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-gray-800 dark:divide-slate-800">
          {STATS.map((stat, idx) => (
            <ScrollReveal
              key={stat.label}
              delay={idx * 0.1}
              className="flex flex-col justify-center border-l-0 first:border-l-0 lg:border-l lg:first:border-l-0">
              <div>
                <p className="text-4xl md:text-5xl font-bold font-heading text-gradient bg-clip-text mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm md:text-base text-gray-400 font-medium tracking-wide">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
