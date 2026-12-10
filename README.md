# angelcloud user documentation

The end-user documentation site for **angelcloud**, a self-hosted PaaS that runs every service in its own FreeBSD jail.

This is an independent [Docusaurus](https://docusaurus.io/) site. It owns its Markdown content, theme, dependencies, build and deployment. It intentionally does not import the console source or the internal design documents in the `docs` repository.

The site is built as static files and can be served from any web server. In the reference deployment it lives at `/docs/` on the same origin as the console and API.

## Requirements

- Node.js 20 or newer.
- [Bun](https://bun.sh/) 1.4.4, matching the platform's other frontends.
- Python 3 only for the optional packaging step in `make`.

## Develop

```sh
bun install --frozen-lockfile
bun run start
```

Open `http://localhost:3000/docs/`. Changes reload live.

| Path | Contents |
|---|---|
| `docs/` | Markdown and MDX source, organized by sidebar category |
| `sidebars.js` | Navigation order and categories |
| `docusaurus.config.js` | Site URL, navbar, footer, plugins, theme |
| `plugins/` | Catalog, robots, 404-noindex and `llms.txt` generators |
| `scripts/` | Search and LLM-output checks, catalog refresh |
| `src/` | Theme components and CSS |
| `static/` | Images, favicon and files copied verbatim |
| `deploy/` | Reference static-host deployment helper |
| `build/` | Generated site (not committed) |

## Build

```sh
bun run build     # Docusaurus build, then Pagefind search index
bun run serve     # serve build/ locally
```

The production build checks internal links and renders every page; broken links fail the build. The output is a static site in `build/`. Docusaurus is needed only at build time.

`make` performs the full release build: locked install, Docusaurus build, search check, LLM check, and a GNU-format tarball (`angelcloud-user-docs.tgz`) without macOS metadata. The archive is what the deploy helper uploads.

## Publish under /docs

The intended public address is your console origin plus `/docs/`, for example `https://console.example.com/docs/`. Set `SITE_URL` at build time for any other origin:

```sh
SITE_URL=https://console.example.com bun run build
```

`baseUrl: '/docs/'` prefixes generated asset and page URLs. The docs plugin uses `routeBasePath: '/'`, so pages do not get a second `/docs` prefix. Trailing slashes emit each article as a directory with `index.html`, allowing direct links and refreshes on a standard static server.

Deploy from this directory:

```sh
make deploy HOST=your-host.example.com APP=/srv/apps/angelcloud-backend.service

# Or build for a different public origin:
SITE_URL=https://console.example.com make deploy HOST=your-host.example.com APP=/srv/apps/angelcloud-backend.service
```

> The Makefile defaults describe the maintainers' development host. Pass `HOST` and `APP` for your own deployment. Pass `SITE_URL` in the environment if the build should use a different origin; the Makefile does not export its own variable.

The deploy script uploads the archive over SSH/SCP, extracts it beside the destination, checks for `index.html` and `assets/`, fixes ownership and permissions, then replaces the target `www/docs` directory. It keeps no previous release; run one deployment at a time. The backend and console are not restarted. To redeploy an existing archive without rebuilding:

```sh
sh deploy/deploy.sh HOST APP angelcloud-user-docs.tgz
```

### Routing

The docs are static files. Serve them at `/docs/` from the same origin as the console, or from any static host. In the reference deployment, a Caddy site block in front of the backend serves `/docs/` from `www/docs` and sends `.md` requests — or requests whose `Accept` prefers Markdown — to the backend. `/docs` redirects to `/docs/`; missing files return the generated `404.html` with status 404.

[`deploy/Caddyfile`](deploy/Caddyfile) records the routing directives used in that existing site block. It is a **site-block excerpt**, not a standalone server configuration. Keep the host's TLS, logging and access restrictions around it.

After changing the host configuration, validate and reload it with your proxy's own tooling. For Caddy that is:

```sh
ssh your-host.example.com 'sudo service caddy configtest && sudo service caddy reload'
```

Normal content updates only require `make deploy`; they do not change or reload the proxy.

## Search

The navbar search uses [Pagefind](https://pagefind.app/). `bun run build` builds Docusaurus, then indexes the generated guide HTML into `build/pagefind/`. `pagefind.yml` limits indexing to articles, excluding navigation, popup UI and the 404 page. Titles, headings, paragraphs, tables and code are searchable.

Click the navbar search button or press Cmd+K / Ctrl+K. Arrow keys select a result; Enter opens the matching section. Escape, Close, or a click on the backdrop dismisses it. The dialog traps focus and makes the page behind it inert. Search colors and fonts use the console palette; results include highlighted excerpts and support quoted exact phrases.

Pagefind searches in the browser and loads index chunks on demand. `make deploy` publishes the whole search bundle; no backend or proxy change is needed. Development mode does not generate the search bundle, so test search with `bun run build && bun run serve`.

```sh
bun run check:search
```

The check executes the generated Pagefind JavaScript and WASM against the built index, covering quoted phrases, environment variables, body-only text, section anchors and `/docs/` result URLs.

## Markdown for AI agents

`plugins/llms.js` runs after each build and writes, from `docs/` and the order in `sidebars.js`:

- **A Markdown copy of every page** beside its HTML: `/docs/mcp/` becomes `build/mcp.md`, `/docs/get-started/first-deploy/` becomes `build/get-started/first-deploy.md`, and `/docs/` becomes `build/index.md`. Each starts with the title and a `Source:` line. Front matter, imports and comments are dropped; admonitions become blockquotes; `<CatalogGrid>` becomes a list; links point to the other pages' `.md` copies. Any unsupported MDX component fails the build until `scripts/llms-lib.cjs` learns to convert it.
- **`build/llms.txt`**, an index in the [llms.txt](https://llmstxt.org/) format: agent entry points (MCP server, OAuth metadata, abcli, API reference), then every sidebar category with each page's title, `.md` address and description.
- **`build/llms-full.txt`**, every page in sidebar order in one file.

Every page also gets `<link rel="alternate" type="text/markdown">` and **Copy Markdown** / **View .md** controls beside the breadcrumbs. `bun run check:llms` verifies that every sidebar page has its `.md` copy and alternate link, that every page has a description, that no MDX or `:::` fences remain, and that every docs link in the generated files resolves.

The backend serves `/llms.txt`, `/llms-full.txt`, `/docs.md` and `/docs/<page>.md` from the deployed `www/docs`, and answers `/` and `/docs/<page>/` with Markdown when `Accept` prefers it over HTML.

## Sitemap and crawler discovery

Docusaurus generates `build/sitemap.xml` from the documentation routes, with the public landing page added through the sitemap plugin. It excludes the console, API and error pages. The `plugins/robots.js` build hook generates `robots.txt` from `SITE_URL` and points crawlers at the root sitemap.

The reference proxy serves `/sitemap.xml` and `/robots.txt` from the docs build directory at the site root. Keep that handler when updating the host configuration. New pages enter the sitemap automatically on the next build and deploy.

## Verify a release

Check that:

- `/docs` redirects to `/docs/`.
- `/docs/` returns 200.
- A deep page such as `/docs/get-started/first-deploy/` works when opened directly.
- An asset under `/docs/assets/` has the correct content type.
- An unknown docs path returns 404.
- `/app/`, API requests and interactive shell connections still work through the existing proxy.
- `bun run check:search` and `bun run check:llms` pass.

## Content conventions

Write for people using the console, not for operators reading the schema. Use the console's current labels, explain when a change takes effect, and call out data-loss consequences at the step where they matter. Avoid internal collection names, protocol details and proposals from the design repository. Describe shipped behavior only.

- Put a `description` in each page's front matter; the LLM checks require it.
- Use ordinary Markdown or supported MDX. Unsupported components fail the build.
- Never include real credentials, customer data, or private hostnames.
- Keep navigation in `sidebars.js`; an unlisted page is not checked or indexed.
- Update the content-only examples when guide wording changes.

## Related repositories

| Repository | Role |
|---|---|
| `frontend` | Console and landing page |
| `backend` | Serves the built docs at `/docs/`, `/llms.txt` and Markdown variants |
| `docs` | Internal design documents (not this site) |
| `cli` | Command-line client referenced by the guides |
| `runtimes` | Runtime catalog documented in the guides |

## License

BSD-3-Clause. See [LICENSE](LICENSE).
