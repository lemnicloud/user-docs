# angelcloud user documentation

An independent Docusaurus site for angelcloud users. This codebase owns its Markdown content, theme configuration, dependencies, build, and deployment. It does not import the console or internal design documents.

## Develop

Use Node.js 20 or newer and Bun 1.4.4 (the package manager used by the other angelcloud frontend).

```sh
bun install --frozen-lockfile
bun run start
```

Open `http://localhost:3000/docs/`. Content is in `docs/`, navigation in `sidebars.js`, and configuration in `docusaurus.config.js`. The standard Docusaurus classic theme provides mobile navigation, an outline, previous/next links, code highlighting, and light/dark themes.

The production build checks internal links and renders every page:

```sh
bun run build
bun run serve
```

The static artifact is `build/`. Docusaurus is needed at build time; production only needs a static file server. No application database or authentication is required.

## Publish at /docs

The intended public address is `https://angelbase.ai.id/docs/`. To target another origin, set `SITE_URL` during the build:

```sh
SITE_URL=https://cloud.example.com bun run build
```

`baseUrl: '/docs/'` sets all generated asset and page URLs. The docs plugin uses `routeBasePath: '/'` so the site does not acquire a second `/docs` prefix. Trailing slashes emit each article as a directory with `index.html`, allowing direct links and refreshes on a standard static server.

Build and deploy from this directory:

```sh
make          # build and pack angelcloud-user-docs.tgz
make deploy   # build, upload, and replace www/docs
```

Defaults match the other angelcloud repositories:

| Variable | Default |
| --- | --- |
| `HOST` | `edge.lemniskett.moe` |
| `APP` | `/data/srv/apps/angelcloud-backend.service` |

For another host or application directory:

```sh
make deploy HOST=your-edge.example.com APP=/path/to/angelcloud-backend.service
```

The build uses locked dependencies and creates a GNU-format archive without macOS metadata. Deployment uses SSH, SCP, and remote `sudo` to extract the static files into a staging directory beside the destination. It checks for `index.html` and `assets/`, sets `root:wheel` ownership and readable permissions, then replaces **`/data/srv/apps/angelcloud-backend.service/www/docs`** with the contents of `build/`.

No backup or previous release is retained. Extraction and validation happen before replacement; the final removal and rename have a brief gap. Deployments should run one at a time. Temporary uploads and staging files are cleaned up. The backend and console are not restarted. To redeploy the existing archive without rebuilding, run `sh deploy/deploy.sh HOST APP angelcloud-user-docs.tgz`.

### Routing on the existing host

Caddy, configured in `/data/srv/apps/caddy.service/conf/Caddyfile`, serves `/docs/` directly from `www/docs`, except `.md` requests and requests whose `Accept` names `text/markdown`, which go to the backend. `/docs` redirects to `/docs/`. Missing documentation files serve the generated `404.html` with HTTP status 404. Other requests continue through the backend proxy at `127.0.0.1:3000`.

`deploy/Caddyfile` records the routing directives used inside that existing site block. It is a **site-block excerpt**, not a standalone server configuration. Keep the host's existing TLS, logging, and access restrictions around these directives. No extra gateway service or change to the platform edge's `console_upstream` is needed for this host.

After changing the host configuration, validate and reload it:

```sh
ssh edge.lemniskett.moe 'sudo service caddy configtest && sudo service caddy reload'
```

Normal documentation updates only require `make deploy`; they do not change or reload Caddy.

### Markdown for AI agents

`plugins/llms.js` runs after each Docusaurus build and writes, from the sources in `docs/` and the order in `sidebars.js`:

- A Markdown copy of every page beside its HTML: `/docs/mcp/` is `build/mcp.md`, `/docs/get-started/first-deploy/` is `build/get-started/first-deploy.md`, and `/docs/` is `build/index.md`. Each starts with the title and a `Source:` line. Front matter, imports, and comments are dropped, admonitions become blockquotes, `<CatalogGrid>` becomes a list, and links point to the other pages' `.md` copies. Any other MDX component fails the build until `scripts/llms-lib.cjs` can convert it.
- `build/llms.txt`, an index in the [llms.txt](https://llmstxt.org/) format: the agent entry points (MCP server, OAuth metadata, abcli, API reference), then every sidebar category with each page's title, `.md` address, and front matter `description`.
- `build/llms-full.txt`, every page in sidebar order in one file.

Every doc page also has `<link rel="alternate" type="text/markdown">` and **Copy Markdown** and **View .md** controls beside the breadcrumbs. `bun run check:llms` checks that every sidebar page has its `.md` copy and alternate link, that every page has a description, that no MDX or `:::` fences are left, and that every docs link in the generated files resolves. `make` runs it after `check:search`.

The backend serves `/llms.txt`, `/llms-full.txt`, `/docs.md`, and `/docs/<page>.md` from the deployed `www/docs`, and answers `/` and `/docs/<page>/` with Markdown when `Accept` prefers `text/markdown` over HTML. The Caddy excerpt in `deploy/Caddyfile` sends those `/docs/` requests to it.

### Sitemap and crawler discovery

Docusaurus generates `build/sitemap.xml` from the documentation routes, with the public landing page added through the standard sitemap plugin. It excludes the console, API, and error pages. No deployment timestamps are presented as content modification dates. The `plugins/robots.js` build hook generates `robots.txt` using `SITE_URL` and points crawlers to the root sitemap.

The Caddy discovery handler serves `/sitemap.xml` and `/robots.txt` from the docs build directory at the site root. Keep this handler when updating the host configuration. New documentation pages enter the sitemap automatically on the next build and deploy.

### Verify a release

Check `/docs` redirects to `/docs/`, `/docs/` returns 200, `/docs/get-started/first-deploy/` works when opened directly, an asset under `/docs/assets/` returns the correct content type, and an unknown documentation path returns 404. Confirm `/app/`, API requests, and interactive shell connections still work through the existing proxy.

See the official [Docusaurus deployment guide](https://docusaurus.io/docs/deployment) for the static build and base URL conventions, and [Caddy proxy documentation](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy) for proxy headers and trusted proxies.

## Search

The navbar search uses [Pagefind](https://pagefind.app/). `bun run build` first
builds Docusaurus, then indexes the generated guide HTML into `build/pagefind/`.
`pagefind.yml` limits indexing to articles, excluding navigation, popup UI, and
the 404 page. Titles, headings, paragraphs, tables, and code are searchable.

Click the navbar search button or use Cmd+K / Ctrl+K to open the popup. Arrow
keys select a result and Enter opens its matching section. Escape, Close, or a
click on the backdrop dismisses it. The native dialog traps focus and makes the
page behind it inert. Search colors and fonts use the console palette. Results
include highlighted excerpts; quoted queries support exact phrase matching.

Pagefind searches in the browser and loads index chunks on demand. `make deploy`
publishes the entire search bundle alongside the static site; no backend or
Caddy changes are needed. To test locally, use `bun run build` followed by
`bun run serve`. Development mode does not generate the search bundle.

Run `bun run check:search` after building. It executes the generated Pagefind
JavaScript and WASM against the built index, checking quoted phrases, environment
variables, body-only text, section anchors, and `/docs/` result URLs. It doesn't
search for hostnames, so changing the platform's domains doesn't break it. `make deploy` runs this check too.
If guide wording changes, update the content-only examples accordingly.

## Content conventions

Write instructions for people using the console. Use its current labels, show when a change takes effect, explain data-loss consequences at the relevant step, and avoid internal schema or protocol details. Describe shipped functionality, not proposals from the internal design repository. Check changes against the console and backend before publication. Never include real credentials.
