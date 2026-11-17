---
title: Domains and private networks
---

## Add a custom domain

Web services have a default URL and a **Custom Domains** tab at `/app/ns/<namespace>/services/<service>/domains`. Namespace owners and admins can manage bindings; other members can view them. Workers and private services have no public domain bindings.

![Custom Domains tab with the default address and one custom domain](/img/services/service-domains.png)

### Subdomains

1. Add the exact hostname, such as `app.example.com`, under **Custom Domains**.
2. At your DNS provider, create a CNAME pointing to the service hostname shown in the console. Use just the hostname, without `https://` or a path.
3. For the default CNAME verification, keep the record DNS-only: disable proxying and CNAME flattening.
4. Choose **Check DNS**, then wait for the binding to become **Ready**. Readiness includes HTTPS, not only DNS verification.

<!-- screenshot: /app/ns/<ns>/services/<web-service>/domains — add a hostname dialog, before DNS is checked -->

DNS changes may take time to become visible. Checks are limited to once every 30 seconds per binding. Wildcard domain bindings are not supported.

### Root domains

For a root domain such as `example.com`, use your DNS provider's CNAME flattening, ALIAS, or ANAME record to point to the service hostname. Also add the `_angelcloud.example.com` TXT record and token shown in the console, then check DNS.

<!-- screenshot: /app/ns/<ns>/services/<web-service>/domains — a root domain binding showing the TXT record and token (blur the token if it is a secret) -->

Root domains require TXT verification because flattening hides the original CNAME. If your DNS provider cannot point a root domain this way, connect `www.example.com` and redirect the root domain at the provider.

### Proxies and HTTPS

CNAME verification requires a directly visible CNAME. When using Cloudflare, choose TXT verification and keep the provided TXT record in place. Switching verification methods clears verification until the new record is checked.

Automatic HTTPS requires DNS to point directly to angelcloud's load balancer. For Cloudflare-proxied setup, using [Origin Certificate](https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/) is recommended. Upload the PEM certificate chain and its matching, unencrypted PEM private key. The certificate must cover the hostname.

<!-- screenshot: /app/ns/<ns>/services/<web-service>/domains — custom domain with uploaded origin certificate fields, no key material visible -->

Uploaded certificates are not automatically renewed. Monitor expiry, replace them before they expire, and check that your proxy trusts the origin certificate. Switching back to automatic HTTPS removes the uploaded pair.

## Route a path to another service

Owners and admins can use **Traffic → Routes** at `/app/ns/<namespace>/services/<service>/traffic` on a web service to send paths to its own additional ports, or another public web service's primary port in the same namespace. Other services' additional ports and private applications cannot be selected.

![Routes on the Traffic tab](/img/networking/service-routes.png)

Choose **Add route**, enter a path such as `/api`, and select the target service and destination port. Selecting another service locks and greys out Destination port: only its primary port can be reached. For this service, only additional ports are selectable; primary already receives unmatched requests. By default, a prefix route matches the path and everything below it, and keeps the path: `/api/users` arrives at the target as `/api/users`.

![Add route dialog](/img/networking/route-dialog.png)

Under **Options**, choose **Strip path** if the target expects `/users` instead. Choose **Exact** if only the single path should match. More specific paths take priority. Traffic that matches no route stays with the original service.

Routes apply to the original service's default hostname and its custom domains. Make sure the target generates links and asset URLs that work under the public path.

Public HTTP protection profiles (CrowdSec, AppSec, Anubis, and any others your operator offers) are also on the [Traffic tab](services/service-page.md#traffic).

## Connect services privately

A private network lets services within a namespace reach each other by name. Use it to connect a web service to a private database, for example.

The **Networks** page is `/app/ns/<namespace>/networks`.

<!-- screenshot: /app/ns/<ns>/networks — Networks list with one network and its member services, private hostnames visible -->

1. Open **Networks** and choose **Create network**.
2. Enter a name such as `backend` and use the suggested private IP range, or another allowed non-overlapping range.
3. Join both services to it, during creation or from their **Settings → Network** card.
4. Copy the private hostname from the console and use it with the target application's port and credentials.

<!-- screenshot: /app/ns/<ns>/networks — create network dialog with a name and the suggested IP range -->

For a service named `database` on network `backend`, the hostname is `database.backend.internal`. Use this name instead of a cell's IP address: addresses can change during deployments. For PostgreSQL, an application connection string might use `database.backend.internal:5432` as the host and port.

Each service joins at most one network. Names resolve only inside that network, and all ports between its members are reachable. Keep application authentication enabled and join staging services only when they should reach the network's other services.

Changing membership replaces the service's cells. Network names and ranges are fixed; create a replacement network to change them. Move all services out before deleting a network.
