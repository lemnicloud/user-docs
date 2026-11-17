---
title: WordPress
---

WordPress runs on Apache and PHP, with plugins, themes, and uploads kept on a volume. It is a public web service on port 8080. There is no database in this image: connect a private [MariaDB](mariadb.md) service on the same [private network](../domains-and-networks.md#connect-services-privately).

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `wp-content`. The form warns if a MariaDB service is missing from the network; you can ignore that warning only for this creation.

WordPress has an **Actions** tab for connecting the database, installing the site, opening the dashboard, and managing users; Actions will be documented separately. Upstream [configuration](https://wordpress.org/documentation/article/editing-wp-config-php/) documents `wp-config.php` values. The table prefix defaults to `wp_`.
