import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';

function dash(value) {
  return value ? value : '—';
}

export default function CatalogTable({ kind }) {
  const data = usePluginData('catalog-data');
  const items = kind === 'applications' ? data.applications : data.runtimes;
  const base = kind === 'applications' ? '/applications' : '/runtimes';
  const isApps = kind === 'applications';

  return (
    <div className="catalog-table-wrap">
      <table className="catalog-table">
        <thead>
          <tr>
            <th scope="col">{isApps ? 'Application' : 'Runtime'}</th>
            <th scope="col">Version</th>
            <th scope="col">Port</th>
            <th scope="col">Storage</th>
            <th scope="col">Actions</th>
            <th scope="col">Build method</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <th scope="row">
                <Link to={`${base}/${item.name}/`}>{item.display_name}</Link>
              </th>
              <td>{dash(item.version_detail || item.version_label)}</td>
              <td>
                {item.suggested_port
                  ? isApps
                    ? item.suggested_port
                    : `${item.suggested_port} (form default)`
                  : '—'}
              </td>
              <td>{dash(item.storage)}</td>
              <td>{item.has_rpc ? 'Yes' : 'No'}</td>
              <td>{dash(item.build_method)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
