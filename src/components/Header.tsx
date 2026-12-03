import Link from "next/link";
import { LINE_URL } from "@/lib/constants";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b-4 border-brand-navy-dark bg-brand-cream/95 px-6 py-4 backdrop-blur sm:px-10">
      <Link href="/" className="flex items-center gap-3">
        <img
          src="/logo-icon.png"
          alt="DogsQuest"
          className="pixel-border h-10 w-10 rounded-none"
        />
        <span className="font-pixel text-base text-brand-navy sm:text-lg">
          <span className="underline decoration-brand-gold decoration-4 underline-offset-4">
            DogsQuest
          </span>
        </span>
      </Link>
      <nav className="hidden items-center gap-8 text-sm font-medium text-brand-navy/80 sm:flex">
        <Link href="/#features" className="transition-colors hover:text-brand-terracotta">
          Training
        </Link>
        <Link href="/#pricing" className="transition-colors hover:text-brand-terracotta">
          แพ็กเกจ
        </Link>
        <Link href="/blog" className="transition-colors hover:text-brand-terracotta">
          บทความ
        </Link>
        <Link href="/#about" className="transition-colors hover:text-brand-terracotta">
          เกี่ยวกับ
        </Link>
      </nav>
      <a
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-hover rounded-none border-2 border-brand-navy-dark bg-brand-gold px-5 py-2 text-sm font-semibold text-brand-navy shadow-[3px_3px_0_var(--brand-navy-dark)]"
      >
        💬 แอด LINE
      </a>
    </header>
  );
}

