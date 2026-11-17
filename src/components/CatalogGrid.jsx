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

function badgesFor(item) {
  const badges = [];
  if (item.version_label) badges.push(item.version_detail || item.version_label);
  if (item.suggested_port) {
    badges.push(item.application ? `Port ${item.suggested_port}` : `Port ${item.suggested_port}`);
  }
  if (item.has_rpc) badges.push('Actions');
  if (item.storage) badges.push('Persistent storage');
  if (item.needs_database) badges.push('Needs database');
  if (item.private) badges.push('Private');
  return badges;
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
            <ul className="catalog-card__badges">
              {badgesFor(item).map((label) => (
                <li key={label} className="catalog-badge">
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      ))}
    </div>
  );
}
