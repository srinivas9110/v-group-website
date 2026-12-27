import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { CupboardInteractiveSwatches } from "@/components/CupboardInteractive";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { CUPBOARD_FAQS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Modular Cupboards & Wardrobes in Vijayawada | Lofts, Dressers & Storage",
  description:
    "Custom floor-to-ceiling modular wardrobes, integrated lofts, walk-in dressers, and utility cabinets crafted in IS:710 BWP Marine Ply & HDHMR in Vijayawada.",
  alternates: {
    canonical: `${SITE_URL}/modular-cupboards`,
  },
};

const STORAGE_TYPOLOGIES = [
  {
    title: "Floor-to-Ceiling Wardrobes",
    desc: "Full-height hinged or sliding wardrobes with zero dust gaps, matching grain continuity, and recessed profile handles.",
    tags: ["IS:710 BWP Ply", "Soft-Close Hinges", "Custom Internal Layout"],
  },
  {
    title: "Seamless Overhead Lofts",
    desc: "Push-to-open or concealed-handle loft shutters aligned flush with wardrobe verticals for clean bedroom architecture.",
    tags: ["Push-to-Open Latches", "Zero Sag Framing", "Color-Matched Edges"],
  },
  {
    title: "Walk-In Dressers & Vanities",
    desc: "Open shelving, warm sensor LED strips, glass-front accessory drawers, and full-length mirror shutters.",
    tags: ["Sensor LED Lighting", "Fluted Glass Options", "Jewelry Organizers"],
  },
  {
    title: "Utility, Pantry & Crockery Units",
    desc: "Moisture-sealed tall units, broom & laundry cabinets, and kitchen storage built to handle daily wear.",
    tags: ["HDHMR Moisture Core", "2mm Edge Banding", "Tandem Pull-Outs"],
  },
];

export default function ModularCupboardsPage() {
  return (
    <>
      <FaqJsonLd faqs={CUPBOARD_FAQS} />
      <PageHero
        eyebrow="Modular Cupboards & Storage"
        title="Tailored Wardrobes, Lofts & Architectural Storage."
        description="Built from IS:710 BWP marine plywood and HDHMR boards—never particle board—finished in matte laminates, high-gloss acrylic, or PU lacquer for Vijayawada & outstation homes."
        aside={
          <div className="overflow-hidden rounded-3xl border border-[#DECBB2] bg-white p-2 shadow-sm">
            <Image
              src="/images/modular-wardrobe-hero.jpg"
              alt="V Group floor-to-ceiling modular wardrobe in matte teal and oak"
              width={1200}
              height={900}
              priority
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        }
      />

      {/* Storage Typologies */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
                Modular Storage Systems
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Designed Around Your Floor Plan
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {STORAGE_TYPOLOGIES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#DECBB2] bg-white p-7 shadow-xs"
                >
                  <h3 className="font-serif text-2xl font-semibold text-[#122022]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#122022]/75">
                    {item.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#183A3E]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Finish & Hardware Swatches */}
      <section className="border-y border-[#DECBB2]/60 bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
                Material Palette
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Explore Finishes &amp; Hardware
              </h2>
            </div>
            <CupboardInteractiveSwatches />
          </Reveal>
        </div>
      </section>

      {/* Utility Showcase */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#DECBB2] bg-white p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Image
                  src="/images/modular-loft-utility.jpg"
                  alt="Seamless modular loft and utility cabinetry in warm alabaster and fluted oak"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                  Factory Finish • Zero Site Mess
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#122022]">
                  CNC Precision &amp; 2mm Moisture Edge Sealing
                </h2>
                <p className="text-sm leading-relaxed text-[#122022]/75 sm:text-base">
                  Unlike traditional site-carpentry that leaves sawdust and
                  uneven laminate edges, V Group fabricates every panel with
                  2mm PVC edge banding—protecting cupboards from Vijayawada&apos;s
                  monsoon humidity and daily mopping.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs & Quote Form */}
      <section className="border-t border-[#DECBB2]/60 bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
                  Cupboard Questions
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                  Materials &amp; Turnaround
                </h2>
              </div>
              <FaqAccordion items={CUPBOARD_FAQS} />
            </div>

            <div className="lg:col-span-6">
              <QuoteForm
                defaultService="Modular Cupboards & Storage"
                heading="Get a Modular Cupboard Quote"
                subheading="Pre-selected for modular wardrobes, lofts & storage works. Book a free laser measurement."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
