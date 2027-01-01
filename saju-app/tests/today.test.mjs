// 오늘의 띠 운세(v0.97): 관계 규칙이 궁합 계산기·일진 도구와 같음 · 60일 × 12띠 모두 문장이 나옴 · 말투·조사 · 화면 칸과 집계
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONCERNS } from '../js/character.js';
import { putHandoff, takeHandoff, cleanHandoff } from '../js/handoff.js';
import { fortuneOf, yearsOf, daysIn, kindOf, areaOf, dayAfter, dayName, KIND, AREA, ACTS, KEYS } from '../today/today.js';
import { DREAMS, OLD_POSTS, dreamOf, oldDreamUrl } from '../js/dream.js';
import { relationsOf } from '../blog/gunghap.js';
import { josaProblems } from '../js/josa.js';
import { toneProblems } from '../js/habit.js';

let pass = 0;
const t = (name, fn) => { fn(); pass++; console.log('ok -', name); };
const html = readFileSync(new URL('../today/index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../today/today.js', import.meta.url), 'utf8');

t('144조합의 갈래가 관계 규칙과 맞음', () => {
  const need = { triple: '삼합', pair: '육합', mixed: '육합', clash: '충', wonjin: '원진', punish: '형', harm: '해', break: '파' };
  for (let a = 0; a < 12; a++) for (let d = 0; d < 12; d++) {
    const k = kindOf(a, d), r = relationsOf(a, d);
    if (k === 'same') assert.equal(a, d); else if (k === 'plain') assert.deepEqual(r, []); else assert.ok(r.includes(need[k]), `${a}-${d} ${k} ${r}`);
    if (k === 'pair') assert.deepEqual(r, ['육합']);
  }
});
t('일진: 2026-12-16 갑자일, 2027-01-02 신사일', () => {
  assert.ok(dayName({ year: 2026, month: 12, day: 16 }).startsWith('갑자일 · 쥐의 날 · 하늘 글자는 나무'));
  assert.ok(dayName({ year: 2027, month: 1, day: 2 }).startsWith('신사일 · 뱀의 날 · 하늘 글자는 쇠'));
  assert.deepEqual(dayAfter({ year: 2026, month: 12, day: 31 }, 1), { year: 2027, month: 1, day: 1, week: '금' });
});
t('띠의 기운과 하늘 글자: 뱀(불)에게 쇠는 돈, 물은 맡은 일, 나무는 배움', () => {
  assert.equal(areaOf(5, 7), 'money'); assert.equal(areaOf(5, 8), 'duty'); assert.equal(areaOf(5, 0), 'learn'); assert.equal(areaOf(5, 2), 'people'); assert.equal(areaOf(5, 4), 'express');
});
t('120일 × 12띠 빈칸 없음 · 이틀 이어 같은 문장 없음 · 같은 날 할 일이 안 겹침', () => {
  const s = { year: 2027, month: 1, day: 1 };
  for (let i = 0; i < 120; i++) {
    const day = KEYS.map((_, b) => fortuneOf(dayAfter(s, i), b)), next = KEYS.map((_, b) => fortuneOf(dayAfter(s, i + 1), b));
    assert.equal(new Set(day.map((f) => f.act)).size, 12);
    day.forEach((f, b) => { assert.ok(f.tag && f.main && f.areaSay && f.act); assert.notEqual(f.main, next[b].main); assert.notEqual(f.areaSay, next[b].areaSay); assert.notEqual(f.act, next[b].act); });
  }
});
t('말투·조사', () => {
  for (const x of [...Object.values(KIND), ...Object.values(AREA)].flatMap((v) => [v.tag, v.hook || '', ...v.say]).concat(ACTS, html.replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, ' '))) assert.deepEqual([...josaProblems(x), ...toneProblems(x)], [], x);
});
t('화면 칸이 모두 있고, 앱 링크에 표시를 덧붙이지 않음(블로그에서 온 표시가 이어지도록)', () => {
  for (const [, id] of js.matchAll(/\$\('(t-[a-z]+)'\)/g)) assert.ok(html.includes(`id="${id}"`), id);
  for (const k of KEYS) assert.ok(html.includes(`data-tti="${k}"`));
  assert.ok(!html.includes('utm_')); assert.ok(!/innerHTML/.test(js));
});
t('생일 넘기기: 한 번 읽으면 지워지고, 이상한 값은 버림, 생일은 주소에 안 실림', () => {
  const m = new Map(), s = { setItem: (k, v) => m.set(k, v), getItem: (k) => m.get(k) ?? null, removeItem: (k) => m.delete(k) };
  const d = { go: 'saju', calendar: 'solar', year: 1977, month: 5, day: 3, gender: 'female', concern: 'wealth' };
  putHandoff(d, s); assert.deepEqual(takeHandoff(s), d); assert.equal(m.size, 0); assert.equal(takeHandoff(s), null);
  assert.deepEqual(cleanHandoff({ ...d, month: 13 }), { go: 'saju' }); assert.deepEqual(cleanHandoff({ ...d, concern: '<b>' }), { go: 'saju' }); assert.equal(cleanHandoff({ ...d, go: 'gallery' }), null);
  assert.ok(js.includes("location.href = '/';")); assert.equal((js.match(/location\.href/g) || []).length, 1);
});
t('고민 목록이 앱과 같음 · 띠 해 · 날수', () => {
  assert.deepEqual([...html.matchAll(/<option value="([a-z]+)">([^<]+)/g)].filter(([, v]) => !['solar', 'lunar'].includes(v)).map(([, v, l]) => `${v}:${l}`).sort(), CONCERNS.map((c) => `${c.key}:${c.label}`).sort());
  assert.ok(yearsOf(5, 2027).includes(1977) && yearsOf(5, 2027).includes(2013) && !yearsOf(5, 2027).includes(1978));
  assert.equal(daysIn('solar', 1977, 2), 28); assert.ok([29, 30].includes(daysIn('lunar', 1977, 2)));
});
t('꿈해몽 글에서 이어지기(v0.98): 이음말 말투·조사, 고민 이름, 모르는 꿈, 예전 글 주소', () => {
  const keys = CONCERNS.map((c) => c.key);
  for (const [k, d] of Object.entries(DREAMS)) {
    for (const x of [d.line, d.ask, `${d.name} 꾼 날, 내 운세는?`]) assert.deepEqual([...josaProblems(x), ...toneProblems(x)], [], x);
    assert.ok(k === 'etc' ? d.concern === '' : keys.includes(d.concern), k); assert.ok(!/당첨|반드시|틀림없/.test(d.line + d.ask));
  }
  assert.equal(dreamOf('?utm_source=naver'), null); assert.equal(dreamOf('?dream=pig'), DREAMS.pig);
  for (const bad of ['zzz', '', 'toString', '__proto__']) assert.equal(dreamOf(`?dream=${bad}`), DREAMS.etc);
  for (const k of Object.values(OLD_POSTS)) assert.ok(DREAMS[k]);
  const u = new URL(oldDreamUrl('?utm_source=naver&utm_medium=referral&utm_campaign=d1220_pigdream'), 'https://x.kr');
  assert.equal(u.pathname, '/today/'); assert.equal(u.searchParams.get('dream'), 'pig'); assert.equal(u.searchParams.get('utm_source'), 'naver'); assert.equal(u.searchParams.get('utm_campaign'), 'd1220_pigdream');
  for (const q of ['', '?utm_campaign=d1231_fortune', '?utm_campaign=constructor']) assert.equal(oldDreamUrl(q), '');
});
t('띠 그림은 작은 것만(v0.99): 12장 합쳐 200KB 아래', () => {
  let sum = 0;
  for (const k of KEYS) { assert.ok(html.includes(`src="/assets/char/sm/${k}_s3.webp"`), k); sum += readFileSync(new URL(`../assets/char/sm/${k}_s3.webp`, import.meta.url)).length; }
  assert.ok(sum < 200 * 1024, String(sum)); assert.ok(js.includes('/assets/char/sm/') && !/src="\/assets\/char\/[a-z]+_/.test(html));
});
console.log(`today: ${pass} passed`);
