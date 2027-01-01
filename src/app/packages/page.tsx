import React, { Suspense } from "react";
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

async function StreamedPackages() {
  await new Promise((resolve) => setImmediate(resolve));
  return <PackagesExplorerClient />;
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <StreamedPackages />
    </Suspense>
  );
}
