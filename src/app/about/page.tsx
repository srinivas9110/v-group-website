import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "About V Group | Craftsmanship & Chuttugunta Showroom, Vijayawada",
  description:
    "Learn about V Group's engineering standards for uPVC doors & windows and modular cupboards, and visit our showroom at Chuttugunta, Eluru Road, Vijayawada.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About V Group"
        title="Architectural Discipline in Every Frame & Shutter."
        description="Based at Chuttugunta, Eluru Road in Vijayawada, V Group brings together precision uPVC fenestration and factory-finished modular storage under one roof."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                  Our Story &amp; Approach
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#122022]">
                  Built for Real Coastal Andhra Climates
                </h2>
                <p className="text-base leading-relaxed text-[#122022]/80">
                  Homeowners and architects in Vijayawada face two relentless
                  environmental challenges: intense 45°C summer heat with heavy
                  traffic dust, and driving coastal monsoon rains. Ordinary
                  window frames rattle and leak, while site-carpentered
                  cupboards swell at the edges.
                </p>
                <p className="text-base leading-relaxed text-[#122022]/80">
                  V Group was established to solve both with measurable
                  engineering—lead-free TiO2 uPVC profiles reinforced with
                  galvanized steel, paired with IS:710 BWP marine-grade modular
                  cupboards sealed with 2mm edge banding.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#DECBB2] bg-white p-7 shadow-xs">
                  <ShieldCheck className="h-8 w-8 text-[#E05A16]" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#122022]">
                    Non-Negotiable Standards
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#122022]/80">
                    {[
                      "1.5mm–2.0mm GI steel reinforcement inside every uPVC frame",
                      "Fusion-welded corners & weather-tight EPDM double gaskets",
                      "IS:710 BWP Marine Plywood & HDHMR—zero particle board",
                      "Genuine Hettich, Blum & SS 304 hardware",
                      "Dedicated post-installation alignment & service support",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Showroom Overview */}
      <section className="bg-[#0F1F21] py-16 text-[#F7F5F0] sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DECBB2]">
                Visit Our Showroom
              </p>
              <h2 className="font-serif text-3xl font-semibold">
                Chuttugunta, Eluru Road, Vijayawada
              </h2>
              <p className="text-sm leading-relaxed text-[#F7F5F0]/80 sm:text-base">
                Test our 3-track sliding rollers, feel the acoustic seal of
                24mm DGU casements, and compare matte PU, acrylic, and oak
                veneer cupboard shutters in person.
              </p>
              <div className="flex items-start gap-2.5 pt-2 text-sm text-[#DECBB2]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
                <span>
                  {BUSINESS.address} • Open {BUSINESS.hours}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#E05A16] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c84d10]"
              >
                Get Directions &amp; Contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
