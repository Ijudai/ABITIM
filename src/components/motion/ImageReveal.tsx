"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { buildImageReveal, revealViewport } from "@/lib/motion";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

export function ImageReveal({
  children,
  className,
  delay = 0,
  amount,
}: ImageRevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...revealViewport, amount: amount ?? revealViewport.amount }}
      variants={buildImageReveal(delay)}
    >
      {children}
    </motion.div>
  );
}
