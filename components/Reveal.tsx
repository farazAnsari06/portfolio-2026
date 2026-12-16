"use client";
import { motion } from "framer-motion";

type Props = { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "article" };

export default function Reveal({ children, delay = 0, y = 36, className, as = "div" }: Props) {
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </C>
  );
}
