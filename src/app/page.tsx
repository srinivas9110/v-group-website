import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  MessageSquare,
  Phone,
  Star,
} from "lucide-react";
import {
  BUSINESS,
  PROJECTS,
  SITE_URL,
  UPVC_FAQS,
  getWhatsAppUrl,
} from "@/lib/business";
import {
  BentoSpecs,
  HeroBookButton,
  StickySplitShowcase,
} from "@/components/HomeInteractive";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "V Group | uPVC Doors & Windows & Modular Cupboards in Vijayawada",
  description:
    "Architectural uPVC doors & windows and floor-to-ceiling modular cupboards in Vijayawada & outstation locations. Visit our Chuttugunta, Eluru Road showroom.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return (
    <>
      {/* Room 1: Editorial Hero (#F7F5F0) — Immediate LCP render, no opacity-0 gate */}
      <section className="relative bg-[#F7F5F0] pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/20 bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E05A16]" />
                Chuttugunta, Vijayawada &amp; Outstation
              </span>

              <h1 className="mt-4 font-serif text-[clamp(2.15rem,4.5vw,3.5rem)] font-semibold tracking-tight leading-[1.06] text-[#122022]">
                Architectural uPVC Openings &amp;{" "}
                <span className="italic font-normal text-[#183A3E]">
                  Bespoke Modular
                </span>{" "}
                Cupboards.
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#122022]/75 sm:mt-5 sm:text-lg">
                Engineered for coastal Andhra heat, monsoon winds, and quiet
                living. Precision uPVC doors &amp; windows paired with
                floor-to-ceiling wardrobes.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <HeroBookButton />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/25 bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/30"
                >
                  <MessageSquare className="h-4 w-4 text-[#E05A16]" />
                  WhatsApp Quote
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#122022]/10 pt-5 text-xs font-medium text-[#122022]/75">
                <a
                  href={BUSINESS.phones[0].href}
                  className="inline-flex items-center gap-1.5 hover:text-[#E05A16]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E05A16]" />
                  {BUSINESS.phones[0].label}
                </a>
                <a
                  href={BUSINESS.phones[1].href}
                  className="inline-flex items-center gap-1.5 hover:text-[#E05A16]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E05A16]" />
                  {BUSINESS.phones[1].label}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#183A3E]" />
                  Behind TVS Showroom, Eluru Road
                </span>
              </div>
            </div>

            {/* Edge-less Architectural Bleed Showcase (no white mat/border) */}
            <div className="lg:col-span-6 lg:-mr-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_28px_70px_rgba(18,32,34,0.16)]">
                <Image
                  src="/images/hero-upvc-villa.jpg"
                  alt="Sunlit Vijayawada villa with V Group 3-track charcoal uPVC sliding doors"
                  width={1408}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
                {/* Subtle inner architectural vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-[#0F1F21]/55 via-transparent to-[#0F1F21]/10"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-xs text-[#F7F5F0]">
                  <div>
                    <p className="font-semibold uppercase tracking-[0.18em] text-[#DECBB2]">
                      Benz Circle Elevation
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium">
                      3-Track Charcoal uPVC • 24mm DGU
                    </p>
                  </div>
                  <span className="rounded-full bg-[#0F1F21]/70 px-3 py-1 backdrop-blur-md border border-white/15">
                    34 dB Acoustic
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Scroll Cue */}
          <div className="mt-12 flex items-center justify-center sm:mt-14">
            <a
              href="#divisions"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#183A3E]/70 transition hover:text-[#E05A16]"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#E05A16]" />
            </a>
          </div>
        </div>
      </section>

      {/* Room 2: Sticky-Split Showcase (#EAE5DC warm stone) */}
      <section
        id="divisions"
        className="relative -mt-4 rounded-t-[2rem] bg-[#EAE5DC] py-16 sm:rounded-t-[2.75rem] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StickySplitShowcase />
        </div>
      </section>

      {/* Room 3: Bento Spec Grid (#F7F5F0 alabaster) */}
      <section className="relative -mt-4 rounded-t-[2rem] bg-[#F7F5F0] py-16 sm:rounded-t-[2.75rem] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                  Engineering &amp; Material Standards
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022] sm:text-4xl">
                  Built Without Shortcuts
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183A3E] hover:text-[#E05A16]"
              >
                Read Our Craftsmanship Standards
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <BentoSpecs />
          </Reveal>
        </div>
      </section>

      {/* Room 4: Featured Projects with Parallax (#EAE5DC warm stone) */}
      <section className="relative -mt-4 rounded-t-[2rem] bg-[#EAE5DC] py-16 sm:rounded-t-[2.75rem] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                  Completed Installations
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022] sm:text-4xl">
                  Across Vijayawada &amp; Outstation Homes
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#183A3E] transition hover:bg-[#183A3E] hover:text-[#F7F5F0]"
              >
                View All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {PROJECTS.slice(0, 2).map((project) => (
                <article
                  key={project.id}
                  className="group space-y-5 rounded-3xl bg-[#F7F5F0] p-4 shadow-xs transition hover:shadow-md sm:p-5"
                >
                  <div className="relative">
                    <ParallaxImage
                      src={project.image}
                      alt={project.title}
                      width={project.width}
                      height={project.height}
                      aspectClass="aspect-[16/10]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0F1F21]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F7F5F0] backdrop-blur-xs">
                      {project.category}
                    </span>
                  </div>
                  <div className="px-2 pb-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E05A16]">
                      {project.locality}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#122022]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#122022]/75">
                      {project.summary}
                    </p>
                    <p className="mt-4 text-xs font-medium text-[#183A3E]">
                      {project.scope}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Room 5: 3-Step Execution (#122022 / #183A3E deep architectural band) */}
      <section className="relative -mt-4 rounded-t-[2rem] bg-gradient-to-br from-[#122022] via-[#122022] to-[#183A3E] py-16 text-[#F7F5F0] sm:rounded-t-[2.75rem] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DECBB2]">
                How We Deliver
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Three-Step Site-to-Showroom Execution
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Laser Site Measurement",
                  desc: "Our Chuttugunta technical engineer visits your Vijayawada or outstation site with uPVC profile corners, glass samples, and laminate swatches.",
                },
                {
                  step: "02",
                  title: "Precision Fabrication",
                  desc: "Frames are fusion-welded with GI steel reinforcement; modular carcasses are CNC-cut and 2mm edge-banded for moisture protection.",
                },
                {
                  step: "03",
                  title: "Clean, Sealed Installation",
                  desc: "Dedicated fitting crews complete weatherproof silicone sealing, hardware alignment, and soft-close calibration without site clutter.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-xs"
                >
                  <span className="font-serif text-3xl font-semibold text-[#E05A16]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F7F5F0]/75">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Room 6: Review Proof & FAQ (#F7F5F0 alabaster) */}
      <section className="relative -mt-4 rounded-t-[2rem] bg-[#F7F5F0] py-16 sm:rounded-t-[2.75rem] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-[#DECBB2] pb-14 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-[#E05A16]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
                <span className="ml-2 text-sm font-semibold text-[#122022]">
                  4.9 / 5 Homeowner &amp; Architect Rating
                </span>
              </div>
              <p className="font-serif text-2xl font-medium text-[#122022]">
                Trusted for villas, apartments, and commercial interiors across
                Coastal Andhra.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-xl">
              <blockquote className="rounded-2xl border border-[#DECBB2] bg-white p-4 text-xs leading-relaxed text-[#122022]/80">
                &ldquo;Traffic noise on Eluru Road dropped noticeably after V
                Group installed their 24mm DGU casement windows.&rdquo;
                <footer className="mt-2 font-semibold text-[#183A3E]">
                  — K. Ramesh, Moghalrajpuram
                </footer>
              </blockquote>
              <blockquote className="rounded-2xl border border-[#DECBB2] bg-white p-4 text-xs leading-relaxed text-[#122022]/80">
                &ldquo;Clean floor-to-ceiling wardrobes delivered on schedule
                for our Guntur residence with zero follow-up issues.&rdquo;
                <footer className="mt-2 font-semibold text-[#183A3E]">
                  — Dr. Anitha V., Brodipet, Guntur
                </footer>
              </blockquote>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                Common Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Clarity Before You Measure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#122022]/75">
                Have specific site drawings or architectural elevations? Visit
                our showroom at {BUSINESS.address}, between {BUSINESS.hours}.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#183A3E] px-5 py-3 text-sm font-semibold text-[#F7F5F0] transition hover:bg-[#122022]"
                >
                  Showroom Directions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={UPVC_FAQS.slice(0, 3)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
