"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import type { QuoteServiceType } from "./MeasurementDrawer";

interface QuoteFormProps {
  defaultService?: QuoteServiceType;
  heading?: string;
  subheading?: string;
}

export function QuoteForm({
  defaultService = "uPVC Doors & Windows",
  heading = "Request a Free Site Measurement & Quote",
  subheading = "Our technical team visits your site across Vijayawada & outstation towns with profile & laminate samples.",
}: QuoteFormProps) {
  const [service, setService] = useState<QuoteServiceType>(defaultService);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = getWhatsAppUrl(
    `Hello V Group, I would like a quote.\nService: ${service}\nName: ${name || "Homeowner"}\nPhone: ${phone || "Not shared"}\nLocation: ${locality || "Vijayawada"}\nDetails: ${details || "Site visit requested"}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-[#DECBB2] bg-white p-6 shadow-xs sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-[#122022]">
        {heading}
      </h3>
      <p className="mt-2 text-sm text-[#122022]/70">{subheading}</p>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-[#183A3E]/20 bg-[#F7F5F0] p-6 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#183A3E]" />
          <h4 className="mt-3 font-serif text-xl font-semibold text-[#122022]">
            Quote Request Prepared
          </h4>
          <p className="mt-2 text-sm text-[#122022]/75">
            Send your specification directly via WhatsApp for same-day visit
            confirmation, or call our Chuttugunta showroom.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E05A16] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c84d10]"
            >
              <MessageSquare className="h-4 w-4" />
              Send on WhatsApp
            </a>
            <a
              href={BUSINESS.phones[0].href}
              className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#183A3E]"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phones[0].label}
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#122022]/15 bg-[#F7F5F0]/50 px-3.5 py-2.5 text-base outline-hidden focus:border-[#183A3E]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-[#122022]/15 bg-[#F7F5F0]/50 px-3.5 py-2.5 text-base outline-hidden focus:border-[#183A3E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                Requirement
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value as QuoteServiceType)}
                className="w-full rounded-xl border border-[#122022]/15 bg-[#F7F5F0]/50 px-3.5 py-2.5 text-base outline-hidden focus:border-[#183A3E]"
              >
                <option value="uPVC Doors & Windows">uPVC Doors &amp; Windows</option>
                <option value="Modular Cupboards & Storage">
                  Modular Cupboards &amp; Storage
                </option>
                <option value="Complete Home (uPVC + Cupboards)">
                  Complete Home (uPVC + Cupboards)
                </option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
                Site Locality / Town
              </label>
              <input
                type="text"
                required
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g. Patamata / Guntur / Eluru"
                className="w-full rounded-xl border border-[#122022]/15 bg-[#F7F5F0]/50 px-3.5 py-2.5 text-base outline-hidden focus:border-[#183A3E]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#183A3E]">
              Dimensions / Scope Notes
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Approx. window count, balcony doors, or bedroom wardrobes..."
              className="w-full rounded-xl border border-[#122022]/15 bg-[#F7F5F0]/50 px-3.5 py-2.5 text-base outline-hidden focus:border-[#183A3E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="rounded-full bg-[#E05A16] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c84d10] cursor-pointer"
            >
              Request Site Visit
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/25 px-5 py-3 text-sm font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/25"
            >
              <MessageSquare className="h-4 w-4 text-[#E05A16]" />
              WhatsApp Directly
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
