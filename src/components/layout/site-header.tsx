"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-6 px-6 py-5 md:px-8">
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
