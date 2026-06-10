"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { ReactNode } from "react";

export function InteractiveCard({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-lg border border-sky-200/60 bg-white/72 p-6 shadow-soft backdrop-blur-xl ${className}`}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.22), transparent 72%)`
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
