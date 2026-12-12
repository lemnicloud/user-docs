# angelbase user documentation

[![License: BSD-3-Clause](https://img.shields.io/badge/license-BSD--3--Clause-blue.svg)](LICENSE)

The end-user documentation for [angelbase](https://angelbase.ai.id), a fly.io/Heroku-style platform that runs every service in its own FreeBSD jail. The site is published at **[angelbase.ai.id/docs](https://angelbase.ai.id/docs/)**.

This is a standalone [Docusaurus](https://docusaurus.io/) site. It owns its Markdown content, theme, build and deployment, and builds to static files that any web server can host. In the reference deployment it is served at `/docs/` on the same origin as the console and API.

## How it fits into angelbase

angelbase is split across several public repositories in the [lemnicloud](https://github.com/lemnicloud) organization:

| Repository | Role |
|---|---|
| [backend](https://github.com/lemnicloud/backend) | Control plane: API, `abcli` CLI, MCP server. Serves this site's build at `/docs/`, `/llms.txt` and the Markdown variants. |
| [frontend](https://github.com/lemnicloud/frontend) | Web console, landing page and legal pages |
| [runner](https://github.com/lemnicloud/runner) | Per-host agent that runs services in FreeBSD jails |
| [runtimes](https://github.com/lemnicloud/runtimes) | Runtime and application catalog shown in these guides |
| [kproxy](https://github.com/lemnicloud/kproxy) | Edge proxy for service traffic |
| [kproxy-logs-ingest](https://github.com/lemnicloud/kproxy-logs-ingest) | Ships kproxy access logs to VictoriaLogs |
| [cli](https://github.com/lemnicloud/cli) | Command-line client referenced by the guides |
| **user-docs** | This repository |

## Features

- Guides for the console: getting started, services, runtimes, applications, storage, pages, backups, scheduled jobs, domains and networks, secrets, members, accounts and billing, settings, activity, API keys, MCP and troubleshooting.
- Runtime and application catalog pages generated from the [runtimes](https://github.com/lemnicloud/runtimes) catalog.
- In-browser full-text search with [Pagefind](https://pagefind.app/); no search server.
- A Markdown copy of every page, plus `llms.txt` and `llms-full.txt`, for AI agents.
- Sitemap, `robots.txt`, structured data and Open Graph metadata.
- Light and dark themes that match the console.

## Tech stack

| Layer | Choice |
|---|---|
| Site generator | Docusaurus 3, React 19 |
| Search | Pagefind |
| Content | Markdown and MDX |
| Package manager | Bun 1.4.4 |

## Requirements

- Node.js 20 or newer.
- [Bun](https://bun.sh/) 1.4.4 (pinned in `packageManager`; dependencies are locked in `bun.lock`).
- Python 3 only for `make`, which packs the build into a tarball.
- `ssh` and `scp` only for `make deploy`.

## Develop locally

```sh
bun install --frozen-lockfile
bun run start
```

Open `http://localhost:3000/docs/`. Changes reload live. The development server does not generate the search index; to test search, use `bun run build && bun run serve`.

### Configuration

| Variable | Default | Used for |
|---|---|---|
| `SITE_URL` | `https://angelbase.ai.id` | Canonical URLs, sitemap, `robots.txt`, structured data and `llms.txt` links |

```sh
SITE_URL=https://console.example.com bun run build
```

The sitemap also lists the console's landing and legal pages. When a `frontend` checkout sits beside this repository (`../frontend`), their `lastmod` dates come from its files; otherwise they are omitted.

### Writing docs

- Pages live in `docs/` as Markdown or MDX, grouped in folders by sidebar category.
- Add every new page to `sidebars.js`. A page that is not listed is not checked, indexed or exported to `llms.txt`.
- Give each page a `title` and a `description` in its front matter; the LLM check fails without a description.
- Use ordinary Markdown, admonitions such as `:::tip` and the components the Markdown exporter supports, such as `<CatalogGrid>`. An unsupported MDX component fails the build until `scripts/llms-lib.cjs` learns to convert it.
- Put images under `static/img/<topic>/` and link them as `/img/<topic>/<file>.png`.
- Write for people using the console, not for operators. Use the console's current labels, explain when a change takes effect, and call out data-loss consequences where they matter. Describe shipped behavior only.
- Never include real credentials, customer data or private hostnames.

Internal links are checked on every build; a broken link fails it.

### Runtime catalog data

The runtime and application pages render `<CatalogGrid>` from catalog data that `plugins/catalog.js` loads at build time:

- If a [runtimes](https://github.com/lemnicloud/runtimes) checkout sits beside this repository (`../runtimes/catalog`), the plugin reads every enabled, non-base `runtime.json` there and copies the icons into `static/img/catalog/`.
- Otherwise it uses the committed snapshot in `src/data/catalog.json`.

To update the snapshot after the catalog changes, check out `runtimes` beside this repository and run:

```sh
bun run refresh:catalog
```

Commit the updated `src/data/catalog.json` and any new or changed icons in `static/img/catalog/`.

## Build

```sh
bun run build          # Docusaurus build, then the Pagefind index
bun run check:search   # query the built search index
bun run check:llms     # check the Markdown copies and llms.txt
bun run serve          # serve build/ locally
```

The output is a static site in `build/`. `bun run clear` removes the Docusaurus cache.

`make` runs the full release build: locked install, build, both checks, and a GNU-format tarball, `angelcloud-user-docs.tgz`, packed with Python's `tarfile` so FreeBSD `tar` can extract it without macOS metadata.

### URLs

`baseUrl: '/docs/'` prefixes every page and asset. The docs plugin uses `routeBasePath: '/'`, so pages do not get a second `/docs` prefix. With trailing slashes on, each page is a directory with an `index.html`, so direct links and refreshes work on a plain static server.

### Search

`bun run build` indexes the generated article HTML into `build/pagefind/`. `pagefind.yml` limits indexing to article content. The navbar search (Cmd+K / Ctrl+K) loads index chunks on demand in the browser and supports quoted exact phrases. `check:search` runs the generated Pagefind bundle against the built index to confirm that phrases, body text, section anchors and `/docs/` result URLs work.

### Markdown for AI agents

`plugins/llms.js` runs after each build and writes, from `docs/` and the order in `sidebars.js`:

- A Markdown copy of every page beside its HTML: `/docs/mcp/` becomes `build/mcp.md` and `/docs/` becomes `build/index.md`. Front matter, imports and comments are dropped, admonitions become blockquotes, `<CatalogGrid>` becomes a list, and links point to the other pages' `.md` copies.
- `build/llms.txt`, an index in the [llms.txt](https://llmstxt.org/) format.
- `build/llms-full.txt`, every page in sidebar order.

Every page also gets a `<link rel="alternate" type="text/markdown">` and **Copy Markdown** / **View .md** controls. `check:llms` verifies the copies, links and descriptions.

## Project layout

| Path | Contents |
|---|---|
| `docs/` | Markdown and MDX pages |
| `sidebars.js` | Navigation order and categories |
| `docusaurus.config.js` | Site URL, navbar, sitemap, plugins and theme |
| `plugins/` | Catalog data, `robots.txt`, 404 `noindex` and `llms.txt` generators |
| `scripts/` | Search and LLM checks, catalog refresh |
| `src/components/`, `src/theme/`, `src/css/` | Components, theme overrides and styles |
| `src/data/catalog.json` | Committed runtime catalog snapshot |
| `static/` | Images and files copied verbatim |
| `deploy/` | Deploy scripts and a reference proxy excerpt |

## Deployment

The build is static, so you can publish `build/` to any static host under `/docs/`. With the angelbase backend running with `--consoleDir`, install it as `www/docs` in the backend's application directory, beside `www/console`, or point the backend at it with `--docsDir`. The backend then serves:

- `/docs/` pages, including the generated `404.html` for unknown paths;
- `/docs/<page>.md`, and a page's Markdown when the request's `Accept` header prefers `text/markdown`;
- `/llms.txt`, `/llms-full.txt`, `/docs.md`, and the `llms.txt` index as Markdown at `/` when requested.

The backend does not redirect `/docs` to `/docs/` or serve `/sitemap.xml` and `/robots.txt` at the site root. A reverse proxy in front of the backend can add these. [`deploy/Caddyfile`](deploy/Caddyfile) is the excerpt of a Caddy site block used for that in the reference deployment; it is not a standalone configuration, and its paths and backend address must match your own setup. After changing your proxy configuration, validate and reload it with that proxy's own tooling.

### make deploy

`make deploy` builds the archive, copies it and `deploy/install.sh` to the host over SSH, extracts it into a staging directory, checks for `index.html` and `assets/`, sets ownership to `root:wheel` with `sudo`, and replaces `APP/www/docs`. It keeps no previous release, and neither the backend nor the proxy is restarted or reloaded. The install script targets FreeBSD hosts.

`HOST` (an SSH destination) and `APP` (the backend's application directory) are required:

```sh
make deploy HOST=deploy@backend.example.com APP=/srv/apps/angelcloud-backend.service
```

To avoid typing them each time, put them in an untracked `local.mk`, which the Makefile includes when present:

```make
HOST = deploy@backend.example.com
APP  = /srv/apps/angelcloud-backend.service
```

`SITE_URL` is read from the environment: `SITE_URL=https://console.example.com make deploy`.

To redeploy an existing archive without rebuilding:

```sh
sh deploy/deploy.sh deploy@backend.example.com /srv/apps/angelcloud-backend.service angelcloud-user-docs.tgz
```

### Verify a release

- `/docs/` and a deep page such as `/docs/get-started/first-deploy/` return 200 when opened directly.
- `/docs/get-started/first-deploy.md` returns Markdown.
- An asset under `/docs/assets/` has the correct content type.
- An unknown docs path returns 404 with the docs 404 page.
- If you use a proxy for them, `/docs` redirects to `/docs/` and `/sitemap.xml` and `/robots.txt` are served.
- `/app/` and the API still work.

## Contributing

This project does not accept external contributions at this time. Bug reports
with a clear reproduction are welcome as issues; security reports should go
through [SECURITY.md](SECURITY.md). See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Please report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

BSD-3-Clause. See [LICENSE](LICENSE).
