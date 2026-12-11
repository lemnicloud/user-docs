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

The page's **Upload files** card shows the volume's S3 endpoint and the command:

```sh
aws s3 sync ./dist s3://<volume> \
  --endpoint-url https://<namespace slug>.<s3 domain>
```

You need an S3 key with write access to the namespace, from **Secrets**. Files are visible as soon as the upload finishes. Re-running the sync replaces changed files; `--delete` removes files that are no longer in the build directory.

The command syncs whatever directory you give it, so be careful with files such as `.env` or `.git/`. Everything in the volume is readable by anyone who knows the address, including after the page is deleted.

## How requests are served

- `/` serves `index.html`.
- `/about` serves `about.html`, or `about/index.html` with a redirect to `/about/`.
- `/docs/v1.2` serves `docs/v1.2.html`; a dotted name is a name, not a file extension.
- With **Single-page app** on, a path with no file that has no extension serves `index.html`, so the application's router handles it.
- A missing path serves the volume's `404.html` when it has one, otherwise a branded 404 page.

Files get their content type from their extension: HTML, CSS, JavaScript, JSON, images, fonts, and the usual media types. Unknown extensions download as `application/octet-stream`. HTML is never cached (`no-cache`), so a new deploy shows up right away; other files are cached for 60 seconds.

## Connect, disconnect, and delete

A page serves one public, standalone volume in its own region. A volume attached to a service can't be served by a page, and a volume a page serves can't be attached to a service or deleted until the page disconnects it.

Deleting a page stops the site immediately. The volume and its public S3 access stay; delete the volume separately if you no longer need it.
