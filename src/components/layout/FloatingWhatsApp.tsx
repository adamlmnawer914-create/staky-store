"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "@/components/providers/AppProvider";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const { lang, store } = useApp();
  const waUrl = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً STAKY STORE 👋 أتصفح المنصة وأرغب في الاستشارة حول مشروعي."
      : "Hello STAKY STORE 👋 I'm browsing the platform and would love advice on my project.",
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
      className="fixed bottom-4 start-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 p-3.5 sm:px-4 sm:py-3 text-white shadow-[0_12px_28px_-8px_rgba(16,185,129,0.55)] ring-2 ring-white"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline text-sm font-bold">
        {lang === "ar" ? "تواصل عبر WhatsApp" : "Chat on WhatsApp"}
      </span>
    </motion.a>
  );
}
