import { featuredProducts } from './home.js';
import { shopProducts } from './shop.js';
import { desktopAssets as d } from './assets.js';

const assets = '/assets/product';

export const detailCopy =
  'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.';

const relatedImages = [1, 2, 3, 4, 5, 6, 1, 2];
const relatedDescriptions = [
  'Gold cutlery on a pink plate',
  'Black bowl and glassware',
  'White plates and cutlery',
  'Stacked ceramic bowls',
  'Green plate and glassware',
  'Wooden chair',
  'Gold cutlery on a pink plate',
  'Black bowl and glassware',
];

export const relatedProducts = relatedImages.map((image, index) => ({
  id: `homeware-${index + 1}`,
  title: 'Graphic Design',
  category: 'English Department',
  image: `${assets}/related-${image}.jpg`,
  alt: relatedDescriptions[index],
  oldPrice: 16.48,
  price: 6.48,
  href: `/shop/home/homeware/0/graphic-design/homeware-${index + 1}`,
}));

export const sampleProduct = {
  id: 'floating-phone',
  title: 'Floating Phone',
  category: 'Home collection',
  image: `${assets}/gallery-yellow.jpg`,
  alt: 'Yellow armchair with a patterned cushion',
  price: 1139.33,
  rating: 4,
  ratingCount: 10,
  images: [
    {
      src: `${assets}/gallery-yellow.jpg`,
      alt: 'Yellow armchair with a patterned cushion',
      fit: 'cover',
    },
    {
      src: `${assets}/gallery-chair.jpg`,
      alt: 'Grey upholstered chair with wooden legs',
      fit: 'cover',
    },
  ],
  href: '/shop/home/furniture/0/floating-phone/floating-phone',
};

const vitaProduct = {
  id: 'design-vita',
  title: 'Vita Classic Product',
  category: 'Summer collection',
  image: d.imgShopHero2PngPicture1,
  alt: 'Man wearing a white sweater',
  price: 16.48,
};

const products = [
  ...featuredProducts,
  ...shopProducts,
  ...relatedProducts,
  sampleProduct,
  vitaProduct,
];

export function getProductDetail(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return null;
  return {
    description: detailCopy,
    inStock: true,
    rating: 0,
    ratingCount: 0,
    images: [
      { src: product.image, mobileSrc: product.mobileImage, alt: product.alt },
    ],
    ...product,
  };
}

export const detailIcons = {
  previous: `${assets}/previous.svg`,
  next: d.imgChevronRight,
  stars: [1, 2, 3, 4].map((index) => `${assets}/star-${index}.svg`),
  emptyStar: `${assets}/star-5.svg`,
  colors: `${assets}/colors.svg`,
  favorite: `${assets}/favorite.svg`,
  cart: `${assets}/cart.svg`,
  preview: `${assets}/preview.svg`,
  bullet: `${assets}/bullet.svg`,
};

export const colourNames = ['Blue', 'Green', 'Orange', 'Navy'];
export const descriptionImage = `${assets}/description.jpg`;
