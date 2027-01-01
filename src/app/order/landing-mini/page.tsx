import React from "react";
import type { Metadata } from "next";
import { LandingMiniOrderClient } from "@/components/order/landing-mini/LandingMiniOrderClient";

export const metadata: Metadata = {
  title: "اطلب باقة Landing Mini | استوديو إعداد صفحة الهبوط",
  description:
    "نموذج الطلب المستقل والاحترافي لباقة Landing Mini من STAKY STORE — حدّد تفاصيل منتجك، أسلوب التصميم، واللغة المعتمدة مع احتساب تلقائي للسعر.",
};

export default async function LandingMiniOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ langOption?: string; variant?: string }>;
}) {
  const sp = await searchParams;
  return (
    <LandingMiniOrderClient
      initialLangOption={typeof sp.langOption === "string" ? sp.langOption : ""}
      initialVariant={typeof sp.variant === "string" ? sp.variant : ""}
    />
  );
}
