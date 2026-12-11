---
title: Domains and private networks
description: "Point a custom domain or root domain at an angelbase web service (CNAME, TXT, Cloudflare proxy, own certificates), route paths to other services, and connect services on a private network."
---

This page covers the ways traffic reaches a service: custom domains on the public side, path routes between web services, and private networks between services in a namespace.

## Add a custom domain

Web services have a default URL and a **Custom Domains** tab at `/app/ns/<namespace>/services/<service>/domains`. Namespace owners and admins can manage bindings; other members can view them. Workers and private services have no public domain bindings.

![Custom Domains tab with the default address and one custom domain](/img/services/service-domains.png)

### Subdomains

1. Add the exact hostname, such as `app.example.com`, under **Custom Domains**.
2. At your DNS provider, create a CNAME pointing to the service hostname shown in the console. Use just the hostname, without `https://` or a path. The hostname includes the domain of the service's region, such as `in.angelbase.ai.id` in Singapore.
3. For the default CNAME verification, keep the record DNS-only: disable proxying and CNAME flattening.
4. Choose **Check DNS**, then wait for the binding to become **Ready**. Readiness includes HTTPS, not only DNS verification.

![Add a domain dialog with app.example.com entered](/img/networking/add-domain.png)

DNS changes may take time to become visible. Checks are limited to once every 30 seconds per binding. Wildcard domain bindings are not supported.

Moving a service to a tier in another region is done with the CLI, `abcli service update <service> --tier <tier> --region <region>`, not the console. When it moves, its hostname changes. A domain verified by CNAME goes back to waiting with "The service hostname changed. Update the CNAME and check DNS again." Point the CNAME at the new hostname and check DNS again. A domain verified by TXT stays verified, but still needs its CNAME updated before traffic reaches the service in the new region.

### Root domains

For a root domain such as `example.com`, use your DNS provider's CNAME flattening, ALIAS, or ANAME record to point to the service hostname. Also add the `_angelbase.example.com` TXT record and token shown in the console, then check DNS.

Root domains require TXT verification because flattening hides the original CNAME. If your DNS provider cannot point a root domain this way, connect `www.example.com` and redirect the root domain at the provider.

### Proxies and HTTPS

CNAME verification requires a directly visible CNAME. When using Cloudflare, choose **CNAME + TXT (Cloudflare Proxy)** and keep the provided TXT record in place. Switching verification methods clears verification until the new record is checked.

![A custom domain with CNAME and TXT records, before the domain is ready](/img/networking/root-domain-txt.png)

Automatic HTTPS requires DNS to point directly to angelbase's load balancer. For a Cloudflare-proxied setup, use a Cloudflare [Origin Certificate](https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/). Upload the PEM certificate chain and its matching, unencrypted PEM private key. The certificate must cover the hostname.

![Use your own certificate dialog, with a certificate pasted and the private key blurred](/img/networking/origin-certificate.png)

![A custom domain marked Ready, with an uploaded certificate and an expiry warning](/img/networking/domain-verified.png)

Uploaded certificates are not renewed automatically. The console warns before they expire; replace them in time, and check that your proxy trusts the origin certificate. Switching back to automatic HTTPS removes the uploaded pair.

## Route a path to another service

Owners and admins can use **Traffic > Routes** at `/app/ns/<namespace>/services/<service>/traffic` on a web service to send paths to its own additional ports, or another public web service's primary port in the same namespace. Other services' additional ports and private applications cannot be selected.

![Routes on the Traffic tab](/img/networking/service-routes.png)

Choose **Add route**, enter a path such as `/api`, and select the target service and destination port. Selecting another service locks **Destination port**, because only its primary port can be reached. For this service, only additional ports are selectable; primary already receives unmatched requests. By default, a prefix route matches the path and everything below it, and keeps the path: `/api/users` arrives at the target as `/api/users`.

![Add route dialog](/img/networking/route-dialog.png)

Under **Options**, choose **Strip path** if the target expects `/users` instead. With Strip path on, a visit to `/api` is redirected to `/api/` so that relative links in the target's pages stay under `/api/`. Choose **Exact** if only the single path should match. More specific paths take priority. Traffic that matches no route stays with the original service.

Routes apply to the original service's default hostname and its custom domains. Make sure the target generates links and asset URLs that work under the public path.

Public traffic protections also apply to these routes. See [Public traffic](services/public-traffic.md).

## Connect services privately

A private network lets services within a namespace reach each other by name. Use it to connect a web service to a private database, for example.

A network belongs to one region, chosen when you create it. Only services in that region can join it, so put the services that talk to each other in the same region.

The **Networks** page is `/app/ns/<namespace>/networks`.

![Networks page with no networks yet](/img/networking/networks-list.png)

1. Open **Networks** and choose **Create network**.
2. Enter a name such as `backend`, choose the region of the services that will join it, and use the suggested private IP range, or another allowed non-overlapping range.
3. Join both services to it, during creation or from the **Private network** card on each service's **Settings** tab.
4. Copy the private hostname from the console and use it with the target application's port and credentials.

![Create a network dialog with the name placeholder and suggested IP range 10.10.0.0/16](/img/networking/create-network.png)

For a service named `database` on network `backend`, the hostname is `database.backend.internal`. Use this name instead of a cell's IP address: addresses can change during deployments. For PostgreSQL, an application connection string might use `database.backend.internal:5432` as the host and port. A sleeping [On-demand](services/scaling.md#on-demand) service is not reachable at its private hostname until a public request, a deployment, or the **Shell** tab wakes it.

Each service joins at most one network. Names resolve only inside that network, and all ports between its members are reachable. Keep application authentication enabled and join staging services only when they should reach the network's other services.

Changing membership replaces the service's cells. A service in a network can't change to a tier in another region; leave the network first. The move itself is done with the CLI (`abcli service update <service> --tier <tier> --region <region>`), not the console. Network names, regions, and ranges are fixed; create a replacement network to change them. Move all services out before deleting a network.
