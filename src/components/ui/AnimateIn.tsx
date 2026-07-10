"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimateInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "top";
}

const spring = { type: "spring" as const, duration: 0.5, bounce: 0.2 };

export function AnimateIn({ children, delay = 0, className, from = "bottom" }: AnimateInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: from === "bottom" ? 40 : -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ ...spring, delay }}
    >
      {children}
    </motion.div>
  );
}
