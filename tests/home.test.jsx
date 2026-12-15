import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { desktopAssets, mobileAssets } from '../src/data/assets.js';
import { featuredProducts, featuredPosts, routeTasks } from '../src/data/home.js';
import { existsSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';

function renderRoute(route) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>);
}

describe('T02 home page and navigation contract', () => {
  it('renders one shared header, main and footer with both carousels', () => {
    const html = renderRoute('/');
    expect((html.match(/<header\b/g) || []).length).toBe(1);
    expect((html.match(/<main\b/g) || []).length).toBe(1);
    expect((html.match(/<footer\b/g) || []).length).toBe(1);
    expect((html.match(/aria-roledescription="carousel"/g) || []).length).toBe(2);
    expect(html).toContain('EDITOR’S PICK');
    expect(html).toContain('BESTSELLER PRODUCTS');
    expect(html).toContain('Featured Posts');
  });
  it('keeps future task routes navigable without claiming their implementation', () => {
    for (const route of ['/shop', '/about', '/contact', '/team', '/login', '/cart']) {
      expect(renderRoute(route)).toContain('This page will be implemented in the corresponding Kanban task.');
    }
    expect(renderRoute(featuredProducts[0].href)).toContain('T04 / T16');
    expect(renderRoute('/unknown-route')).toContain('Page not found');
  });
  it('ships every Figma asset as a non-empty local file', () => {
    const references = [...Object.values(desktopAssets), ...Object.values(mobileAssets)];
    for (const reference of references) {
      expect(reference).toMatch(/^\/assets\/figma\//);
      const file = path.resolve('public', reference.slice(1));
      expect(existsSync(file), reference).toBe(true);
      expect(statSync(file).size, reference).toBeGreaterThan(0);
      if (file.endsWith('.svg')) expect(readFileSync(file, 'utf8')).toContain('<svg');
      else if (file.endsWith('.jpg')) expect(readFileSync(file).subarray(0, 3).toString('hex')).toBe('ffd8ff');
      else expect(readFileSync(file).subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    }
  });
  it('keeps the selected design data complete and identifiable as fixtures', () => {
    expect(featuredProducts).toHaveLength(8);
    expect(new Set(featuredProducts.map(product => product.id)).size).toBe(8);
    expect(featuredPosts).toHaveLength(3);
    expect(featuredProducts.every(product => product.id.startsWith('design-'))).toBe(true);
    expect(routeTasks[0].path).toContain(':productId');
  });
});
