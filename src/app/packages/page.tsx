import type { Metadata } from "next";
import { getPublicStoreData } from "@/lib/db";
import { PackagesExplorerClient } from "@/components/packages/PackagesExplorerClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { packages } = getPublicStoreData();
  const count = packages.length;
  return {
    title: `جميع الباقات (${count})`,
    description: `استكشف وقارن جميع باقات STAKY STORE الـ ${count} المتاحة حالياً عبر الخدمات الرقمية.`,
  };
}

export default function PackagesPage() {
  return <PackagesExplorerClient />;
}
