"use client";

import { useEffect, useRef, useState } from "react";

import { site } from "@/content/site";

const FACEBOOK_PAGE_PLUGIN_URL = "https://www.facebook.com/plugins/page.php";

function createPluginUrl({ href, width, height }: { href: string; width: number; height: number }) {
  const pluginUrl = new URL(FACEBOOK_PAGE_PLUGIN_URL);

  pluginUrl.searchParams.set("href", href);
  pluginUrl.searchParams.set("tabs", "timeline");
  pluginUrl.searchParams.set("width", String(width));
  pluginUrl.searchParams.set("height", String(height));
  pluginUrl.searchParams.set("small_header", "true");
  pluginUrl.searchParams.set("adapt_container_width", "true");
  pluginUrl.searchParams.set("hide_cover", "true");
  pluginUrl.searchParams.set("show_facepile", "false");

  return pluginUrl.toString();
}

export function FacebookPageFeed() {
  const facebookUrl = site.footer.facebookUrl;
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState(500);
  const frameHeight = frameWidth < 420 ? 700 : 620;

  useEffect(() => {
    const frame = frameRef.current;

    if (!frame) {
      return;
    }

    const updateWidth = () => {
      const availableWidth = Math.floor(frame.getBoundingClientRect().width);
      setFrameWidth(Math.min(500, Math.max(280, availableWidth)));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  const pluginUrl = createPluginUrl({
    href: facebookUrl,
    width: frameWidth,
    height: frameHeight,
  });

  return (
    <div
      ref={frameRef}
      className="w-full max-w-[500px] overflow-hidden border border-line bg-paper shadow-[0_18px_48px_rgba(15,42,31,0.08)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line bg-forest px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-brass-bright text-forest-deep">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
              <path d="M13.5 21v-8h2.75l.41-3.12H13.5V7.89c0-.9.25-1.51 1.55-1.51h1.66V3.59A22.25 22.25 0 0 0 14.3 3.5c-2.38 0-4.01 1.45-4.01 4.11v2.27H7.6V13h2.69v8h3.21Z" />
            </svg>
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-bright">
              Live social updates
            </p>
            <p className="mt-0.5 text-sm font-semibold text-on-forest">Scholarly on Facebook</p>
          </div>
        </div>
        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-xs font-semibold text-on-forest transition-colors hover:text-brass-bright"
        >
          Open page <span aria-hidden="true">↗</span>
        </a>
      </div>
      <iframe
        title="Scholarly Impact Consulting Co. Facebook timeline"
        src={pluginUrl}
        className="block w-full border-0"
        style={{ height: frameHeight }}
        loading="lazy"
        scrolling="no"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
