"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const FINISH_SWATCHES = [
  {
    name: "Alabaster Matte Laminate",
    hex: "#EAE6DD",
    spec: "Zero-fingerprints 1mm matte laminate on IS:710 BWP ply",
  },
  {
    name: "Deep Forest Teal PU",
    hex: "#183A3E",
    spec: "Satin polyurethane lacquer with recessed bronze profile",
  },
  {
    name: "Champagne Oak Veneer",
    hex: "#DECBB2",
    spec: "Natural straight-grain oak texture with 2mm edge seal",
  },
  {
    name: "Fluted Warm Walnut",
    hex: "#6B4C3B",
    spec: "Vertical fluted shutter accents for dressing & TV units",
  },
  {
    name: "Terracotta Flame Accent",
    hex: "#E05A16",
    spec: "Open display niche or study-desk accent finish",
  },
];

const HARDWARE_SYSTEMS = [
  {
    brand: "Hettich / Blum Soft-Close Hinges",
    detail: "Tested for 80,000+ open-close cycles with 3D shutter alignment",
  },
  {
    brand: "Heavy-Duty Sliding Wardrobe Tracks",
    detail: "Anti-jump top-hung aluminum channels with soft-stop dampers",
  },
  {
    brand: "Tandem & Pull-Out Organizers",
    detail: "Full-extension 40kg drawers, trouser pull-outs & jewelry trays",
  },
];

export function CupboardInteractiveSwatches() {
  const [selectedFinish, setSelectedFinish] = useState(FINISH_SWATCHES[0]);
  const [selectedHardware, setSelectedHardware] = useState(HARDWARE_SYSTEMS[0]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#DECBB2] bg-white p-6 sm:p-8 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
          01 • Shutter Surfaces
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#122022]">
          Laminate, Acrylic &amp; PU Finishes
        </h3>
        <div className="mt-6 flex flex-wrap gap-3">
          {FINISH_SWATCHES.map((swatch) => {
            const active = selectedFinish.name === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedFinish(swatch)}
                className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-[#183A3E] bg-[#183A3E] text-[#F7F5F0]"
                    : "border-[#122022]/15 bg-[#F7F5F0] text-[#122022] hover:border-[#183A3E]"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/15"
                  style={{ backgroundColor: swatch.hex }}
                />
                {swatch.name}
              </button>
            );
          })}
        </div>
        <div className="mt-6 rounded-2xl border border-[#DECBB2] bg-[#F7F5F0] p-4 text-sm text-[#122022]/85">
          <strong className="text-[#122022]">{selectedFinish.name}:</strong>{" "}
          {selectedFinish.spec}
        </div>
      </div>

      <div className="rounded-3xl border border-[#DECBB2] bg-white p-6 sm:p-8 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
          02 • Internal Hardware
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#122022]">
          Soft-Close Channels &amp; Fittings
        </h3>
        <div className="mt-6 space-y-3">
          {HARDWARE_SYSTEMS.map((hw) => {
            const active = selectedHardware.brand === hw.brand;
            return (
              <button
                key={hw.brand}
                type="button"
                onClick={() => setSelectedHardware(hw)}
                className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  active
                    ? "border-[#E05A16] bg-[#E05A16]/6"
                    : "border-[#122022]/12 bg-white hover:border-[#183A3E]/40"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#122022]">{hw.brand}</p>
                  <p className="mt-1 text-xs text-[#122022]/70">{hw.detail}</p>
                </div>
                {active && <Check className="mt-1 h-4 w-4 shrink-0 text-[#E05A16]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
