import Link from "next/link";

import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-on-forest-soft">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 border-b border-white/15 pb-9 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="flex items-baseline gap-2.5 font-display text-lg font-semibold text-on-forest"
            >
              <span className="relative inline-flex h-6 w-6 flex-none rounded-[2px] bg-brass-bright">
                <span className="absolute inset-1.5 rotate-[20deg] rounded-full border-[1.4px] border-forest-deep border-b-transparent border-r-transparent" />
              </span>
              {site.name}
            </Link>
            <p className="mt-4 max-w-[40ch] text-sm">{site.footer.description}</p>
            {site.footer.descriptions?.map((paragraph) => (
              <p key={paragraph} className="mt-3 max-w-[40ch] text-sm">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h4 className="mb-3.5 font-mono text-xs uppercase tracking-[0.1em] text-brass-bright">
              Navigate
            </h4>
            <ul className="grid gap-2">
              {site.nav
                .filter((item) => item.href !== "/")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm hover:text-on-forest">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3.5 font-mono text-xs uppercase tracking-[0.1em] text-brass-bright">
              {site.footer.contactTitle ?? "Contact"}
            </h4>
            <ul className="grid gap-2 text-sm">
              <li>
                <a href={`mailto:${site.footer.email}`} className="hover:text-on-forest">
                  {site.footer.email}
                </a>
              </li>
              {site.footer.phone ? <li>{site.footer.phone}</li> : null}
              {site.footer.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 pt-6 text-xs text-on-forest-soft/70">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
