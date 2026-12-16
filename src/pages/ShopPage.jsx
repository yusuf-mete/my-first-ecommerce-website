import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import DesignIcon from '../components/DesignIcon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ResponsiveImage from '../components/ResponsiveImage.jsx';
import {
  shopBrands,
  shopCategories,
  shopIcons,
  shopProducts,
} from '../data/shop.js';

export default function ShopPage() {
  const [view, setView] = useState('grid');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [sort, setSort] = useState('popular');
  const products = [...shopProducts];

  if (sort === 'price-low') products.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') products.sort((a, b) => b.price - a.price);

  function applySort(event) {
    event.preventDefault();
    setSort(selectedSort);
  }

  return (
    <>
      <section
        aria-labelledby="shop-title"
        className="bg-surface px-6 py-8 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-8 md:flex-row md:justify-between">
          <h1 id="shop-title" className="text-2xl font-bold leading-8">
            Shop
          </h1>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-4 text-sm font-bold leading-6">
              <li>
                <Link
                  to="/"
                  className="hover:text-primary focus-visible:outline focus-visible:outline-primary"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ResponsiveImage
                  src={shopIcons.breadcrumb}
                  mobileSrc={shopIcons.mobileBreadcrumb}
                  alt=""
                />
              </li>
              <li aria-current="page" className="text-muted">
                Shop
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section
        aria-label="Clothing collections"
        className="bg-surface px-6 pb-12 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-4 md:flex-row md:items-stretch">
          {shopCategories.map((category) => (
            <Link
              key={category.id}
              to="/shop"
              aria-label={`Shop clothing: ${category.alt}`}
              className="group relative flex h-72 w-full max-w-xs flex-col items-center justify-center gap-3
                overflow-hidden text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary
                md:h-56 md:min-w-0 md:max-w-none md:flex-1"
            >
              <img
                src={category.image}
                alt={category.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40 motion-reduce:transition-none"
              />
              <span className="relative text-base font-bold">CLOTHS</span>
              <span className="relative text-sm">5 Items</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-label="Product display options"
        className="px-6 py-6 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 md:flex-row md:flex-wrap md:justify-between">
          <p role="status" className="text-sm font-bold text-muted">
            Showing all {products.length} results
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-muted">Views:</span>
            {['grid', 'list'].map((option) => (
              <button
                key={option}
                type="button"
                aria-label={`${option === 'grid' ? 'Grid' : 'List'} view`}
                aria-pressed={view === option}
                onClick={() => setView(option)}
                className="flex h-12 w-12 items-center justify-center rounded border border-border
                  aria-pressed:border-ink aria-pressed:bg-surface focus-visible:outline focus-visible:outline-primary"
              >
                <DesignIcon src={shopIcons[option]} />
              </button>
            ))}
          </div>
          <form onSubmit={applySort} className="flex items-center gap-4">
            <div className="relative">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={selectedSort}
                onChange={(event) => setSelectedSort(event.target.value)}
                className="h-12 w-40 appearance-none rounded border border-border bg-surface pl-4 pr-12
                  text-sm text-muted focus:outline-primary"
              >
                <option value="popular">Popularity</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 rotate-90"
              >
                <DesignIcon src={shopIcons.sort} />
              </span>
            </div>
            <Button type="submit" compact>
              Filter
            </Button>
          </form>
        </div>
      </section>

      <section aria-label="Shop products" className="px-6 py-16 md:px-8">
        <div
          className={`mx-auto max-w-content ${view === 'list' ? 'flex flex-col gap-8' : 'flex flex-wrap justify-center gap-x-8 gap-y-12'}`}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              compact
              list={view === 'list'}
            />
          ))}
        </div>
        <nav aria-label="Product pages" className="mt-12 flex justify-center">
          <div className="flex overflow-hidden rounded border border-border text-sm font-bold shadow-card">
            <button
              type="button"
              disabled
              className="bg-surface px-5 py-5 text-faint disabled:cursor-not-allowed"
            >
              First
            </button>
            <span
              aria-current="page"
              aria-label="Page 1"
              className="border-x border-border bg-primary px-5 py-5 text-white"
            >
              1
            </span>
            <button
              type="button"
              disabled
              className="bg-surface px-5 py-5 text-faint disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </nav>
      </section>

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
    </>
  );
}
