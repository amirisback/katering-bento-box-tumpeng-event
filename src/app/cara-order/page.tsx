import type { Metadata } from "next";
import Link from "next/link";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/catering";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { WaOrderButton } from "@/app/_components/wa-order-button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Cara Order, Jadwal Armada & FAQ",
    description:
      "Alur pemesanan katering Dapur Tumpeng Sari sampai deal DP, area jangkauan pengiriman, jadwal armada pagi/siang/sore, ketentuan reschedule, dan FAQ.",
    locale,
    pathname: "/cara-order",
  });
}

const ORDER_STEPS = [
  {
    number: "1",
    title: "Pilih Paket & Opsi Lauk",
    description:
      "Jelajahi katalog Bento Box, Nasi Kotak, Tumpeng Mini, Tumpeng Besar, atau Snack Box. Catat varian nasi, lauk, level pedas, dan alergen.",
  },
  {
    number: "2",
    title: "Hitung Kombinasi di Kalkulator Tamu",
    description:
      "Simpan beberapa paket ke Daftar Inquiry atau langsung simulasi total pax di Kalkulator Tamu untuk melihat estimasi biaya dan DP 50%.",
  },
  {
    number: "3",
    title: "Kirim Ringkasan ke WhatsApp Admin",
    description:
      "Sertakan tanggal & sesi jam kirim, alamat lengkap acara, catatan alergi/pantangan, serta kebutuhan custom menu atau faktur kantor.",
  },
  {
    number: "4",
    title: "Konfirmasi Kuota, Ongkir & Deal DP 50%",
    description:
      "Admin mengirim quotation resmi. Jadwal produksi & armada terkunci setelah DP 50% diterima, lalu pelunasan dilakukan H-1 sebelum pengiriman.",
  },
];

export default function HowToOrderPage() {
  const waHref = buildWhatsAppUrl(buildWhatsAppMessage([]));

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-bold tracking-wider text-primary uppercase">
          Panduan Pemesanan & Pengiriman
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cara Order, Jadwal Armada & FAQ
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Seluruh pemesanan dilakukan lewat konsultasi WhatsApp agar custom
          menu, catatan alergi, dan waktu tiba armada benar-benar akurat sebelum
          deal DP.
        </p>
      </div>

      {/* Step Flow */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ORDER_STEPS.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-border bg-card p-5 shadow-xs"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">
              {step.number}
            </span>
            <h2 className="mt-4 font-display text-lg font-bold text-foreground">
              {step.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </div>
        ))}
      </section>

      {/* Delivery Windows */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Jadwal Armada Mobil Berinsulasi
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
            Pilihan Sesi Pengiriman Harian
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CATERING_DATA.deliverySlots.map((slot) => (
            <div
              key={slot.id}
              className="rounded-2xl border border-border bg-surface-warm/70 p-5"
            >
              <p className="text-xs font-bold tracking-wide text-primary uppercase">
                {slot.label}
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-foreground">
                {slot.timeWindow}
              </p>
              <p className="mt-3 text-sm font-medium text-foreground">
                {slot.suitableFor}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {slot.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Areas & Reschedule Policy */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-foreground">
            Area Jangkauan Pengiriman
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Berangkat dari dapur utama di {CATERING_DATA.brand.address}.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-semibold text-muted-foreground uppercase">
                  <th className="py-2.5 pr-4">Zona</th>
                  <th className="py-2.5 pr-4">Cakupan Wilayah</th>
                  <th className="py-2.5">Estimasi Ongkir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {CATERING_DATA.coverageAreas.map((area) => (
                  <tr key={area.zone}>
                    <td className="py-3 pr-4 align-top font-semibold text-foreground">
                      {area.zone}
                    </td>
                    <td className="py-3 pr-4 align-top text-xs leading-relaxed text-muted-foreground">
                      {area.areas}
                    </td>
                    <td className="py-3 align-top text-xs font-medium text-primary">
                      {area.shippingFee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-foreground">
            Ketentuan DP, Reschedule & Pembatalan
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">Lead Time:</strong> Bento
              Box, Nasi Kotak, dan Snack Box minimal H-2. Tumpeng Mini dan
              Tumpeng Besar/Event minimal H-3.
            </li>
            <li>
              <strong className="text-foreground">DP & Pelunasan:</strong> DP{" "}
              {CATERING_DATA.brand.dpPercent}% mengunci jadwal produksi setelah
              deal menu. Pelunasan H-1 sebelum armada berangkat.
            </li>
            <li>
              <strong className="text-foreground">Reschedule Gratis:</strong>{" "}
              Ajukan paling lambat H-2 pukul 15.00 WIB untuk ubah tanggal atau
              revisi jumlah pax maksimal ±20%.
            </li>
            <li>
              <strong className="text-foreground">Pembatalan:</strong> Pembatalan
              ≥H-3 DP dapat dijadikan kredit pesanan selama 60 hari. Pembatalan
              ≤H-1 tidak dapat dikembalikan karena bahan segar sudah dibelanjakan.
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Pertanyaan Umum
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
            FAQ Pemesanan & Pengiriman
          </h2>
        </div>

        <div className="space-y-3">
          {CATERING_DATA.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-card px-5 py-4 open:border-primary/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-lg text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="rounded-3xl border border-border bg-surface-warm p-6 text-center sm:p-10">
        <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          Masih Ada Pertanyaan Soal Menu atau Alergi Tamu?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
          Tim admin siap membantu menyusun kombinasi paket terbaik dan mengirim
          quotation resmi dalam jam operasional {CATERING_DATA.brand.adminHours}.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <WaOrderButton href={waHref} size="lg">
            Hubungi Admin WhatsApp
          </WaOrderButton>
          <Link
            href="/kalkulator-tamu"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            Buka Kalkulator Tamu
          </Link>
        </div>
      </section>
    </main>
  );
}
