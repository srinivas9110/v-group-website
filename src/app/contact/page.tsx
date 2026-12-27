import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { CopyAddressButton } from "@/components/ContactActions";
import { BUSINESS, SITE_URL, getWhatsAppUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact V Group Vijayawada | Chuttugunta Showroom & Site Measurement",
  description:
    "Contact V Group at Chuttugunta, Eluru Road, behind TVS Showroom, Vijayawada. Call +91-7799900950 or +91-9885648142 to book a free site measurement.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Showroom & Contact"
        title="Visit Our Chuttugunta Showroom or Book a Site Visit."
        description="Speak directly with our technical team for uPVC doors & windows and modular cupboard measurements across Vijayawada and outstation locations."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#DECBB2] bg-white p-7 shadow-xs space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E05A16]">
                    Showroom Address
                  </p>
                  <div className="mt-3 flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#183A3E]" />
                    <p className="text-sm leading-relaxed font-medium text-[#122022]">
                      {BUSINESS.address}
                    </p>
                  </div>
                  <div className="mt-3 flex items-start gap-3 text-xs text-[#122022]/70">
                    <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
                    <span>
                      Landmark: {BUSINESS.landmark}. Easy access from Benz Circle
                      &amp; Eluru Road.
                    </span>
                  </div>
                  <div className="mt-4">
                    <CopyAddressButton />
                  </div>
                </div>

                <div className="border-t border-[#122022]/10 pt-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#183A3E]">
                    Direct Phone &amp; Email
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {BUSINESS.phones.map((p) => (
                      <a
                        key={p.raw}
                        href={p.href}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#122022] hover:text-[#E05A16]"
                      >
                        <Phone className="h-4 w-4 text-[#E05A16]" />
                        {p.label}
                      </a>
                    ))}
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#122022] hover:text-[#E05A16]"
                    >
                      <Mail className="h-4 w-4 text-[#E05A16]" />
                      {BUSINESS.email}
                    </a>
                    <div className="inline-flex items-center gap-2.5 text-sm text-[#122022]/75">
                      <Clock className="h-4 w-4 text-[#183A3E]" />
                      Mon – Sat: {BUSINESS.hours}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#122022]/10 pt-5">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E05A16] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c84d10]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Map Embed Slot */}
              <div className="overflow-hidden rounded-3xl border border-[#DECBB2] bg-white p-2 shadow-xs">
                <iframe
                  title="V Group Chuttugunta Eluru Road Vijayawada Location"
                  src="https://www.google.com/maps?q=Chuttugunta,+Eluru+Road,+Vijayawada,+Andhra+Pradesh&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full rounded-2xl border-0"
                />
              </div>
            </div>

            {/* Full Quote / Measurement Form */}
            <div className="lg:col-span-7">
              <QuoteForm
                defaultService="Complete Home (uPVC + Cupboards)"
                heading="Book Free Site Measurement"
                subheading="Send your site details in Vijayawada or any outstation district. Our engineer will confirm your measurement slot."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
