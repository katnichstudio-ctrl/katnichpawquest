import Link from "next/link";
import { privateClass, privateClassSchool, boarding, online } from "@/lib/packages";
import PixelBadge from "@/components/pixel/PixelBadge";
import PixelIcon from "@/components/pixel/PixelIcon";

const cards = [
  {
    ...privateClass,
    priceLabel: null as string | null,
  },
  {
    ...privateClassSchool,
    priceLabel: null as string | null,
  },
  {
    ...boarding,
    priceLabel: null as string | null,
  },
  {
    ...online,
    priceLabel: `ส่วนลด ${online.discountAmount} บาท`,
  },
];

export default function Packages() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-xl text-center">
        <PixelBadge icon="flag">CHOOSE YOUR QUEST</PixelBadge>
        <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          แพ็กเกจ &amp; ราคาฝึกสุนัข
        </h2>
        <p className="mt-3 text-white/60">
          เลือกรูปแบบที่เหมาะกับคุณและน้องหมา
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <div
            key={c.slug}
            className="pixel-hover pixel-panel flex flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-pixel pixel-badge text-[10px]">
                QUEST {String(i + 1).padStart(2, "0")}
              </span>
              <PixelIcon name="gem" cell={2} className="text-brand-gold" />
            </div>
            <span className="mt-3 w-fit rounded-none border-2 border-brand-navy-dark bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-navy">
              {c.tag}
            </span>
            <h3 className="mt-3 text-xl font-bold text-brand-navy">
              {c.title}
            </h3>
            <p className="mt-2 flex-1 text-sm text-brand-navy/70">
              {c.tagline}
            </p>
            {c.priceLabel && (
              <p className="mt-4 font-semibold text-brand-terracotta">
                {c.priceLabel}
              </p>
            )}
            <Link
              href={`/packages/${c.slug}`}
              className="pixel-hover mt-4 flex h-11 items-center justify-center border-2 border-brand-navy-dark bg-brand-cream px-6 text-sm font-semibold text-brand-navy shadow-[3px_3px_0_var(--brand-navy-dark)]"
            >
              ดูรายละเอียด →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
