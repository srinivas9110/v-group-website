import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import {
  UpvcComparisonTable,
  UpvcInteractiveSwatches,
} from "@/components/UpvcInteractive";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { SITE_URL, UPVC_FAQS } from "@/lib/business";

export const metadata: Metadata = {
  title: "uPVC Doors & Windows in Vijayawada | 3-Track Sliding, Casement & French Doors",
  description:
    "Soundproof uPVC sliding 3-track doors, casement windows, villa French doors, and acoustic balcony glazing in Vijayawada & outstation locations.",
  alternates: {
    canonical: `${SITE_URL}/upvc-doors-windows`,
  },
};

const SYSTEMS = [
  {
    title: "3-Track Sliding Doors & Windows",
    desc: "Two glass sashes plus a dedicated pleated or SS mosquito mesh track—ideal for wide living rooms, balconies, and patio openings.",
    specs: ["GI steel reinforced mullions", "Smooth tandem rollers", "Flush sill drainage"],
  },
  {
    title: "Casement & Tilt-and-Turn Windows",
    desc: "Side-hung outward or inward sashes with double EPDM compression gaskets for maximum air-tightness and acoustic isolation.",
    specs: ["Multi-point espagnolette lock", "Heavy-duty SS friction stays", "90° easy-clean opening"],
  },
  {
    title: "Villa French & Balcony Doors",
    desc: "Grand double-leaf architectural doors with high-security key cylinders, laminated glass, and seamless threshold options.",
    specs: ["3D adjustable hinges", "Toughened DGU / laminated glass", "Threshold rain guard"],
  },
  {
    title: "Soundproof Balcony Glazing",
    desc: "Floor-to-ceiling fixed + sliding acoustic enclosures designed for main-road apartments along Eluru Road, Benz Circle, and MG Road.",
    specs: ["24mm DGU or PVB acoustic glass", "Up to 34 dB noise cut", "Wind-load tested"],
  },
];

export default function UpvcPage() {
  return (
    <>
      <FaqJsonLd faqs={UPVC_FAQS} />
      <PageHero
        eyebrow="uPVC Doors & Windows"
        title="Precision Fenestration for Quiet, Cool Homes."
        description="Custom-fabricated 3-track sliders, casement windows, villa French doors, and soundproof balcony glazing engineered for Vijayawada's summer heat and coastal monsoons."
        aside={
          <div className="overflow-hidden rounded-3xl border border-[#DECBB2] bg-white p-2 shadow-sm">
            <Image
              src="/images/upvc-casement-balcony.jpg"
              alt="V Group uPVC casement balcony doors"
              width={1200}
              height={900}
              priority
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        }
      />

      {/* Systems Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                Window &amp; Door Typologies
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Engineered for Every Opening
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SYSTEMS.map((sys) => (
                <div
                  key={sys.title}
                  className="rounded-3xl border border-[#DECBB2] bg-white p-7 shadow-xs"
                >
                  <h3 className="font-serif text-2xl font-semibold text-[#122022]">
                    {sys.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#122022]/75">
                    {sys.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {sys.specs.map((s) => (
                      <li
                        key={s}
                        className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#183A3E]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Profile & Glass Swatches */}
      <section className="border-y border-[#DECBB2]/60 bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                Interactive Specifier
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Profile Finishes &amp; Glazing Combinations
              </h2>
            </div>
            <UpvcInteractiveSwatches />
          </Reveal>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                Material Comparison
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Why Homeowners Switch to Multi-Chamber uPVC
              </h2>
            </div>
            <UpvcComparisonTable />
          </Reveal>
        </div>
      </section>

      {/* FAQs & Pre-selected Quote Form */}
      <section className="border-t border-[#DECBB2]/60 bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                  uPVC Questions
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                  Technical Answers
                </h2>
              </div>
              <FaqAccordion items={UPVC_FAQS} />
            </div>

            <div className="lg:col-span-6">
              <QuoteForm
                defaultService="uPVC Doors & Windows"
                heading="Get a uPVC Window & Door Estimate"
                subheading="Pre-selected for uPVC fenestration. Share your locality and opening count for a free laser measurement."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
