import type { Metadata } from "next";
import { MapPin, Truck, Ruler, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import {
  OUTSTATION_DISTRICTS,
  SITE_URL,
  VIJAYAWADA_AREAS,
} from "@/lib/business";

export const metadata: Metadata = {
  title: "Service Areas | Vijayawada & Outstation uPVC & Modular Cupboard Installation",
  description:
    "V Group serves all Vijayawada neighborhoods and outstation towns including Guntur, Amaravati, Mangalagiri, Eluru, Rajahmundry, Tenali, and Bhimavaram.",
  alternates: {
    canonical: `${SITE_URL}/service-areas`,
  },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Coverage"
        title="Vijayawada Local Precision & Outstation Execution."
        description="From same-day laser surveys in Benz Circle and Patamata to dedicated transport and installation crews across Guntur, Amaravati, Eluru, and Godavari districts."
      />

      {/* Vijayawada Neighborhoods */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#DECBB2] bg-white p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                Primary Hub • Chuttugunta, Eluru Road
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Vijayawada Neighborhoods We Serve Daily
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#122022]/75">
                Same-day or next-day site visits from our Chuttugunta showroom
                with sample profile corners, glass types, and laminate catalogs.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {VIJAYAWADA_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#183A3E]/15 bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#122022]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#E05A16]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Outstation Coverage */}
      <section className="border-y border-[#DECBB2]/60 bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
                Outstation Logistics
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#122022]">
                Outstation Districts &amp; Turnkey Delivery
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {OUTSTATION_DISTRICTS.map((dist) => (
                <div
                  key={dist.region}
                  className="flex flex-col justify-between rounded-3xl border border-[#DECBB2] bg-white p-7 shadow-xs"
                >
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#122022]">
                      {dist.region}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {dist.towns.map((town) => (
                        <li
                          key={town}
                          className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#183A3E]"
                        >
                          {town}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-6 border-t border-[#122022]/10 pt-4 text-xs font-medium text-[#122022]/75">
                    {dist.turnaround}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Ruler,
                  title: "Scheduled Laser Surveys",
                  desc: "Single-visit comprehensive opening & room measurement for outstation villas.",
                },
                {
                  icon: Truck,
                  title: "Protected Flat-Pack & Frame Transit",
                  desc: "Dedicated padded transport from Vijayawada directly to your site.",
                },
                {
                  icon: Clock,
                  title: "Coordinated Install Crews",
                  desc: "In-house installers stay on-site until silicone sealing & hardware calibration are complete.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#183A3E]/15 bg-[#183A3E] p-5 text-[#F7F5F0]"
                >
                  <item.icon className="h-5 w-5 text-[#E05A16]" />
                  <h4 className="mt-3 font-serif text-lg font-medium">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F7F5F0]/80">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <QuoteForm
            heading="Check Measurement Availability in Your Town"
            subheading="Share your locality or outstation district and we'll confirm our next technical team visit."
          />
        </div>
      </section>
    </>
  );
}
