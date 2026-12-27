"use client";

import React, { useState } from "react";
import { Check, VolumeX, Sun, Shield } from "lucide-react";

const PROFILE_SWATCHES = [
  { name: "Architectural White", hex: "#F4F4F1", note: "Classic TiO2 UV-stabilized finish" },
  { name: "Charcoal Grey", hex: "#2E3538", note: "Contemporary villa elevation favourite" },
  { name: "Walnut Woodgrain", hex: "#5C3D2E", note: "Warm timber aesthetic, zero termite risk" },
  { name: "Golden Oak", hex: "#A87442", note: "Natural teak-inspired laminated foil" },
];

const GLASS_OPTIONS = [
  {
    name: "24mm Double Glazed (DGU)",
    spec: "5mm + 14mm Argon/Air + 5mm Toughened",
    benefit: "Up to 34 dB noise cut & major AC cooling savings",
  },
  {
    name: "Acoustic Laminated Glass",
    spec: "PVB interlayer acoustic dampened glass",
    benefit: "Ideal for Eluru Road, Benz Circle & highway-facing rooms",
  },
  {
    name: "Tinted Heat-Reflective",
    spec: "Solar-control Saint-Gobain / Asahi tint",
    benefit: "Reduces harsh west-facing Vijayawada afternoon glare",
  },
  {
    name: "Clear Toughened Safety",
    spec: "8mm / 10mm tempered safety glass",
    benefit: "High impact resistance for full-height balcony sliders",
  },
];

export function UpvcInteractiveSwatches() {
  const [selectedProfile, setSelectedProfile] = useState(PROFILE_SWATCHES[0]);
  const [selectedGlass, setSelectedGlass] = useState(GLASS_OPTIONS[0]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="rounded-3xl border border-[#DECBB2] bg-white p-6 sm:p-8 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
          01 • Profile Finishes
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#122022]">
          Select Frame Lamination
        </h3>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {PROFILE_SWATCHES.map((swatch) => {
            const active = selectedProfile.name === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedProfile(swatch)}
                className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition cursor-pointer ${
                  active
                    ? "border-[#183A3E] bg-[#F7F5F0] ring-1 ring-[#183A3E]"
                    : "border-[#122022]/12 bg-white hover:border-[#183A3E]/40"
                }`}
              >
                <span
                  className="h-9 w-9 shrink-0 rounded-full border border-[#122022]/20 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="text-xs font-semibold text-[#122022]">
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 rounded-2xl bg-[#F7F5F0] p-4 text-sm text-[#122022]/80">
          <strong className="text-[#183A3E]">{selectedProfile.name}:</strong>{" "}
          {selectedProfile.note}
        </div>
      </div>

      <div className="rounded-3xl border border-[#DECBB2] bg-white p-6 sm:p-8 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
          02 • Glazing Options
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#122022]">
          Acoustic &amp; Solar Glass
        </h3>
        <div className="mt-6 space-y-2.5">
          {GLASS_OPTIONS.map((glass) => {
            const active = selectedGlass.name === glass.name;
            return (
              <button
                key={glass.name}
                type="button"
                onClick={() => setSelectedGlass(glass)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition cursor-pointer ${
                  active
                    ? "border-[#E05A16] bg-[#E05A16]/6"
                    : "border-[#122022]/12 bg-white hover:border-[#183A3E]/40"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#122022]">
                    {glass.name}
                  </p>
                  <p className="text-xs text-[#122022]/65">{glass.spec}</p>
                </div>
                {active && <Check className="h-4 w-4 shrink-0 text-[#E05A16]" />}
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#0F1F21] p-4 text-xs text-[#F7F5F0]">
          <VolumeX className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
          <span>{selectedGlass.benefit}</span>
        </div>
      </div>
    </div>
  );
}

export function UpvcComparisonTable() {
  const rows = [
    {
      feature: "Thermal & AC Efficiency",
      upvc: "Multi-chamber low-conductivity frame",
      aluminium: "Conducts exterior heat unless thermally broken",
      timber: "Moderate; gaps form over seasons",
    },
    {
      feature: "Acoustic Insulation",
      upvc: "Up to 34 dB with EPDM seals + DGU",
      aluminium: "Moderate; prone to rattle without heavy gaskets",
      timber: "Low–Moderate",
    },
    {
      feature: "Monsoon & Termite Resistance",
      upvc: "100% waterproof, rust-free & termite-proof",
      aluminium: "Waterproof; can corrode near coastal salt air",
      timber: "Swells in monsoon; requires regular polishing",
    },
    {
      feature: "Maintenance",
      upvc: "Wipe-clean; never needs repainting",
      aluminium: "Low; powder coat can fade over years",
      timber: "High; periodic varnish & anti-termite treatment",
    },
  ];

  return (
    <div className="overflow-x-auto rounded-3xl border border-[#DECBB2] bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#122022]/10 bg-[#F7F5F0]">
            <th className="px-6 py-4 font-semibold text-[#122022]">Criteria</th>
            <th className="bg-[#183A3E] px-6 py-4 font-semibold text-[#F7F5F0]">
              V Group uPVC
            </th>
            <th className="px-6 py-4 font-semibold text-[#122022]/75">
              Standard Aluminium
            </th>
            <th className="px-6 py-4 font-semibold text-[#122022]/75">
              Traditional Timber
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#122022]/10">
          {rows.map((r) => (
            <tr key={r.feature}>
              <td className="px-6 py-4 font-medium text-[#122022]">{r.feature}</td>
              <td className="bg-[#183A3E]/5 px-6 py-4 font-medium text-[#183A3E]">
                {r.upvc}
              </td>
              <td className="px-6 py-4 text-[#122022]/70">{r.aluminium}</td>
              <td className="px-6 py-4 text-[#122022]/70">{r.timber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
