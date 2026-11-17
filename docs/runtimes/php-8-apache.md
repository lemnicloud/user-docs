---
title: PHP
---

The PHP runtime serves your application with Apache 2.4 and PHP-FPM 8.5 on FreeBSD 15.1. The package set includes common extensions such as mysqli, pdo_mysql, pdo_pgsql, gd, curl, intl, mbstring, redis, zip, and imagick.

The start command is `angelcloud-php-apache <docroot>`. The document root is resolved against the service's working directory. A typical value, and the editor default, is `angelcloud-php-apache /srv`. The editor starter file is `index.php`.

## Build and start

The example build script is:

```sh
composer install
```

Apache serves static files from the document root and passes `.php` to PHP-FPM. `DirectoryIndex` is `index.php index.html`. `.htaccess` is honoured (`AllowOverride All`). PHP output and Apache's error log go to the service's stdout through fifos.

See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

`PORT` is required. The launcher exits if it is unset, not a number in 1–65535, or below 1024: the process runs as an unprivileged user and cannot bind a privileged port. The create form still suggests 3000. Apache listens on that port on all interfaces (`Listen $PORT` and `<VirtualHost *:$PORT>`).

Useful variables the launcher reads:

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
| `PHP_FPM_PM_CONTROL` | `dynamic` |
| `PHP_FPM_PM_MAX_CHILDREN` | `5` |

OPcache is enabled at FPM startup. With the default timestamp check, file changes can take up to 120 seconds to show up unless you restart the service.

## Starter

```php
<?php

header('Content-Type: text/plain; charset=UTF-8');
echo "Hello from angelcloud!";
```

Put public assets in the document root you pass to `angelcloud-php-apache`. Use [secrets](../secrets.md) for database credentials and [storage](../storage.md) if uploads or other files need to survive a deploy.
