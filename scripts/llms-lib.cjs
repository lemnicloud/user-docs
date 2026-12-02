'use strict';

// Turns the guide's Markdown and MDX into plain Markdown for AI agents: one .md file per page,
// llms.txt (https://llmstxt.org/) as an index, and llms-full.txt with every page in sidebar
// order. plugins/llms.js writes them after each build, and scripts/check-llms.cjs checks them.

const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');

const root = path.resolve(__dirname, '..');
const docsDir = path.join(root, 'docs');

const summary =
  'angelbase is a hosting platform that runs your apps on FreeBSD, each service in its own jail. ' +
  'Deploy from a Git repository or the console code editor, or start a ready-made application such as PostgreSQL or WordPress, ' +
  'then scale it, attach volumes, connect services on private networks, and serve it over HTTPS on your own domain.';

const admonitionLabels = { note: 'Note', tip: 'Tip', info: 'Info', warning: 'Warning', caution: 'Caution', danger: 'Danger', important: 'Important' };

/** Every doc id in sidebar order, with the category it sits under. */
function sidebarDocs(sidebars = require(path.join(root, 'sidebars.js'))) {
  const out = [];
  const walk = (items, category) => {
    for (const item of items) {
      if (typeof item === 'string') out.push({ id: item, category });
      else if (item.type === 'doc') out.push({ id: item.id, category });
      else if (item.type === 'category') {
        if (item.link && item.link.type === 'doc') out.push({ id: item.link.id, category: item.label });
        walk(item.items || [], item.label);
      }
    }
  };
  for (const items of Object.values(sidebars)) walk(items, null);
  return out;
}

function sourceFile(id) {
  for (const ext of ['.md', '.mdx']) {
    const file = path.join(docsDir, id + ext);
    if (fs.existsSync(file)) return file;
  }
  throw new Error(`No source file for doc ${id}`);
}

function splitFrontMatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  return { data: yaml.load(m[1]) || {}, body: raw.slice(m[0].length) };
}

/** The doc id a source file has, from its path under docs/. */
function idOfFile(file) {
  return path.relative(docsDir, file).split(path.sep).join('/').replace(/\.mdx?$/, '');
}

/** The page's route under /docs/, without the leading or trailing slash: '' for the home page. */
function routeOf(id, data = {}) {
  if (data.slug) return String(data.slug).replace(/^\/+|\/+$/g, '');
  return id === 'index' ? '' : id.replace(/(^|\/)index$/, '');
}

/** The .md file for a route, relative to the build directory. */
function mdFileOf(route) {
  return route === '' ? 'index.md' : `${route}.md`;
}

