'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BANNERS, BANNER_AUTOPLAY_MS } from '@/lib/banners';
import { cn } from '@/lib/utils';

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setCurrent((p) => (p + 1) % BANNERS.length);
    }, BANNER_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () => setCurrent((p) => (p - 1 + BANNERS.length) % BANNERS.length);
  const next = () => setCurrent((p) => (p + 1) % BANNERS.length);

  return (
    <section className="container-app">
      <div
        className="group relative aspect-[20/7] w-full rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {BANNERS.map((b, idx) => {
          const active = idx === current;
          return (
            <Link
              key={b.id}
              href={b.ctaLink || '/rent'}
              className={cn(
                'absolute inset-0 block transition-opacity duration-700',
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              )}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
            >
              <Image
                src={b.image}
                alt={b.title ?? 'Promotional Banner'}
                fill
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-contain bg-white"
                loading={idx === 0 ? 'eager' : 'lazy'}
                priority={idx === 0}
              />
            </Link>
          );
        })}

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm">
          {BANNERS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}: ${b.title ?? b.id}`}
              className={cn(
                'h-1.5 sm:h-2 rounded-full transition-all',
                idx === current ? 'w-5 sm:w-6 bg-white' : 'w-1.5 sm:w-2 bg-white/60 hover:bg-white/80'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
