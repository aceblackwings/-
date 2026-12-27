// 띠 궁합 계산기(글 「띠 궁합 계산기」에서 씀). 규칙은 js/relations.js·compat.js와 같고 tests/blog.test.mjs가 맞춰 본다.
export const NAMES = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
export const KEYS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep', 'monkey', 'rooster', 'dog', 'pig'];
const has = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const TRI = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];
const SIX = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
const WON = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]];
const HYEONG = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3], [4, 4], [6, 6], [9, 9], [11, 11]];
const PA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];
const HAE = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
/** 두 띠가 함께 들어 있는 관계 이름 모두 */
export function relationsOf(a, b) {
  const r = [];
  if (a !== b && TRI.some((g) => g.includes(a) && g.includes(b))) r.push('삼합');
  if (has(SIX, a, b)) r.push('육합');
  if (Math.abs(a - b) === 6) r.push('충');
  if (has(WON, a, b)) r.push('원진');
  if (has(HYEONG, a, b)) r.push('형');
  if (has(PA, a, b)) r.push('파');
  if (has(HAE, a, b)) r.push('해');
  return r;
}
/** 생일(YYYY-MM-DD) → 띠. 입춘(2월 4일 무렵) 전이면 앞 해의 띠. near = 입춘 앞뒤라 시각까지 봐야 하는 날 */
export function ttiOf(ymd) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(ymd || ''); if (!m) return null;
  const y = +m[1], md = +m[2] * 100 + +m[3];
  const yy = md < 204 ? y - 1 : y;
  return { b: (((yy - 4) % 12) + 12) % 12, near: md >= 203 && md <= 205, before: md < 204 };
}
const SAY = {
  삼합: '셋이 모이면 한 팀이 된다는 묶음이에요. 여행이든 장사든 같이 벌이는 일에서 손발이 잘 맞는 편으로 봐요.',
  육합: '둘이 짝을 이루는 사이예요. 닮아서 편하다기보다, 한쪽에 없는 걸 다른 쪽이 갖고 있어요.',
  충: '열두 띠를 둥글게 놓으면 정반대에 있어요. 결정하는 속도가 서로 달라서, 큰일은 날짜를 정해 두고 이야기하면 덜 부딪혀요.',
  원진: '크게 싸운 적도 없는데 서운함이 남기 쉬운 사이예요. 짐작하지 말고 그날 바로 물어보는 게 약이에요.',
  형: '서로 고쳐 주려는 마음이 앞서요. 조언은 상대가 물어볼 때만.',
  파: '잘 가다가 약속이 틀어지기 쉽다고 봐요. 시간과 돈은 말로 끝내지 말고 적어 두세요.',
  해: '가까워질수록 잔서운함이 생긴다고 봐요. 고맙다는 말을 아끼지 않으면 됩니다.',
};
export function resultOf(a, b) {
  const r = relationsOf(a, b);
  const good = r.some((x) => x === '삼합' || x === '육합'); const hard = r.some((x) => x !== '삼합' && x !== '육합');
  const head = !r.length ? (a === b ? '같은 띠, 닮은 사이' : '특별한 이름이 없는 편안한 사이') : good && hard ? '끌리는데 맞출 것도 있는 사이' : good ? '힘을 보태는 사이' : '맞춰 가는 사이';
  const lines = r.length ? r.map((x) => [x, SAY[x]]) : [['평이', a === b ? '띠가 같으면 합도 충도 아니에요. 편한 만큼 고집도 닮았을 수 있어요.' : '합도 충도 걸리지 않는 짝이에요. 띠보다는 두 사람이 지내 온 시간이 더 많은 걸 말해 줘요.']];
  return { r, head, lines };
}
if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const show = () => {
    const A = ttiOf($('g-a').value), B = ttiOf($('g-b').value), out = $('g-out');
    if (!A || !B) { out.hidden = true; return; }
    const { head, lines } = resultOf(A.b, B.b);
    out.replaceChildren();
    const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; };
    const pics = el('div', 'g-pics');
    for (const x of [A, B]) { const f = el('figure'); const i = el('img'); i.src = `/assets/char/${KEYS[x.b]}_s3.webp`; i.alt = ''; i.width = i.height = 96; f.append(i, el('figcaption', '', `${NAMES[x.b]}띠`)); pics.append(f); }
    out.append(pics, el('p', 'g-head', head));
    for (const [k, v] of lines) { const p = el('p'); p.append(el('b', '', k), ` ${v}`); out.append(p); }
    if (A.near || B.near) out.append(el('p', 'u-note', '2월 3~5일생은 태어난 시각에 따라 띠가 달라질 수 있어요. 앱에 시각까지 넣어 보면 정확해요.'));
    else if (A.before || B.before) out.append(el('p', 'u-note', '입춘 전에 태어난 분은 앞 해의 띠로 계산했어요.'));
    out.hidden = false;
  };
  for (const id of ['g-a', 'g-b']) $(id).addEventListener('input', show);
}
