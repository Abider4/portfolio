import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PROJECTS } from '../src/data/projects.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceMetaContent(html, attrName, attrValue, newContent) {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}="${escapedAttr}"[^>]*content=")[^"]*("[^>]*>)`,
    'i'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escapeHtml(newContent)}$2`);
  }
  const altPattern = new RegExp(
    `(<meta\\s+[^>]*content=")[^"]*("[^>]*${attrName}="${escapedAttr}"[^>]*>)`,
    'i'
  );
  return html.replace(altPattern, `$1${escapeHtml(newContent)}$2`);
}

function applySeoToTemplate(template, appHtml, seo) {
  let out = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${appHtml}</div>`
  );

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  out = replaceMetaContent(out, 'name', 'description', seo.description);

  out = out.replace(
    /<link\s+[^>]*rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" id="canonical-url" />`
  );

  out = replaceMetaContent(out, 'property', 'og:type', seo.ogType);
  out = replaceMetaContent(out, 'property', 'og:title', seo.title);
  out = replaceMetaContent(out, 'property', 'og:description', seo.description);
  out = replaceMetaContent(out, 'property', 'og:url', seo.canonical);
  out = replaceMetaContent(out, 'property', 'og:image', seo.image);
  out = replaceMetaContent(out, 'property', 'og:image:alt', seo.imageAlt);

  out = replaceMetaContent(out, 'name', 'twitter:title', seo.title);
  out = replaceMetaContent(out, 'name', 'twitter:description', seo.description);
  out = replaceMetaContent(out, 'name', 'twitter:image', seo.image);

  const ldTag =
    seo.schemas && seo.schemas.length > 0
      ? `\n    <script type="application/ld+json" id="structured-data">${JSON.stringify(seo.schemas)}</script>`
      : '';

  out = out.replace('</head>', `${ldTag}\n  </head>`);
  return out;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const serverEntryPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryPath);

  const routes = [
    { url: '/', outFile: path.join(distDir, 'index.html') },
    ...PROJECTS.filter((p) => p.visible !== false).map((p) => ({
      url: `/project/${p.slug}`,
      outFile: path.join(distDir, 'project', `${p.slug}.html`),
    })),
  ];

  for (const route of routes) {
    const { html: appHtml, seo } = render(route.url);
    const finalHtml = applySeoToTemplate(template, appHtml, seo);
    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, finalHtml, 'utf-8');
    console.log(`Pre-rendered ${route.url} -> ${path.relative(rootDir, route.outFile)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
