import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Carousel from '../components/Carousel.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ResponsiveImage from '../components/ResponsiveImage.jsx';
import DesignIcon from '../components/DesignIcon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { desktopAssets as d } from '../data/assets.js';
import {
  editorCategories,
  featuredProducts,
  featuredPosts,
  heroSlides,
} from '../data/home.js';

function EditorCard({ category, className = '' }) {
  return (
    <Link
      to={category.href}
      className={`group relative block overflow-hidden bg-white
      focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <img
        src={category.image}
        alt={category.alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ink/10"
      >
        <img
          src={category.overlay}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </span>
      <span
        className="absolute bottom-6 left-8 bg-white px-6 py-3 text-base font-bold
        transition-colors group-hover:bg-ink group-hover:text-white motion-reduce:transition-none"
      >
        {category.title}
      </span>
    </Link>
  );
}

function PostCard({ post }) {
  return (
    <article className="flex w-full min-w-0 max-w-card flex-col bg-white shadow-card md:w-80 lg:flex-1">
      <div className="relative h-post overflow-hidden">
        <ResponsiveImage
          src={post.image}
          mobileSrc={post.mobileImage}
          alt={post.alt}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-5 top-5 rounded bg-danger px-3 text-sm font-bold leading-6 text-white">
          NEW
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 px-6 pb-8 pt-6">
        <p className="flex gap-4 text-xs text-muted">
          <span className="text-accent">Google</span>
          <span>Trending</span>
          <span>New</span>
        </p>
        <h3 className="max-w-64 text-xl leading-8">{post.title}</h3>
        <p className="max-w-72 text-sm leading-5 text-muted">
          {post.description}
        </p>
        <div className="flex w-full items-center justify-between gap-2 py-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <DesignIcon src={d.imgIconCoolIcon1} />
            <time dateTime="2021-04-22">{post.date}</time>
          </span>
          <span className="flex items-center gap-1">
            <DesignIcon src={d.imgIconAntDesignAreaChartOutlined} />
            {post.comments} comments
          </span>
        </div>
        <Link
          to="/blog"
          className="flex items-center gap-2 text-sm font-bold text-muted hover:text-primary
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          Learn More
          <DesignIcon src={d.imgIconArrowNext} />
        </Link>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <Carousel label="New collection">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className="relative flex min-h-hero items-center overflow-hidden bg-hero"
          >
            <img
              src={slide.image}
              alt="Model in a blue top and white skirt holding a patterned bag"
              loading={index === 0 ? 'eager' : 'lazy'}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="relative mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 py-40
              text-center text-white md:items-start md:px-8 md:py-48 md:text-left"
            >
              <p className="text-base font-bold">{slide.season}</p>
              <h1 className="max-w-xs text-4xl font-bold leading-tight md:max-w-none md:text-6xl">
                {slide.title}
              </h1>
              <p className="max-w-xs text-xl leading-8 text-surface md:max-w-sm">
                {slide.description}
              </p>
              <Button to="/shop" variant="success" large>
                SHOP NOW
              </Button>
            </div>
          </div>
        ))}
      </Carousel>

      <section
        aria-labelledby="editors-title"
        className="bg-surface px-6 py-20 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-12">
          <SectionHeading
            id="editors-title"
            title="EDITOR’S PICK"
            description="Problems trying to resolve the conflict between"
          />
          <div className="flex w-full max-w-xs flex-col gap-8 md:max-w-none md:flex-row">
            <EditorCard
              category={editorCategories[0]}
              className="h-editor md:min-w-0 md:flex-2"
            />
            <EditorCard
              category={editorCategories[1]}
              className="h-editor md:min-w-0 md:flex-1"
            />
            <div className="flex min-w-0 flex-col gap-4 md:flex-1">
              <EditorCard category={editorCategories[2]} className="h-60" />
              <EditorCard category={editorCategories[3]} className="h-60" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="bestsellers"
        aria-labelledby="bestsellers-title"
        className="px-6 py-20 md:px-8"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-12 md:gap-20">
          <SectionHeading
            id="bestsellers-title"
            eyebrow="Featured Products"
            title="BESTSELLER PRODUCTS"
            description="Problems trying to resolve the conflict between"
          />
          <div className="flex w-full flex-wrap justify-center gap-8 md:gap-y-20">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Carousel label="Vita classic">
        {['Vita Classic Product', 'Vita Summer Collection'].map((title) => (
          <div
            key={title}
            className="overflow-hidden bg-secondary px-6 pt-32 text-white md:px-8 md:pt-20"
          >
            <div className="mx-auto flex max-w-content flex-col items-center gap-8 md:flex-row">
              <div
                className="flex min-w-0 flex-col items-center gap-8 py-12 text-center
                md:flex-1 md:items-start md:py-20 md:text-left"
              >
                <p className="text-xl leading-8">SUMMER 2020</p>
                <h2 className="max-w-xs text-4xl font-bold leading-tight md:max-w-lg md:text-6xl">
                  {title}
                </h2>
                <p className="max-w-xs text-xl leading-8 md:text-sm md:leading-5">
                  We know how large objects will act, but things on a small
                  scale.
                </p>
                <div className="flex flex-col items-center gap-5 md:flex-row md:gap-8">
                  <p className="text-2xl font-bold">$16.48</p>
                  <Button
                    to="/shop/design/featured/0/vita-classic/design-vita"
                    variant="success"
                  >
                    ADD TO CART
                  </Button>
                </div>
              </div>
              <div className="flex w-full justify-center self-end md:min-w-0 md:flex-1">
                <img
                  src={d.imgShopHero2PngPicture1}
                  alt="Man wearing a white sweater"
                  loading="lazy"
                  className="h-auto w-full max-w-md"
                />
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      <section
        aria-labelledby="neural-title"
        className="overflow-hidden bg-white"
      >
        <div className="mx-auto flex max-w-page flex-col items-center gap-8 pt-28 md:flex-row md:pt-0">
          <div className="order-last flex w-full justify-center overflow-hidden md:order-first md:w-1/2">
            <img
              src={d.imgAsianWomanManWithWinterClothes1}
              alt="Couple smiling in winter clothes"
              loading="lazy"
              className="h-96 w-full object-cover md:h-campaign"
            />
          </div>
          <div
            className="flex flex-col items-center gap-8 px-6 text-center
            md:min-w-0 md:flex-1 md:items-start md:px-8 md:py-16 md:text-left"
          >
            <p className="text-base font-bold text-faint">SUMMER 2020</p>
            <h2
              id="neural-title"
              className="max-w-xs text-4xl font-bold leading-tight md:max-w-md"
            >
              Part of the Neural Universe
            </h2>
            <p className="max-w-xs text-xl leading-8 text-muted md:max-w-sm">
              We know how large objects will act, but things on a small scale.
            </p>
            <div className="flex flex-col gap-6 md:flex-row md:gap-3">
              <Button
                to="/shop"
                className="md:bg-success md:hover:bg-secondary"
              >
                BUY NOW
              </Button>
              <Button
                to="/about"
                variant="outline"
                className="md:border-success md:text-success"
              >
                <span className="md:hidden">Learn More</span>
                <span className="hidden md:inline">READ MORE</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="featured-posts"
        aria-labelledby="posts-title"
        className="px-6 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-20">
          <SectionHeading
            id="posts-title"
            eyebrow="Practice Advice"
            title="Featured Posts"
            description="Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics"
            large
          />
          <div className="flex w-full flex-wrap justify-center gap-8">
            {featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
