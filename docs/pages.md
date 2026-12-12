---
title: Pages
description: "Publish a static site from a public volume, upload a build with aws s3 sync, and choose clean URLs, an SPA fallback, or a custom 404 page."
---

**Pages** at `/app/ns/<namespace>/pages` publishes a static website from one of the namespace's public volumes. A page owns a hostname and the rules for serving the files; the volume owns the files. Anything you upload with an S3 client is live immediately, and there are no builds, versions, or deploys.

## Create a page

1. Open **Pages** and choose **New page**.
2. Choose a name and a region that offers Pages. The name and region can't be changed later; create another page instead.
3. Optionally connect a public volume now, and turn on **Single-page app** if the site is a client-rendered application.
4. Upload a build to the volume. The page's address is `<name>.<namespace slug>.<pages domain>`.

A page without a volume still owns its address and answers **503** until a volume is connected. Creating a dedicated public volume from the page is fine, but it is a choice: connecting an existing volume never turns **Public** on for you.

## Upload a build

The page's **Publish an update** card shows the volume's S3 endpoint and the command:

```sh
aws s3 sync ./dist s3://<volume> \
  --endpoint-url https://<namespace slug>.<s3 domain>
```

You need an S3 key with write access to the namespace, from **Secrets**. Files are visible as soon as the upload finishes. Re-running the sync replaces changed files; `--delete` removes files that are no longer in the build directory.

The command syncs whatever directory you give it, so be careful with files such as `.env` or `.git/`. Everything in the volume is readable by anyone who knows the address, including after the page is deleted.

## Serve a folder

A page serves the whole volume by default. To serve one folder of it instead, such as `/static`, set **Root folder** on the page's **Settings** tab. Every path then resolves inside that folder: `/` serves `static/index.html`, and a missing path serves `static/404.html`. Files outside the folder aren't served by the page, though they stay readable over the volume's S3 address.

With a root folder set, the upload command syncs into it, for example `s3://<volume>/static`.

## How requests are served

- `/` serves `index.html`.
- `/about` serves `about.html`, or `about/index.html` with a redirect to `/about/`.
- `/docs/v1.2` serves `docs/v1.2.html`; a dotted name is a name, not a file extension.
- With **Single-page app** on, a path with no file that has no extension serves `index.html`, so the application's router handles it.
- A missing path serves the volume's `404.html` when it has one, otherwise a branded 404 page.

Files get their content type from their extension: HTML, CSS, JavaScript, JSON, images, fonts, and the usual media types. Unknown extensions download as `application/octet-stream`. HTML is never cached (`no-cache`), so a new deploy shows up right away; other files are cached for 60 seconds.

## Custom domains

A page can serve on your own hostname, exactly like a service's [custom domain](domains-and-networks.md#add-a-custom-domain). Open the page's **Domains** tab and add a domain such as `docs.example.com` or `example.com`.

1. Point its CNAME at the page address shown in the console, for example `blog.acme.pages.example`. Keep the record DNS-only unless you verify with TXT.
2. Check DNS. Once verified, the domain is served over HTTPS with the same files as the page address.
3. To send the page address to the custom domain, choose it under **Default address**. Only one domain per page can be the redirect target, and it must be verified first. Your other domains keep serving the page.

A root domain (`example.com`) uses the same CNAME flattening or ALIAS record and the `_angelbase` TXT record as a service. Verification and HTTPS work even if the page has no volume or is turned off; the domain then serves the page's unavailable notice.

If you rename the page's namespace or the operator changes the region's pages domain, the page address changes. A CNAME-verified domain goes back to waiting; point it at the new address and check DNS again. A TXT-verified domain stays verified but still needs its CNAME updated.

Deleting a page removes its domains. If you create a page with the same name again, it can't inherit a deleted page's DNS records; use a different name, or verify with TXT.

## Connect, disconnect, and delete

A page serves one public S3 volume in its own region. The volume can also be attached to a service, so an application can write the files the page serves. Several pages can share a volume: give each its own **Root folder**, such as `/blog` and `/docs`, and upload each site into its folder. A volume pages serve can't be deleted until every page disconnects it.

Deleting a page stops the site immediately. The volume and its public S3 access stay; delete the volume separately if you no longer need it.
