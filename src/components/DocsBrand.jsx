import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Logo from './Logo';

export default function DocsBrand({ className = '' }) {
  return (
    <Link to={useBaseUrl('/')} className={`docs-brand ${className}`.trim()} aria-label="angelcloud docs home">
      <Logo className="docs-brand__logo" />
      <span className="docs-brand__name">angelcloud</span>
    </Link>
  );
}
