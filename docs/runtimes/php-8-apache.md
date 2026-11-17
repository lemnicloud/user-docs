---
title: PHP
---

The PHP runtime serves a PHP application with Apache and PHP-FPM, using `angelcloud-php-apache <docroot>`. The document root is resolved against the service's working directory. Apache listens on `PORT` and passes `.php` to PHP-FPM. `.htaccess` is honoured.

A typical start command is `angelcloud-php-apache /srv`. The editor starter is `index.php`. PHP output and Apache's error log go to the service's stdout.

Pick **PHP** on the **Runtime** tab when you [create a service](../services/create-service.md).
