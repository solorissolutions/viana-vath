"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={
        reduce
          ? { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          : { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
