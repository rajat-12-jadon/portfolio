"use client";

import { motion } from "framer-motion";

interface RevealSectionProps {
  id: string;
  className: string;
  ariaLabel: string;
  delay?: number;
  children: React.ReactNode;
}

export function RevealSection({
  id,
  className,
  ariaLabel,
  delay = 0,
  children,
}: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}
