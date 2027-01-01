import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getPublicStoreData } from "@/lib/db";
import { AppProvider } from "@/components/providers/AppProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-jakarta",
  display: "optional",
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const { packages, services } = getPublicStoreData();
  const pkgCount = packages.length;
  const srvCount = services.length;

  return {
    title: {
      default: "STAKY STORE — نحوّل أفكارك إلى تجارب رقمية استثنائية",
      template: "%s | STAKY STORE",
    },
    description: `المنصة الرسمية لمتجر STAKY STORE (Make Ideas Move.) — استكشف ${srvCount} خدمات رقمية و ${pkgCount} باقة متاحة حالياً للمواقع والمتاجر وتطبيقات الهاتف والهوية البصرية والتسويق الرقمي.`,
    keywords: [
      "STAKY",
      "STAKY STORE",
      "وكالة رقمية",
      "تطوير مواقع",
      "متاجر إلكترونية",
      "تطبيقات الهاتف",
      "الذكاء الاصطناعي",
      "الهوية البصرية",
      "UI/UX",
      "موشن جرافيك",
      "التسويق الرقمي",
    ],
    icons: {
      icon: [
        { url: "/images/staky-logo-stacked.jpg", type: "image/jpeg" },
      ],
      shortcut: "/images/staky-logo-stacked.jpg",
      apple: "/images/staky-logo-stacked.jpg",
    },
    openGraph: {
      title: "STAKY STORE — Make Ideas Move.",
      description: `نحوّل أفكارك إلى تجارب رقمية استثنائية. استعرض ${srvCount} خدمات و ${pkgCount} باقة رقمية متاحة حالياً.`,
      type: "website",
      locale: "ar_MA",
      images: ["/images/staky-logo-horizontal.jpg"],
    },
  };
}

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialData = getPublicStoreData();

  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${jakarta.variable}`}>
      <body className="font-arabic antialiased text-staky-ink selection:bg-violet-200 selection:text-violet-950">
        <AppProvider initialData={initialData}>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 min-h-[calc(100vh-76px)]">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
