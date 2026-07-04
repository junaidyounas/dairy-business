"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getWhatsAppUrl } from "@/lib/business-utils";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const business = useBusiness();

  return (
    <a
      href={getWhatsAppUrl(business)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
