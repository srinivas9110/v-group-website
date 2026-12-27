"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Phone,
  MessageSquare,
  CheckCircle2,
  Ruler,
  MapPin,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { BrandLogo } from "./BrandLogo";
import { useLenis } from "./MotionProvider";

export type QuoteServiceType =
  | "uPVC Doors & Windows"
  | "Modular Cupboards & Storage"
  | "Complete Home (uPVC + Cupboards)";

interface DrawerPrefill {
  service?: QuoteServiceType;
  projectNote?: string;
}

interface MeasurementDrawerContextValue {
  openDrawer: (prefill?: DrawerPrefill) => void;
  closeDrawer: () => void;
}

const MeasurementDrawerContext =
  createContext<MeasurementDrawerContextValue | null>(null);

export function useMeasurementDrawer() {
  const ctx = useContext(MeasurementDrawerContext);
  if (!ctx) {
    throw new Error(
      "useMeasurementDrawer must be used inside MeasurementDrawerProvider"
    );
  }
  return ctx;
}

export function MeasurementDrawerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenis = useLenis();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [service, setService] = useState<QuoteServiceType>(
    "uPVC Doors & Windows"
  );
  const [notes, setNotes] = useState("");

  const openDrawer = (prefill?: DrawerPrefill) => {
    if (prefill?.service) setService(prefill.service);
    if (prefill?.projectNote) setNotes(prefill.projectNote);
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeDrawer = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      lenis?.start();
    };
  }, [isOpen, lenis]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiry = getWhatsAppUrl(
    `Hello V Group, I'd like to book a site measurement.\nName: ${name || "Homeowner"}\nPhone: ${phone || "Not provided"}\nLocality: ${locality || "Vijayawada"}\nRequirement: ${service}${notes ? `\nNotes: ${notes}` : ""}`
  );

  return (
    <MeasurementDrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="measurement-drawer-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-[80] bg-[#122022]/55 backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-[90] flex h-dvh w-full max-w-md flex-col border-l border-[#DECBB2] bg-[#F7F5F0] shadow-2xl"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#122022]/10 px-6 py-5">
                <div className="flex items-center gap-3">
                  <BrandLogo variant="mark" className="h-8 w-8" />
                  <div>
                    <h2
                      id="measurement-drawer-title"
                      className="font-serif text-xl font-semibold text-[#122022]"
                    >
                      Book Site Measurement
                    </h2>
                    <p className="text-xs text-[#183A3E]">
                      Vijayawada &amp; Outstation Visits • {BUSINESS.hours}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close measurement drawer"
                  className="rounded-full p-2 text-[#122022]/70 transition hover:bg-[#122022]/10 hover:text-[#122022] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Form Container with Lenis prevention & wheel isolation */}
              <div
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                className="flex-1 overflow-y-auto overscroll-contain px-6 py-6"
              >
                {submitted ? (
                  <div className="rounded-2xl border border-[#183A3E]/20 bg-white p-6 text-center shadow-xs">
                    <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[#183A3E]" />
                    <h3 className="font-serif text-2xl font-semibold text-[#122022]">
                      Visit Request Ready
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#122022]/75">
                      Thank you{name ? `, ${name}` : ""}. For immediate
                      scheduling with our Chuttugunta technical team, send these
                      details on WhatsApp or call us directly.
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      <a
                        href={whatsappInquiry}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E05A16] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c84d10]"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Send Details on WhatsApp
                      </a>
                      <a
                        href={BUSINESS.phones[0].href}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#183A3E]/25 bg-[#F7F5F0] px-5 py-3 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/30"
                      >
                        <Phone className="h-4 w-4" />
                        Call {BUSINESS.phones[0].label}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                        Service Required
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {(
                          [
                            "uPVC Doors & Windows",
                            "Modular Cupboards & Storage",
                            "Complete Home (uPVC + Cupboards)",
                          ] as QuoteServiceType[]
                        ).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setService(option)}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition cursor-pointer ${
                              service === option
                                ? "border-[#183A3E] bg-[#183A3E] text-[#F7F5F0]"
                                : "border-[#122022]/15 bg-white text-[#122022] hover:border-[#183A3E]/40"
                            }`}
                          >
                            <span>{option}</span>
                            <Ruler className="h-4 w-4 opacity-70" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]"
                      >
                        Your Name
                      </label>
                      <input
                        id="drawer-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Srinivas Rao"
                        className="w-full rounded-xl border border-[#122022]/15 bg-white px-3.5 py-2.5 text-base text-[#122022] outline-hidden transition focus:border-[#183A3E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="drawer-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#122022]/15 bg-white px-3.5 py-2.5 text-base text-[#122022] outline-hidden transition focus:border-[#183A3E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-locality"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]"
                      >
                        Site Locality / Town
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#183A3E]/60" />
                        <input
                          id="drawer-locality"
                          type="text"
                          required
                          value={locality}
                          onChange={(e) => setLocality(e.target.value)}
                          placeholder="e.g. Benz Circle, Patamata, or Guntur"
                          className="w-full rounded-xl border border-[#122022]/15 bg-white py-2.5 pl-9 pr-3.5 text-base text-[#122022] outline-hidden transition focus:border-[#183A3E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-notes"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]"
                      >
                        Project Scope (Optional)
                      </label>
                      <textarea
                        id="drawer-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="No. of windows, sliding doors, bedrooms for wardrobes, or construction stage..."
                        className="w-full rounded-xl border border-[#122022]/15 bg-white px-3.5 py-2.5 text-base text-[#122022] outline-hidden transition focus:border-[#183A3E]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#E05A16] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c84d10] cursor-pointer"
                    >
                      Schedule Free Site Visit
                    </button>

                    <a
                      href={whatsappInquiry}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[#183A3E]/25 bg-white px-5 py-3 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/25"
                    >
                      <MessageSquare className="h-4 w-4 text-[#E05A16]" />
                      Or Chat Directly on WhatsApp
                    </a>
                  </form>
                )}
              </div>

              <div className="shrink-0 border-t border-[#122022]/10 bg-[#0F1F21] px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-[#F7F5F0]">
                <p className="text-[11px] uppercase tracking-wider text-[#DECBB2]">
                  Direct Showroom Desk
                </p>
                <div className="mt-1.5 flex flex-wrap gap-3 text-xs font-medium">
                  {BUSINESS.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#E05A16]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E05A16]" />
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </MeasurementDrawerContext.Provider>
  );
}
