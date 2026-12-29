import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../.ai/examples/verify-sitemaps.mjs', import.meta.url));
const origin = 'https://example.com';
const home = '<title>Home</title>';
const pricing = '<title>Pricing</title>';
const strict = '--check-html';
const crawl = '--check-reachability';
const priority = '--priority-path=/pricing/';
const skip = '--skip-html';

function sitemap(...paths) {
  return '<urlset>' + paths.map((p) =>
    `<url><loc>${origin}${p}</loc><lastmod>2026-12-29</lastmod></url>`
  ).join('') + '</urlset>';
}

function index(...paths) {
  return '<sitemapindex>' + paths.map((p) =>
    `<sitemap><loc>${origin}${p}</loc></sitemap>`
  ).join('') + '</sitemapindex>';
}

// Copy only the verifier to catch accidental dependencies on repository files.
function verify(files, args = [], status = 0) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'openstart-sitemaps-'));
  try {
    fs.mkdirSync(path.join(dir, 'scripts'));
    fs.copyFileSync(script, path.join(dir, 'scripts/verify-sitemaps.mjs'));
    for (const [name, content] of Object.entries(files)) {
      const file = path.join(dir, 'dist', name);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content);
    }
    const result = spawnSync(process.execPath, ['scripts/verify-sitemaps.mjs', 'dist', ...args], {
      cwd: dir, encoding: 'utf8', timeout: 10000,
    });
    assert.ifError(result.error);
    const output = result.stdout + result.stderr;
    assert.equal(result.status, status, output);
    return output;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const xmlOnly = { 'sitemap.xml': sitemap('/', '/pricing/') };
const site = {
  ...xmlOnly,
  'index.html': home + '<a href="/pricing/">Plans</a>',
  'pricing/index.html': pricing,
};

test('valid static build checks titles, links, and priority pages', () => {
  const output = verify(site, [strict, crawl, priority]);
  assert.match(output, /2 unique <title>s/);
  assert.match(output, /2 reachable static pages/);
});

test('SSR skips automatic HTML checks and rejects explicit static checks', () => {
  assert.match(verify(xmlOnly), /skipped.*SSR/i);
  for (const flag of [strict, crawl, priority]) {
    assert.match(verify(xmlOnly, [flag], 1), /SSR.*preview/i);
  }
  assert.doesNotMatch(verify(xmlOnly, [skip]), /SSR|unique <title>/);
});

