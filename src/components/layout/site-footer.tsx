import Image from "next/image";
import Link from "next/link";

import { ContactTrigger } from "@/components/contact/contact-dialog";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-on-forest-soft">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 border-b border-white/15 pb-9 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center" aria-label={site.name}>
              <Image
                src="/images/scholarly-logo-dark.png"
                alt={site.name}
                width={148}
                height={40}
                className="h-8 w-auto"
              />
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
                <ContactTrigger
                  variant="ghost"
                  size="sm"
                  className="h-auto justify-start rounded-sm px-0 py-0 text-left text-sm font-normal text-on-forest-soft hover:text-on-forest focus-visible:ring-brass-bright focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep"
                >
                  {site.footer.email}
                </ContactTrigger>
              </li>
              {site.footer.phone ? <li>{site.footer.phone}</li> : null}
              {site.footer.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li className="pt-3">
                <a
                  href={site.footer.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-bright focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-brass-bright text-forest-deep transition-transform duration-200 group-hover:scale-105">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M13.5 21v-8h2.75l.41-3.12H13.5V7.89c0-.9.25-1.51 1.55-1.51h1.66V3.59A22.25 22.25 0 0 0 14.3 3.5c-2.38 0-4.01 1.45-4.01 4.11v2.27H7.6V13h2.69v8h3.21Z" />
                    </svg>
                  </span>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-brass-bright">
                      Message us
                    </span>
                    <span className="mt-1 text-sm text-on-forest transition-colors group-hover:text-brass-bright">
                      Facebook
                    </span>
                  </span>
                </a>
              </li>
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
