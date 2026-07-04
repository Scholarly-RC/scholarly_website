"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-6 px-6 py-5 md:px-8">
        <Link href="/" className="flex items-baseline gap-2.5 font-display text-lg font-semibold">
          <span className="relative inline-flex h-6 w-6 flex-none rounded-[2px] bg-forest">
            <span className="absolute inset-1.5 rotate-[20deg] rounded-full border-[1.4px] border-brass-bright border-b-transparent border-r-transparent" />
          </span>
          {site.name}
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap gap-7 text-sm">
            {site.nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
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
      </div>
    </header>
  );
}
