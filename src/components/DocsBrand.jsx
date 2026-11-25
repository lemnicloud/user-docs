import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Logo from './Logo';

export default function DocsBrand({ className = '' }) {
  return (
    <Link to={useBaseUrl('/')} className={`docs-brand ${className}`.trim()} aria-label="angelbase docs home">
      <Logo className="docs-brand__logo" />
      <span className="docs-brand__name">angelbase</span>
    </Link>
  );
}
