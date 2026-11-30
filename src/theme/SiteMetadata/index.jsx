import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import SiteMetadata from '@theme-original/SiteMetadata';

function isNotFoundPath(pathname) {
  return pathname === '/404.html' || pathname.endsWith('/404.html') || pathname.endsWith('/404.html/');
}

export default function SiteMetadataWrapper() {
  const {pathname} = useLocation();
  if (isNotFoundPath(pathname)) {
    // The built 404.html is also served for missing docs URLs. It must not
    // advertise itself as an indexable canonical, and it must be noindexed.
    return (
      <Head>
        <title>Page not found | angelbase docs</title>
        <meta name="robots" content="noindex" />
      </Head>
    );
  }
  return <SiteMetadata />;
}
