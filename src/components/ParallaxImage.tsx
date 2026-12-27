"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface ParallaxImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
  vignette?: boolean;
  sizes?: string;
}

export function ParallaxImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
  aspectClass = "aspect-[4/3]",
  vignette = true,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-3xl bg-[#122022]/5 ${aspectClass} ${className}`}
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="h-full w-full scale-[1.09] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      </motion.div>
      {vignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#122022]/10 bg-gradient-to-t from-[#0F1F21]/35 via-transparent to-transparent"
        />
      )}
    </div>
  );
}
