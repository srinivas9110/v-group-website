"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useMeasurementDrawer } from "./MeasurementDrawer";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";

const NAV_LINKS = [
  { href: "/upvc-doors-windows", label: "Systems" },
  { href: "/modular-cupboards", label: "Cupboards" },
  { href: "/projects", label: "Projects" },
  { href: "/service-areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

export function FloatingNavbar() {
  const pathname = usePathname();
  const { openDrawer } = useMeasurementDrawer();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-3 left-3 right-3 z-50 md:top-5 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[min(94vw,1024px)]">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex h-12 md:h-14 items-center justify-between gap-2 rounded-full bg-[#F7F5F0]/85 backdrop-blur-md border border-[#122022]/12 shadow-[0_14px_34px_rgba(18,32,34,0.10)] transition-all duration-300 ${
          scrolled
            ? "md:max-w-[920px] px-3.5 sm:px-5"
            : "md:max-w-5xl px-4 sm:px-6"
        }`}
      >
        <Link
          href="/"
          className="shrink-0 focus:outline-hidden"
          aria-label="V Group Home"
        >
          <BrandLogo
            variant="lockup"
            tone="light"
            className="scale-[0.86] sm:scale-95 origin-left"
          />
        </Link>

        {/* Center Tablet & Desktop Links — single-line whitespace-nowrap */}
        <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-2.5 lg:px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#183A3E] text-[#F7F5F0]"
                      : "text-[#122022]/80 hover:bg-[#122022]/6 hover:text-[#122022]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => openDrawer()}
            className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#E05A16] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-xs transition hover:bg-[#c84d10] cursor-pointer"
          >
            <span>Book Site Visit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-[#122022]/15 bg-white/80 p-1.5 text-[#122022] transition hover:bg-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 overflow-hidden rounded-3xl border border-[#122022]/12 bg-[#F7F5F0]/95 p-5 backdrop-blur-xl shadow-[0_18px_40px_rgba(18,32,34,0.16)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-2xl px-4 py-2.5 text-base font-medium transition ${
                      active
                        ? "bg-[#183A3E] text-[#F7F5F0]"
                        : "text-[#122022] hover:bg-[#DECBB2]/35"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/about"
                className={`rounded-2xl px-4 py-2.5 text-base font-medium transition ${
                  pathname === "/about"
                    ? "bg-[#183A3E] text-[#F7F5F0]"
                    : "text-[#122022] hover:bg-[#DECBB2]/35"
                }`}
              >
                About V Group
              </Link>
            </div>

            <div className="mt-4 border-t border-[#122022]/10 pt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDrawer();
                }}
                className="w-full rounded-full bg-[#E05A16] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#c84d10]"
              >
                Book Free Site Visit
              </button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#183A3E]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/25"
              >
                <MessageSquare className="h-4 w-4 text-[#E05A16]" />
                <span>WhatsApp Quote</span>
              </a>

              <p className="pt-2 text-[11px] font-semibold uppercase tracking-wider text-[#183A3E]">
                Tap to Call Showroom
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#183A3E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/25"
                  >
                    <Phone className="h-4 w-4 text-[#E05A16]" />
                    <span>{phone.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