test('mixed builds report skipped URLs and full checks identify every missing file', () => {
  const mixed = { ...site, 'sitemap.xml': sitemap('/', '/pricing/', '/a/', '/b/') };
  assert.match(verify(mixed), /skipped.*2.*preview/i);
  verify(mixed, [priority]);
  for (const flag of [strict, crawl]) {
    const output = verify(mixed, [flag], 1);
    assert.match(output, /missing.*example\.com\/a\//i);
    assert.match(output, /missing.*example\.com\/b\//i);
  }
  assert.match(verify({ 'sitemap.xml': sitemap() }, [strict], 1), /no canonical/i);
});

test('automatic title checks normalize case, whitespace and entities and report both URLs', () => {
  const files = {
    ...site,
    'index.html': '<title> A &amp; B </title>',
    'pricing/index.html': '<title>a  &#38;\nb</title>',
  };
  const output = verify(files, [], 1);
  assert.match(output, /duplicate <title>.*example\.com\/pricing\/.*example\.com\//);
  verify(files, [skip]);
});

test('XML-only mode rejects contradictory flags', () => {
  for (const flag of [strict, crawl, priority, '--entry=/']) {
    assert.match(verify(site, [skip, flag], 2), /--skip-html/);
  }
});

test('help explains the default, XML-only migration, and SSR limits', () => {
  const help = verify({}, ['--help']);
  assert.match(help, /matching HTML.*--skip-html.*XML only/);
  assert.match(help, /SSR.*preview/);
});

for (const [reason, meta] of [
  ['noindex', '<meta content="follow, NOINDEX" name="robots">'],
  ['noindex', "<meta name='Googlebot' content='noindex'>"],
  ['meta refresh', '<META content="0; URL=/" HTTP-EQUIV=refresh>'],
]) {
  test(`reject excluded sitemap entry without reporting a title collision: ${meta}`, () => {
    const files = { ...site, 'pricing/index.html': meta + home };
    const output = verify(files, [], 1);
    assert.match(output, new RegExp(reason, 'i'));
    assert.match(output, /example\.com\/pricing\//);
    assert.doesNotMatch(output, /duplicate <title>|missing or empty <title>/);
    verify(files, [skip]);
    const unlisted = { ...files, 'sitemap.xml': sitemap('/') };
    verify(unlisted, [crawl]);
    assert.match(verify(unlisted, [priority], 1), new RegExp(reason, 'i'));
  });
}

test('only a document title counts, including when the head tag is implicit', () => {
  const icon = '<svg><title>Pricing icon</title></svg>';
  for (const html of [
    '', '<title>&nbsp;</title>', icon, '<head></head><body><title>Body</title></body>',
    '<!-- <title>Comment</title> --><script>"<title>Script</title>"</script>',
    '<template><title>Template</title></template><textarea><title>Text</title></textarea>',
    '<div data-example="<title>Attribute</title>"></div>',
  ]) {
    const output = verify({ ...site, 'pricing/index.html': html }, [], 1);
    assert.match(output, /missing or empty <title>.*pricing/);
  }
  verify({ ...site, 'pricing/index.html': '<head>' + pricing + '</head><body>' + icon + '</body>' });
});

test('real attributes take precedence over data attributes and quoted examples', () => {
  const html = home + '<meta data-name="robots" content="noindex">' +
    '<meta name="robots" data-content="noindex"><meta data-http-equiv="refresh">' +
    '<A data-href="/other" title="a > b" HREF = /pricing/>Plans</A>';
  verify({ ...site, 'index.html': html }, [crawl]);
});

test('ignore fake links and links to other origins', () => {
  const anchor = '<a href="/pricing/">Plans</a>';
  const html = home + [
    '<a data-href="/pricing/">data</a>', '<a title="fake href=/pricing/ ">example</a>',
    '<a href="https://other.example/pricing/">external</a>', '<a href="#pricing">local</a>',
    '<a href="mailto:info@example.com">mail</a>', `<!--${anchor}-->`,
    `<script>${anchor}</script><template>${anchor}</template><textarea>${anchor}</textarea>`,
  ].join('');
  const files = { ...site, 'index.html': html };
  assert.match(verify(files, [crawl], 1), /orphan page.*pricing/);
  assert.match(verify(files, [priority], 1), /priority path is unreachable.*pricing/);
});

for (const [route, file, target, targetFile] of [
  ['/guide.html', 'guide.html', '/pricing.html', 'pricing.html'],
  ['/guide', 'guide/index.html', '/pricing.html', 'pricing.html'],
  ['/guide/', 'guide/index.html', '/guide/pricing.html', 'guide/pricing.html'],
  ['/guide/index.html', 'guide/index.html', '/guide/pricing.html', 'guide/pricing.html'],
]) {
  test(`resolve relative links against ${route} for discovered pages and explicit entries`, () => {
    const files = {
      'sitemap.xml': sitemap('/', route, target),
      'index.html': home + `<a href="${route}">Guide</a>`,
      [file]: '<title>Guide</title><a href="pricing.html?ref=guide#top">Plans</a>',
      [targetFile]: pricing + '<a href="/">Home</a>',
    };
    verify(files, [crawl]);
    verify(files, [`--entry=${route}`, `--priority-path=${target}`]);
  });
}

test('a sibling link cannot make a nested page reachable', () => {
  const files = {
    'sitemap.xml': sitemap('/guide.html', '/guide/pricing.html'),
    'guide.html': home + '<a href="pricing.html">Sibling</a>',
    'guide/pricing.html': pricing,
  };
  assert.match(verify(files, [crawl, '--entry=/guide.html'], 1), /orphan page.*guide\/pricing/);
});

test('use the first base href and respect its origin', () => {
  const links = '<base href="/other/"><a href="pricing/">Plans</a>';
  const files = { ...site, 'index.html': home + '<base href="/">' + links };
  verify(files, [crawl]);
  const external = home + '<base href="https://other.example/">' + links;
  assert.match(verify({ ...site, 'index.html': external }, [crawl], 1), /orphan page.*pricing/);
});

test('keep distinct URL bases when aliases share a file', () => {
  const files = {
    'sitemap.xml': sitemap('/', '/guide/', '/pricing/', '/guide/pricing/'),
    'index.html': home + '<a href="/guide">Guide</a><a href="/guide/">Guide</a>',
    'guide/index.html': '<title>Guide</title><a href="pricing/">Plans</a>',
    'pricing/index.html': pricing,
    'guide/pricing/index.html': '<title>Guide pricing</title>',
  };
  assert.match(verify(files, [crawl]), /4 reachable static pages/);
});

test('a mixed build still checks available titles and required priority files', () => {
  const files = { ...site, 'sitemap.xml': sitemap('/', '/pricing/', '/dynamic/') };
  assert.match(verify({ ...files, 'pricing/index.html': home }, [], 1), /duplicate <title>/);
  assert.match(verify(files, ['--priority-path=/dynamic/'], 1), /priority path missing.*dynamic/);
  assert.match(verify(files, [priority, strict], 1), /missing.*dynamic/);
});

test('priority and entry lists check each path and follow cycles through unlisted pages', () => {
  const files = {
    ...site, 'index.html': home,
    'hub/index.html': '<svg><title/></svg><a href="../pricing/">Plans</a>',
    'pricing/index.html': pricing + '<a href="/hub/">Hub</a>',
  };
  verify(files, ['--entry=/,/hub/', '--priority-path=/,/pricing/']);
  assert.match(verify(files, ['--entry=/missing/', priority], 1), /entry HTML not found/);
  assert.match(verify(files, ['--priority-path=/missing/'], 1), /priority path missing/);
});

test('accept a flat index and explicitly allowed external child sitemaps', () => {
  const files = {
    ...site, 'sitemap.xml': index('/pages.xml', '/blog/sitemap.xml'), 'pages.xml': xmlOnly['sitemap.xml'],
  };
  assert.match(verify(files, [], 1), /child sitemap file not found/);
  verify(files, ['--allow-missing-prefix=/blog/', strict]);
});

test('reject nested indexes and duplicate URLs across leaves', () => {
  const files = { 'sitemap.xml': index('/a.xml', '/b.xml'), 'a.xml': sitemap('/') };
  assert.match(verify({ ...files, 'b.xml': index('/a.xml') }, [], 1), /nested <sitemapindex>/);
  assert.match(verify({ ...files, 'b.xml': sitemap('/') }, [], 1), /duplicate <loc>/);
  assert.match(verify({ 'sitemap.xml': index('/bad%xx.xml') }, [], 1), /Invalid <loc>/);
});

test('XML checks always run, including during XML-only migration', () => {
  for (const [xml, message] of [
    [sitemap('/guide.md'), /twin URL/],
    [sitemap('/md/guide'), /twin URL/],
    [sitemap('/tag/example/'), /tag archive/],
    [sitemap('/blog/2/'), /paginated URL/],
    [sitemap('/').replace(/<lastmod>.*<\/lastmod>/, ''), /missing <lastmod>/],
    [sitemap('/').replace('2026-12-29', 'yesterday'), /invalid <lastmod>/],
    [sitemap('/').replace(origin, 'https://other.example'), /origin mismatch/],
  ]) {
    assert.match(verify({ 'sitemap.xml': xml }, [skip, `--origin=${origin}`], 1), message);
  }
});

test('infer expected origin when --origin is omitted and reject foreign URLs', () => {
  const mixedUrlset = {
    ...site,
    'sitemap.xml':
      `<urlset><url><loc>${origin}/</loc><lastmod>2026-12-29</lastmod></url>` +
      '<url><loc>https://other.example/pricing/</loc><lastmod>2026-12-29</lastmod></url></urlset>',
  };
  assert.match(verify(mixedUrlset, [strict], 1), /origin mismatch.*other\.example\/pricing\//);

  const mixedIndex = {
    ...site,
    'sitemap.xml':
      `<sitemapindex><sitemap><loc>${origin}/pages.xml</loc></sitemap>` +
      '<sitemap><loc>https://other.example/extra.xml</loc></sitemap></sitemapindex>',
    'pages.xml': sitemap('/'),
    'extra.xml': sitemap('/pricing/').replace(origin, 'https://other.example'),
  };
  assert.match(verify(mixedIndex, [strict], 1), /child sitemap origin mismatch.*other\.example\/extra\.xml/);

  const foreignLeafEntry = {
    ...site,
    'sitemap.xml': index('/pages.xml'),
    'pages.xml': sitemap('/pricing/').replace(origin, 'https://other.example'),
  };
  assert.match(verify(foreignLeafEntry, [], 1), /origin mismatch.*other\.example\/pricing\//);
});

test('decode XML entities in sitemap <loc> before resolving local files', () => {
  const files = {
    'sitemap.xml': `<sitemapindex><sitemap><loc>${origin}/a&amp;b.xml</loc></sitemap></sitemapindex>`,
    'a&b.xml':
      `<urlset><url><loc>${origin}/</loc><lastmod>2026-12-29</lastmod></url>` +
      `<url><loc>${origin}/r&amp;d/</loc><lastmod>2026-12-29</lastmod></url></urlset>`,
    'index.html': home + '<a href="/r&amp;d/">R&amp;D</a>',
    'r&d/index.html': '<title>R&amp;D</title>',
  };
  const output = verify(files, [strict, crawl]);
  assert.match(output, /2 unique <title>s/);
  assert.match(output, /2 reachable static pages/);
});

test('normalize named HTML character references when comparing titles', () => {
  for (const [first, second] of [
    ['<title>Acme &mdash; Pricing</title>', '<title>Acme — Pricing</title>'],
    ['<title>Acme &ndash; Pricing</title>', '<title>Acme – Pricing</title>'],
    ['<title>Caf&eacute; &rsquo;26</title>', '<title>Café ’26</title>'],
  ]) {
    const files = { ...site, 'index.html': first, 'pricing/index.html': second };
    assert.match(verify(files, [], 1), /duplicate <title>/);
  }
  const doubleEncoded = {
    ...site,
    'index.html': '<title>Acme &amp;mdash; Pricing</title>',
    'pricing/index.html': '<title>Acme — Pricing</title>',
  };
  verify(doubleEncoded);
});

test('resolve fragment links against <base href> before excluding same-page fragments', () => {
  const files = {
    ...site,
    'index.html': home + '<base href="/pricing/"><a href="#plans">Plans</a>',
  };
  verify(files, [crawl, priority]);

  const foreignBase = {
    ...site,
    'index.html': home + '<base href="https://other.example/pricing/"><a href="#plans">Plans</a>',
  };
  assert.match(verify(foreignBase, [crawl], 1), /orphan page.*pricing/);
});

test('ignore links and titles inside iframe fallback content', () => {
  const files = {
    ...site,
    'index.html': home + '<iframe src="/embed/"><a href="/pricing/">Fallback</a></iframe>',
  };
  assert.match(verify(files, [crawl], 1), /orphan page.*pricing/);
  assert.match(verify(files, [priority], 1), /priority path is unreachable.*pricing/);

  const iframeTitle = {
    ...site,
    'pricing/index.html': '<iframe src="/embed/"><title>Fallback title</title></iframe>',
  };
  assert.match(verify(iframeTitle, [], 1), /missing or empty <title>.*pricing/);
});
