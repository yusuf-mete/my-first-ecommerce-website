import { Link } from 'react-router-dom';
import ResponsiveImage from './ResponsiveImage.jsx';
import { desktopAssets as d } from '../data/assets.js';

export default function ProductCard({
  product,
  compact = false,
  list = false,
  showColors = true,
  align = 'center',
}) {
  return (
    <article
      className={
        list
          ? 'flex w-full items-center bg-white'
          : 'flex w-full max-w-card flex-col bg-white md:w-56 lg:w-60'
      }
    >
      <Link
        to={product.href}
        aria-label={`View ${product.title}: ${product.alt}`}
        className={`group block shrink-0 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary
          ${list ? 'h-48 w-32 md:h-post md:w-56' : compact ? 'h-product md:h-post' : 'h-product'}`}
      >
        <ResponsiveImage
          src={product.image}
          mobileSrc={product.mobileImage}
          alt={product.alt}
          className="h-full w-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
        />
      </Link>
      <div
        className={`flex min-w-0 flex-col gap-2.5 pb-8 pt-6
          ${align === 'left' ? 'items-start text-left' : 'items-center text-center'}
          ${list ? 'flex-1 px-4' : 'px-6'}`}
      >
        <h3 className="text-base font-bold leading-6">
          <Link
            to={product.href}
            className="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {product.title}
          </Link>
        </h3>
        <p className="text-sm font-bold leading-6 text-muted">
          {product.category}
        </p>
        <p className="flex gap-1 px-1 py-1 text-base font-bold leading-6">
          <span className="text-faint">
            <span className="sr-only">Original price </span>$
            {product.oldPrice.toFixed(2)}
          </span>
          <span className="text-secondary">
            <span className="sr-only">Sale price </span>$
            {product.price.toFixed(2)}
          </span>
        </p>
        {showColors && (
          <ResponsiveImage
            src={product.colorsImage || d.imgProductColors}
            mobileSrc={product.mobileColorsImage}
            alt=""
          />
        )}
      </div>
    </article>
  );
}
