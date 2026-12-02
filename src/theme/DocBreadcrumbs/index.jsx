// Wraps the breadcrumbs so every doc page has its Markdown copy beside them: a
// <link rel="alternate"> for agents parsing the HTML, and Copy Markdown / View .md controls.

import React from 'react';
import DocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import DocMarkdownActions from '@site/src/components/DocMarkdownActions';
import styles from './styles.module.css';

export default function DocBreadcrumbsWrapper(props) {
  return (
    <div className={styles.bar}>
      <div className={styles.crumbs}>
        <DocBreadcrumbs {...props} />
      </div>
      <DocMarkdownActions />
    </div>
  );
}
