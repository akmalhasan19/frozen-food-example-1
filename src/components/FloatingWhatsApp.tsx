"use client";

import { MessageCircle } from "lucide-react";
import { generateWhatsAppGeneralLink } from "@/lib/constants";

export default function FloatingWhatsApp() {
  return (
    <a
      href={generateWhatsAppGeneralLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-green-600 animate-bounce-slow"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
