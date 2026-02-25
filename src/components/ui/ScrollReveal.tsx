"use client";

import React, { useRef } from "react";
import { useInView, motion, Variants } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  width?: "fit-content" | "100%";
  once?: boolean;
  delay?: number;
}

export function ScrollReveal({
  children,
  className,
  variants = fadeInUp,
  width = "100%",
  once = true,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: "-10% 0px" });

  const customVariants = {
    ...variants,
    visible: {
      ...variants.visible,
      transition: {
        ...(variants.visible as any)?.transition,
        delay,
      },
    },
  };

  return (
    <div ref={ref} style={{ width }} className={className}>
      <motion.div
        variants={customVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}>
        {children}
      </motion.div>
    </div>
  );
}
