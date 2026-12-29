import type { Metadata } from "next";
import { PackagesExplorerClient } from "@/components/packages/PackagesExplorerClient";

export const metadata: Metadata = {
  title: "جميع الباقات (69)",
  description: "استكشف وقارن جميع باقات وكالة STAKY الرقمية الـ 69 عبر 8 خدمات رقمية متكاملة.",
};

export default function PackagesPage() {
  return <PackagesExplorerClient />;
}
