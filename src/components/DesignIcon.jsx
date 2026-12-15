// SVGs retain their Figma root dimensions; do not apply a global width/height rule.
export default function DesignIcon({ src, className = '' }) {
  return <img src={src} alt="" aria-hidden="true" className={`shrink-0 ${className}`} />;
}
