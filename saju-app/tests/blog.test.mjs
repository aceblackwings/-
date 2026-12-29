// 사주 이야기(v0.96): 원고 검사 · 만들어 둔 파일이 최신 · 사이트맵 · 궁합 계산기 규칙이 앱과 같음
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { posts, postHTML, indexHTML, blogProblems, sitemapWith, BLOG_CSS, BASE } from '../tools/blog_pages.mjs';
import { relationsOf, ttiOf, resultOf } from '../blog/gunghap.js';
import { branchPair } from '../js/relations.js';
import { branchRelation } from '../js/compat.js';

let pass = 0;
const t = (name, fn) => { fn(); pass++; console.log('ok -', name); };
const read = (n) => readFileSync(new URL(`../${n}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const all = posts();
t('원고 문제 없음 · 제목 겹침 없음', () => { assert.deepEqual(blogProblems(all), []); assert.equal(new Set(all.map((p) => p.title)).size, all.length); });
t('만들어 둔 파일이 최신(node tools/blog_pages.mjs)', () => {
  assert.equal(read('blog/blog.css'), BLOG_CSS); assert.equal(read('blog/index.html'), indexHTML(all));
  for (const p of all) { assert.equal(read(`blog/${p.slug}.html`), postHTML(p, all), p.slug); if (p.script) assert.ok(existsSync(new URL(`../blog/${p.script}`, import.meta.url))); }
});
t('사이트맵에 글이 모두 있고 다른 쪽은 그대로', () => {
  const xml = read('sitemap.xml'); assert.equal(sitemapWith(xml, all), xml);
  for (const p of all) assert.ok(xml.includes(`${BASE}/blog/${p.slug}</loc>`)); assert.ok(xml.includes('unse/2027/dragon.html'));
});
t('궁합 계산기 144조합이 앱 규칙과 같음', () => {
  for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) {
    const r = relationsOf(a, b), k = branchPair(a, b), c = branchRelation(a, b).type;
    assert.equal(r.includes('삼합'), c === 'samhap'); assert.equal(r.includes('육합'), k.includes('sixCombine')); assert.equal(r.includes('충'), k.includes('clash'));
    assert.equal(r.includes('원진'), k.includes('wonjin')); assert.equal(r.includes('형'), k.includes('punish') || k.includes('selfPunish'));
    assert.equal(r.includes('파'), k.includes('break')); assert.equal(r.includes('해'), k.includes('harm'));
    assert.ok(resultOf(a, b).lines.length);
  }
});
t('글에 적은 짝 수(78 = 18 + 26 + 34), 입춘 전 생일', () => {
  let good = 0, hard = 0, none = 0;
  for (let a = 0; a < 12; a++) for (let b = a; b < 12; b++) { const r = relationsOf(a, b); if (r.some((x) => x.endsWith('합'))) good++; else if (r.length) hard++; else none++; }
  assert.deepEqual([good, hard, none], [18, 26, 34]);
  assert.equal(ttiOf('1990-01-20').b, 5); assert.equal(ttiOf('1990-06-01').b, 6); assert.equal(ttiOf('2000-02-04').near, true); assert.equal(ttiOf(''), null);
});
console.log(`blog: ${pass} passed`);
