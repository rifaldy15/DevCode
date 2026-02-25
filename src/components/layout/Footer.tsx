import React from "react";
import Link from "next/link";
import { Code2, Github, Twitter, Linkedin, Instagram } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark dark:bg-slate-950 dark:border-t dark:border-slate-900 text-gray-400 py-12 md:py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-primary p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
                <Code2 size={24} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold font-heading tracking-tight text-white">
                Dev<span className="text-primary">Code</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Platform edukasi pemrograman terstruktur. Bangun portofolio riil
              dan wujudkan kariermu sebagai developer profesional.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                className="hover:text-primary transition-colors hover:-translate-y-1 transform duration-300">
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="hover:text-primary transition-colors hover:-translate-y-1 transform duration-300">
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="hover:text-primary transition-colors hover:-translate-y-1 transform duration-300">
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="hover:text-primary transition-colors hover:-translate-y-1 transform duration-300">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Program & Nav */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6 tracking-wide uppercase text-sm">
              Navigasi
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6 tracking-wide uppercase text-sm">
              Bantuan
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="#"
                  className="text-sm hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm hover:text-primary transition-colors">
                  Hubungi Mentor
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm hover:text-primary transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm hover:text-primary transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak / Newsletter placeholder */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6 tracking-wide uppercase text-sm">
              Kantor Utama
            </h4>
            <address className="not-italic text-sm flex flex-col gap-3">
              <p>
                Gedung DevCode HQ, Lantai 5<br />
                Jl. Teknologi Baru No 404
                <br />
                Jakarta Selatan, 12345
              </p>
              <p className="mt-2">
                <a
                  href="mailto:hello@devcode.id"
                  className="hover:text-primary transition-colors">
                  hello@devcode.id
                </a>
              </p>
              <p>
                <a
                  href="tel:+628111222333"
                  className="hover:text-primary transition-colors">
                  +62 811 1222 333
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            &copy; {currentYear} DevCode. All rights reserved.
          </p>
          <div className="text-sm flex items-center gap-1 group cursor-pointer">
            <span>Dibuat dengan</span>
            <span className="text-red-500 group-hover:scale-125 transition-transform inline-block">
              ♥
            </span>
            <span>di Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
