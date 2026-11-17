import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';

function CardIcon({ item }) {
  const src = useBaseUrl(item.icon || '/');
  if (!item.icon) {
    return <span className="catalog-card__icon-fallback">{item.display_name.slice(0, 1)}</span>;
  }
  return <img src={src} alt="" />;
}

export default function CatalogGrid({ kind }) {
  const data = usePluginData('catalog-data');
  const items = kind === 'applications' ? data.applications : data.runtimes;
  const base = kind === 'applications' ? '/applications' : '/runtimes';

  return (
    <div className="catalog-grid">
      {items.map((item) => (
        <Link key={item.name} className="catalog-card" to={`${base}/${item.name}/`}>
          <div className="catalog-card__icon" aria-hidden="true">
            <CardIcon item={item} />
          </div>
          <div className="catalog-card__body">
            <h3 className="catalog-card__name">{item.display_name}</h3>
            {item.description ? <p className="catalog-card__desc">{item.description}</p> : null}
          </div>
        </Link>
      ))}
    </div>
  );
}
