"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Layers,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { useMeasurementDrawer } from "./MeasurementDrawer";
import { ParallaxImage } from "./ParallaxImage";

const CHAPTERS = [
  {
    id: "upvc" as const,
    num: "01",
    label: "uPVC Doors & Windows",
    eyebrow: "Architectural Fenestration",
    title: "Built for Coastal Heat, Monsoon Gusts & City Quiet.",
    description:
      "Multi-chambered lead-free uPVC profiles reinforced with 1.5mm–2.0mm galvanized steel and double EPDM gaskets. Engineered for 3-track sliding elevations, casements, and soundproof balcony glazing.",
    bullets: [
      "Up to 34 dB acoustic insulation with 24mm DGU glass",
      "UV-stabilized TiO2 formula that never yellows or warps",
      "Integrated pleated insect mesh & multi-point SS 304 locks",
    ],
    image: "/images/upvc-casement-balcony.jpg",
    imageAlt: "Acoustic double-glazed uPVC casement and balcony doors",
    href: "/upvc-doors-windows",
    cta: "Explore uPVC Systems",
    service: "uPVC Doors & Windows" as const,
  },
  {
    id: "cupboards" as const,
    num: "02",
    label: "Modular Cupboards",
    eyebrow: "Bespoke Storage Works",
    title: "Floor-to-Ceiling Wardrobes, Lofts & Walk-In Dressers.",
    description:
      "Precision-cut IS:710 BWP marine ply and HDHMR modular cabinetry finished in anti-fingerprint matte PU, high-gloss acrylic, or fluted oak veneer with soft-close European hardware.",
    bullets: [
      "Zero-gap laser measurement up to ceiling height",
      "IS:710 BWP Marine Ply & HDHMR termite-resistant core",
      "Hettich & Blum soft-close hinges and tandem drawers",
    ],
    image: "/images/modular-wardrobe-hero.jpg",
    imageAlt: "Floor-to-ceiling modular wardrobe in matte teal and champagne oak",
    href: "/modular-cupboards",
    cta: "Explore Modular Cupboards",
    service: "Modular Cupboards & Storage" as const,
  },
];

export function HeroBookButton() {
  const { openDrawer } = useMeasurementDrawer();
  return (
    <button
      type="button"
      onClick={() => openDrawer()}
      className="inline-flex items-center gap-2 rounded-full bg-[#E05A16] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c84d10] cursor-pointer"
    >
      <span>Book Free Site Visit</span>
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}

export function StickySplitShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openDrawer } = useMeasurementDrawer();
  const active = CHAPTERS[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Sticky Left Column */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#183A3E]">
              Two Specialized Divisions
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#122022] sm:text-4xl">
              One Architectural Partner for{" "}
              <span className="italic font-normal text-[#183A3E]">
                Openings &amp; Storage
              </span>
            </h2>
          </div>

          {/* Chapter Indicators */}
          <div className="space-y-3 pt-2">
            {CHAPTERS.map((chap, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    document
                      .getElementById(`chapter-${chap.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "border-[#183A3E] bg-white shadow-[0_12px_30px_rgba(18,32,34,0.07)]"
                      : "border-[#122022]/10 bg-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <span
                    className={`font-serif text-xl font-semibold ${
                      isCurrent ? "text-[#E05A16]" : "text-[#183A3E]"
                    }`}
                  >
                    {chap.num}
                  </span>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#122022]">
                      {chap.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#122022]/70">
                      {chap.eyebrow}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Quick Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={active.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#183A3E] px-5 py-3 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#122022]"
            >
              <span>{active.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => openDrawer({ service: active.service })}
              className="inline-flex items-center gap-2 rounded-full border border-[#E05A16] px-5 py-3 text-sm font-semibold text-[#E05A16] transition hover:bg-[#E05A16] hover:text-white cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Get Estimate
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Right Chapters */}
      <div className="space-y-16 lg:col-span-7">
        {CHAPTERS.map((chap, idx) => (
          <motion.article
            key={chap.id}
            id={`chapter-${chap.id}`}
            onViewportEnter={() => setActiveIndex(idx)}
            viewport={{ amount: 0.45 }}
            className="space-y-6 rounded-3xl border border-[#DECBB2]/80 bg-white/85 p-5 shadow-xs sm:p-7"
          >
            <ParallaxImage
              src={chap.image}
              alt={chap.imageAlt}
              width={1200}
              height={900}
              aspectClass="aspect-[16/11]"
            />

            <div className="space-y-4 px-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F5F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#183A3E]">
                {chap.id === "upvc" ? (
                  <Wind className="h-3.5 w-3.5 text-[#E05A16]" />
                ) : (
                  <Layers className="h-3.5 w-3.5 text-[#E05A16]" />
                )}
                Chapter {chap.num} • {chap.eyebrow}
              </span>

              <h3 className="font-serif text-2xl font-semibold leading-tight text-[#122022] sm:text-3xl">
                {chap.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#122022]/75 sm:text-base">
                {chap.description}
              </p>

              <ul className="space-y-2 pt-1">
                {chap.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#122022]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={chap.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183A3E] hover:text-[#E05A16]"
                >
                  <span>{chap.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export function BentoSpecs() {
  const specs = [
    {
      metric: "34 dB",
      title: "Acoustic & Thermal Seal",
      desc: "Multi-chamber uPVC profiles with 24mm DGU glazing cut Eluru Road & highway noise while lowering AC load.",
      accent: "bg-[#183A3E] text-[#F7F5F0]",
    },
    {
      metric: "IS:710",
      title: "BWP Marine Ply & HDHMR",
      desc: "Zero particle-board shortcuts. Moisture-sealed 2mm PVC edge banding built for coastal humidity.",
      accent: "bg-[#F7F5F0] text-[#122022] border border-[#DECBB2]",
    },
    {
      metric: "1.5mm+",
      title: "GI Steel Reinforcement",
      desc: "Galvanized steel cores inside every frame & sash prevent sagging on wide 3-track villa sliders.",
      accent: "bg-[#F7F5F0] text-[#122022] border border-[#DECBB2]",
    },
    {
      metric: "10–14 Days",
      title: "Measured to Installed",
      desc: "Laser site survey, factory fabrication, and clean silicone-sealed installation across Vijayawada & outstation.",
      accent: "bg-[#0F1F21] text-[#F7F5F0]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {specs.map((item) => (
        <div
          key={item.title}
          className={`flex flex-col justify-between rounded-3xl p-6 shadow-xs ${item.accent}`}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E05A16]">
              <ShieldCheck className="h-4 w-4" />
              Spec Standard
            </span>
            <p className="mt-4 font-serif text-4xl font-semibold tracking-tight">
              {item.metric}
            </p>
            <h3 className="mt-2 font-serif text-xl font-medium">{item.title}</h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed opacity-80">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
