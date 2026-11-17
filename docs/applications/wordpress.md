---
title: WordPress
---

WordPress 7.1.4 runs on the PHP 8.5 / Apache 2.4 runtime, with WP-CLI 2.12.0. It is a public web service on port 8080. There is no database in this application: connect a private [MariaDB](mariadb.md) service on the same [private network](../domains-and-networks.md#connect-services-privately).

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `wp-content`, mounted at `/srv/wp-content`. The form warns if a MariaDB service is missing from the network.

PHP, FPM, logging, and OPcache settings from the [PHP runtime](../runtimes/php-8-apache.md) apply, including the 120-second OPcache timestamp-check default. Apache's document root is the read-only core at `/usr/local/share/wordpress`; `wp-content` is a symlink to the volume.

## Create a site

1. Set up [MariaDB](mariadb.md) and use **Set admin password** in its Actions tab.
2. In MariaDB Actions, create a dedicated user with **Create matching database** enabled. Save its password. The account uses host `%`.
3. Create WordPress on the same private network. Attach a volume at `wp-content`.
4. Deploy. No WordPress environment variables are required for this step. The service waits before opening HTTP until installation succeeds; skipping setup leaves it waiting.
5. In **Connect database**, select the MariaDB service and enter the database name, username, and the database password you saved. The selector supplies the private host and port. The action checks the connection before saving it.
6. In **Install WordPress**, enter the site title, public HTTPS address, and administrator username, email, and password. The address is prefilled from the service URL; edit it for a custom domain. Save the administrator password, then install.
7. Open the dashboard link and continue. You can come back to these steps later on the service's **Actions** tab.

Wrong database credentials, an unrelated or nonempty schema, or a partial installation produce an error. WordPress does not create a MariaDB database or user for you, and it will not delete existing database objects to fix a failed install. Installation uses `--skip-email`; angelcloud does not email credentials. Outbound WordPress mail needs your own mail configuration.

## Environment and files

The database connection, public site address, and other site settings are configured from the service's **Actions** tab, not as environment variables. WordPress's [wp-config.php documentation](https://wordpress.org/documentation/article/editing-wp-config-php/) describes the PHP constants behind those settings.

The only environment variable this application sets is `WORDPRESS_TABLE_PREFIX` (`wp_` by default). You can change it in the service's environment before installation if you need a different table prefix.

| Variable | Value |
| --- | --- |
| `PORT` | default 8080 |
| `WORDPRESS_TABLE_PREFIX` | `wp_` |

Persistent plugins, themes, media, and languages live on the volume at `/srv/wp-content`. Connection settings, the canonical URL, and keys/salts are stored in `/srv/wp-content/.angelcloud-wordpress.json` (mode 0600), written by the setup Action. Include that file in a content backup alongside the matching database backup; it contains private secrets.

A writable volume must be mounted at `wp-content`; a missing volume directory is refused. Theme seeding on first start does not overwrite existing files and does not restore removed defaults later.

## Managing the site

From the service's **Actions** tab you can connect the database, install the site, and keep managing it afterwards.

- **Connect database** — also used later for connection or password changes. Fields: MariaDB service (selector, same namespace and network), Database name, Database username, Database password. The password is never prefilled or returned. Non-secret fields are prefilled on later visits. A failed check keeps the previous working configuration. No redeploy is required. The selector stores a host and port, not a permanent service ID; rename, port, or network changes need a reselection.
- **Install WordPress** — Site title, Public site address, Username, Email, Password (you can generate one). Disabled once installed.
- **Your WordPress dashboard** — the **Open dashboard** link opens `/wp-admin/`.
- **Site settings** — Site title, Tagline, Public site address. Reads current values. Changing the canonical URL does not rewrite stored content links.
- **Upgrade database** — no input fields. Runs a database upgrade for this WordPress release when the schema is older. Repeated calls on a current database succeed; a newer schema is never downgraded. Take a matching database backup and content snapshot first. While an upgrade is needed, Apache serves a static HTTP 503 until the action succeeds.
- **Users** table, with row actions:
  - **Create user** — Username, Email, Password, Role.
  - **Change password** — Username, Password.
  - **Delete user** — Username. Destructive. The last administrator is protected; users who own posts must have content reassigned in WordPress before they can be deleted.

Passwords may contain quotes and backslashes. Leading or trailing whitespace and line breaks are rejected.

## Backups and limits

Back up MariaDB and the `wp-content` volume together, using [Snapshots](../snapshots.md) and [Scheduled jobs](../scheduled-jobs.md) as needed. Core files change only when a new WordPress runtime version is deployed; WordPress's own core file updater and built-in file editors are disabled. Apache uses fixed permalink rules and `AllowOverride None` for core and the content mount, so uploaded `.htaccess` files do not change server behavior. Plugin and theme PHP still runs.
