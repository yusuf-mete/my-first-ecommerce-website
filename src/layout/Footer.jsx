import { useState } from 'react';
import { Link } from 'react-router-dom';
import DesignIcon from '../components/DesignIcon.jsx';
import { desktopAssets as d } from '../data/assets.js';

const columns = [
  {
    title: 'Company Info',
    links: [
      ['About Us', '/about'],
      ['Carrier', '/about?section=careers'],
      ['We are hiring', '/team'],
      ['Blog', '/blog'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['About Us', '/about'],
      ['Carrier', '/about?section=careers'],
      ['We are hiring', '/team'],
      ['Blog', '/blog'],
    ],
  },
  {
    title: 'Features',
    links: [
      ['Business Marketing', '/about?section=business'],
      ['User Analytic', '/about?section=analytics'],
      ['Live Chat', '/contact'],
      ['Unlimited Support', '/contact'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['IOS & Android', '/about?section=apps'],
      ['Watch a Demo', '/'],
      ['Customers', '/about?section=customers'],
      ['API', '/about?section=api'],
    ],
  },
];

export default function Footer() {
  const [message, setMessage] = useState('');
  function subscribe(event) {
    event.preventDefault();
    setMessage('Newsletter subscriptions are not available yet.');
  }
  return (
    <footer>
      <div className="bg-surface px-6 md:px-8">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-3 py-10 md:h-36 md:flex-row md:items-center md:gap-0 md:border-b md:border-border">
          <Link
            to="/"
            className="flex h-14 items-center text-2xl font-bold leading-8"
          >
            Bandage
          </Link>
          <div className="flex items-center gap-5 md:pr-16">
            {[
              [
                'Facebook',
                d.imgAntDesignFacebookFilled,
                'https://www.facebook.com/',
              ],
              [
                'Instagram',
                d.imgAntDesignInstagramOutlined,
                'https://www.instagram.com/',
              ],
              ['Twitter', d.imgAntDesignTwitterOutlined, 'https://x.com/'],
            ].map(([label, src, url]) => (
              <a
                key={label}
                href={url}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-8 items-center"
              >
                <DesignIcon src={src} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="px-6 md:px-8">
        <div className="mx-auto flex max-w-content flex-col gap-8 py-12 md:flex-row md:flex-wrap xl:flex-nowrap">
          {columns.map((column) => (
            <div
              key={column.title}
              className="flex shrink-0 flex-col gap-5 md:w-36"
            >
              <h2 className="text-base font-bold leading-6">{column.title}</h2>
              <ul className="flex flex-col gap-2.5 text-sm font-bold leading-6 text-muted">
                {column.links.map(([label, to]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex min-w-0 flex-1 flex-col gap-5 md:min-w-72">
            <h2 className="text-base font-bold leading-6">Get In Touch</h2>
            <form
              onSubmit={subscribe}
              className="flex w-full max-w-xs flex-wrap gap-y-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Your email
              </label>
              <div className="flex w-full overflow-hidden rounded border border-border bg-surface">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  autoComplete="email"
                  className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm leading-7 outline-none focus:bg-white"
                />
                <button
                  type="submit"
                  className="shrink-0 border-l border-border bg-primary px-6 py-4 text-sm leading-7 text-white hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs leading-7 text-muted">
                Lore imp sum dolor Amit
              </p>
              {message && (
                <p role="status" className="text-xs leading-5 text-muted">
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
      <div className="bg-surface px-6 md:px-8">
        <p className="mx-auto max-w-content py-6 text-center text-sm font-bold leading-6 text-muted md:text-left">
          Made With Love By Finland All Right Reserved
        </p>
      </div>
    </footer>
  );
}
