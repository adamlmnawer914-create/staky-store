import type { Metadata } from "next";
import { PackagesExplorerClient } from "@/components/packages/PackagesExplorerClient";

export const metadata: Metadata = {
  title: "جميع الباقات (37)",
  description: "استكشف وقارن جميع باقات STAKY STORE الـ 37 المتاحة حالياً عبر الخدمات الرقمية.",
};

export default function PackagesPage() {
  return <PackagesExplorerClient />;
}
