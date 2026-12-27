import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-[#0F1F21] text-[#F7F5F0] border-t border-[#DECBB2]/15">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-24 sm:px-8 md:pb-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo variant="lockup" tone="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-[#F7F5F0]/75">
              Architectural uPVC doors &amp; windows and custom floor-to-ceiling
              modular cupboards crafted for coastal heat, monsoon resilience, and
              everyday quiet across Vijayawada &amp; outstation homes.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E05A16] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-[#c84d10]"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Quote
              </a>
              <a
                href={BUSINESS.phones[0].href}
                className="inline-flex items-center gap-2 rounded-full border border-[#DECBB2]/30 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F7F5F0] transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#E05A16]" />
                {BUSINESS.phones[0].label}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DECBB2]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
              <li>
                <Link href="/upvc-doors-windows" className="hover:text-[#E05A16] transition">
                  uPVC Doors &amp; Windows
                </Link>
              </li>
              <li>
                <Link href="/modular-cupboards" className="hover:text-[#E05A16] transition">
                  Modular Cupboards &amp; Storage
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#E05A16] transition">
                  Completed Projects
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-[#E05A16] transition">
                  Vijayawada &amp; Outstation Areas
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E05A16] transition">
                  About V Group
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E05A16] transition">
                  Contact &amp; Showroom
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DECBB2]">
              Vijayawada Showroom
            </h3>
            <ul className="space-y-3 text-sm text-[#F7F5F0]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A16]" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E05A16]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {BUSINESS.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.href}
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E05A16]" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#E05A16]" />
                <span>Mon – Sat: {BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F7F5F0]/60 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BUSINESS.legalName}. All rights reserved.
          </p>
          <p>Chuttugunta, Eluru Road • Vijayawada &amp; Outstation</p>
        </div>
      </div>
    </footer>
  );
}
