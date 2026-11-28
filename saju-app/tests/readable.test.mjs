// v0.78 쉬운 종합 풀이: 타로 「전체를 하나로」 · 이번 주 운세 창(좋은 날·조심할 날 + 놓치면/그냥 지나가면)
import assert from 'node:assert/strict';
import { readTarot, shuffleDeck, seededRng, TAROT_TOPICS, FULL_DECK, KID, KID_REV, plainTarot, tarotSaga } from '../js/tarot.js';
import { weekGuide, weekPlain } from '../js/flowstory.js';
import { weekOf } from '../js/period.js';
import { computeSaju } from '../js/saju.js';
import { toneProblems } from '../js/habit.js';
import { computeCompat, compatStory } from '../js/compat.js';
import { josaProblems } from '../js/josa.js';
let pass = 0; const t = (n, f) => { f(); pass++; console.log('ok -', n); };
const clean = (txt, why) => { assert.deepEqual(toneProblems(txt), [], `${why}: ${txt}`); assert.deepEqual(josaProblems(txt), [], `${why}: ${txt}`); };

t('타로 종합 풀이: 카드 제목(「~」의 기운) 나열 없이 흐름 · 할 일 2 · 조심 1 · 집중 · 정리', () => {
  for (const tp of TAROT_TOPICS) {
    for (let i = 0; i < 30; i++) {
      const d = shuffleDeck(seededRng(`${tp.key}-${i}`));
      for (const spread of ['one', 'three']) {
        const r = readTarot({ topic: tp.key, spread, picks: d.slice(0, spread === 'one' ? 1 : 3) });
        const w = r.whole;
        assert.equal(w.good.length, 2); assert.ok(w.bad && w.focus);
        assert.ok(!/의 기운이/.test(w.flow), '카드 제목을 「~의 기운」으로 나열하지 않음');
        for (const c of r.cards) assert.ok(!w.flow.includes(`「${c.card.core}」`), '시적인 제목 대신 쉬운 말');
        assert.ok(w.verdict.includes('좋은 방향') && w.verdict.includes('반대로'), '좋아지는 길과 힘들어지는 길을 함께');
        clean(`${w.flow} ${w.good.join(' ')} ${w.bad}. ${w.verdict}`, `${tp.key}/${spread}`);
        const plain = plainTarot(r); clean(plain, `plain ${tp.key}/${spread}`);
        assert.ok(plain.includes(r.answer) && plain.includes(r.act), '쉽게 말하면 한 문단에 결론과 오늘의 한 걸음까지');
        // v0.95 이야기: 장면 → (세 장이면 지나온·지금·앞으로) → 고비 → 오늘의 한 걸음
        const saga = tarotSaga(r); clean(saga.join(' '), `saga ${tp.key}/${spread}`);
        assert.equal(saga.length, spread === 'one' ? 4 : 6); assert.ok(saga[0].includes(r.answer) && saga[saga.length - 1].includes('오늘의 한 걸음') && saga.join(' ').includes(w.bad));
      }
    }
  }
});
t('타로 종합 풀이: 누운 열쇠 카드는 쉬어 가는 쪽 안내', () => {
  const r = readTarot({ topic: 'money', spread: 'one', picks: [{ key: FULL_DECK[0].key, reversed: true }] });
  assert.ok(r.whole.flow.includes('무르익지 않은'));
  assert.equal(r.whole.focus, '지키며 지켜보기');
});
t('이번 주 운세: 7일 · 가장 좋은 날/조심할 날 + 놓치면 · 분야 요일 4 · 할 일 3 · 주말엔 다음 주', () => {
  const s = computeSaju({ year: 1992, month: 5, day: 14, hour: 9, minute: 30, timeKnown: true, gender: 'female' });
  for (const day of [16, 19, 22]) {
    const w = weekOf(s, { year: 2026, month: 11, day }, 'female');
    const next = day === 22 ? weekOf(s, { year: 2026, month: 11, day: 23 }, 'female') : null;
    const G = weekGuide(w, next);
    assert.equal(G.days.length, 7); assert.equal(G.days.filter((x) => x.best).length, 1); assert.equal(G.days.filter((x) => x.low).length, 1);
    assert.equal(G.fields.length, 4); assert.equal(G.todo.length, 3);
    assert.ok(G.best.miss && G.low.miss);
    assert.equal(!!G.next, day === 22);
    if (day === 22) { assert.ok(G.days.filter((x) => x.past).length === 6, '일요일이면 월~토는 지난 날'); assert.ok(G.next.best.text.includes('월')); }
    clean([G.head, G.shape, G.best.line, G.best.miss, G.low.line, G.low.miss, ...G.todo, G.avoid, ...G.days.map((x) => x.tag)].join(' '), `week ${day}`);
  }
});
t('v0.79 카드 설명(초등학생도): 34장 모두 · 두 문장 · 쉬운 말', () => {
  assert.equal(Object.keys(KID).length, FULL_DECK.length);
  for (const c of FULL_DECK) {
    const k = KID[c.key]; assert.ok(k && k.length === 2, c.key);
    assert.ok(k[1].includes('나와요'), `언제 나오는지: ${c.key}`);
    clean(k.join(' '), c.key);
    assert.ok(!/[一-龥]/.test(k.join('')), '한자 없음');
  }
  clean(KID_REV, 'rev');
});
t('v0.79 이번 주 운세: 쉽게 말하면 한 문단 + 조심할 점(주말엔 다음 주)', () => {
  const s = computeSaju({ year: 1992, month: 5, day: 14, hour: 9, minute: 30, timeKnown: true, gender: 'female' });
  for (const [y, m, d] of [[2026, 11, 17], [2026, 11, 22], [2027, 3, 3], [2027, 6, 26]]) {
    const w = weekOf(s, { year: y, month: m, day: d }, 'female');
    const wk = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); const weekend = wk === 0 || wk === 6;
    const nx = new Date(Date.UTC(y, m - 1, d + (wk === 0 ? 1 : 2)));
    const G = weekGuide(w, weekend ? weekOf(s, { year: nx.getUTCFullYear(), month: nx.getUTCMonth() + 1, day: nx.getUTCDate() }, 'female') : null);
    const t2 = weekPlain(G);
    clean(`${t2.plain} ${t2.watch}`, `${y}-${m}-${d}`);
    assert.ok(t2.watch.includes('피하는 게 좋아요'));
    assert.ok(!/그리고 .*, 그리고 /.test(t2.watch), '그리고 겹침 없음');
    if (weekend) assert.ok(t2.plain.includes('다음 주'));
  }
});
t('v0.80 궁합: 한 문단(점수·등급·성격·생활·채워 주기·띠·가장 맞는 사이·오늘) + 조심할 점', () => {
  const me = computeSaju({ year: 1992, month: 5, day: 14, hour: 9, minute: 30, timeKnown: true });
  const grades = new Set(); const watches = new Set();
  for (let i = 0; i < 160; i++) {
    const f = computeSaju({ year: 1960 + (i % 50), month: 1 + (i % 12), day: 1 + ((i * 7) % 28), hour: i % 24, minute: 0, timeKnown: i % 3 > 0 });
    const c = computeCompat(me, f, { year: 2026, month: 11, day: 22 });
    const r = compatStory(c, { me: i % 2 ? '은하' : '', friend: i % 2 ? '지수' : '준', meAnimal: '원숭이', friendAnimal: '돼지' });
    grades.add(c.grade.key); watches.add(r.watch);
    assert.ok(r.para.includes(`${c.score}점`) && r.para.includes(c.grade.label));
    assert.ok(!r.para.includes('쉽게 말하면'), '궁합은 「쉽게 말하면」 문구 없이');
    clean(`${r.para} ${r.watch}`, `compat ${i}`);
  }
  assert.ok(grades.size >= 4, '여러 등급'); assert.ok(watches.size >= 5, '조심할 점이 사이마다 다름');
});
console.log(`readable: ${pass} 통과`);
