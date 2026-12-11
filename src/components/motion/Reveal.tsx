"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { buildReveal, revealViewport } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  as?: "div" | "article" | "li";
  id?: string;
  "aria-labelledby"?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  amount,
  as = "div",
  id,
  "aria-labelledby": ariaLabelledBy,
}: RevealProps) {
  const props = {
    "data-reveal": "",
    className,
    id,
    "aria-labelledby": ariaLabelledBy,
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { ...revealViewport, amount: amount ?? revealViewport.amount },
    variants: buildReveal(delay),
  };

  if (as === "li") {
    return <motion.li {...props}>{children}</motion.li>;
  }
  if (as === "article") {
    return <motion.article {...props}>{children}</motion.article>;
  }
  return <motion.div {...props}>{children}</motion.div>;
}
