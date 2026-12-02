const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root)
  .filter((file) => file.toLowerCase().endsWith('.html'))
  .map((file) => path.join(root, file));

test('the company site includes its home page and core information pages', () => {
  const names = new Set(pages.map((file) => path.basename(file).toLowerCase()));
  for (const required of ['index.html', 'our company.html', 'our services.html', 'contact.html']) {
    assert.ok(names.has(required), `Missing ${required}`);
  }
  assert.ok(pages.length >= 20, 'Expected a multi-page company site');
});

test('every page has accessible document language, title, and mobile viewport metadata', () => {
  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    assert.match(html, /<html\b[^>]*\blang\s*=/i, `${path.basename(file)} needs a document language`);
    assert.match(html, /<title\b[^>]*>\s*[^<]+\s*<\/title>/i, `${path.basename(file)} needs a meaningful title`);
    assert.match(html, /<meta\b(?=[^>]*name\s*=\s*["']viewport["'])[^>]*>/i, `${path.basename(file)} needs viewport metadata`);
  }
});

test('every page stylesheet link points to an existing local file', () => {
  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    const links = [...html.matchAll(/<link\b(?=[^>]*rel\s*=\s*["'][^"']*stylesheet[^"']*["'])[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi)];
    assert.ok(links.length, `${path.basename(file)} should load a stylesheet`);
    for (const [, href] of links) {
      if (/^(?:https?:|\/\/|data:)/i.test(href)) continue;
      const localPath = decodeURIComponent(href.split(/[?#]/, 1)[0]);
      assert.ok(fs.existsSync(path.resolve(path.dirname(file), localPath)), `${path.basename(file)} references missing stylesheet ${href}`);
    }
  }
});
