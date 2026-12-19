"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import {
  buildImageMaskReveal,
  buildImageReveal,
  revealViewport,
} from "@/lib/motion";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  variant?: "settle" | "mask";
};

export function ImageReveal({
  children,
  className,
  delay = 0,
  amount,
  variant = "settle",
}: ImageRevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...revealViewport, amount: amount ?? revealViewport.amount }}
      variants={
        variant === "mask"
          ? buildImageMaskReveal(delay)
          : buildImageReveal(delay)
      }
    >
      {children}
    </motion.div>
  );
}
