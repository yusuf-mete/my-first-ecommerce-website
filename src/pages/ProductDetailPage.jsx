import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BrandStrip from '../components/BrandStrip.jsx';
import Button from '../components/Button.jsx';
import DesignIcon from '../components/DesignIcon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductGallery from '../components/ProductGallery.jsx';
import ResponsiveImage from '../components/ResponsiveImage.jsx';
import { shopIcons } from '../data/shop.js';
import {
  colourNames,
  descriptionImage,
  detailIcons,
  getProductDetail,
  relatedProducts,
} from '../data/productDetails.js';

const tabs = ['Description', 'Additional Information', 'Reviews (0)'];
const priceFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

function Description({ product }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <div className="min-w-0 md:flex-1">
        <img
          src={descriptionImage}
          alt="Pink chair and side table in a modern interior"
          loading="lazy"
          className="h-96 w-full rounded-lg object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-6 md:flex-1">
        <h2 className="text-2xl font-bold leading-8">
          the quick fox jumps over
        </h2>
        {[0, 1, 2].map((index) => (
          <p key={index} className="text-sm leading-5 text-muted">
            {product.description}
          </p>
        ))}
      </div>
      <div className="flex min-w-0 flex-col gap-8 md:flex-1">
        {[4, 3].map((count, index) => (
          <div key={index} className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold leading-8">
              the quick fox jumps over
            </h2>
            <ul className="flex flex-col gap-3 text-sm leading-6 text-muted">
              {Array.from({ length: count }, (_, item) => (
                <li key={item} className="flex items-start gap-4">
                  <span aria-hidden="true" className="pt-1">
                    <DesignIcon src={detailIcons.bullet} />
                  </span>
                  the quick fox jumps over the lazy dog
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetail({ product }) {
  const [colour, setColour] = useState(0);
  const [tab, setTab] = useState(0);
  const colourButtons = useRef([]);
  const tabButtons = useRef([]);
  const titleId = `product-title-${product.id}`;

  function changeTab(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft')
      next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      setTab(next);
      tabButtons.current[next]?.focus();
    }
  }

  function changeColour(event, index) {
    if (
      !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)
    )
      return;
    event.preventDefault();
    const step = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
    const next = (index + step + colourNames.length) % colourNames.length;
    setColour(next);
    colourButtons.current[next]?.focus();
  }

  return (
    <>
      <div className="bg-surface px-6 py-6 md:px-8">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-content">
          <ol className="flex flex-wrap items-center gap-4 text-sm font-bold leading-6">
            <li>
              <Link to="/" className="hover:text-primary">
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
            <li>
              <Link to="/shop" className="hover:text-primary">
                Shop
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
              {product.title}
            </li>
          </ol>
        </nav>
      </div>

      <section
        aria-labelledby={titleId}
        className="bg-surface px-6 pb-12 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col gap-8 md:flex-row md:items-start">
          <ProductGallery images={product.images} title={product.title} />
          <div className="flex min-w-0 flex-col gap-6 py-3 md:flex-1 md:px-6">
            <h1 id={titleId} className="text-xl leading-8">
              {product.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-muted">
              <span
                role="img"
                aria-label={`${product.rating} out of 5 stars`}
                className="flex gap-1"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <DesignIcon
                    key={index}
                    src={
                      index < product.rating
                        ? detailIcons.stars[index]
                        : detailIcons.emptyStar
                    }
                  />
                ))}
              </span>
              <span>{product.ratingCount} Ratings</span>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-bold leading-8">
                {priceFormat.format(product.price)}
              </p>
              <p className="text-sm font-bold text-muted">
                Availability :{' '}
                <span className="text-primary">
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </p>
            </div>
            <p className="border-b border-border pb-6 text-sm leading-5 text-muted">
              {product.description}
            </p>
            <fieldset id="product-colours" className="flex flex-col gap-2">
              <legend className="mb-2 text-sm text-muted">
                Colour: {colourNames[colour]}
              </legend>
              <div
                role="radiogroup"
                aria-label="Product colour"
                className="relative flex h-10 w-40 items-center"
              >
                <DesignIcon src={detailIcons.colors} />
                <div className="absolute -left-1 top-0 flex h-10 w-40">
                  {colourNames.map((name, index) => (
                    <button
                      key={name}
                      ref={(element) => {
                        colourButtons.current[index] = element;
                      }}
                      type="button"
                      role="radio"
                      aria-label={name}
                      aria-checked={colour === index}
                      tabIndex={colour === index ? 0 : -1}
                      onClick={() => setColour(index)}
                      onKeyDown={(event) => changeColour(event, index)}
                      className="h-10 w-10 rounded-full aria-checked:ring-2 aria-checked:ring-primary
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    />
                  ))}
                </div>
              </div>
            </fieldset>
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Button
                compact
                aria-controls="product-colours"
                onClick={() => colourButtons.current[colour]?.focus()}
              >
                Select Options
              </Button>
              <Link
                to="/favorites"
                aria-label="View favourites"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white focus-visible:outline focus-visible:outline-primary"
              >
                <DesignIcon src={detailIcons.favorite} />
              </Link>
              <Link
                to="/cart"
                aria-label="View shopping cart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white focus-visible:outline focus-visible:outline-primary"
              >
                <DesignIcon src={detailIcons.cart} />
              </Link>
              <a
                href={product.image}
                target="_blank"
                rel="noreferrer"
                aria-label="Open product photo in a new tab"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white focus-visible:outline focus-visible:outline-primary"
              >
                <DesignIcon src={detailIcons.preview} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Product information" className="px-6 pb-12 md:px-8">
        <div className="mx-auto max-w-content">
          <div
            role="tablist"
            aria-label="Product details"
            className="flex justify-center gap-3 overflow-x-auto border-b border-border md:gap-8"
          >
            {tabs.map((label, index) => (
              <button
                key={label}
                ref={(element) => {
                  tabButtons.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`product-tab-${index}`}
                aria-controls={`product-panel-${index}`}
                aria-selected={tab === index}
                tabIndex={tab === index ? 0 : -1}
                onClick={() => setTab(index)}
                onKeyDown={(event) => changeTab(event, index)}
                className="shrink-0 border-b-2 border-transparent px-2 py-6 text-xs font-bold text-muted
                  aria-selected:border-primary aria-selected:text-ink focus-visible:outline focus-visible:outline-primary md:text-sm"
              >
                {label}
              </button>
            ))}
          </div>
          {tabs.map((label, index) => (
            <div
              role="tabpanel"
              id={`product-panel-${index}`}
              aria-labelledby={`product-tab-${index}`}
              key={label}
              hidden={tab !== index}
              tabIndex={tab === index ? 0 : -1}
              className="py-8 focus-visible:outline focus-visible:outline-primary"
            >
              {index === 0 && <Description product={product} />}
              {index === 1 && (
                <dl className="mx-auto flex max-w-xl flex-col gap-4 text-sm">
                  {[
                    ['Product', product.title],
                    ['Collection', product.category],
                    [
                      'Availability',
                      product.inStock ? 'In Stock' : 'Out of Stock',
                    ],
                    ['Colour', colourNames[colour]],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-6 border-b border-border pb-4"
                    >
                      <dt className="font-bold">{label}</dt>
                      <dd className="text-right text-muted">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {index === 2 && (
                <p className="py-8 text-center text-muted">
                  No written reviews yet.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="related-products-title"
        className="bg-surface px-6 py-12 md:px-8"
      >
        <div className="mx-auto max-w-content">
          <h2
            id="related-products-title"
            className="border-b border-border pb-6 text-2xl font-bold leading-8"
          >
            BESTSELLER PRODUCTS
          </h2>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-12 pt-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                compact
                showColors={false}
                align="left"
              />
            ))}
          </div>
        </div>
      </section>
      <BrandStrip />
    </>
  );
}

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProductDetail(productId);

  if (!product) {
    return (
      <section className="mx-auto flex min-h-96 max-w-content flex-col items-start justify-center gap-6 px-6 py-20">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="text-muted">
          The product you are looking for is unavailable.
        </p>
        <Button to="/shop">Back to shop</Button>
      </section>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}
