import { useState } from 'react';
import DesignIcon from './DesignIcon.jsx';
import ResponsiveImage from './ResponsiveImage.jsx';
import { detailIcons } from '../data/productDetails.js';

export default function ProductGallery({ images, title }) {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  const canChange = images.length > 1;

  function changeImage(step) {
    setSelected((current) => (current + step + images.length) % images.length);
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget || !canChange) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changeImage(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-5 md:flex-1">
      <section
        aria-label={`${title} gallery`}
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative h-72 overflow-hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:h-gallery"
      >
        <ResponsiveImage
          src={image.src}
          mobileSrc={image.mobileSrc}
          alt={image.alt}
          eager
          className={`h-full w-full ${image.fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
        <button
          type="button"
          aria-label="Previous product image"
          disabled={!canChange}
          onClick={() => changeImage(-1)}
          className="absolute left-4 top-1/2 flex h-14 w-10 -translate-y-1/2 items-center justify-center
            focus-visible:outline focus-visible:outline-white disabled:hidden"
        >
          <DesignIcon src={detailIcons.previous} className="rotate-180" />
        </button>
        <button
          type="button"
          aria-label="Next product image"
          disabled={!canChange}
          onClick={() => changeImage(1)}
          className="absolute right-4 top-1/2 flex h-14 w-10 -translate-y-1/2 items-center justify-center
            focus-visible:outline focus-visible:outline-white disabled:hidden"
        >
          <DesignIcon src={detailIcons.next} />
        </button>
      </section>
      <div className="flex flex-wrap gap-4" aria-label="Product thumbnails">
        {images.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Show product image ${index + 1}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="h-20 w-24 overflow-hidden rounded opacity-50 aria-pressed:opacity-100
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ResponsiveImage
              src={item.src}
              mobileSrc={item.mobileSrc}
              alt=""
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Image {selected + 1} of {images.length}
      </p>
    </div>
  );
}
