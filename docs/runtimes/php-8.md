---
title: PHP
description: "Run PHP 8.5 apps on angelbase with lighttpd and PHP-FPM: document root, front controller routing, extensions, PHP-FPM and OPcache variables, and HTTPS detection. No .htaccess support."
---

Choose **PHP** on the **Runtime** tab to deploy your own PHP application with lighttpd. It runs PHP 8.5 with the same PHP extensions as [PHP (Apache)](php-8-apache.md) and [WordPress](../applications/wordpress.md), including mysqli, pdo_mysql, pdo_pgsql, gd, curl, intl, mbstring, redis, zip, imagick, and posix.

## Build and start

The editor starter is `index.php`, started with `angelcloud-php-lighttpd /srv`. For a Git repository with a dedicated public directory, set the start command to `angelcloud-php-lighttpd public`.

A relative document root is resolved from your service's working directory. Keep private application files outside that directory. lighttpd serves existing static files and sends `.php` requests to PHP-FPM. Directory index files are `index.php` and `index.html`. If the document root has an `index.php`, requests whose paths do not match a file go to that front controller with the original URL and query string. lighttpd does not read `.htaccess`. Choose [PHP (Apache)](php-8-apache.md) for applications that rely on it.

lighttpd answers 403 for any path containing `/.`, including `/.well-known/`, and for `.inc`, `.phtml`, `.phar`, `.phps`, and `.php5`-style files. Keep such files outside the document root, or rename them to `.php`. If your app must serve `/.well-known/`, choose [PHP (Apache)](php-8-apache.md), which allows it.

PHP accepts uploads of up to 2 MB per file and 8 MB per request. With a larger upload, `$_FILES` or `$_POST` arrives empty.

See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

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

OPcache is enabled at FPM startup. With the default timestamp check, file changes can take up to 120 seconds to show up unless you restart the service.

## Detecting HTTPS

Traffic reaches your app over plain HTTP, so you can't rely on `$_SERVER['HTTPS']`. Check the `X-Forwarded-Proto` header instead. Put this early, for example at the top of `index.php` or your front controller, or in a file loaded before the framework, so checks like `is_ssl()` pick it up:

```php
if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') {
    $_SERVER['HTTPS'] = 'on';
}
```

The proxy also sets `X-Forwarded-For` to the client's IP address.

## Starter

```php
<?php

header('Content-Type: text/plain; charset=UTF-8');
echo "Hello from angelbase!";
```

Put public assets in the document root, typically `/srv`. Put database credentials in the service's [environment](../services/environment.md), and use [storage](../storage.md) if uploads or other files need to survive a deploy.
