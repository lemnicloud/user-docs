const { readFile, writeFile } = require('node:fs/promises');
const path = require('node:path');

function sanitize(html) {
  let out = html;
  out = out.replace(/<link[^>]*rel="canonical"[^>]*>/gi, '');
  out = out.replace(/<link[^>]*rel="alternate"[^>]*href="[^"]*404\.html[^"]*"[^>]*>/gi, '');
  out = out.replace(/<meta[^>]*property="og:url"[^>]*>/gi, '');
  if (!/name="robots"/i.test(out)) {
    out = out.replace(/<head([^>]*)>/i, '<head$1><meta name="robots" content="noindex">');
  } else {
    out = out.replace(/<meta[^>]*name="robots"[^>]*>/gi, '<meta name="robots" content="noindex">');
  }
  out = out.replace(/<title[^>]*>[\s\S]*?<\/title>/i, '<title>Page not found | angelbase docs</title>');
  return out;
}

module.exports = function noindex404() {
  return {
    name: 'angelbase-noindex-404',
    async postBuild({ outDir }) {
      const file = path.join(outDir, '404.html');
      const html = await readFile(file, 'utf8');
      await writeFile(file, sanitize(html));
    },
  };
};
