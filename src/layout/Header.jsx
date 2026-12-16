import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import Button from '../components/Button.jsx';
import DesignIcon from '../components/DesignIcon.jsx';
import { desktopAssets as d, mobileAssets as m } from '../data/assets.js';

const menuItems = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Shop', mobileLabel: 'Product', to: '/shop', shop: true },
  { label: 'About', to: '/about', desktopOnly: true },
  { label: 'Blog', to: '/blog', desktopOnly: true },
  { label: 'Pricing', to: '/pricing', mobileOnly: true },
  { label: 'Contact', to: '/contact' },
  { label: 'Pages', to: '/team', desktopOnly: true },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setSearchOpen(false);
    setShopOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    function close(event) {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setShopOpen(false);
      }
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="relative z-20 bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3 focus:text-ink"
      >
        Skip to main content
      </a>
      <div className="hidden h-14 items-center justify-between bg-ink px-8 text-sm font-bold leading-6 text-white xl:flex">
        <div className="flex items-center gap-2.5">
          <a href="tel:2255550118" className="flex items-center gap-1 p-2.5">
            <DesignIcon src={d.imgIcnSettingsIcnXs} />
            (225) 555-0118
          </a>
          <a
            href="mailto:michelle.rivera@example.com"
            className="flex items-center gap-1 p-2.5"
          >
            <DesignIcon src={d.imgIcnSettingsIcnXs1} />
            michelle.rivera@example.com
          </a>
        </div>
        <p>Follow Us&nbsp; and get a chance to win 80% off</p>
        <div className="flex items-center gap-2.5">
          <span>Follow Us&nbsp; :</span>
          {[
            ['Instagram', d.imgIcnSettingsIcnXs2, 'https://www.instagram.com/'],
            ['YouTube', d.imgIcnSettingsIcnXs3, 'https://www.youtube.com/'],
            ['Facebook', d.imgIcnSettingsIcnXs4, 'https://www.facebook.com/'],
            ['Twitter', d.imgIcnSettingsIcnXs5, 'https://x.com/'],
          ].map(([label, src, url]) => (
            <a
              key={label}
              href={url}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-8 items-center p-1"
            >
              <DesignIcon src={src} />
            </a>
          ))}
        </div>
      </div>
      <div className="relative flex flex-wrap items-center justify-between gap-y-0 px-8 pt-6 lg:min-h-20 lg:flex-nowrap lg:px-10 lg:py-0">
        <Link
          to="/"
          className="flex h-14 items-center text-2xl font-bold leading-8 lg:w-48 lg:shrink-0"
        >
          Bandage
        </Link>
        <div className="flex items-center gap-6 lg:order-3 lg:gap-0">
          <div className="hidden items-center text-primary xl:flex">
            <Link
              to="/login"
              className="flex items-center gap-1 p-4 text-sm font-bold leading-6"
            >
              <DesignIcon src={d.imgIcnSettingsIcnXs6} />
              Login / Register
            </Link>
          </div>
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            aria-controls="header-search"
            onClick={() => setSearchOpen((value) => !value)}
            className="flex min-h-11 items-center justify-center lg:p-4"
          >
            <span className="lg:hidden">
              <DesignIcon src={m.imgIcnSearchIcnXs} />
            </span>
            <span className="hidden lg:block">
              <DesignIcon src={d.imgIcnSettingsIcnXs7} />
            </span>
          </button>
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="flex min-h-11 items-center gap-1 text-xs text-primary lg:p-4"
          >
            <span className="lg:hidden">
              <DesignIcon src={m.imgIcnShoppingCartIcnXs} />
            </span>
            <span className="hidden lg:block">
              <DesignIcon src={d.imgIcnSettingsIcnXs8} />
            </span>
            <span className="hidden lg:inline">0</span>
          </Link>
          <Link
            to="/favorites"
            aria-label="Favourites"
            className="hidden items-center gap-1 p-4 text-xs text-primary lg:flex"
          >
            <DesignIcon src={d.imgIcnSettingsIcnXs9} />
            <span>0</span>
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex min-h-11 items-center lg:hidden"
          >
            <DesignIcon src={m.imgIcnMenuIcnXs} />
          </button>
        </div>
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={`${menuOpen ? 'flex' : 'hidden'} w-full justify-center pb-24 pt-20 lg:order-2 lg:flex lg:w-auto lg:flex-1 lg:justify-start lg:py-0`}
        >
          <ul className="flex flex-col items-center gap-8 text-3xl leading-normal text-muted lg:flex-row lg:gap-4 lg:text-sm lg:font-bold lg:leading-6">
            {menuItems.map((item) => (
              <li
                key={item.label}
                className={
                  item.desktopOnly
                    ? 'hidden lg:block'
                    : item.mobileOnly
                      ? 'lg:hidden'
                      : 'relative'
                }
              >
                <div className="flex items-center gap-1">
                  <NavLink
                    exact={item.exact}
                    to={item.to}
                    activeClassName="text-ink"
                    className="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {item.mobileLabel ? (
                      <>
                        <span className="lg:hidden">{item.mobileLabel}</span>
                        <span className="hidden lg:inline">{item.label}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </NavLink>
                  {item.shop && (
                    <button
                      type="button"
                      className="hidden min-h-8 items-center lg:flex"
                      aria-label="Show shop collections"
                      aria-expanded={shopOpen}
                      onClick={() => setShopOpen((value) => !value)}
                    >
                      <DesignIcon src={d.imgVector} />
                    </button>
                  )}
                </div>
                {item.shop && shopOpen && (
                  <ul className="absolute left-0 top-full z-30 flex min-w-44 flex-col gap-2 border border-border bg-white p-4 text-sm leading-6 shadow-card">
                    {['Women', 'Men', 'Accessories', 'Kids'].map((label) => (
                      <li key={label}>
                        <Link
                          to={`/shop?collection=${label.toLowerCase()}`}
                          className="block py-1 hover:text-primary"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {searchOpen && (
        <div
          id="header-search"
          className="absolute inset-x-0 top-full z-40 border-y border-border bg-white px-6 py-5 shadow-card"
        >
          <form
            action="/shop"
            method="get"
            className="mx-auto flex max-w-content items-center gap-3"
          >
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              autoFocus
              id="product-search"
              name="filter"
              type="search"
              placeholder="Search the collection"
              className="min-w-0 flex-1 rounded border border-border px-4 py-3 text-sm focus:outline-primary"
            />
            <Button type="submit">Search</Button>
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
              className="p-2"
            >
              <X size={20} />
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
