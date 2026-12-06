---
title: WordPress
description: "Set up WordPress on angelbase end to end: a MariaDB user and database, a private network, the WordPress service, guided install, later management, sub-path hosting, and upload size."
---

WordPress, with PHP 8.5, is a public website you can start from the **Application** tab. Setting it up takes a database, the WordPress service, and a few guided steps the console runs for you.

The console installs WordPress, so you won't see a language picker or the usual WordPress install screen. After setup, you sign in on the normal login page.

## Create a database

WordPress stores its posts, users, and settings in a database, so you need a [MariaDB](mariadb.md) service first. If you already have one, you can use it. The MariaDB page has more detail if you get stuck.

1. Create a MariaDB service from the **Application** tab if you don't have one, and use **Set admin password** on its **Actions** tab so the database can start.
2. Create a [private network](../domains-and-networks.md#connect-services-privately) if you don't have one, and put MariaDB on it. WordPress will use this network to reach the database, away from the public internet.
3. On the MariaDB service, open the **Actions** tab and choose **Create user**.

![MariaDB Actions tab, with Create user on the Database users table](/img/applications/wordpress-mariadb-actions.png)

4. Enter a **Username** (for example `wp`), set a **Password**, and leave **Create matching database** checked. You can use **Generate password**. Then choose **Create user**. That gives WordPress its own user and database, instead of using the MariaDB administrator.

![Create user dialog with username wp and Create matching database checked](/img/applications/wordpress-mariadb-create-user.png)

:::tip Save the database password
Copy the password somewhere safe before you continue. You'll type it again when you connect WordPress to the database.
:::

## Create the WordPress service

1. Choose **New service** and give the service a name. Under the name, choose the **Region** your MariaDB service is in: only that region's private networks are offered later. Then open the **Application** tab and pick **WordPress**.

![Create a service with the Application tab and WordPress in the list](/img/applications/wordpress-application-picker.png)

2. **Startup** needs nothing from you, since WordPress brings its own command. Choose **Next**.
3. On **Traffic**, keep the defaults and choose **Next**.
4. On **Resources**, under **Private network**, choose the same network MariaDB is on. Keep the persistent storage volume, mounted at `/srv/wp-content`, so your themes, plugins, and uploads stay put when the service is replaced. Add `WORDPRESS_TABLE_PREFIX` or another [advanced setting](#advanced-settings) here if you need one.
5. On **Compute**, choose a model and tier if you want, then choose **Create & deploy**.

![Create form with a volume, network docs-net, tier xp2, and Create & deploy](/img/applications/wordpress-create-form.png)

## Finish setup

The console opens **Configuring application** and walks you through a few steps. The first is **Deploy**, while the service starts. If this screen doesn't move on, choose **Check again**.

![Configuring application on the Deploy step, with Check again](/img/applications/wordpress-configuring.png)

Your site isn't available to visitors until these steps are finished. You can choose **Skip for now** and come back later from the service's **Actions** tab.

### Connect the database

When **Connect database** appears, select your **MariaDB service** and enter the **Database name**, **Database username**, and **Database password** you created. Then choose **Connect database**. This is how WordPress reaches its data.

![Connect database step with the MariaDB service, database name, and username filled in](/img/applications/wordpress-connect-database.png)

### Install WordPress

On **Install WordPress**, enter a **Site title**, check the **Public site address**, and choose an administrator **Username**, **Email**, and **Password**. You can use **Generate password**. Then choose **Install WordPress**. The console creates the site and that first administrator for you.

![Install WordPress step with site title, public site address, username, and Generate password](/img/applications/wordpress-install.png)

:::tip Save your admin password
Copy the administrator password somewhere safe before you continue. You'll use it to sign in. **Generate password** makes a strong one.
:::

:::tip Your public site address
**Public site address** is filled with your service's public URL. Leave it as is for now. You can add a [custom domain](../domains-and-networks.md) later if you want one.
:::

### Open the dashboard

On **Your WordPress dashboard**, choose **Open dashboard**.

![Your WordPress dashboard step with Open dashboard and Continue](/img/applications/wordpress-open-dashboard.png)

You'll see the WordPress login page, not an installer. Sign in with the administrator username and password you just set.

![WordPress login page](/img/applications/wordpress-login.png)

After you sign in, you're in the WordPress dashboard, where you can write posts, change the theme, and add plugins.

![WordPress dashboard after signing in](/img/applications/wordpress-dashboard.png)

Come back to the console and choose **Continue**.

### You're ready

When you see **You're ready to go**, choose **Go to service** to open the service page.

![You're ready to go, with Connect database, Install WordPress, and Your WordPress dashboard marked done](/img/applications/wordpress-ready.png)

## Manage your site later

The service's **Actions** tab is where you can change things after setup.

![Actions tab with Site settings, Upgrade database, and WordPress users](/img/applications/wordpress-actions.png)

- **Site settings**: Site title, Tagline, and Public site address. Changing the public address later does not rewrite links already stored in your content.
- **Upgrade database**: run this when a WordPress update needs a database upgrade. Take a backup first. The site stays unavailable until the upgrade succeeds.
- **WordPress users**: create users, change passwords, and delete users. You can't delete the last administrator. If someone owns posts, reassign that content in WordPress before you delete them.

**Connect database** stays on this tab if you need to point at a different database or update the password.

## What's next

- In the WordPress dashboard, choose a theme and add plugins.
- Add a [custom domain](../domains-and-networks.md) so people can reach the site at your own address. **Visit** on the service page opens the current public URL.
- Back up the WordPress volume and the [MariaDB](mariadb.md) service together, using [Snapshots](../backups.md#snapshots) and [Scheduled jobs](../scheduled-jobs.md) if you like. Restore both together so the files and the database stay in sync.
- Mail sent by the site, such as password resets, needs your own mail setup, for example an SMTP plugin pointed at your mail provider.
- Use WP-CLI as `wp` in the service's [Shell](../services/service-page.md#shell) tab, or from your terminal with `abcli service exec`, for example `abcli service exec blog -- "wp plugin list"`.

## If something goes wrong

- **The database won't connect.** Check that WordPress and MariaDB are on the same private network, and that the database name, username, and password match the MariaDB user you created.
- **The step stays on Deploy.** Choose **Check again**. The service needs to finish starting before the next setup steps appear.

## Advanced settings

WordPress is served by lighttpd and PHP 8.5. Pretty permalinks and the REST API work without `.htaccess`. lighttpd ignores `.htaccess`, so a plugin that depends on Apache directives will not apply those rules.

PHP-FPM starts workers on demand and stops idle workers after 10 seconds by default. WordPress supports the same [PHP-FPM environment variables](../runtimes/php-8.md#port-and-environment) as the standalone PHP runtimes.

Set the optional `WORDPRESS_SUB_PATH` [environment variable](../services/environment.md) to serve WordPress under a path such as `/blog`. It defaults to `/`, which serves WordPress at the root of your domain. With `/blog`, visitors who open the root are redirected to `/blog/`, and the dashboard is at `/blog/wp-admin/`.

Start the value with `/`. Use letters, numbers, hyphens, or underscores in each path segment. In **Install WordPress** or **Site settings**, enter only the HTTPS origin, such as `https://example.com`. WordPress adds the path from the variable.

Set this before installing when possible. Changing it later changes public URLs and may require signing in again and updating absolute links stored in your content.

Set the optional `WORDPRESS_TABLE_PREFIX` [environment variable](../services/environment.md) to change the prefix of WordPress's database tables. It defaults to `wp_`. Use up to 32 letters, numbers, or underscores. The prefix is fixed once the database is connected in **Connect database**, so set it when you create the service. Changing the variable later has no effect.

### Upload size

Uploads and other requests can be up to 64 MB by default. To allow larger media, theme, or plugin uploads, set the optional `WORDPRESS_MAX_UPLOAD_SIZE` [environment variable](../services/environment.md), for example `256M` or `1G`.

Use a whole number followed by `M` or `G`. The largest value is `4G`. The same value sets the PHP upload and form size limits, so you don't need to change them separately. A request over the limit is refused.
