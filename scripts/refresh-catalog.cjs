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

function setupScript(dir) {
  const file = path.join(dir, 'setup/000.sh');
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function versionInfo(name, packages, setupText) {
  const pkgs = packages || [];
  const has = (prefix) => pkgs.some((p) => p === prefix || p.startsWith(`${prefix}-`) || p.startsWith(prefix));

  if (name === 'wordpress') {
    const wp = setupText.match(/wordpress-(\d+\.\d+\.\d+)\.tar\.gz/);
    const cli = setupText.match(/wp-cli-(\d+\.\d+\.\d+)\.phar/);
    if (wp) {
      const detail = cli ? `WordPress ${wp[1]}, WP-CLI ${cli[1]}` : `WordPress ${wp[1]}`;
      return { version_label: wp[1], version_detail: detail };
    }
  }
  if (has('postgresql18') && name === 'postgresql') {
    return { version_label: '18', version_detail: 'PostgreSQL 18' };
  }
  if (has('mariadb118')) {
    return { version_label: '11.8', version_detail: 'MariaDB 11.8' };
  }
  if (has('node24')) {
    return { version_label: '24', version_detail: 'Node.js 24' };
  }
  if (has('python314')) {
    return { version_label: '3.14', version_detail: 'Python 3.14' };
  }
  if (has('php85')) {
    const apache = has('apache24') ? ' with Apache 2.4' : '';
    return { version_label: '8.5', version_detail: `PHP 8.5${apache}` };
  }
  if (/go\.dev\/VERSION|releases\/latest|api\.github\.com\/repos\/[^/\s]+\/[^/\s]+\/releases\/latest/.test(setupText)) {
    return { version_label: 'Latest', version_detail: 'Latest release when the image is built' };
  }
  return { version_label: '', version_detail: '' };
}

function exampleBuildScript(dir, raw) {
  const fromJson = (raw.runtime.example_build_script || '').trim();
  if (fromJson) return fromJson;
  const file = path.join(dir, 'examples/build.sh');
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : '';
}

function buildMethod(dir, raw) {
  if (raw.runtime.application) return 'Packaged';
  const script = exampleBuildScript(dir, raw);
  if (!script) return 'No build script';
  if (script.includes('go build')) return 'go build';
  if (script.includes('bun install')) return 'bun install / bun build';
  if (script.includes('npm install')) return 'npm install';
  if (script.includes('composer install')) return 'composer install';
  if (script.includes('pip install')) return 'pip install -r requirements.txt';
  const line = script.split('\n').map((s) => s.trim()).find(Boolean);
  return line || 'No build script';
}

function storagePath(runtime) {
  const mount = runtime.required_mount_path || '';
  if (mount === 'data') return '/srv/data';
  if (mount === 'wp-content') return '/srv/wp-content';
  return mount;
}

function readEntry(dir) {
  const file = path.join(dir, 'runtime.json');
  if (!fs.existsSync(file)) return null;
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const r = raw.runtime;
  if (!r || r.base || r.enabled === false) return null;

  let iconFile = raw.icon || null;
  if (iconFile && !fs.existsSync(path.join(dir, iconFile))) iconFile = null;
  if (!iconFile) {
    const found = fs.readdirSync(dir).find((name) => /^icon\./i.test(name));
    if (found) iconFile = found;
  }

  let icon = null;
  let icon_source = null;
  if (iconFile) {
    icon_source = path.join(dir, iconFile);
    icon = `/img/catalog/${r.name}${path.extname(iconFile).toLowerCase()}`;
  }

  const version = versionInfo(r.name, r.packages, setupScript(dir));
  const needs_database = Array.isArray(r.requirements?.services) && r.requirements.services.length > 0;

  return {
    name: r.name,
    display_name: r.display_name || r.name,
    description: r.description || '',
    icon,
    icon_source,
    application: !!r.application,
    private: !!r.private,
    default_port: r.default_port || 0,
    suggested_port: r.application ? r.default_port || 0 : 3000,
    entrypoint: r.entrypoint || '',
    example_entrypoint: r.example_entrypoint || '',
    example_entrypoint_editor: r.example_entrypoint_editor || '',
    example_source_filename: r.example_source_filename || '',
    required_mount_path: r.required_mount_path || '',
    storage: storagePath(r),
    env_reference: r.env_reference || '',
    required_envs: r.required_envs || null,
    envs: r.envs || null,
    requirements: r.requirements || null,
    compiled_default: !!r.compiled_default,
    min_cpu: r.min_cpu || 0,
    min_memory_mb: r.min_memory_mb || 0,
    has_rpc: typeof r.rpc === 'string' && r.rpc.trim() !== '',
    needs_database,
    version_label: version.version_label,
    version_detail: version.version_detail,
    build_method: buildMethod(dir, raw),
    sort_order: r.sort_order || 0,
  };
}

function buildCatalog(catalogDir = CATALOG_DIR) {
  const entries = [];
  for (const name of fs.readdirSync(catalogDir).sort()) {
    const dir = path.join(catalogDir, name);
    if (!fs.statSync(dir).isDirectory()) continue;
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
