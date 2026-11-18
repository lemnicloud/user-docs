---
title: Public traffic
---

Public traffic is optional HTTP addons that run before requests reach your service. You can turn protections on or off without a deploy.

On a public web service, open the **Traffic** tab and use the **Public traffic** card. Private applications and workers have no Traffic tab. The card lists the protections available to you.

## Anubis bot protection

Before a visitor first reaches the site, their browser solves a small proof-of-work check. It's automatic, takes a moment, and needs no clicking or captcha. After that, the visitor gets through. This stops scrapers and AI crawlers that hammer sites.

If this protection is unavailable, your site is unavailable.

These paths are always let through without a check:

- `/.well-known/*`, for example certificate and app verification files
- the favicon (`ico`, `png`, `gif`, `jpg`, `jpeg` or `svg`)
- `/robots.txt` and `/sitemap.xml`
- WordPress sitemap indexes at `/wp-sitemap.xml` and `/sitemap_index.xml`, for GET and HEAD requests

Search engines that are verified by their published IP ranges also get through, so SEO isn't hurt:

- Google (common crawlers)
- Bing
- DuckDuckGo
- Apple (Applebot)
- Qwant
- Mojeek
- Seznam
- Ibou

A bot that only claims to be Googlebot, but doesn't come from Google's addresses, still gets the check.

Everyone else gets the check. It uses a fast algorithm at difficulty 4, which is light for real browsers. Visitors need JavaScript enabled. API clients, webhooks, uptime monitors, RSS readers and other non-browser clients will be challenged, so leave this off for services that serve APIs or webhooks, or use a separate service for those.

## CrowdSec IP protection

Banned IP addresses get a blocked page.

## CrowdSec AppSec

Suspicious requests are blocked. By default, large uploads (over 64 KiB) or uploads with no known size are rejected, so leave this off for upload-heavy apps, or test it first.

## Using them together

You can turn on more than one at the same time. They run in this order: Anubis bot protection, then CrowdSec IP protection, then CrowdSec AppSec. Changes apply without redeploying.

## What visitors see

Blocked visitors see a blocked page. With Anubis bot protection turned on, some visitors see a challenge first.

## What's covered

These settings apply to the service's default address, its custom domains, and its path routes, including paths that send traffic to another service.

## Good to know

- A [branch](branches.md) copies these settings when you create it.
- The [New service](create-service.md) flow doesn't include these protections. Turn them on after the service exists.
- Only people who can edit the namespace can change them.
