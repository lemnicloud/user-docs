---
title: PHP (lighttpd)
description: "Deploy PHP apps on angelcloud with lighttpd and PHP-FPM 8.5."
---

Choose **PHP (lighttpd)** on the **Runtime** tab to deploy your own PHP application. It runs PHP 8.5 with the same PHP extensions as [PHP (Apache)](php-8-apache.md) and [WordPress](../applications/wordpress.md).

## Build and start

The code editor starts with `index.php` and uses `angelcloud-php-lighttpd /srv`. For a Git repository with a dedicated public directory, set the start command to `angelcloud-php-lighttpd public`.

The launcher resolves `public` from your service's working directory. Keep private application files outside that directory. lighttpd serves existing static files and sends `.php` requests to PHP-FPM. If the document root has an `index.php`, requests whose paths do not match a file go to that front controller with the original URL and query string. Choose [PHP (Apache)](php-8-apache.md) for applications that rely on `.htaccess`.

See [Build and run](../services/build-and-run.md) and [Detecting HTTPS](php-8-apache.md#detecting-https).

## Port and environment

lighttpd listens on the service port, which defaults to 3000 and must be between 1024 and 65535. Set PHP options in the service's [environment](../services/environment.md).

| Variable | Default |
| --- | --- |
| `PHP_FPM_PM_CONTROL` | `ondemand` |
| `PHP_FPM_PM_MAX_CHILDREN` | `5` |
| `PHP_FPM_PM_PROCESS_IDLE_TIMEOUT` | `10s` |
| `PHP_MEMORY_LIMIT` | `128M` |
| `PHP_MAX_EXECUTION_TIME` | `30` |
| `PHP_ERROR_REPORTING` | `E_ALL` |
| `PHP_DISPLAY_ERRORS` | `Off` |
| `PHP_OPCACHE_ENABLE` | `1` |
| `PHP_OPCACHE_VALIDATE_TIMESTAMPS` | `1` |
| `PHP_OPCACHE_REVALIDATE_FREQ` | `120` |

By default, PHP-FPM starts workers when requests arrive and stops them after 10 seconds idle. Set `PHP_FPM_PM_CONTROL=dynamic` to keep spare workers running.
