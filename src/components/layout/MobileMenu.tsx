"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "../ui/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-[60] md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white dark:bg-slate-950 z-[70] shadow-2xl flex flex-col md:hidden">
            <div className="flex justify-end p-6">
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-primary bg-gray-100 dark:bg-slate-800 dark:text-gray-400 dark:hover:text-primary rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-8 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {links.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-xl font-semibold text-dark dark:text-white hover:text-primary transition-colors block py-2 border-b border-gray-100 dark:border-slate-800">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-8 pb-12 bg-gray-50 dark:bg-slate-900 mt-auto border-t border-gray-100 dark:border-slate-800">
              <Button
                className="w-full rounded-full"
                size="lg"
                onClick={onClose}>
                Daftar Sekarang
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
