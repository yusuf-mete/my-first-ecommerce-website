import ResponsiveImage from './ResponsiveImage.jsx';
import { shopBrands } from '../data/shop.js';

export default function BrandStrip() {
  return (
    <section
      aria-label="Featured brands"
      className="bg-surface px-6 py-12 md:px-8"
    >
      <div className="mx-auto flex max-w-content flex-col items-center justify-center gap-16 md:flex-row md:flex-wrap md:gap-8">
        {shopBrands.map((brand) => (
          <div
            key={brand.name}
            className="flex w-full items-center justify-center md:w-36"
          >
            <ResponsiveImage
              src={brand.image}
              mobileSrc={brand.mobileImage}
              alt={brand.name}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
