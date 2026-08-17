import Image from "next/image";
import { SITE } from "@/lib/constants";

const MARQUEE_ITEM = "MAXFASADPRO · ТЕПЛІ ДОМА · ГАРАНТОВАНО ·";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-ink pt-12 text-paper" suppressHydrationWarning>
      <div className="-mx-6 -rotate-2 overflow-hidden border-y border-orange/30 bg-ink py-2 sm:py-4" suppressHydrationWarning>
        <div className="flex w-max whitespace-nowrap" suppressHydrationWarning>
          <span className="animate-marquee flex shrink-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="px-3 text-sm font-extrabold uppercase tracking-tight text-orange sm:text-lg md:text-2xl"
              >
                {MARQUEE_ITEM}
              </span>
            ))}
          </span>
          <span aria-hidden className="animate-marquee flex shrink-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="px-3 text-sm font-extrabold uppercase tracking-tight text-orange sm:text-lg md:text-2xl"
              >
                {MARQUEE_ITEM}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center gap-4 px-4 pb-6 text-center md:px-8" suppressHydrationWarning>
        <Image
          src="/brand/mfp-icon-light.png"
          alt=""
          width={68}
          height={40}
          className="h-10 w-auto"
          aria-hidden
        />
        <Image
          src="/brand/mfp-wordmark-light.png"
          alt="MaxFasadPro"
          width={940}
          height={163}
          className="h-6 w-auto"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-orange">
          Ваш фасад — наша професія
        </p>
        <p className="text-xs text-paper-muted">
          © {year} {SITE.name}. Житомир.
        </p>
      </div>
    </footer>
  );
}
