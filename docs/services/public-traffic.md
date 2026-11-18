---
title: Public traffic
---

Public traffic is optional HTTP protection that runs before requests reach your service. You can turn protections on or off without a deploy.

On a public web service, open the **Traffic** tab and use the **Public traffic** card. Private applications and workers have no Traffic tab. The card lists the protections available to you.

## Anubis bot protection

Visitors may see a challenge first. If this protection is unavailable, your site is unavailable.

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
