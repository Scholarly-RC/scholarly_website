"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Engagement } from "@/content/engagements";

export function EngagementGallery({ engagement }: { engagement: Engagement }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const imageButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedImage = selectedIndex === null ? null : engagement.images[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + engagement.images.length) % engagement.images.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % engagement.images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [engagement.images.length, selectedIndex]);

  const closeLightbox = () => {
    const imageIndex = selectedIndex;
    setSelectedIndex(null);
    if (imageIndex !== null) {
      window.setTimeout(() => imageButtonRefs.current[imageIndex]?.focus(), 0);
    }
  };

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + engagement.images.length) % engagement.images.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % engagement.images.length,
    );
  };

  if (!engagement.images.length) {
    return null;
  }

  return (
    <>
      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass">Engagement</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-medium leading-[1.08] md:text-4xl">
            {engagement.title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-ink-soft">
            {engagement.summary}
          </p>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft/70">
            {engagement.images.length} photos
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-5">
          {engagement.images.map((image, index) => (
            <button
              key={image.src}
              ref={(element) => {
                imageButtonRefs.current[index] = element;
              }}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={
                index === 0
                  ? "group relative col-span-2 aspect-[4/3] overflow-hidden bg-paper-raised text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-4"
                  : "group relative aspect-[3/4] overflow-hidden bg-paper-raised text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-4"
              }
              aria-label={`View photo ${index + 1} of ${engagement.images.length}: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index < 2}
                sizes={
                  index === 0
                    ? "(min-width: 1024px) 56vw, 100vw"
                    : "(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 50vw"
                }
                className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.035]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-10 text-xs font-medium uppercase tracking-[0.12em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                View photo {index + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && selectedIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${engagement.title} image viewer`}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={closeLightbox}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center justify-center">
            <div className="absolute right-0 top-0 z-10 flex items-center gap-3">
              <span className="bg-paper/95 px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-forest shadow-lg">
                {selectedIndex + 1} / {engagement.images.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close image viewer"
                onClick={closeLightbox}
                className="grid size-11 place-items-center border border-paper bg-paper text-forest shadow-lg transition-colors hover:bg-paper-raised hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-bright focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative h-[min(74vh,800px)] w-full max-w-4xl">
              <Image
                key={selectedImage.src}
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-contain"
              />
            </div>
            {engagement.images.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="View previous photo"
                  onClick={showPrevious}
                  className="absolute left-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center border border-paper bg-paper text-forest shadow-lg transition-colors hover:bg-paper-raised hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-bright focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="View next photo"
                  onClick={showNext}
                  className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center border border-paper bg-paper text-forest shadow-lg transition-colors hover:bg-paper-raised hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-bright focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
