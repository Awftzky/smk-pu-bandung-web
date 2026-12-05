"use client";

import Link from "next/link";
import { useState } from "react";
import type { Slide } from "../lib/content";
import { LoadingImage } from "./LoadingImage";

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];
  const hasMultipleSlides = slides.length > 1;

  function moveSlide(offset: number) {
    if (!hasMultipleSlides) return;
    setIndex((value) => (value + offset + slides.length) % slides.length);
  }

  if (!current)
    return (
      <section className="bg-slate-950 text-white">
        <div className="section-shell py-12 sm:py-16">
          <h1 className="text-3xl font-extrabold">SMK PU Negeri Bandung</h1>
          <p className="mt-3 text-slate-300">Slide beranda sedang disiapkan.</p>
        </div>
      </section>
    );
  const { cta, image } = current;
  const currentIndex = slides.indexOf(current);

  return (
    <section
      className="relative overflow-hidden bg-slate-950 text-white"
      aria-roledescription={hasMultipleSlides ? "karusel" : undefined}
      aria-label="Sorotan sekolah"
    >
      <div className="grid grid-cols-1 lg:min-h-[650px] lg:grid-cols-[.88fr_1.12fr]">
        <div className="relative z-10 flex min-w-0 flex-col justify-between px-5 py-10 sm:px-8 lg:px-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:py-20">
          <div>
            <p className="eyebrow text-brand-on-dark">{current.eyebrow}</p>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-extrabold wrap-anywhere tracking-[-.055em] sm:mt-6 sm:text-[clamp(3rem,5.5vw,6.8rem)] sm:leading-[.95]">
              {current.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg">
              {current.description}
            </p>
            {cta && (
              <Link
                href={cta.href}
                className="mt-9 inline-flex min-h-12 items-center gap-5 rounded-sm bg-brand px-6 text-sm font-extrabold text-on-brand transition-colors hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-on-dark"
              >
                {cta.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-slate-400 sm:mt-12 lg:mt-16">
            Teknologi · Rekayasa · Karakter
          </p>
        </div>
        <div className="relative aspect-[4/3] min-h-64 sm:aspect-video lg:aspect-auto lg:min-h-full">
          <LoadingImage
            src={image.url}
            alt={image.alt}
            loading={currentIndex === 0 ? "eager" : undefined}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent" />
          {hasMultipleSlides && (
            <div
              className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-white/30 bg-slate-950/90 px-4 py-2 sm:px-5"
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  moveSlide(event.key === "ArrowLeft" ? -1 : 1);
                }
              }}
            >
              <p role="status" className="sr-only">
                Slide {currentIndex + 1} dari {slides.length}: {current.title}
              </p>
              <div className="flex" role="group" aria-label="Pilih slide">
                {slides.map((slide, slideIndex) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setIndex(slideIndex)}
                    aria-label={`Tampilkan slide ${slideIndex + 1}: ${slide.title}`}
                    aria-current={
                      currentIndex === slideIndex ? "true" : undefined
                    }
                    className="grid h-11 min-w-9 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-brand-on-dark"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 ${currentIndex === slideIndex ? "w-7 bg-brand" : "w-4 bg-white/65"}`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => moveSlide(-1)}
                  className="grid size-11 place-items-center border border-white/40 hover:bg-white hover:text-slate-950"
                  aria-label="Slide sebelumnya"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => moveSlide(1)}
                  className="grid size-11 place-items-center border border-white/40 hover:bg-white hover:text-slate-950"
                  aria-label="Slide berikutnya"
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
