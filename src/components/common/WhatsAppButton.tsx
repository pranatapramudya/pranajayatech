"use client";

import { MessageCircle } from "lucide-react";
import { useParams } from "next/navigation";

export function WhatsAppButton() {
  const params = useParams();
  const locale = params?.locale as string;
  const isId = locale !== "en";

  const message = isId
    ? "Halo Mas Pranata (Pranajaya Tech), saya tertarik konsultasi untuk pengembangan sistem / aplikasi website bisnis saya..."
    : "Hello Pranajaya Tech team, I would like to consult about developing a custom web / SaaS system for my business...";

  const whatsappUrl = `https://wa.me/6285723256427?text=${encodeURIComponent(message)}`;

  return (
    <aside
      aria-label="WhatsApp Contact Widget"
      className="fixed bottom-6 right-6 z-40 flex items-center group"
    >
      {/* Tooltip / Status Bubble */}
      <div className="hidden sm:flex items-center gap-2 mr-3 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 shadow-lg shadow-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-medium text-slate-200">
          {isId ? "Konsultasi WA Cepat" : "Chat with Lead Architect"}
        </span>
      </div>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Pranajaya Tech"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300 transform-gpu"
      >
        <MessageCircle
          className="w-7 h-7 fill-white/20 stroke-white"
          aria-hidden="true"
        />
        {/* Pulse ring animation */}
        <span
          className="absolute inset-0 rounded-full bg-[#15803D] opacity-30 animate-ping -z-10"
          aria-hidden="true"
        />
      </a>
    </aside>
  );
}
