"use client";

import React from "react";
import Image from "next/image";
import { TRUST_BAR_LOGOS } from "@/lib/constants";
import { ScrollReveal } from "../ui/ScrollReveal";

export function TrustBar() {
  return (
    <section className="py-12 border-b border-t border-gray-100 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Alumni Kami Telah Bekerja Di Perusahaan Top
          </p>
        </ScrollReveal>

        {/* Marquee Container */}
        <div className="relative flex overflow-x-hidden group">
          {/* Gradients to hide hard edges */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10" />

          {/* Marquee Track (Double for seamless loop) */}
          <div className="py-2 animate-marquee flex items-center min-w-full justify-around space-x-12 shrink-0 group-hover:pause">
            {TRUST_BAR_LOGOS.map((logo, index) => (
              <div
                key={`logo-1-${index}`}
                className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 flex items-center justify-center shrink-0">
                {/* Fallback to text if image fails/not present */}
                <div className="text-xl font-bold font-heading text-gray-400">
                  {logo.name}
                </div>
              </div>
            ))}
          </div>

          <div
            className="py-2 animate-marquee flex items-center min-w-full justify-around space-x-12 shrink-0 group-hover:pause"
            aria-hidden="true">
            {TRUST_BAR_LOGOS.map((logo, index) => (
              <div
                key={`logo-2-${index}`}
                className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 flex items-center justify-center shrink-0">
                <div className="text-xl font-bold font-heading text-gray-400">
                  {logo.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
