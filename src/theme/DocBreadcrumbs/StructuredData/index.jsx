import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBreadcrumbsStructuredData} from '@docusaurus/plugin-content-docs/client';

function withTrailingSlash(url) {
  if (!url || typeof url !== 'string') {
    return url;
  }
  try {
    const parsed = new URL(url);
    if (!parsed.pathname.endsWith('/')) {
      parsed.pathname += '/';
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

export default function DocBreadcrumbsStructuredData(props) {
  const {siteConfig} = useDocusaurusContext();
  const structuredData = useBreadcrumbsStructuredData({
    breadcrumbs: props.breadcrumbs,
  });
  const docsHome = withTrailingSlash(`${siteConfig.url}${siteConfig.baseUrl}`);
  const elements = (structuredData.itemListElement || []).map((entry) => ({
    ...entry,
    item: withTrailingSlash(entry.item),
  }));
  const hasHome = elements.some(
    (entry) => entry.item === docsHome || entry.item === docsHome.replace(/\/$/, ''),
  );
  const itemListElement = hasHome
    ? elements
    : [
        {'@type': 'ListItem', position: 1, name: 'Home', item: docsHome},
        ...elements,
      ];
  const data = {
    ...structuredData,
    itemListElement: itemListElement.map((entry, index) => ({
      ...entry,
      position: index + 1,
    })),
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}
