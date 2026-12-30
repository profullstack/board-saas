import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { allFooters, withFooters } from '../src/footers.js';

const source = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

test('the front page gets the live footers from a placeholder copy', () => {
  const page = withFooters(source);
  assert.ok(page.includes(allFooters()));
  assert.ok(!page.includes('<!--FOOTERS-->'));
});

test('footers baked into a published copy are replaced, once, and the page is otherwise the same', () => {
  const old = '<div class="site-footer">old</div>\n<footer class="pfs-footer" data-pfs-footer="0.7.1"><script>1</script></footer>\n<nav data-pit-footer></nav>';
  const page = withFooters(source.replace('<!--FOOTERS-->', () => old));
  assert.ok(!page.includes('data-pfs-footer="0.7.1"'));
  assert.equal(page.match(/data-pfs-footer="/g).length, 1);
  assert.equal(page.replace(/\s+/g, ''), withFooters(source).replace(/\s+/g, ''));
});

test('a page that is not ours is left alone', () => {
  assert.equal(withFooters('<p>gateway</p>'), '<p>gateway</p>');
});
