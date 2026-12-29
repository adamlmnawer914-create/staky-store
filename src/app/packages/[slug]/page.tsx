import type { Metadata } from "next";
import { readStore } from "@/lib/db";
import { PackageDetailClient } from "@/components/packages/PackageDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = readStore();
  const pkg = store.packages.find((p) => p.slug === slug);
  if (!pkg) return { title: "الباقة غير موجودة" };
  return {
    title: `${pkg.name} — ${pkg.price} DH`,
    description: pkg.tagline.ar,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PackageDetailClient slug={slug} />;
}
