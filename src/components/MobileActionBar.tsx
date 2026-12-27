"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck2, MessageSquare, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { useMeasurementDrawer } from "./MeasurementDrawer";

export function MobileActionBar() {
  const { openDrawer } = useMeasurementDrawer();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DECBB2] bg-[#F7F5F0]/95 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] backdrop-blur-lg shadow-[0_-10px_30px_rgba(18,32,34,0.10)] md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
            <a
              href={BUSINESS.phones[0].href}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#183A3E]/20 bg-white py-2.5 text-xs font-semibold text-[#183A3E]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E05A16]" />
              <span>Call</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#183A3E]/20 bg-white py-2.5 text-xs font-semibold text-[#183A3E]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#E05A16]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => openDrawer()}
              className="flex items-center justify-center gap-1.5 rounded-full bg-[#E05A16] py-2.5 text-xs font-semibold text-white shadow-xs"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              <span>Book Visit</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
