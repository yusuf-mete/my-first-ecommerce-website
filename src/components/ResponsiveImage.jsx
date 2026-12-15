export default function ResponsiveImage({ src, mobileSrc, alt, className = '', eager = false }) {
  return (
    <picture className="contents">
      {mobileSrc && <source media="(max-width: 767px)" srcSet={mobileSrc} />}
      <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}
