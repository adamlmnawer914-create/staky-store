import type { Metadata } from "next";
import { readStore } from "@/lib/db";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = readStore();
  const srv = store.services.find((s) => s.slug === slug);
  if (!srv) return { title: "الخدمة غير موجودة" };
  return {
    title: srv.name.ar,
    description: srv.tagline.ar,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailClient slug={slug} />;
}
