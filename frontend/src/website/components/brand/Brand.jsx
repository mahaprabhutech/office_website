import { useSite } from '@website/SiteContext';
import { media } from '@website/utils/useCollection';
import { Link } from 'react-router-dom';

// Both layers use the original symbol and wordmark. The symbol turns independently.
export function BrandDisc() {
  return (
    <span className="brand-lens" aria-hidden="true">
      <span className="brand-spinner">
        {[0, 1, 2, 3, 4, 5, 6].map((z) => (
          <i key={z} style={{ transform: 'translateZ(' + (z - 3) + 'px)' }} />
        ))}
        <img src="/art/brand-symbol.webp" alt="" width="512" height="512" />
        <img className="disc-back" src="/art/brand-symbol.webp" alt="" width="512" height="512" />
      </span>
    </span>
  );
}
export default function Brand({ dark = false }) {
  const { settings: s } = useSite();
  const custom = dark ? s.company_logo_dark || s.company_logo : s.company_logo;
  if (custom)
    return (
      <Link to="/" className="custom-site-mark">
        <img src={media(custom)} alt={s.company_name || 'Mahaprabhu Tech'} />
      </Link>
    );
  return (
    <Link
      to="/"
      className={'company-signature' + (dark ? ' on-dark' : '')}
      aria-label="Mahaprabhu Tech Innovation home"
    >
      <BrandDisc />
      <span className="company-wordmark">
        <img
          width="850"
          height="215"
          src="/art/company-logo-transparent.webp"
          alt="Mahaprabhu Tech Innovation Private Limited"
        />
      </span>
    </Link>
  );
}

export function Wheel() {
  return (
    <svg
      className="konark"
      width="28"
      height="28"
      viewBox="-24 -24 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      aria-hidden="true"
    >
      <circle r="19" />
      <circle r="16" />
      <circle r="5.2" />
      <circle r="2" fill="currentColor" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={'rotate(' + 45 * i + ')'}>
          <path d="M0 5 2 10 0 16 -2 10Z" fill="currentColor" />
          <path d="M2.2 5 6 15" />
          <circle cy="21" r="1.3" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
