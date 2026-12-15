import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import Carousel from '../components/Carousel.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ResponsiveImage from '../components/ResponsiveImage.jsx';
import DesignIcon from '../components/DesignIcon.jsx';
import { desktopAssets as d } from '../data/assets.js';
import { editorCategories, featuredProducts, featuredPosts, heroSlides } from '../data/home.js';

export function EditorCard({ category, className = '' }) {
  return (
    <Link to={category.href} className={`group relative block overflow-hidden bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${className}`}>
      <img src={category.image} alt={category.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-px right-0 bg-[#21212140]">
        <img src={category.overlay} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
      </span>
      <span className="absolute bottom-[26px] left-[31px] flex min-w-[120px] items-center justify-center bg-white px-[26px] py-3 text-base font-bold leading-6 transition-colors group-hover:bg-ink group-hover:text-white motion-reduce:transition-none">
        {category.title}
      </span>
    </Link>
  );
}

export function PostCard({ post, onOpen }) {
  return (
    <article className="flex w-full max-w-[348px] flex-col bg-white shadow-card">
      <div className="relative h-[300px] overflow-hidden">
        <ResponsiveImage src={post.image} mobileSrc={post.mobileImage} alt={post.alt} className="h-full w-full object-cover" />
        <span className="absolute left-5 top-5 rounded-[3px] bg-danger px-[10px] text-sm font-bold leading-6 text-white shadow-card">NEW</span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-[10px] px-[25px] pb-[35px] pt-[25px]">
        <p className="flex gap-[15px] text-xs leading-4"><span className="text-[#8ec2f2]">Google</span><span className="text-muted">Trending</span><span className="text-muted">New</span></p>
        <h3 className="max-w-[247px] text-xl font-normal leading-[30px]">{post.title}</h3>
        <p className="max-w-[280px] text-sm leading-5 text-muted">{post.description}</p>
        <div className="flex w-full items-center justify-between gap-2 py-[15px] text-xs leading-4 text-muted">
          <span className="flex items-center gap-[5px]"><DesignIcon src={d.imgIconCoolIcon1} /><time dateTime="2021-04-22">{post.date}</time></span>
          <span className="flex items-center gap-[5px]"><DesignIcon src={d.imgIconAntDesignAreaChartOutlined} />{post.comments} comments</span>
        </div>
        <button type="button" onClick={() => onOpen(post)} className="flex items-center gap-[10px] text-sm font-bold leading-6 text-muted hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Learn More<DesignIcon src={d.imgIconArrowNext} /></button>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [openPost, setOpenPost] = useState(null);

  return (
    <>
      <Carousel label="New collection">
        {heroSlides.map((slide, index) => (
          <div key={slide.id} className="relative flex h-[753px] flex-col justify-start overflow-hidden bg-[#00b4d4] md:h-[716px]">
            <img src={slide.image} alt="Model in a blue top and white skirt holding a patterned bag" loading={index ? 'lazy' : 'eager'} fetchpriority={index ? 'low' : 'high'}
              className="absolute inset-0 h-full w-full object-cover" />
            <div className="relative mx-auto flex w-full max-w-content flex-col items-center gap-[35px] px-6 pt-[208px] text-center text-white md:items-start md:px-0 md:text-left">
              <p className="text-base font-bold leading-6 tracking-[0.1px]">{slide.season}</p>
              <h1 className="max-w-[290px] text-[40px] font-bold leading-[50px] tracking-[0.2px] md:max-w-none md:text-[58px] md:leading-[80px]">{slide.title}</h1>
              <p className="max-w-[291px] text-xl leading-[30px] text-surface md:max-w-[380px]">{slide.description}</p>
              <Link to="/shop" className="rounded-[5px] bg-success px-10 py-[15px] text-2xl font-bold leading-8 transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">SHOP NOW</Link>
            </div>
          </div>
        ))}
      </Carousel>

      <section aria-labelledby="editors-title" className="bg-surface px-6 py-20 md:px-8">
        <div className="mx-auto flex max-w-content flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-[10px] text-center">
            <h2 id="editors-title" className="text-2xl font-bold leading-8 tracking-[0.1px]">EDITOR’S PICK</h2>
            <p className="max-w-[240px] text-sm leading-5 text-muted md:max-w-none">Problems trying to resolve the conflict between</p>
          </div>
          <div className="flex w-full max-w-[325px] flex-col gap-[30px] md:max-w-none md:flex-row">
            <EditorCard category={editorCategories[0]} className="h-[500px] w-full md:w-[calc((100%-60px)*0.51515)]" />
            <EditorCard category={editorCategories[1]} className="h-[500px] w-full md:w-[calc((100%-60px)*0.24242)]" />
            <div className="flex w-full flex-col gap-4 md:w-[calc((100%-60px)*0.24242)]">
              <EditorCard category={editorCategories[2]} className="h-[242px] w-full" />
              <EditorCard category={editorCategories[3]} className="h-[242px] w-full" />
            </div>
          </div>
        </div>
      </section>

      <section id="bestsellers" aria-labelledby="bestsellers-title" className="px-6 py-20 md:px-8">
        <div className="mx-auto flex max-w-content flex-col items-center gap-12 md:gap-20">
          <div className="flex flex-col items-center gap-[10px] text-center">
            <p className="text-xl leading-[30px] text-muted">Featured Products</p>
            <h2 id="bestsellers-title" className="max-w-[239px] text-2xl font-bold leading-8 tracking-[0.1px] md:max-w-none">BESTSELLER PRODUCTS</h2>
            <p className="max-w-[261px] text-sm leading-5 text-muted md:max-w-none">Problems trying to resolve the conflict between</p>
          </div>
          <div className="flex w-full flex-wrap justify-center gap-x-[30px] gap-y-[30px] md:gap-y-20">
            {featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <Carousel label="Vita classic">
        {[0, 1].map(index => (
          <div key={index} className="h-[1300px] overflow-hidden bg-secondary px-6 text-white md:h-[709px] md:px-8">
            <div className="mx-auto flex h-full max-w-content flex-col items-center gap-[30px] pt-[208px] md:flex-row md:items-start md:pt-[112px]">
              <div className="flex shrink-0 flex-col items-center gap-[35px] text-center md:w-[calc(50%-15px)] md:items-start md:gap-[30px] md:pt-[60px] md:text-left">
                <p className="text-xl leading-[30px]">SUMMER 2020</p>
                <h2 className="max-w-[270px] text-[40px] font-bold leading-[50px] tracking-[0.2px] md:max-w-[509px] md:text-[58px] md:leading-[80px]">{index ? 'Vita Summer Collection' : 'Vita Classic Product'}</h2>
                <p className="max-w-[291px] text-xl leading-[30px] md:hidden">We know how large objects will act, but things on a small scale.</p>
                <p className="hidden max-w-[341px] text-sm leading-5 md:block">We know how large objects will act, We know how are objects will act, We know</p>
                <div className="flex flex-col items-center gap-5 md:flex-row md:gap-[34px]">
                  <p className="text-2xl font-bold leading-8">$16.48</p>
                  <Link to="/shop/design/featured/0/vita-classic/design-vita" className="rounded-[5px] bg-success px-10 py-[15px] text-sm font-bold leading-[22px] hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">ADD TO CART</Link>
                </div>
              </div>
              <div className="flex w-full shrink-0 justify-center md:w-[calc(50%-15px)]">
                <img src={d.imgShopHero2PngPicture1} alt="Man wearing a white sweater" loading="lazy" decoding="async" className="h-[681px] w-[416px] max-w-none object-cover md:h-[685px] md:w-[443px]" />
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      <section aria-labelledby="neural-title" className="overflow-hidden bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[28px] pt-[120px] md:h-[682px] md:flex-row md:items-center md:justify-end md:gap-[30px] md:pt-0">
          <div className="relative order-2 h-[407px] w-full shrink-0 overflow-hidden md:order-1 md:h-[682px] md:w-[49%] md:max-w-[704px]">
            <img src={d.imgAsianWomanManWithWinterClothes1} alt="Couple smiling in winter clothes" loading="lazy" decoding="async"
              className="absolute left-[calc(50%-269px)] top-[-28px] h-[403px] w-[463px] max-w-none object-cover md:left-[-101px] md:top-[-94px] md:h-[774px] md:w-[725px]" />
          </div>
          <div className="order-1 flex flex-col items-center gap-[30px] px-6 text-center md:order-2 md:w-[40%] md:max-w-[573px] md:shrink-0 md:items-start md:px-0 md:text-left">
            <p className="text-base font-bold leading-6 text-faint">SUMMER 2020</p>
            <h2 id="neural-title" className="max-w-[303px] text-[40px] font-bold leading-[50px] tracking-[0.2px] md:max-w-[420px]">Part of the Neural Universe</h2>
            <p className="max-w-[262px] text-xl leading-[30px] text-muted md:max-w-[376px]">We know how large objects will act, but things on a small scale.</p>
            <div className="flex flex-col gap-[25px] md:flex-row md:gap-[10px]">
              <Link to="/shop" className="rounded-[5px] bg-primary px-10 py-[15px] text-sm font-bold leading-[22px] text-white hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:bg-success">BUY NOW</Link>
              <Link to="/about" className="rounded-[5px] border border-primary px-10 py-[15px] text-sm font-bold leading-[22px] text-primary hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:border-success md:text-success"><span className="md:hidden">Learn More</span><span className="hidden md:inline">READ MORE</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-posts" aria-labelledby="posts-title" className="px-6 py-20 md:px-8 md:py-[112px]">
        <div className="mx-auto flex max-w-[1064px] flex-col items-center gap-20">
          <div className="flex max-w-[691px] flex-col items-center gap-[10px] text-center">
            <p className="text-sm font-bold leading-6 text-primary">Practice Advice</p>
            <h2 id="posts-title" className="max-w-[239px] text-[40px] font-bold leading-[50px] tracking-[0.2px] md:max-w-none">Featured Posts</h2>
            <p className="max-w-[261px] text-sm leading-5 text-muted md:max-w-[470px]">Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics</p>
          </div>
          <div className="flex w-full flex-wrap justify-center gap-[10px] gap-y-[30px]">
            {featuredPosts.map(post => <PostCard key={post.id} post={post} onOpen={setOpenPost} />)}
          </div>
        </div>
      </section>
      {openPost && <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-6" onClick={() => setOpenPost(null)}>
        <section role="dialog" aria-modal="true" aria-labelledby="post-dialog-title" className="relative flex max-h-[85vh] w-full max-w-lg flex-col gap-5 overflow-y-auto bg-white p-8 shadow-card" onClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape') setOpenPost(null); }}>
          <button type="button" autoFocus aria-label="Close article preview" onClick={() => setOpenPost(null)} className="absolute right-3 top-3 p-2"><X size={20} /></button>
          <p className="text-sm font-bold text-primary">Featured Posts</p>
          <h2 id="post-dialog-title" className="text-2xl font-bold">{openPost.title}</h2>
          <p className="leading-7 text-muted">{openPost.description}</p>
          <p className="text-sm leading-6 text-muted">This card is part of the selected Figma theme. A full editorial article is not included in this project stage.</p>
        </section>
      </div>}
    </>
  );
}
