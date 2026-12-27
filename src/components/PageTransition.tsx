"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Non-blocking architectural curtain dissolve on route switch */}
      <motion.div
        key={`curtain-${pathname}`}
        aria-hidden="true"
        initial={{ opacity: 0.72 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-[64] bg-[#F7F5F0]"
      />

      {/* Brief, non-blocking thin brand accent wipe */}
      <motion.div
        key={`veil-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.95 }}
        animate={{ scaleX: [0, 1, 1], opacity: [0.95, 0.95, 0] }}
        transition={{
          duration: 0.85,
          times: [0, 0.42, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-[65] h-[3px] origin-left bg-gradient-to-r from-[#183A3E] via-[#E05A16] to-[#E05A16]"
      />

      {/* Smooth, unhurried architectural page entrance */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
