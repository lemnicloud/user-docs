---
title: PHP (Apache)
description: "Deploy PHP apps on angelcloud with Apache 2.4 and PHP-FPM 8.5, including common extensions such as mysqli, pdo_pgsql, curl, and mbstring."
---

**PHP (Apache)** serves your application with Apache 2.4 and PHP-FPM 8.5. It includes the same PHP extensions as [PHP (lighttpd)](php-8.md), including mysqli, pdo_mysql, pdo_pgsql, gd, curl, intl, mbstring, redis, zip, imagick, and posix.

Apache serves the document root of your service. In the editor that is `/srv`, and the starter file is `index.php`.

## Build and start

The example build script is:

```sh
composer install
```

Apache serves static files from the document root and passes `.php` to PHP-FPM. `DirectoryIndex` is `index.php index.html`. `.htaccess` is honoured (`AllowOverride All`). PHP output and Apache's error log go to the service's stdout through fifos.

See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

Apache listens on the service port, on all interfaces. The default port is 3000. The port must be 1024 or higher; the process cannot bind a privileged port.

Useful environment variables:

| Variable | Default |
| --- | --- |
| `PORT` | required, 1024–65535 |
| `PHP_MEMORY_LIMIT` | `128M` |
| `PHP_MAX_EXECUTION_TIME` | `30` |
| `PHP_ERROR_REPORTING` | `E_ALL` |
| `PHP_DISPLAY_ERRORS` | `Off` |
| `PHP_OPCACHE_ENABLE` | `1` |
| `PHP_OPCACHE_VALIDATE_TIMESTAMPS` | `1` |
| `PHP_OPCACHE_REVALIDATE_FREQ` | `120` |
| `PHP_FPM_PM_CONTROL` | `ondemand` |
| `PHP_FPM_PM_MAX_CHILDREN` | `5` |
| `PHP_FPM_PM_PROCESS_IDLE_TIMEOUT` | `10s` |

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
echo "Hello from angelcloud!";
```

Put public assets in the document root, typically `/srv`. Put database credentials in the service's [environment](../services/environment.md), and use [storage](../storage.md) if uploads or other files need to survive a deploy.
