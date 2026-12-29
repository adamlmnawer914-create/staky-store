import React, { Suspense } from "react";
import type { Metadata } from "next";
import { OrderFormClient } from "@/components/order/OrderFormClient";

export const metadata: Metadata = {
  title: "اطلب مشروعك",
  description: "أرسل تفاصيل مشروعك واختر الخدمة والباقة المناسبة لتتواصل معك وكالة STAKY.",
};

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm font-bold text-slate-500">
          جارٍ تحميل نموذج الطلب...
        </div>
      }
    >
      <OrderFormClient />
    </Suspense>
  );
}
