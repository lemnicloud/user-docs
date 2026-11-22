---
title: Public traffic
description: "Turn on optional HTTP addons in front of a public angelcloud service, such as bot protection and a web application firewall, without a new deploy."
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

CrowdSec watches the platform's HTTP access logs for your service and spots bad behavior, then bans the IP for 4 hours. The ban also applies to a whole IP range when the alert is for a range.

It looks for behavior such as:

- probing for admin panels
- probing for sensitive files such as `.env` or `.git`
- path traversal, SQL injection and XSS probing
- login brute force
- known bad or scanner user agents
- aggressive crawling of non-static pages
- WordPress scans
- open-proxy abuse and backdoor attempts
- attempts to exploit well-known vulnerabilities, including Log4Shell, Spring4Shell, Confluence, Fortinet, F5, VMware, Grafana and many more

It is also connected to CrowdSec's community network, so IPs reported as attackers by other CrowdSec users are blocked too. Well-known good actors, such as major search engine crawlers and CDNs, are let through so they aren't banned.

A banned visitor gets a blocked page for those 4 hours.

## CrowdSec AppSec

CrowdSec AppSec is a web application firewall. It inspects each request before it reaches your app and blocks known attacks inline.

It carries virtual patches for hundreds of known vulnerabilities in popular software, including WordPress plugins, Laravel debug mode, the Symfony profiler, exposed `.env` or `.git/config` files, Confluence, Jenkins, Ivanti, MOVEit, a Next.js middleware bypass and more. The rules are kept up to date, so an outdated plugin gets some protection even before you update it. That isn't a replacement for updating.

It also has generic rules, for example blocking PHP files run from WordPress uploads, listing of the uploads folder, and server-side template injection. Requests with no user agent may be flagged.

By default, large uploads (over 64 KiB) or uploads with no known size are rejected, so leave this off for upload-heavy apps, or test it first.

If CrowdSec IP protection is also on, AppSec blocks feed CrowdSec alerts.

If a legitimate request gets blocked, for example an unusual API payload, try turning AppSec off for that service.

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