function loadDocs(siteUrl) {
  const routes = new Map();
  const docs = sidebarDocs().map(({ id, category }) => {
    const file = sourceFile(id);
    const { data, body } = splitFrontMatter(fs.readFileSync(file, 'utf8'));
    const route = routeOf(id, data);
    const doc = {
      id, category, file, data, body, route,
      title: data.title || (/^#\s+(.+)$/m.exec(body) || [])[1] || id,
      description: data.description || '',
      mdFile: mdFileOf(route),
    };
    doc.pageUrl = `${siteUrl}/docs/${route ? route + '/' : ''}`;
    doc.mdUrl = `${siteUrl}/docs/${doc.mdFile}`;
    routes.set(id, doc);
    return doc;
  });
  return { docs, routes };
}

/** Resolve one link target in a doc to an absolute URL. Markdown pages link to .md pages. */
function rewriteTarget(target, doc, ctx) {
  const { siteUrl, routes, byRoute } = ctx;
  if (/^(?:[a-z][a-z0-9+.-]*:|#)/i.test(target)) return target;
  const [pathPart, hash = ''] = target.split(/(?=#)/);
  const anchor = hash;
  if (/\.mdx?$/.test(pathPart)) {
    const id = path.posix.normalize(path.posix.join(path.posix.dirname(doc.id), pathPart)).replace(/\.mdx?$/, '');
    const linked = routes.get(id);
    if (!linked) throw new Error(`${doc.id}: link to unknown doc ${target}`);
    return linked.mdUrl + anchor;
  }
  if (pathPart.startsWith('/')) {
    const route = pathPart.replace(/^\/+|\/+$/g, '');
    const linked = byRoute.get(route);
    if (linked) return linked.mdUrl + anchor;
    return `${siteUrl}/docs${pathPart}${anchor}`;
  }
  return target;
}

function rewriteLinks(line, doc, ctx) {
  // Keep inline code as written.
  return line.split(/(`[^`]*`)/).map((part, i) => {
    if (i % 2 === 1) return part;
    return part.replace(/(!?\[[^\]]*\])\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (_, label, target, title) =>
      `${label}(${rewriteTarget(target, doc, ctx)}${title})`);
  }).join('');
}

function catalogList(kind, ctx) {
  const items = (ctx.catalog && ctx.catalog[kind]) || [];
  return items.map((item) => {
    const linked = ctx.routes.get(`${kind}/${item.name}`);
    const name = linked ? `[${item.display_name}](${linked.mdUrl})` : item.display_name;
    return `- ${name}${item.description ? `: ${item.description.trim()}` : ''}`;
  });
}

/** One doc's body as plain Markdown, without front matter, imports, MDX, or admonitions. */
function toMarkdown(doc, ctx) {
  const lines = doc.body.replace(/<!--[\s\S]*?-->\n?/g, '').replace(/\{\/\*[\s\S]*?\*\/\}\n?/g, '').split(/\r?\n/);
  const out = [];
  let fence = null;
  const quote = [];
  let inAdmonition = false;
  for (const line of lines) {
    const fenceMatch = /^(\s*)(`{3,}|~{3,})/.exec(line);
    if (fence) {
      (inAdmonition ? quote : out).push(line);
      if (fenceMatch && fenceMatch[2][0] === fence[0] && fenceMatch[2].length >= fence.length) fence = null;
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[2];
      (inAdmonition ? quote : out).push(line);
      continue;
    }
    if (/^import\s.+\sfrom\s+['"].+['"];?\s*$/.test(line) || /^export\s+(const|default|function)\b/.test(line)) continue;
    const open = /^:::(\w+)(?:\[(.*)\]|\s+(.*))?\s*$/.exec(line);
    if (open && !inAdmonition) {
      const label = admonitionLabels[open[1].toLowerCase()] || open[1];
      const title = (open[2] || open[3] || '').trim();
      inAdmonition = true;
      quote.length = 0;
      quote.push(title ? `**${label}: ${title}**` : `**${label}:**`);
      continue;
    }
    if (inAdmonition && /^:::\s*$/.test(line)) {
      inAdmonition = false;
      // "**Note:**" with no title joins the first paragraph line.
      const [head, ...rest] = quote;
      while (rest.length && rest[0].trim() === '') rest.shift();
      while (rest.length && rest[rest.length - 1].trim() === '') rest.pop();
      const block = head.endsWith(':**') && rest.length && !/^(\s*[-*+]|\s*\d+\.|```|\|)/.test(rest[0])
        ? [`${head} ${rest.shift()}`, ...rest]
        : [head, ...(rest.length ? ['', ...rest] : [])];
      for (const q of block) out.push(q.trim() === '' ? '>' : `> ${rewriteLinks(q, doc, ctx)}`);
      continue;
    }
    // Empty anchors such as <span id="old-anchor"></span> keep old links working in HTML only.
    if (/^\s*<(span|a)\s+id=["'][\w-]+["']\s*>\s*<\/\1>\s*$/.test(line)) continue;
    const grid = /^\s*<CatalogGrid\s+kind=["'](\w+)["']\s*\/>\s*$/.exec(line);
    if (grid) {
      out.push(...catalogList(grid[1], ctx));
      continue;
    }
    if (/^\s*<\/?[A-Z][\w.]*(\s[^>]*)?\/?>\s*$/.test(line)) {
      throw new Error(`${doc.id}: no Markdown conversion for MDX component: ${line.trim()}`);
    }
    const converted = rewriteLinks(line.replace(/^(#{1,6}\s.*?)\s*\{#[\w-]+\}\s*$/, '$1'), doc, ctx);
    (inAdmonition ? quote : out).push(converted);
  }
  if (inAdmonition) throw new Error(`${doc.id}: unclosed admonition`);
  // The page title becomes the H1, so drop a leading H1 that repeats it.
  let body = out.join('\n').replace(/^\s+/, '');
  body = body.replace(/^#\s+.+\n+/, (h1) => (h1.replace(/^#\s+/, '').trim() === doc.title ? '' : h1));
  return body.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function pageMarkdown(doc, ctx) {
  const parts = [`# ${doc.title}`, '', `Source: ${doc.pageUrl}`, ''];
  if (doc.description) parts.push(`> ${doc.description}`, '');
  parts.push(toMarkdown(doc, ctx));
  return parts.join('\n');
}

function agentSection(siteUrl) {
  return [
    '## For AI agents',
    '',
    `- [Hosted MCP server](${siteUrl}/mcp): Streamable HTTP endpoint for MCP clients such as ChatGPT, Claude, Cursor, and Codex. Sign in with OAuth or send an API key as \`Authorization: Bearer <key>\`. Setup: ${siteUrl}/docs/mcp.md`,
    `- [MCP OAuth metadata](${siteUrl}/.well-known/oauth-protected-resource/mcp): OAuth 2.1 protected resource metadata for the MCP server.`,
    `- [abcli](${siteUrl}/docs/api-keys.md#install-abcli): the command-line client for the angelbase API. The MCP server runs the same commands.`,
    `- [API reference](${siteUrl}/api/): every API route. The OpenAPI document is at ${siteUrl}/api/openapi.json`,
    `- [Full documentation](${siteUrl}/llms-full.txt): every page below in one Markdown file.`,
    `- Every page under ${siteUrl}/docs/ is also plain Markdown: replace the trailing slash with \`.md\` (for example ${siteUrl}/docs/mcp.md), or request the page with \`Accept: text/markdown\`.`,
    '',
  ];
}

function buildLlmsTxt(docs, siteUrl) {
  const lines = ['# angelbase', '', `> ${summary}`, '', ...agentSection(siteUrl)];
  const groups = [];
  for (const doc of docs) {
    const name = doc.category || 'More';
    let group = groups.find((g) => g.name === name);
    if (!group) groups.push((group = { name, docs: [] }));
    group.docs.push(doc);
  }
  // Pages outside a category go last, after the categories.
  groups.sort((a, b) => (a.name === 'More') - (b.name === 'More'));
  for (const group of groups) {
    lines.push(`## ${group.name}`, '');
    for (const doc of group.docs) lines.push(`- [${doc.title}](${doc.mdUrl})${doc.description ? `: ${doc.description}` : ''}`);
    lines.push('');
  }
  return lines.join('\n');
}

function buildLlmsFull(docs, pages, siteUrl) {
  const lines = ['# angelbase documentation', '', `> ${summary}`, '', ...agentSection(siteUrl), '## Contents', ''];
  for (const doc of docs) lines.push(`- [${doc.title}](${doc.pageUrl})`);
  lines.push('');
  for (const doc of docs) {
    lines.push('---', '', `URL: ${doc.pageUrl}`, `Markdown: ${doc.mdUrl}`, '', pages.get(doc.id).trim(), '');
  }
  return lines.join('\n');
}

/** Writes every .md page, llms.txt, and llms-full.txt into outDir. */
function generate({ outDir, siteUrl, catalog }) {
  siteUrl = siteUrl.replace(/\/+$/, '');
  const { docs, routes } = loadDocs(siteUrl);
  const byRoute = new Map(docs.map((d) => [d.route, d]));
  const ctx = { siteUrl, routes, byRoute, catalog };
  const pages = new Map();
  for (const doc of docs) {
    const md = pageMarkdown(doc, ctx);
    pages.set(doc.id, md);
    const target = path.join(outDir, doc.mdFile);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, md);
  }
  fs.writeFileSync(path.join(outDir, 'llms.txt'), buildLlmsTxt(docs, siteUrl));
  fs.writeFileSync(path.join(outDir, 'llms-full.txt'), buildLlmsFull(docs, pages, siteUrl));
  return { docs, pages };
}

module.exports = { sidebarDocs, splitFrontMatter, routeOf, mdFileOf, loadDocs, toMarkdown, pageMarkdown, buildLlmsTxt, generate, idOfFile };
