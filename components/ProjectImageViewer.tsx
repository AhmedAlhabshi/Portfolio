"use client";

/* Native images preserve arbitrary screenshot proportions and full-resolution lightbox viewing. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

interface ProjectImageViewerProps {
  images: string[];
  projectName: string;
  variant: "cover" | "gallery";
}

export default function ProjectImageViewer({ images: rawImages, projectName, variant }: ProjectImageViewerProps) {
  // Defensive: drop empty/invalid paths so we never render broken image controls.
  const images = rawImages.filter((src) => typeof src === "string" && src.trim().length > 0);
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (images.length > 1 && event.key === "ArrowLeft") {
        setActiveIndex((current) => current === null ? 0 : (current - 1 + images.length) % images.length);
      }
      if (images.length > 1 && event.key === "ArrowRight") {
        setActiveIndex((current) => current === null ? 0 : (current + 1) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, isOpen]);

  useEffect(() => {
    touchStartX.current = null;
    document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [pathname]);

  // Nothing valid to show — render no cover, gallery, arrows, lightbox trigger, or controls.
  if (images.length === 0) return null;

  const showPrevious = () => {
    setActiveIndex((current) => current === null ? 0 : (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((current) => current === null ? 0 : (current + 1) % images.length);
  };

  const showPreviousSlide = () => {
    setSlideIndex((current) => (current - 1 + images.length) % images.length);
  };

  const showNextSlide = () => {
    setSlideIndex((current) => (current + 1) % images.length);
  };

  const lightbox = isOpen && activeIndex !== null ? (
    <div
      className="fixed inset-0 z-[100] overflow-auto bg-black/95 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} image viewer`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setActiveIndex(null);
      }}
    >
      <div className="sticky top-0 z-10 mx-auto mb-4 flex max-w-content items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface/85 px-4 py-3 shadow-2xl backdrop-blur-xl">
        <p className="font-mono text-xs text-white/55">{activeIndex + 1} / {images.length}</p>
        <p className="hidden truncate text-sm text-white/45 sm:block">{projectName}</p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setActiveIndex(null)}
          className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xl text-white transition-colors hover:bg-white/15"
          aria-label="Close image viewer"
        >
          ×
        </button>
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-7rem)] w-fit min-w-0 items-center justify-center px-11 sm:px-16">
        {images.length > 1 && (
          <button
            type="button"
            onClick={showPrevious}
            className="fixed left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface/80 text-xl text-white/80 backdrop-blur transition-colors hover:bg-white/15 sm:left-6"
            aria-label="View previous image"
          >
            ←
          </button>
        )}

        <img
          src={images[activeIndex]}
          alt={`${projectName} full-size ${variant === "cover" ? "project cover" : `product screenshot ${activeIndex + 1}`}`}
          className="h-auto max-h-none w-auto max-w-[min(92vw,1600px)] rounded-lg object-contain shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={showNext}
            className="fixed right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface/80 text-xl text-white/80 backdrop-blur transition-colors hover:bg-white/15 sm:right-6"
            aria-label="View next image"
          >
            →
          </button>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      {variant === "cover" ? (
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="group relative block w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#03050b] p-2 text-left shadow-[0_35px_100px_rgba(0,0,0,0.45)] transition-colors hover:border-accent/30 sm:rounded-[2rem] sm:p-3"
          aria-label={`View full image of ${projectName} project cover`}
        >
          <img
            src={images[0]}
            alt={`${projectName} project cover`}
            className="h-auto w-full rounded-[1.1rem] object-contain transition duration-500 group-hover:brightness-110 sm:rounded-[1.55rem]"
          />
          <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/80 px-3 py-2 text-xs font-medium text-white/75 opacity-90 shadow-lg backdrop-blur-md transition-all group-hover:bg-accent group-hover:text-surface sm:bottom-7 sm:right-7">
            <span aria-hidden>⌕</span> View full image
          </span>
        </button>
      ) : (
        <div
          className="group/showcase relative outline-none"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${projectName} product gallery`}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              showPreviousSlide();
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              showNextSlide();
            }
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null || images.length < 2) return;
            const distance = event.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(distance) > 45) {
              if (distance > 0) showPreviousSlide();
              else showNextSlide();
            }
            touchStartX.current = null;
          }}
        >
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/[0.1] bg-[#03050b] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:rounded-[2rem] sm:p-3">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
            <button
              type="button"
              onClick={() => setActiveIndex(slideIndex)}
              className="group/image relative block aspect-[4/3] w-full overflow-hidden rounded-[1.15rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.045),transparent_68%)] sm:aspect-[16/10] sm:rounded-[1.5rem]"
              aria-label={`View full image of ${projectName} product screenshot ${slideIndex + 1}`}
            >
              <img
                key={images[slideIndex]}
                src={images[slideIndex]}
                alt={`${projectName} product screenshot ${slideIndex + 1}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain p-2 transition duration-500 group-hover/image:brightness-110 sm:p-5"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/80 px-3 py-2 text-[11px] font-medium text-white/70 opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover/image:opacity-100 group-focus-visible/image:opacity-100" aria-hidden>⌕ <span className="hidden sm:inline">View full image</span></span>
            </button>

            <div className="flex items-center justify-between gap-5 border-t border-white/[0.08] px-3 pb-2 pt-4 sm:px-5 sm:pb-3 sm:pt-5">
              <p className="font-mono text-sm tracking-[0.12em] text-white/75" aria-live="polite">
                <span className="text-accent">{String(slideIndex + 1).padStart(2, "0")}</span>
                <span className="mx-2 text-white/20">/</span>
                <span className="text-white/35">{String(images.length).padStart(2, "0")}</span>
              </p>

              {images.length > 1 && (
                <div className="flex flex-1 justify-end gap-1.5" aria-label="Choose gallery image">
                  {images.map((src, index) => (
                    <button
                      key={`${src}-${index}`}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      className={`h-1 rounded-full transition-all duration-300 ${index === slideIndex ? "w-9 bg-accent" : "w-4 bg-white/15 hover:bg-white/30"}`}
                      aria-label={`Show image ${index + 1} of ${images.length}`}
                      aria-current={index === slideIndex ? "true" : undefined}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPreviousSlide}
                className="absolute -left-2 top-[45%] flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface/90 text-lg text-white/75 shadow-xl backdrop-blur-md transition-all hover:border-accent/30 hover:bg-accent hover:text-surface sm:-left-6 sm:size-14"
                aria-label="Show previous gallery image"
              >
                ←
              </button>
              <button
                type="button"
                onClick={showNextSlide}
                className="absolute -right-2 top-[45%] flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-surface/90 text-lg text-white/75 shadow-xl backdrop-blur-md transition-all hover:border-accent/30 hover:bg-accent hover:text-surface sm:-right-6 sm:size-14"
                aria-label="Show next gallery image"
              >
                →
              </button>
            </>
          )}
        </div>
      )}

      {typeof document !== "undefined" && lightbox ? createPortal(lightbox, document.body) : null}
    </>
  );
}
