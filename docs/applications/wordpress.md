---
title: WordPress
---

WordPress 7.1.4, with PHP 8.5. It is a public web service on port 8080.

You also need a private [MariaDB](mariadb.md) service on the same [private network](../domains-and-networks.md#connect-services-privately). This application does not include a database.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume so themes, plugins, and uploads persist.

## Set up a site

1. Create a [MariaDB](mariadb.md) service and use **Set admin password** on its **Actions** tab.
2. In MariaDB's Actions, create a dedicated user with **Create matching database** enabled. Save the password.
3. Create a [private network](../domains-and-networks.md#connect-services-privately), or use one you already have.
4. Create WordPress from the **Application** tab, join that network, and attach a volume. The form warns if MariaDB isn't on the network.
5. On the WordPress service's **Actions** tab, use **Connect database**. Select the MariaDB service and enter the database name, username, and the password you saved. The connection is checked before it is saved.
6. Use **Install WordPress**. Enter the site title, public site address, and the administrator username, email, and password. The address is prefilled from the service URL; change it if you use a custom domain. Save the administrator password, then install.
7. Open **Your WordPress dashboard** and continue. You can come back to these steps later on the **Actions** tab.

The site stays unavailable until installation finishes.

## Managing the site

Use the service's **Actions** tab to manage the site after it's installed.

- **Connect database** — also for later connection or password changes. The password is never shown again. The other fields are prefilled. A failed check keeps the previous working connection.
- **Install WordPress** — Site title, Public site address, Username, Email, Password (you can generate one). This step is disabled once the site is installed.
- **Your WordPress dashboard** — **Open dashboard** opens the WordPress admin.
- **Site settings** — Site title, Tagline, and Public site address. Changing the public address does not rewrite links already stored in your content.
- **Upgrade database** — run this when a WordPress update needs a database upgrade. Take a backup first. The site stays unavailable until the upgrade succeeds. Running it again on an already-current database is fine; it never downgrades.
- **WordPress users** — **Create user** (Username, Email, Password, Role), **Change password**, and **Delete user**. You can't delete the last administrator. A user who owns posts must have that content reassigned in WordPress before you can delete them.

## Storage

Themes, plugins, and uploads live on the volume you attached when you created the service. Keep that volume attached so they survive a new deploy.

## Backups

Snapshot the WordPress volume and back up the [MariaDB](mariadb.md) service too, using [Snapshots](../snapshots.md) and [Scheduled jobs](../scheduled-jobs.md) as needed. Restore both together; a volume snapshot without the matching database, or the other way around, is not enough.

## Good to know

- WordPress does not create the MariaDB database or user for you, and it will not empty an existing database to recover from a failed install. If the credentials are wrong, or the database already has other tables, you'll get an error.
- The administrator password is not emailed to you. Copy it before you install. Mail sent by the site itself needs your own mail setup.
- If you rename the MariaDB service, change its port, or move it to another network, run **Connect database** again.
