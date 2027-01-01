import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicPackageBySlug } from "@/lib/db";
import { PackageDetailClient } from "@/components/packages/PackageDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPublicPackageBySlug(slug);
  if (!pkg) {
    return {
      title: "الباقة غير متاحة حالياً",
      description: "هذه الباقة غير متاحة للعرض أو الطلب حالياً في STAKY STORE.",
      robots: { index: false, follow: false },
    };
  }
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
  const pkg = getPublicPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }
  return <PackageDetailClient slug={slug} />;
}
