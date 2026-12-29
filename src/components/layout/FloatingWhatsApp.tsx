"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "@/components/providers/AppProvider";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const { lang, store } = useApp();
  const waUrl = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً وكالة STAKY 👋 أتصفح منصة STAKY STORE وأرغب في الاستشارة حول مشروعي."
      : "Hello STAKY 👋 I'm browsing STAKY STORE and would love advice on my project.",
    store.settings.whatsappNumber
  );

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 start-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-white shadow-[0_14px_34px_-8px_rgba(16,185,129,0.65)] ring-4 ring-white/80"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline text-sm font-bold">
        {lang === "ar" ? "تواصل عبر WhatsApp" : "Chat on WhatsApp"}
      </span>
    </motion.a>
  );
}
