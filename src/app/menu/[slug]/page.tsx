import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllPackageSlugs,
  getCategoryById,
  getPackageBySlug,
} from "@/lib/catering";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { PackageDetailClient } from "./package-detail-client";

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllPackageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  const { locale } = await getCurrentDictionary();

  if (!pkg) {
    return generatePageSeo({
      title: "Paket Tidak Ditemukan",
      description: "Paket katering yang dicari tidak tersedia.",
      locale,
      pathname: `/menu/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: pkg.name,
    description: pkg.description,
    locale,
    pathname: `/menu/${pkg.slug}`,
    images: pkg.images,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const categoryName = getCategoryById(pkg.categoryId)?.name ?? "Menu";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <PackageDetailClient pkg={pkg} categoryName={categoryName} />
    </main>
  );
}
