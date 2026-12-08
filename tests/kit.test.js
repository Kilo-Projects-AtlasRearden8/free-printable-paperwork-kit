import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const HTML_FILES = [
  'html/bill-tracker.html',
  'html/medication-list.html',
  'html/emergency-contacts.html',
  'html/document-locator.html',
];
const MD_FILES = [
  'worksheets/bill-tracker.md',
  'worksheets/medication-list.md',
  'worksheets/emergency-contacts.md',
  'worksheets/document-locator.md',
];

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function assertHtmlStructure(html, rel) {
  assert.ok(/<!DOCTYPE\s+html/i.test(html), `${rel} starts with <!DOCTYPE html>`);
  assert.ok(/<html\b/i.test(html), `${rel} has an <html> element`);
  assert.ok(/<\/html>/i.test(html), `${rel} closes </html>`);
  assert.ok(/<head\b/i.test(html), `${rel} has a <head>`);
  assert.ok(/<body\b/i.test(html), `${rel} has a <body>`);
  assert.ok(/<h1[^>]*>/i.test(html), `${rel} has an h1 title`);
  assert.ok(/<table\b/i.test(html), `${rel} has at least one table`);
  assert.ok(/<td\b/i.test(html), `${rel} has table cells`);
  const open = (html.match(/<table\b/gi) || []).length;
  const close = (html.match(/<\/table>/gi) || []).length;
  assert.strictEqual(open, close, `${rel} has balanced table tags`);
  const trOpen = (html.match(/<tr\b/gi) || []).length;
  const trClose = (html.match(/<\/tr>/gi) || []).length;
  assert.strictEqual(trOpen, trClose, `${rel} has balanced tr tags`);
}

describe('paperwork kit files exist', () => {
  test('all four HTML worksheets exist', () => {
    for (const rel of HTML_FILES) {
      assert.ok(existsSync(join(ROOT, rel)), `${rel} exists`);
    }
  });
  test('all four Markdown sources exist', () => {
    for (const rel of MD_FILES) {
      assert.ok(existsSync(join(ROOT, rel)), `${rel} exists`);
    }
  });
  test('Markdown sources are non-empty and substantive', () => {
    for (const rel of MD_FILES) {
      const text = read(rel);
      assert.ok(text.length > 2000, `${rel} is substantive (>2000 chars)`);
      assert.ok(/^# /m.test(text), `${rel} has a top-level heading`);
      assert.ok(/\|.*\|/.test(text), `${rel} contains a fillable table`);
    }
  });
});

describe('Markdown worksheets are fillable and credited', () => {
  for (const rel of MD_FILES) {
    test(`${rel} credits Asdale Dynamics, LLC`, () => {
      assert.ok(/Asdale Dynamics, LLC/.test(read(rel)), `${rel} credits Asdale Dynamics, LLC`);
    });
    test(`${rel} is labeled fillable and printable`, () => {
      const text = read(rel).toLowerCase();
      assert.ok(/fillable/.test(text), `${rel} is labeled fillable`);
      assert.ok(/printable/.test(text), `${rel} is labeled printable`);
    });
    test(`${rel} contains fillable blank cells`, () => {
      assert.ok(/\| +\|/.test(read(rel)), `${rel} contains fillable blank cells`);
    });
  }
});

describe('HTML worksheets are valid and printable', () => {
  for (const rel of HTML_FILES) {
    test(`${rel} parses as valid HTML`, () => {
      const html = read(rel);
      assertHtmlStructure(html, rel);
      assert.ok(/@media print/.test(html), `${rel} contains print CSS`);
      assert.ok(/Asdale Dynamics, LLC/.test(html), `${rel} credits Asdale Dynamics, LLC`);
      assert.ok(/printable/i.test(html), `${rel} is labeled printable`);
    });
    test(`${rel} contains no incomplete content`, () => {
      const html = read(rel).toLowerCase();
      for (const bad of ['todo', 'lorem', 'xxx', 'tbd', 'coming soon', 'dummy', 'unfinished']) {
        assert.ok(!html.includes(bad), `${rel} contains no "${bad}"`);
      }
    });
  }
});

describe('kit credit and license', () => {
  test('README credits Asdale Dynamics, LLC', () => {
    assert.ok(existsSync(join(ROOT, 'README.md')), 'README.md exists');
    const readme = read('README.md');
    assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README credits Asdale Dynamics, LLC');
    assert.ok(/^#* ?Usage/m.test(readme) || /Usage/.test(readme), 'README has a Usage section');
  });
  test('LICENSE has the exact copyright line', () => {
    assert.ok(existsSync(join(ROOT, 'LICENSE')), 'LICENSE exists');
    const lic = read('LICENSE');
    assert.ok(/Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(lic), 'LICENSE copyright line is exact');
    assert.ok(/MIT/i.test(lic), 'LICENSE is MIT');
  });
});
