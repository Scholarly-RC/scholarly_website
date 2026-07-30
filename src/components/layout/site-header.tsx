"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      setMobileMenuOpen(false);
      previousPathname.current = pathname;
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="mx-auto w-full max-w-[1180px] px-6 md:px-8">
        <div className="flex items-center justify-between py-5">
          <Link href="/" className="flex items-center" aria-label={site.name}>
            <Image
              src="/images/scholarly-logo-light.png"
              alt={site.name}
              width={148}
              height={40}
              priority
              className="h-8 w-auto md:h-9"
            />
          </Link>

          <nav className="hidden md:block" aria-label="Primary navigation">
            <ul className="flex gap-7 text-sm">
              {site.nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative pb-[3px] text-ink-soft after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform hover:text-ink hover:after:scale-x-100",
                        active && "text-ink after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-forest md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span>Menu</span>
            {mobileMenuOpen ? (
              <X aria-hidden="true" size={18} />
            ) : (
              <Menu aria-hidden="true" size={18} />
            )}
          </button>
        </div>

        <div
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none md:hidden",
            mobileMenuOpen ? "grid-rows-[1fr] border-t border-line" : "grid-rows-[0fr]",
          )}
        >
          <nav
            id="mobile-primary-navigation"
            className="min-h-0"
            aria-label="Mobile primary navigation"
          >
            <ul className="flex flex-col gap-1 py-4">
              {site.nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex min-h-11 items-center border-l-2 border-transparent px-3 text-base text-ink-soft transition-colors hover:border-brass hover:bg-paper-raised hover:text-ink",
                        active && "border-brass bg-paper-raised text-ink",
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
