---
title: workerd
description: "Run Cloudflare Workers projects on angelbase with workerd: deploy a wrangler project or a single-file Worker, keep data on a volume, and see which Cloudflare features aren't available."
---

workerd runs Cloudflare Workers projects. A project made with `npm create cloudflare` deploys as it is, TypeScript included.

KV, D1, R2, Durable Objects, and other bindings work on angelbase, with their data kept on your service rather than in a Cloudflare account. Some Cloudflare products aren't available. See [Limitations](#limitations).

## Deploy a Workers project

Your repository needs a `wrangler.json` or `wrangler.jsonc`. If it has a `wrangler.toml`, convert it to `wrangler.jsonc` first.

1. [Create a service](../services/create-service.md) from the repository and choose **workerd** on the **Runtime** tab.
2. Set the build script to `npm install`.
3. Keep the suggested start command.
4. Deploy.

During the build, npm warns that some install scripts were blocked. That's expected and doesn't affect your app.

Don't run `wrangler deploy` from your service: it publishes to Cloudflare, not angelbase.

## Write a single-file Worker

In the [code editor](../services/source-editor.md), a service is a single Worker file, `index.js`, with no config. Leave the build script empty.

```js
export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);

    if (pathname === "/") {
      return new Response("Hello from angelbase!");
    }

    return Response.json({ error: "Not Found" }, { status: 404 });
  },
};
```

A single file can't use npm packages or bindings. Deploy a repository with a wrangler config for those.

## Your wrangler config

angelbase uses the parts of your config that describe the Worker: its name, entry file, compatibility date and flags, `vars`, bindings, Durable Objects and their migrations, cron triggers, and static assets.

Settings that only apply to Cloudflare's platform, such as `routes`, `account_id`, `observability`, `services`, and `env` sections, are ignored. The service log lists them when it starts, and you can leave them in your file.

Set `compatibility_date` to today or earlier. A very recent date can be newer than the runtime supports yet; if the service doesn't start, use an earlier date.

## Keep data

Your Worker's data, such as KV entries, D1 databases, R2 objects, and Durable Objects, starts empty on angelbase.

By default it's lost whenever the service restarts or is deployed. To keep it, [add a volume](../storage.md). A service with a volume runs one cell.

## Variables and secrets

Your Worker reads `env` values from `vars` in the wrangler config. The service's [environment variables](../services/environment.md) don't appear in `env`.

To use a secret, add it to `secrets_store_secrets` in the config. Then, on the **Environment** tab, add a secret variable named `WORKERD_SECRET_` followed by the secret's name in capitals, with dashes as underscores. For a secret named `api-key`, that's `WORKERD_SECRET_API_KEY`.

## Requests and logs

- `request.url` starts with `https://` when the client used HTTPS.
- The `CF-Connecting-IP` header has the client's IP address, as it does on Cloudflare.
- `console.log` output and errors appear in the service's logs.

The runtime needs at least 0.5 CPU and 512 MB of memory. Public web services can use [On-demand](../services/scaling.md#on-demand).

## Limitations

workerd runs your Worker code the way Cloudflare does, but not Cloudflare's whole platform. On angelbase:

- These Cloudflare products aren't available: Workers AI, AI Search, Vectorize, Hyperdrive, Browser Rendering, Images, Stream, Media Transformations, Email Workers, Containers, Pipelines, Workers for Platforms, VPC Services, and mTLS certificates.
- KV, D1, R2, Queues, Workflows, cron triggers, static assets, caching, secrets, and rate limits work, but they're simpler than Cloudflare's hosted versions. Rate limits reset when the service restarts.
- Secrets are read-only from your Worker.
- Calling other Workers through service bindings isn't supported.
- Python Workers aren't supported.
- Data isn't shared between cells. Keep a service that stores data at one cell, with a volume.

Cloudflare's [workerd repository](https://github.com/cloudflare/workerd) has more detail on what each feature supports.
