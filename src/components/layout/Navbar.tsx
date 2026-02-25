"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Code2 } from "lucide-react";
import { Button } from "../ui/Button";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/" && !activeSection) {
      setActiveSection("hero");
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      if (pathname !== "/") return;

      // Super simple active section detection based on scroll position
      const sections = NAV_LINKS.map((link) => link.href.split("#")[1]).filter(
        Boolean,
      );
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
          }
        }
      }

      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, activeSection]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-nav py-4"
            : "bg-transparent py-6",
        )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
              <Code2 size={24} strokeWidth={2.5} />
            </div>
            <span
              className={cn(
                "text-xl font-bold font-heading tracking-tight",
                isScrolled
                  ? "text-dark dark:text-white"
                  : "text-white lg:text-dark dark:lg:text-white", // Optional logic depending on hero background
              )}>
              Dev<span className="text-primary">Code</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              let isActive = false;

              if (link.href.startsWith("/#")) {
                isActive =
                  pathname === "/" &&
                  link.href.includes(activeSection) &&
                  activeSection !== "";
              } else {
                isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold transition-colors relative",
                    isScrolled
                      ? "text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-primary"
                      : "text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-primary",
                    isActive && "text-primary dark:text-primary",
                  )}>
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-primary rounded-full transition-all" />
                  )}
                </Link>
              );
            })}

            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Button
                size="sm"
                className="hidden lg:inline-flex rounded-full px-6">
                Daftar Sekarang
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={NAV_LINKS}
      />
    </>
  );
}
