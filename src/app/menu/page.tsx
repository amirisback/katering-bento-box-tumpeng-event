import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { MenuCatalogClient } from "./menu-catalog-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Katalog Paket Menu",
    description:
      "Jelajahi paket Bento Box, Nasi Kotak, Tumpeng Mini, Tumpeng Besar Event, dan Snack Box halal dengan filter harga, diet, MOQ, dan lead time.",
    locale,
    pathname: "/menu",
  });
}

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{
    kategori?: string;
    q?: string;
    populer?: string;
  }>;
}) {
  const resolved = await searchParams;
  const initialCategory = resolved.kategori || "semua";
  const initialQuery = resolved.q || "";
  const initialPopularOnly = resolved.populer === "true";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl space-y-2">
        <p className="text-xs font-bold tracking-wider text-primary uppercase">
          Katalog Digital
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Paket Bento Box, Nasi Kotak & Tumpeng Event
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Semua harga per pax/tampah sudah termasuk alat makan dasar. Klik
          detail untuk memilih opsi lauk, level pedas, kemasan, dan info alergen.
        </p>
      </div>

      <MenuCatalogClient
        initialCategory={initialCategory}
        initialQuery={initialQuery}
        initialPopularOnly={initialPopularOnly}
      />
    </main>
  );
}
