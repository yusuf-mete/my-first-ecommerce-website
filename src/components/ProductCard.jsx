import { Link } from 'react-router-dom';
import ResponsiveImage from './ResponsiveImage.jsx';
import DesignIcon from './DesignIcon.jsx';
import { desktopAssets as d } from '../data/assets.js';

export default function ProductCard({ product }) {
  return (
    <article className="flex w-full max-w-[348px] flex-col bg-white md:w-[239px]">
      <Link to={product.href} aria-label={`View ${product.title}, look ${product.id.replace('design-', '')}`}
        className="group block h-[427px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <ResponsiveImage src={product.image} mobileSrc={product.mobileImage} alt={product.alt}
          className="h-full w-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-col items-center gap-[10px] px-[25px] pb-[35px] pt-[25px] text-center">
        <h3 className="text-base font-bold leading-6 tracking-[0.1px]">
          <Link to={product.href} className="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{product.title}</Link>
        </h3>
        <p className="text-sm font-bold leading-6 text-muted">{product.category}</p>
        <p className="flex gap-[5px] px-[3px] py-[5px] text-base font-bold leading-6">
          <span className="text-faint"><span className="sr-only">Original price </span>${product.oldPrice.toFixed(2)}</span>
          <span className="text-secondary"><span className="sr-only">Sale price </span>${product.price.toFixed(2)}</span>
        </p>
        <DesignIcon src={d.imgProductColors} />
      </div>
    </article>
  );
}
