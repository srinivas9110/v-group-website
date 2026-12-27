"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MapPin, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/business";
import { useMeasurementDrawer } from "./MeasurementDrawer";

type FilterCategory = "All" | "uPVC" | "Modular Cupboards" | "Outstation";
const CATEGORIES: FilterCategory[] = [
  "All",
  "uPVC",
  "Modular Cupboards",
  "Outstation",
];

export function ProjectsGallery() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { openDrawer } = useMeasurementDrawer();

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const handleRequestSimilar = (project: ProjectItem) => {
    setSelected(null);
    openDrawer({
      service:
        project.category === "Modular Cupboards"
          ? "Modular Cupboards & Storage"
          : project.category === "uPVC"
          ? "uPVC Doors & Windows"
          : "Complete Home (uPVC + Cupboards)",
      projectNote: `Similar to: ${project.title} (${project.locality})`,
    });
  };

  return (
    <>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition sm:text-sm cursor-pointer ${
                active
                  ? "bg-[#183A3E] text-[#F7F5F0]"
                  : "border border-[#122022]/15 bg-white text-[#122022] hover:border-[#183A3E]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#DECBB2] bg-white shadow-xs transition hover:shadow-md"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                width={project.width}
                height={project.height}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#0F1F21]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F7F5F0]">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E05A16]">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.locality}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#122022]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#122022]/75">
                  {project.summary}
                </p>
                <p className="mt-3 text-xs font-medium text-[#183A3E]">
                  {project.scope}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#122022]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="rounded-full border border-[#183A3E]/25 px-4 py-2 text-xs font-semibold text-[#183A3E] transition hover:bg-[#F7F5F0] cursor-pointer"
                >
                  Inspect Scope &amp; Specs
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSimilar(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E05A16] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#c84d10] cursor-pointer"
                >
                  Request Similar Quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Scope Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-[#122022]/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#DECBB2] bg-[#F7F5F0] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project modal"
                className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#122022] shadow-xs hover:bg-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  width={selected.width}
                  height={selected.height}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E05A16]">
                  {selected.locality} • {selected.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-serif text-2xl font-semibold text-[#122022] sm:text-3xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#183A3E]">
                  {selected.scope}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#122022]/80">
                  {selected.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-[#DECBB2] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                    Technical Specifications
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selected.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2 text-xs font-medium text-[#122022]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E05A16]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(selected)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E05A16] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c84d10] cursor-pointer"
                  >
                    Request Similar Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-[#122022]/20 bg-white px-5 py-3 text-sm font-semibold text-[#122022] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
