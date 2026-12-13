'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CATALOG_DIR = path.resolve(ROOT, '../runtimes/catalog');
const OUT_JSON = path.join(ROOT, 'src/data/catalog.json');
const OUT_ICONS = path.join(ROOT, 'static/img/catalog');

function sortItems(a, b) {
  if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
  return a.display_name.localeCompare(b.display_name);
}

function readEntry(dir) {
  const file = path.join(dir, 'runtime.json');
  if (!fs.existsSync(file)) return null;
  if (!fs.lstatSync(file).isFile()) throw new Error('Expected a regular runtime manifest');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const r = raw.runtime;
  if (!r || r.base || r.enabled === false) return null;

  if (r.name !== path.basename(dir)) throw new Error('Runtime name must match its directory');
  let iconFile = raw.icon || null;
  if (iconFile && path.basename(iconFile) !== iconFile) throw new Error('Expected a local icon filename');
  if (iconFile && !fs.existsSync(path.join(dir, iconFile))) iconFile = null;
  if (!iconFile) {
    const found = fs.readdirSync(dir).find((name) => /^icon\./i.test(name));
    if (found) iconFile = found;
  }

  let icon = null;
  let icon_source = null;
  if (iconFile) {
    icon_source = path.join(dir, iconFile);
    if (!/\.(png|webp|svg|jpe?g|gif|avif)$/i.test(iconFile) || !fs.lstatSync(icon_source).isFile()) {
      throw new Error('Expected a regular runtime image');
    }
    icon = `/img/catalog/${r.name}${path.extname(iconFile).toLowerCase()}`;
  }

  return {
    name: r.name,
    display_name: r.display_name || r.name,
    description: r.description || '',
    icon,
    icon_source,
    application: !!r.application,
    private: !!r.private,
    default_port: r.default_port || 0,
    entrypoint: r.entrypoint || '',
    example_entrypoint: r.example_entrypoint || '',
    example_entrypoint_editor: r.example_entrypoint_editor || '',
    example_source_filename: r.example_source_filename || '',
    required_mount_path: r.required_mount_path || '',
    env_reference: r.env_reference || '',
    required_envs: r.required_envs || null,
    envs: r.envs || null,
    requirements: r.requirements || null,
    compiled_default: !!r.compiled_default,
    min_cpu: r.min_cpu || 0,
    min_memory_mb: r.min_memory_mb || 0,
    has_rpc: typeof r.rpc === 'string' && r.rpc.trim() !== '',
    sort_order: r.sort_order || 0,
  };
}

function buildCatalog(catalogDir = CATALOG_DIR) {
  const entries = [];
  for (const entryDir of fs.readdirSync(catalogDir, { withFileTypes: true })) {
    if (!entryDir.isDirectory()) continue;
    const dir = path.join(catalogDir, entryDir.name);
    const entry = readEntry(dir);
    if (entry) entries.push(entry);
  }
  return {
    source: 'runtimes/catalog',
    runtimes: entries.filter((item) => !item.application).sort(sortItems),
    applications: entries.filter((item) => item.application).sort(sortItems),
  };
}

function copyIcons(data) {
  fs.mkdirSync(OUT_ICONS, { recursive: true });
  for (const item of [...data.runtimes, ...data.applications]) {
    if (!item.icon_source || !item.icon) continue;
    const dest = path.join(OUT_ICONS, path.basename(item.icon));
    const buf = fs.readFileSync(item.icon_source);
    if (fs.existsSync(dest) && fs.readFileSync(dest).equals(buf)) continue;
    fs.writeFileSync(dest, buf);
  }
}

function publicCatalog(data) {
  const strip = ({ icon_source, ...rest }) => rest;
  return {
    source: data.source,
    runtimes: data.runtimes.map(strip),
    applications: data.applications.map(strip),
  };
}

function writeSnapshot(data) {
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, `${JSON.stringify(publicCatalog(data), null, 2)}\n`);
  copyIcons(data);
}

function loadCatalogData() {
  if (!fs.existsSync(CATALOG_DIR)) {
    return JSON.parse(fs.readFileSync(OUT_JSON, 'utf8'));
  }
  const data = buildCatalog();
  copyIcons(data);
  return publicCatalog(data);
}

function refreshCatalog() {
  if (!fs.existsSync(CATALOG_DIR)) {
    throw new Error(`Catalog not found at ${CATALOG_DIR}`);
  }
  const data = buildCatalog();
  writeSnapshot(data);
  return publicCatalog(data);
}

module.exports = { CATALOG_DIR, OUT_JSON, loadCatalogData, refreshCatalog, buildCatalog };

if (require.main === module) {
  const data = refreshCatalog();
  console.log(`Wrote ${data.runtimes.length} runtimes and ${data.applications.length} applications to ${path.relative(ROOT, OUT_JSON)}`);
}
