import { desktopAssets as d, mobileAssets as m } from './assets.js';

const assets = '/assets/shop';

export const shopCategories = [
  {
    id: 'black',
    image: `${assets}/category-1.jpg`,
    alt: 'Woman wearing a black outfit',
  },
  { id: 'blue', image: d.imgCarouselItem, alt: 'Woman wearing a blue top' },
  {
    id: 'white',
    image: `${assets}/category-3.jpg`,
    alt: 'Couple wearing light outfits',
  },
  {
    id: 'pink',
    image: `${assets}/category-4.jpg`,
    alt: 'Women wearing pink outfits',
  },
  {
    id: 'colourful',
    image: `${assets}/category-5.jpg`,
    alt: 'Colourful clothing collection',
  },
];

const productImages = [
  d.imgFilter,
  d.imgFilter1,
  m.imgFixedHeight4,
  d.imgFilter3,
  ...Array.from(
    { length: 8 },
    (_, index) => `${assets}/product-${index + 5}.jpg`,
  ),
];

const productDescriptions = [
  'Beige jacket with a black cap',
  'Grey knitted sweater',
  'Yellow cropped jacket',
  'Yellow patterned shirt',
  'Light grey hooded jacket',
  'Yellow and black layered outfit',
  'White patterned shirt',
  'Pink long-sleeved top',
  'Green and black jacket',
  'Black jacket with a pink top',
  'Navy patterned shirt',
  'Brown jacket and patterned skirt',
];

export const shopProducts = productImages.map((image, index) => ({
  id: `shop-${index + 1}`,
  title: 'Graphic Design',
  category: 'English Department',
  image,
  alt: productDescriptions[index],
  oldPrice: 16.48,
  price: 6.48,
  colorsImage: `${assets}/product-colors.svg`,
  mobileColorsImage: d.imgProductColors,
  href: `/shop/design/featured/0/graphic-design/shop-${index + 1}`,
}));

export const shopIcons = {
  breadcrumb: `${assets}/breadcrumb.svg`,
  mobileBreadcrumb: `${assets}/breadcrumb-mobile.svg`,
  grid: `${assets}/view-grid.svg`,
  list: `${assets}/view-list.svg`,
  sort: `${assets}/sort-arrow.svg`,
};

export const shopBrands = [
  'Hooli',
  'Lyft',
  'Pied Piper',
  'Stripe',
  'AWS',
  'Reddit',
].map((name, index) => ({
  name,
  image: `${assets}/brand-${index + 1}.svg`,
  mobileImage: `${assets}/brand-${index + 1}-mobile.svg`,
}));
