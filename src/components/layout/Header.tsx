"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, Phone, X } from "@phosphor-icons/react";
import { NAV_LINKS, SHOP_NAV_LINKS, SITE } from "@/lib/constants";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isShopRoute = pathname?.startsWith("/shop") ?? false;
  const isBareRoute = pathname?.startsWith("/max-contractor-catalog") ?? false;
  const links = isShopRoute ? SHOP_NAV_LINKS : NAV_LINKS;

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/95" suppressHydrationWarning>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[76px] md:px-8" suppressHydrationWarning>
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={(e) => {
            setOpen(false);
            if (isShopRoute) return; // let Link navigate to the homepage normally
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo priority />
        </Link>

        {!isBareRoute && (
          <nav className="hidden lg:flex lg:items-center lg:gap-6 xl:gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-paper-muted transition-colors duration-300 ease-out hover:text-orange"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2" suppressHydrationWarning>
          <a
            href={SITE.phoneHref}
            className="hidden transform-gpu items-center gap-2 rounded-sm bg-orange px-4 py-2 text-sm font-bold text-ink transition-transform duration-300 ease-out hover:scale-105 sm:flex"
          >
            <Phone size={16} weight="bold" />
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.phoneHref}
            aria-label="Зателефонувати"
            className="flex h-10 w-10 transform-gpu items-center justify-center rounded-sm bg-orange text-ink transition-transform duration-300 ease-out hover:scale-105 sm:hidden"
          >
            <Phone size={18} weight="bold" />
          </a>
          {!isBareRoute && (
            <button
              type="button"
              aria-label={open ? "Закрити меню" : "Відкрити меню"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-paper/20 text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange lg:hidden"
            >
              {open ? <X size={20} /> : <List size={20} />}
            </button>
          )}
        </div>
      </div>

      {!isBareRoute && (
        <div
          className={`grid overflow-hidden border-paper/10 transition-[grid-template-rows] duration-300 ease-out-strong lg:hidden ${
            open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
          }`}
          suppressHydrationWarning
        >
          <div className="min-h-0" suppressHydrationWarning>
            <nav className={`flex flex-col px-4 py-3 ${isShopRoute ? "gap-1.5" : "gap-1"}`}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    const hashIndex = link.href.indexOf("#");
                    if (hashIndex === -1) {
                      setOpen(false);
                      return;
                    }
                    const normalizePath = (p: string) => (p === "" || p === "/" ? "/" : p.replace(/\/$/, ""));
                    const targetPath = normalizePath(link.href.slice(0, hashIndex));
                    const currentPath = normalizePath(pathname ?? "");
                    if (targetPath !== currentPath) {
                      // Different route (e.g. product page -> /shop#catalog) —
                      // let Link navigate normally, the hash scroll happens
                      // after the new page loads.
                      setOpen(false);
                      return;
                    }
                    // Closing the mobile menu shifts the whole page up as the
                    // 300ms collapse animation plays. If we scroll to the
                    // target immediately, we're aiming at a pixel position
                    // that's about to become stale, causing an overshoot deep
                    // into the section. Stop the global anchor handler from
                    // racing us, close the menu, then scroll only once the
                    // collapse has actually finished. Using "instant" here
                    // (not "smooth") is deliberate: the site's Lenis instance
                    // plus the global `scroll-smooth` CSS class fight over a
                    // native smooth scrollIntoView on this site, and the
                    // combination badly overshoots the target — sometimes by
                    // hundreds of pixels. Instant sidesteps that entirely.
                    e.preventDefault();
                    e.stopPropagation();
                    setOpen(false);
                    const id = link.href.slice(hashIndex + 1);
                    window.setTimeout(() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
                    }, 320);
                  }}
                  className={`px-4 font-semibold uppercase text-paper-muted transition-colors duration-300 ease-out hover:text-orange ${
                    isShopRoute ? "py-3.5 text-lg" : "py-2.5 text-base"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
