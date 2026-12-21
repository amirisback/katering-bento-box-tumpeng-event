import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { GuestEstimator } from "@/app/_components/guest-estimator";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Kalkulator Estimasi Total Tamu",
    description:
      "Simulasikan biaya kombinasi Bento Box, Nasi Kotak, Tumpeng Mini/Besar, dan Snack Box beserta jadwal kirim, alamat, dan catatan alergi untuk dikirim ke WhatsApp.",
    locale,
    pathname: "/kalkulator-tamu",
  });
}

export default function GuestCalculatorPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl space-y-2">
        <p className="text-xs font-bold tracking-wider text-primary uppercase">
          Simulasi Anggaran Event
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kalkulator Estimasi Total Tamu
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Gabungkan beberapa paket sekaligus (contoh: 80 pax Bento Box + 1
          Tumpeng 20 porsi + 80 Snack Box), lengkapi tanggal kirim serta catatan
          alergi, lalu kirim ringkasan lengkap ke WhatsApp admin.
        </p>
      </div>

      <GuestEstimator />
    </main>
  );
}
