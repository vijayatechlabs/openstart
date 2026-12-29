#!/usr/bin/env node
/**
 * verify-sitemaps.mjs — postbuild XML sitemap & static HTML invariant verifier (AEO §8.2).
 *
 * Illustration / copy-paste reference (zero dependencies, Node 20+).
 * Copy into `scripts/verify-sitemaps.mjs` and wire into package.json:
 *   "postbuild": "node scripts/verify-sitemaps.mjs dist"
 *
 * Enforces OpenStart AEO-FRAMEWORK §8.2 invariants:
 *   1. Root `sitemap.xml` exists and is a valid `<sitemapindex>` or `<urlset>`.
 *   2. Strictly 1 index level deep: no child of `<sitemapindex>` may itself be
 *      a `<sitemapindex>` (GSC rejects nested sitemap indexes).
 *   3. Canonical HTML URLs only: zero `.md` or `/md` twin URLs in XML sitemaps.
 *   4. No crawl-budget bloat: rejects pagination (`/page/2`, `/blog/2/`) and
 *      thin tag archives (`/tag/...`, `/tags/...`).
 *   5. Zero duplicate `<loc>` URLs across leaf sitemaps.
 *   6. `<lastmod>` present and formatted as `YYYY-MM-DD` (or ISO-8601).
 *   7. By default, check matching static files for missing or duplicate document
 *      titles and reject noindex or meta refresh pages in the sitemap.
 *      - Use --skip-html for the original XML-only behavior.
 *      - --check-html requires a file for every URL in the local sitemaps.
 *      - --check-reachability also requires links to every page from --entry.
 *      - --priority-path alone requires only the named targets and entry files.
 *      SSR: automatic checks report skipped files. Explicit checks fail on
 *      missing required files. Use a preview or live crawl for rendered pages.
 *
 * Usage:
 *   node scripts/verify-sitemaps.mjs [distDir]
 *     [--origin=https://example.com]
 *     [--allow-missing-prefix=/blog/,/in/blog/]
 *     [--check-html | --skip-html]
 *     [--check-reachability]
 *     [--entry=/,/hub/]
 *     [--priority-path=/pricing/,/compare/a-vs-b/]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let distDir = process.env.SITEMAP_DIR || 'dist';
let expectedOrigin = '';
const allowMissingPrefixes = [];
let requireHtml = false;
let skipHtml = false;
let checkReachability = false;
const entryPaths = [];
const priorityPaths = [];

function pushCsv(target, raw) {
  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (trimmed) target.push(trimmed);
  }
}

for (const arg of args) {
  if (arg.startsWith('--origin=')) {
    expectedOrigin = arg.slice('--origin='.length).replace(/\/$/, '');
  } else if (arg.startsWith('--allow-missing-prefix=')) {
    pushCsv(allowMissingPrefixes, arg.slice('--allow-missing-prefix='.length));
  } else if (arg === '--check-html') {
    requireHtml = true;
  } else if (arg === '--skip-html') {
    skipHtml = true;
  } else if (arg === '--check-reachability') {
    checkReachability = true;
  } else if (arg.startsWith('--entry=')) {
    pushCsv(entryPaths, arg.slice('--entry='.length));
  } else if (arg.startsWith('--priority-path=')) {
    pushCsv(priorityPaths, arg.slice('--priority-path='.length));
  } else if (arg === '-h' || arg === '--help') {
    console.log(
      'Usage: node verify-sitemaps.mjs [distDir] [--origin=https://example.com] ' +
        '[--allow-missing-prefix=/blog/] [--check-html|--skip-html] ' +
        '[--check-reachability] [--entry=/] [--priority-path=/pricing/,/compare/]\n' +
        'Default: check XML and matching HTML files. Use --skip-html for XML only.\n' +
        '--check-html requires every listed file. --check-reachability also checks links.\n' +
        '--priority-path checks links to selected paths. --entry sets crawl starts (default /).\n' +
        'SSR: use a preview or live crawl. Explicit checks fail on missing required files.',
    );
    process.exit(0);
  } else if (!arg.startsWith('-')) {
    distDir = arg;
  } else {
    console.error(`Unknown option: ${arg}`);
    process.exit(2);
  }
}

const wantReachability = checkReachability || priorityPaths.length > 0;
if (skipHtml && (requireHtml || wantReachability || entryPaths.length)) {
  console.error('Cannot combine --skip-html with --check-html, --check-reachability, --priority-path or --entry.');
  process.exit(2);
}

const resolvedDist = path.resolve(distDir);
const rootFile = path.join(resolvedDist, 'sitemap.xml');

const errors = [];
const seenUrls = new Map(); // loc -> source sitemap path
const canonicalEntries = []; // { loc, url }
let checkedSitemaps = 0;
let checkedUrls = 0;

const DATE_RE = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/;
const PAGINATION_RE = /(?:^|\/)page\/\d+\/?$|(?:^|\/)blog\/(?:[2-9]|[1-9]\d{1,2})\/?$/i;
const TAG_ARCHIVE_RE = /(?:^|\/)tags?(?:\/|$)/i;

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function stripComments(xml) {
  return xml.replace(/<!--[\s\S]*?-->/g, '');
}

function extractBlocks(xml, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)</${tagName}>`, 'gi');
  const blocks = [];
  let match;
  while ((match = re.exec(xml)) !== null) {
    blocks.push(match[1]);
  }
  return blocks;
}

function decodeNumericEntity(entity) {
  const cp = entity[1].toLowerCase() === 'x'
    ? Number.parseInt(entity.slice(2), 16)
    : Number.parseInt(entity.slice(1), 10);
  return cp > 0 && cp <= 0x10ffff && !(cp >= 0xd800 && cp <= 0xdfff)
    ? String.fromCodePoint(cp)
    : '\uFFFD';
}

const XML_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

function decodeXmlEntities(text) {
  return text.replace(/&(amp|lt|gt|quot|apos|#x[\da-fA-F]+|#\d+);/g, (_, entity) =>
    entity[0] === '#' ? decodeNumericEntity(entity) : XML_ENTITIES[entity],
  );
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)</${tagName}>`, 'i');
  const match = re.exec(block);
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

function isMarkdownTwinPath(pathname) {
  return (
    pathname.endsWith('.md') ||
    pathname.endsWith('/md') ||
    pathname.endsWith('/md/') ||
    pathname.startsWith('/md/')
  );
}

function resolveLocalSitemap(loc) {
  let url, relPath;
  try {
    url = new URL(loc);
    if (!/^https?:$/.test(url.protocol)) {
      return { error: `Invalid <loc> URL: ${loc}` };
    }
    relPath = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  } catch {
    return { error: `Invalid <loc> URL: ${loc}` };
  }
  const fullPath = path.resolve(resolvedDist, relPath);
  if (!fullPath.startsWith(`${resolvedDist}${path.sep}`) && fullPath !== resolvedDist) {
    return { error: `Child sitemap escapes dist dir: ${loc}` };
  }
  return { url, relPath, fullPath };
}

function resolveLocalHtml(pathname) {
  let route;
  try {
    route = decodeURIComponent(pathname).replace(/^\/+|\/+$/g, '');
  } catch {
    return null;
  }
  const candidates = [];
  if (!route) candidates.push('index.html');
  else if (route.endsWith('.html')) candidates.push(route);
  else candidates.push(`${route}/index.html`, `${route}.html`);

  for (const rel of candidates) {
    const fullPath = path.resolve(resolvedDist, rel);
    if (!fullPath.startsWith(`${resolvedDist}${path.sep}`) && fullPath !== resolvedDist) {
      continue;
    }
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      return { fullPath, relPath: path.relative(resolvedDist, fullPath).split(path.sep).join('/') };
    }
  }
  return null;
}

const HTML_ENTITIES = {
  ...XML_ENTITIES,
  AMP: '&', LT: '<', GT: '>', QUOT: '"', COPY: '\u00a9', REG: '\u00ae', TRADE: '\u2122',
  nbsp: '\u00a0', ensp: '\u2002', emsp: '\u2003', thinsp: '\u2009', shy: '\u00ad',
  mdash: '\u2014', ndash: '\u2013', minus: '\u2212', hyphen: '\u2010', horbar: '\u2015',
  lsquo: '\u2018', rsquo: '\u2019', sbquo: '\u201a', ldquo: '\u201c', rdquo: '\u201d', bdquo: '\u201e',
  laquo: '\u00ab', raquo: '\u00bb', lsaquo: '\u2039', rsaquo: '\u203a', prime: '\u2032', Prime: '\u2033',
  hellip: '\u2026', mldr: '\u2026', middot: '\u00b7', centerdot: '\u00b7', bull: '\u2022', bullet: '\u2022',
  vert: '|', verbar: '|', sol: '/', bsol: '\\', colon: ':', semi: ';', comma: ',', period: '.',
  excl: '!', quest: '?', num: '#', percnt: '%', ast: '*', plus: '+', equals: '=', commat: '@',
  lpar: '(', rpar: ')', lsqb: '[', rsqb: ']', lcub: '{', rcub: '}', tilde: '~', lowbar: '_',
  grave: '`', circ: '\u02c6', dagger: '\u2020', Dagger: '\u2021', sect: '\u00a7', para: '\u00b6',
  permil: '\u2030', iexcl: '\u00a1', iquest: '\u00bf', brvbar: '\u00a6', macr: '\u00af',
  uml: '\u00a8', acute: '\u00b4', cedil: '\u00b8', ordf: '\u00aa', ordm: '\u00ba', not: '\u00ac',
  copy: '\u00a9', reg: '\u00ae', trade: '\u2122', euro: '\u20ac', pound: '\u00a3', yen: '\u00a5',
  cent: '\u00a2', curren: '\u00a4', dollar: '$',
  times: '\u00d7', divide: '\u00f7', plusmn: '\u00b1', deg: '\u00b0', micro: '\u00b5',
  sup1: '\u00b9', sup2: '\u00b2', sup3: '\u00b3', frac14: '\u00bc', frac12: '\u00bd', frac34: '\u00be',
  le: '\u2264', ge: '\u2265', ne: '\u2260', asymp: '\u2248', equiv: '\u2261', infin: '\u221e',
  larr: '\u2190', uarr: '\u2191', rarr: '\u2192', darr: '\u2193', harr: '\u2194',
  lArr: '\u21d0', rArr: '\u21d2', hArr: '\u21d4', check: '\u2713', cross: '\u2717', starf: '\u2605', star: '\u2606',
  Agrave: '\u00c0', Aacute: '\u00c1', Acirc: '\u00c2', Atilde: '\u00c3', Auml: '\u00c4', Aring: '\u00c5',
  AElig: '\u00c6', Ccedil: '\u00c7', Egrave: '\u00c8', Eacute: '\u00c9', Ecirc: '\u00ca', Euml: '\u00cb',
  Igrave: '\u00cc', Iacute: '\u00cd', Icirc: '\u00ce', Iuml: '\u00cf', ETH: '\u00d0', Ntilde: '\u00d1',
  Ograve: '\u00d2', Oacute: '\u00d3', Ocirc: '\u00d4', Otilde: '\u00d5', Ouml: '\u00d6', Oslash: '\u00d8',
  Ugrave: '\u00d9', Uacute: '\u00da', Ucirc: '\u00db', Uuml: '\u00dc', Yacute: '\u00dd', THORN: '\u00de',
  szlig: '\u00df', agrave: '\u00e0', aacute: '\u00e1', acirc: '\u00e2', atilde: '\u00e3', auml: '\u00e4',
  aring: '\u00e5', aelig: '\u00e6', ccedil: '\u00e7', egrave: '\u00e8', eacute: '\u00e9', ecirc: '\u00ea',
  euml: '\u00eb', igrave: '\u00ec', iacute: '\u00ed', icirc: '\u00ee', iuml: '\u00ef', eth: '\u00f0',
  ntilde: '\u00f1', ograve: '\u00f2', oacute: '\u00f3', ocirc: '\u00f4', otilde: '\u00f5', ouml: '\u00f6',
  oslash: '\u00f8', ugrave: '\u00f9', uacute: '\u00fa', ucirc: '\u00fb', uuml: '\u00fc', yacute: '\u00fd',
  thorn: '\u00fe', yuml: '\u00ff', OElig: '\u0152', oelig: '\u0153', Scaron: '\u0160', scaron: '\u0161',
  Yuml: '\u0178', fnof: '\u0192',
};

function decodeHtmlEntities(text) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z][a-z\d]*);/gi, (full, entity) => {
    if (entity[0] === '#') return decodeNumericEntity(entity);
    return Object.hasOwn(HTML_ENTITIES, entity) ? HTML_ENTITIES[entity] : full;
  });
}

// Read entire attributes so quoted text and data-href cannot supply a link.
function attributes(source) {
  const values = Object.create(null);
  const attr = /([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+)))?/g;
  for (const [, key, double, single, bare] of source.matchAll(attr)) {
    values[key.toLowerCase()] ??= decodeHtmlEntities(double ?? single ?? bare ?? '').trim();
  }
  return values;
}

// Scan generated markup only. Skip inert content and track the document head
// even when the generator omits the optional <head> or </head> tags.
function inspectHtml(html) {
  const tags = /<!--[\s\S]*?-->|<(\/?)([a-z][\w:.-]*)(?=[\s/>])((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi;
  let inHead = true;
  let templateDepth = 0;
  let title;
  let excluded;
  let base;
  const hrefs = wantReachability ? new Set() : undefined;
  let match;
  while ((match = tags.exec(html))) {
    if (!match[2]) continue;
    const closing = match[1] === '/';
    const tag = match[2].toLowerCase();
    if (tag === 'template') {
      templateDepth = Math.max(0, templateDepth + (closing ? -1 : 1));
      continue;
    }
    if (closing) {
      if (!templateDepth && tag === 'head') inHead = false;
      continue;
    }
    if (!templateDepth && !/^(html|head|title|meta|base|link|style|script|noscript)$/.test(tag)) {
      inHead = false;
    }
    if (tag === 'title' && !inHead && match[3].endsWith('/')) continue;
    if (/^(script|style|noscript|textarea|title|iframe)$/.test(tag)) {
      const end = new RegExp('</' + tag + '\\s*>', 'ig');
      end.lastIndex = tags.lastIndex;
      const close = end.exec(html);
      if (!close) break;
      if (tag === 'title' && inHead && !templateDepth && title === undefined) {
        title = decodeHtmlEntities(html.slice(tags.lastIndex, close.index)).normalize('NFC').replace(/\s+/g, ' ').trim();
      }
      tags.lastIndex = end.lastIndex;
      continue;
    }
    if (templateDepth) continue;
    if (tag === 'meta') {
      const attrs = attributes(match[3]);
      if (/^refresh$/i.test(attrs['http-equiv'])) excluded = 'meta refresh';
      if (/^(robots|googlebot|bingbot)$/i.test(attrs.name) &&
          /(?:^|[\s,])(noindex|none)(?:[\s,]|$)/i.test(attrs.content)) {
        excluded = 'noindex';
      }
    } else if (hrefs && tag === 'base' && inHead) {
      base ??= attributes(match[3]).href;
    } else if (hrefs && tag === 'a') {
      const attrs = attributes(match[3]);
      if ('href' in attrs) hrefs.add(attrs.href);
    }
  }
  return { title, excluded, base, hrefs };
}

function verifyUrlset(filePath, label) {
  const xml = stripComments(readText(filePath));
  checkedSitemaps += 1;

  if (/<sitemapindex\b/i.test(xml)) {
    errors.push(`${label}: nested <sitemapindex> found at Level 2+ (forbidden by §8.2)`);
    return;
  }
  if (!/<urlset\b/i.test(xml)) {
    errors.push(`${label}: expected <urlset> root element`);
    return;
  }

  const urlBlocks = extractBlocks(xml, 'url');
  for (const block of urlBlocks) {
    const loc = extractTag(block, 'loc');
    const lastmod = extractTag(block, 'lastmod');
    checkedUrls += 1;

    if (!loc) {
      errors.push(`${label}: <url> entry missing <loc>`);
      continue;
    }

    let parsed;
    try {
      parsed = new URL(loc);
      if (!/^https?:$/.test(parsed.protocol)) throw new Error('non-http');
    } catch {
      errors.push(`${label}: invalid URL in <loc>: ${loc}`);
      continue;
    }

    if (!expectedOrigin) {
      expectedOrigin = parsed.origin;
    }
    const originMismatch = parsed.origin !== expectedOrigin;
    if (originMismatch) {
      errors.push(`${label}: origin mismatch (${parsed.origin} !== ${expectedOrigin}) for ${loc}`);
    }

    if (isMarkdownTwinPath(parsed.pathname)) {
      errors.push(`${label}: .md twin URL listed in SEO XML sitemap (§8.2): ${loc}`);
    }

    if (PAGINATION_RE.test(parsed.pathname)) {
      errors.push(`${label}: paginated URL leaked into XML sitemap (§8.2): ${loc}`);
    }

    if (TAG_ARCHIVE_RE.test(parsed.pathname)) {
      errors.push(`${label}: thin tag archive leaked into XML sitemap (§8.2): ${loc}`);
    }

    if (seenUrls.has(loc)) {
      errors.push(`${label}: duplicate <loc> already listed in ${seenUrls.get(loc)}: ${loc}`);
    } else {
      seenUrls.set(loc, label);
      if (!originMismatch) {
        canonicalEntries.push({ loc, url: parsed });
      }
    }

    if (!lastmod) {
      errors.push(`${label}: missing <lastmod> for ${loc}`);
    } else if (!DATE_RE.test(lastmod)) {
      errors.push(`${label}: invalid <lastmod> "${lastmod}" for ${loc} (expected YYYY-MM-DD or ISO-8601)`);
    }
  }
}

if (!fs.existsSync(rootFile)) {
  console.error(`✗ Sitemap verification failed: missing root ${rootFile}`);
  process.exit(1);
}

const rootXml = stripComments(readText(rootFile));

if (/<sitemapindex\b/i.test(rootXml)) {
  checkedSitemaps += 1;
  const sitemapBlocks = extractBlocks(rootXml, 'sitemap');
  if (sitemapBlocks.length === 0) {
    errors.push('sitemap.xml: <sitemapindex> contains zero <sitemap> entries');
  }

  for (const block of sitemapBlocks) {
    const loc = extractTag(block, 'loc');
    if (!loc) {
      errors.push('sitemap.xml: <sitemap> entry missing <loc>');
      continue;
    }

    const resolved = resolveLocalSitemap(loc);
    if (resolved.error) {
      errors.push(`sitemap.xml: ${resolved.error}`);
      continue;
    }

    if (!expectedOrigin) {
      expectedOrigin = resolved.url.origin;
    }
    if (resolved.url.origin !== expectedOrigin) {
      errors.push(
        `sitemap.xml: child sitemap origin mismatch (${resolved.url.origin} !== ${expectedOrigin}): ${loc}`,
      );
      continue;
    }

    // Catch common @astrojs/sitemap nested index naming even for externally mounted silos
    if (/sitemap-index\.xml$/i.test(resolved.url.pathname)) {
      errors.push(
        `sitemap.xml: child looks like a nested sitemap index (${loc}); point directly to leaf <urlset> (§8.2)`,
      );
    }

    if (!fs.existsSync(resolved.fullPath)) {
      const allowedMissing = allowMissingPrefixes.some((prefix) =>
        resolved.url.pathname.startsWith(prefix),
      );
      if (!allowedMissing) {
        errors.push(`sitemap.xml: child sitemap file not found in ${distDir}: ${resolved.relPath} (${loc})`);
      }
      continue;
    }

    verifyUrlset(resolved.fullPath, resolved.relPath);
  }
} else if (/<urlset\b/i.test(rootXml)) {
  verifyUrlset(rootFile, 'sitemap.xml');
} else {
  errors.push('sitemap.xml: root file is neither <sitemapindex> nor <urlset>');
}

// ---- Static HTML checks ----
const htmlCache = new Map();
let checkedHtmlPages = 0;
let skippedHtmlPages = 0;
let reachableCount = 0;

function loadStaticHtml(pathname) {
  if (!htmlCache.has(pathname)) {
    const file = resolveLocalHtml(pathname);
    const page = file && { relPath: file.relPath, ...inspectHtml(readText(file.fullPath)) };
    htmlCache.set(pathname, page);
  }
  return htmlCache.get(pathname);
}

if (!skipHtml) {
  const requireAll = requireHtml || checkReachability;
  const seenTitles = new Map();
  if (requireAll && !canonicalEntries.length) {
    errors.push('HTML check failed: no canonical URLs in local sitemaps.');
  }
  for (const { url, loc } of canonicalEntries) {
    const page = loadStaticHtml(url.pathname);
    if (!page) {
      if (requireAll) {
        errors.push(`missing static HTML in ${distDir} for ${loc} (SSR requires a preview or live crawl)`);
      }
      skippedHtmlPages += 1;
      continue;
    }
    if (page.excluded) {
      errors.push(`${page.relPath}: ${page.excluded} page listed in XML sitemap (§8.2): ${loc}`);
      continue;
    }
    if (!page.title) {
      errors.push(`${page.relPath}: missing or empty <title> for ${loc}`);
      continue;
    }
    const key = page.title.toLowerCase();
    if (seenTitles.has(key)) {
      errors.push(
        `${page.relPath}: duplicate <title> "${page.title}" for ${loc} (also used by ${seenTitles.get(key)})`,
      );
    } else {
      seenTitles.set(key, loc);
    }
  }
  checkedHtmlPages = seenTitles.size;
}

if (wantReachability) {
  const siteOrigin = expectedOrigin || canonicalEntries[0]?.url.origin || 'https://example.com';
  const startPaths = entryPaths.length ? entryPaths : ['/'];
  const entryLabel = startPaths.join(', ');
  const queue = [];
  const visited = new Set();
  const reachableFiles = new Set();

  function localUrl(href, base) {
    try {
      const url = new URL(href, base);
      return /^https?:$/.test(url.protocol) && url.origin === siteOrigin ? url : null;
    } catch {
      return null;
    }
  }

  // URL spelling determines how relative links resolve. Different spellings
  // may serve the same file, so use file identity only for coverage.
  function enqueue(url) {
    if (!url) return false;
    const page = loadStaticHtml(url.pathname);
    if (!page) return false;
    // Repeated separators can create unlimited aliases of the same directory.
    const key = url.pathname.replace(/\/{2,}/g, '/');
    if (visited.has(key)) return true;
    visited.add(key);
    reachableFiles.add(page.relPath);
    queue.push({ url, page });
    return true;
  }

  for (const start of startPaths) {
    if (!enqueue(localUrl(start, siteOrigin))) {
      errors.push(`entry HTML not found in ${distDir} for "${start}" (SSR requires a preview or live crawl)`);
    }
  }
  for (const { url, page } of queue) {
    let base = url;
    if (page.base) {
      try {
        base = new URL(page.base, url);
      } catch {
        // Invalid base hrefs leave the document URL as the base.
      }
    }
    for (const href of page.hrefs) {
      const target = localUrl(href, base);
      if (!target) continue;
      // Exclude same-page fragment-only links after resolving against base.
      if (href.startsWith('#') && target.pathname === url.pathname && target.search === url.search) {
        continue;
      }
      enqueue(target);
    }
  }

  reachableCount = reachableFiles.size;
  if (checkReachability) {
    for (const { url, loc } of canonicalEntries) {
      const page = loadStaticHtml(url.pathname);
      if (page && !page.excluded && !reachableFiles.has(page.relPath)) {
        errors.push(`orphan page (unreachable from ${entryLabel}): ${loc} (${page.relPath})`);
      }
    }
  }

  for (const prio of priorityPaths) {
    const url = localUrl(prio, siteOrigin);
    const page = url && loadStaticHtml(url.pathname);
    if (!page) {
      errors.push(`priority path missing built static HTML in ${distDir}: ${prio} (SSR requires a preview or live crawl)`);
    } else if (page.excluded) {
      errors.push(`priority path is a ${page.excluded} page: ${prio} (${page.relPath})`);
    } else if (!reachableFiles.has(page.relPath)) {
      errors.push(`priority path is unreachable from ${entryLabel}: ${prio} (${page.relPath})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`✗ Sitemap verification failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const details = [
  `${checkedSitemaps} sitemap file${checkedSitemaps === 1 ? '' : 's'}`,
  `${checkedUrls} canonical HTML URL${checkedUrls === 1 ? '' : 's'}`,
];
if (checkedHtmlPages > 0) {
  details.push(`${checkedHtmlPages} unique <title>${checkedHtmlPages === 1 ? '' : 's'}`);
}
if (wantReachability) {
  details.push(`${reachableCount} reachable static page${reachableCount === 1 ? '' : 's'}`);
}
console.log(`✓ Sitemap verification passed (${details.join(', ')})`);
if (skippedHtmlPages) {
  console.log(`  ℹ HTML checks skipped for ${skippedHtmlPages} URL(s) without static files. SSR requires a preview or live crawl.`);
}
