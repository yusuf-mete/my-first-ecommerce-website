import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import DesignIcon from './DesignIcon.jsx';
import { desktopAssets as d } from '../data/assets.js';

export default function Carousel({ children, label }) {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(children.length);
  const update = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
    setSnapCount(api.scrollSnapList().length);
  }, [api]);
  useEffect(() => {
    if (!api) return;
    update();
    api.on('select', update).on('reInit', update);
    return () => {
      api.off('select', update).off('reInit', update);
    };
  }, [api, update]);

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      api?.scrollPrev();
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      api?.scrollNext();
    }
  }

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div ref={viewportRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {children.map((child, index) => (
            <div
              key={index}
              className="min-w-0 basis-full grow-0 shrink-0"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${children.length}`}
              aria-hidden={selected !== index}
              inert={selected !== index ? '' : undefined}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => api?.scrollPrev()}
        aria-label={`${label}: previous slide`}
        className="absolute left-4 top-1/2 flex min-h-12 min-w-12 -translate-y-1/2
          items-center justify-center rounded-sm focus-visible:outline
          focus-visible:outline-2 focus-visible:outline-white md:left-6"
      >
        <DesignIcon src={d.imgChevronLeft} className="rotate-180" />
      </button>
      <button
        type="button"
        onClick={() => api?.scrollNext()}
        aria-label={`${label}: next slide`}
        className="absolute right-4 top-1/2 flex min-h-12 min-w-12 -translate-y-1/2
          items-center justify-center rounded-sm focus-visible:outline
          focus-visible:outline-2 focus-visible:outline-white md:right-6"
      >
        <DesignIcon src={d.imgChevronRight} />
      </button>
      <div className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 gap-px md:flex">
        {Array.from({ length: snapCount }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => api?.scrollTo(index)}
            aria-label={`${label}: go to slide ${index + 1}`}
            aria-pressed={selected === index}
            className="flex h-7 w-16 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              className={`h-2.5 w-full bg-white ${selected === index ? 'opacity-100' : 'opacity-50'}`}
            />
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {selected + 1} of {children.length}
      </p>
    </section>
  );
}
