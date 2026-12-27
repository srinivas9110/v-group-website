"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function CopyAddressButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full border border-[#183A3E]/25 bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#183A3E] transition hover:bg-[#DECBB2]/35 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#E05A16]" />
            <span>Address Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#E05A16]" />
            <span>Copy Showroom Address</span>
          </>
        )}
      </button>
    </div>
  );
}
