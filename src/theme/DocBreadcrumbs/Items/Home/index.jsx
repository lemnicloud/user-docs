import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import IconHome from '@theme/Icon/Home';
import styles from './styles.module.css';

export default function HomeBreadcrumbItem() {
  const homeHref = useBaseUrl('/');
  const label = translate({
    id: 'theme.docs.breadcrumbs.home',
    message: 'Home',
    description: 'The name of the home page in the breadcrumbs',
  });
  return (
    <li className="breadcrumbs__item">
      <Link className="breadcrumbs__link" href={homeHref}>
        <IconHome className={styles.breadcrumbHomeIcon} />
        <span className={styles.homeLabel}>{label}</span>
      </Link>
    </li>
  );
}
