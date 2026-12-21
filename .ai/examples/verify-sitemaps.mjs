#!/usr/bin/env node
/**
 * verify-sitemaps.mjs — postbuild XML sitemap invariant verifier (AEO §8.2).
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
 *   6. Truthful `<lastmod>` present and formatted as `YYYY-MM-DD` (or ISO-8601).
 *
 * Usage:
 *   node scripts/verify-sitemaps.mjs [distDir] [--origin=https://example.com] [--allow-missing-prefix=/blog/]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let distDir = process.env.SITEMAP_DIR || 'dist';
let expectedOrigin = '';
const allowMissingPrefixes = [];

for (const arg of args) {
  if (arg.startsWith('--origin=')) {
    expectedOrigin = arg.slice('--origin='.length).replace(/\/$/, '');
  } else if (arg.startsWith('--allow-missing-prefix=')) {
    const raw = arg.slice('--allow-missing-prefix='.length);
    for (const p of raw.split(',')) {
      const trimmed = p.trim();
      if (trimmed) allowMissingPrefixes.push(trimmed);
    }
  } else if (arg === '-h' || arg === '--help') {
    console.log(
      'Usage: node verify-sitemaps.mjs [distDir] [--origin=https://example.com] [--allow-missing-prefix=/blog/,/in/blog/]',
    );
    process.exit(0);
  } else if (!arg.startsWith('-')) {
    distDir = arg;
  } else {
    console.error(`Unknown option: ${arg}`);
    process.exit(2);
  }
}

const resolvedDist = path.resolve(distDir);
const rootFile = path.join(resolvedDist, 'sitemap.xml');

const errors = [];
const seenUrls = new Map(); // loc -> source sitemap path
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

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)</${tagName}>`, 'i');
  const match = re.exec(block);
  return match ? match[1].trim() : '';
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
  let url;
  try {
    url = new URL(loc);
  } catch {
    return { error: `Invalid <loc> URL: ${loc}` };
  }
  const relPath = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  const fullPath = path.resolve(resolvedDist, relPath);
  if (!fullPath.startsWith(`${resolvedDist}${path.sep}`) && fullPath !== resolvedDist) {
    return { error: `Child sitemap escapes dist dir: ${loc}` };
  }
  return { url, relPath, fullPath };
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
    } catch {
      errors.push(`${label}: invalid URL in <loc>: ${loc}`);
      continue;
    }

    if (expectedOrigin && parsed.origin !== expectedOrigin) {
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

    if (expectedOrigin && resolved.url.origin !== expectedOrigin) {
      errors.push(
        `sitemap.xml: child sitemap origin mismatch (${resolved.url.origin} !== ${expectedOrigin}): ${loc}`,
      );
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

if (errors.length > 0) {
  console.error(`✗ Sitemap verification failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `✓ Sitemap verification passed (${checkedSitemaps} sitemap file${checkedSitemaps === 1 ? '' : 's'}, ${checkedUrls} canonical HTML URL${checkedUrls === 1 ? '' : 's'})`,
);
