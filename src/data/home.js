import { desktopAssets as d, mobileAssets as m } from './assets.js';

export const heroSlides = [
  { id: 'new-collection', season: 'SUMMER 2020', title: 'NEW COLLECTION', image: d.imgCarouselItem,
    description: 'We know how large objects will act, but things on a small scale.' },
  { id: 'summer-edit', season: 'SUMMER 2020', title: 'SUMMER EDIT', image: d.imgCarouselItem,
    description: 'Discover the collection. Find a new everyday favourite.' },
];

export const editorCategories = [
  { id: 'men', title: 'MEN', image: d.imgMediaBgCover, overlay: d.imgFilter, href: '/shop?collection=men', alt: 'Man in a beige jacket and black hat' },
  { id: 'women', title: 'WOMEN', image: d.imgMediaBgCover1, overlay: d.imgFilter1, href: '/shop?collection=women', alt: 'Woman in a light blue shirt' },
  { id: 'accessories', title: 'ACCESSORIES', image: d.imgMediaBgCover2, overlay: d.imgFilter2, href: '/shop?collection=accessories', alt: 'Neutral coloured accessories collection' },
  { id: 'kids', title: 'KIDS', image: d.imgMediaBgCover3, overlay: d.imgFilter3, href: '/shop?collection=kids', alt: 'Child in a mustard coloured sweatshirt' },
];

const desktopProductImages = [d.imgFixedHeight, d.imgFixedHeight1, d.imgFixedHeight2, d.imgFixedHeight3,
  d.imgFixedHeight4, d.imgFixedHeight5, d.imgFixedHeight6, d.imgFixedHeight7];
// The mobile Figma frame deliberately uses different imagery in its second row.
const mobileProductImages = [m.imgFixedHeight, m.imgFixedHeight1, m.imgFixedHeight2, m.imgFixedHeight3,
  m.imgFilter2, m.imgFixedHeight4, m.imgFixedHeight4, m.imgFilter];

export const featuredProducts = desktopProductImages.map((image, index) => ({
  id: `design-${index + 1}`, title: 'Graphic Design', category: 'English Department',
  image, mobileImage: mobileProductImages[index], oldPrice: 16.48, price: 6.48,
  alt: `Figma collection look ${index + 1}`, href: `/shop/design/featured/0/graphic-design/design-${index + 1}`,
}));

export const featuredPosts = [d.imgFixedHeight8, d.imgFixedHeight9, d.imgFixedHeight10].map((image, index) => ({
  id: index + 1, image, mobileImage: [m.imgFixedHeight5, m.imgFixedHeight6, m.imgFixedHeight7][index],
  title: "Loudest à la Madison #1 (L'integral)",
  description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
  date: '22 April 2021', comments: 10,
  alt: ['Colourful houses along a sunny street', 'A pink convertible on a city street', 'A stack of colourful umbrellas'][index],
}));

export const routeTasks = [
  { path: '/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId', title: 'Product details', task: 'T04 / T16' },
  { path: '/shop', title: 'Shop', task: 'T03' },
  { path: '/contact', title: 'Contact', task: 'T05' },
  { path: '/team', title: 'Team', task: 'T06' },
  { path: '/about', title: 'About us', task: 'T07' },
  { path: '/signup', title: 'Create an account', task: 'T08' },
  { path: '/login', title: 'Login', task: 'T10' },
  { path: '/cart', title: 'Shopping cart', task: 'T18' },
  { path: '/orders', title: 'Previous orders', task: 'T23' },
];
