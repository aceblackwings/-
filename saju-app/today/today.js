// 오늘의 띠 운세(v0.97): 띠만 누르면 그날 일진(연월일의 날 기둥)과 띠의 관계로 오늘·내일 운세를 보여 준다.
// 띠 운세에는 생일이 필요 없고 고른 띠만 이 기기에 기억한다. 아래 칸에 생일을 적으면 앱(내 오늘 운세·내 사주)으로 넘긴다(js/handoff.js). 규칙은 js/saju.js·relations.js를 그대로 쓴다(tests/today.test.mjs).
import { ANIMALS, STEMS_KO, BRANCHES_KO, STEM_ELEMENT, BRANCH_ELEMENT, dayPillarIndex, pillarFromIndex, julianDayNumber, todayKST } from '../js/saju.js';
import { branchPair } from '../js/relations.js';
import { lunarMonthDays } from '../js/lunar.js';
import { hit } from '../js/hit.js';
import { putHandoff } from '../js/handoff.js';
import { dreamOf } from '../js/dream.js';

export const KEYS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep', 'monkey', 'rooster', 'dog', 'pig'];
export const ELEMENT_WORD = ['나무', '불', '흙', '쇠', '물'];
const SAVE = 'unmyeong2099.tti';
const WEEK = '일월화수목금토';

/** 한국 날짜에 n일을 더한 날 */
export function dayAfter({ year, month, day }, n) {
  const t = new Date(Date.UTC(year, month - 1, day + n));
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), week: WEEK[t.getUTCDay()] };
}

/** 띠(a)와 그날 지지(d)의 관계 갈래 하나 */
export function kindOf(a, d) {
  if (a === d) return 'same';
  const p = branchPair(a, d);
  if (a % 4 === d % 4) return 'triple';
  if (p.includes('sixCombine')) return p.includes('punish') || p.includes('break') ? 'mixed' : 'pair';
  if (p.includes('clash')) return 'clash';
  if (p.includes('wonjin')) return 'wonjin';
  if (p.includes('punish')) return 'punish';
  if (p.includes('harm')) return 'harm';
  if (p.includes('break')) return 'break';
  return 'plain';
}

// 갈래마다 세 벌. 이틀 이어 같은 갈래여도, 12일 뒤 같은 글자의 날에도 다른 문장이 나온다.
export const KIND = {
  triple: { tag: '힘을 보태 주는 날', say: [
    '혼자 끌던 일에 손이 하나 더 붙는 날이에요. 미뤄 둔 부탁이 있다면 오늘 꺼내 보세요.',
    '말이 잘 통하는 사람을 만나기 좋아요. 같이 하면 반나절 걸릴 일이 한 시간에 끝나기도 해요.',
    '하던 일이 매끄럽게 이어져요. 새로 벌이기보다 벌여 둔 것을 한 칸 더 밀어 보세요.'] },
  pair: { tag: '짝이 되는 날', say: [
    '나에게 없는 것을 가진 사람이 눈에 들어와요. 먼저 인사하는 쪽이 얻는 날이에요.',
    '약속 잡기 좋은 날이에요. 오래 못 본 사람에게 짧은 안부 하나 보내 보세요.',
    '둘이 하는 일이 잘 맞아요. 혼자 정하지 말고 한 사람에게만 물어보고 움직이세요.'] },
  mixed: { tag: '반갑지만 삐걱할 수 있는 날', say: [
    '시작은 좋은데 중간에 한 번 말이 엇갈릴 수 있어요. 시간과 장소는 다시 확인하세요.',
    '끌리는 제안이 들어올 수 있어요. 바로 답하지 말고 저녁까지만 생각해 보세요.',
    '도움을 받으면서도 잔소리가 따라오는 날이에요. 고마운 것부터 말하면 부드럽게 넘어가요.'] },
  same: { tag: '내 띠와 같은 날', say: [
    '내 방식대로 하고 싶은 마음이 커져요. 꼭 지킬 것 하나만 남기고 나머지는 양보해 보세요.',
    '나와 닮은 사람과 부딪히거나 단짝이 되거나, 둘 중 하나예요. 먼저 웃는 쪽이 편해요.',
    '하고 싶은 일이 또렷해지는 날이에요. 머릿속에만 두지 말고 한 줄로 적어 두세요.'] },
  clash: { tag: '속도를 늦출 날', say: [
    '마주 보는 글자가 만나 일정이 바뀌기 쉬워요. 약속 사이를 넉넉하게 비워 두세요.',
    '급하게 정하면 다시 정할 일이 생겨요. 큰 결정은 하루만 미뤄도 괜찮아요.',
    '자리를 옮기거나 정리하는 일에는 오히려 좋아요. 서랍 한 칸만 비워 보세요.'] },
  wonjin: { tag: '짐작하지 않을 날', say: [
    '별말 아닌데 서운하게 들릴 수 있어요. 혼자 짐작하지 말고 무슨 뜻인지 물어보세요.',
    '답장이 늦어도 이유가 있겠거니 해 주세요. 내일 보면 별일 아닌 경우가 많거든요.',
    '가까운 사람에게 괜히 까칠해지기 쉬워요. 밥부터 먹고 이야기하세요.'] },
  punish: { tag: '조언을 아낄 날', say: [
    '고쳐 주고 싶은 것이 자꾸 보여요. 상대가 물어볼 때만 답하면 하루가 조용해요.',
    '규칙과 서류에서 걸릴 수 있어요. 보내기 전에 한 번 더 읽어 보세요.',
    '나에게도 남에게도 기준이 높아지는 날이에요. 팔십 점이면 됐다고 해 주세요.'] },
  harm: { tag: '말을 부드럽게 할 날', say: [
    '고맙다는 말을 빼먹으면 티가 나는 날이에요. 작은 일에도 한마디 붙여 보세요.',
    '중간에서 말을 전하다 오해를 살 수 있어요. 전할 말은 당사자끼리 하게 두세요.',
    '친한 사이일수록 예의가 필요한 날이에요. 부탁은 짧게, 이유는 솔직하게요.'] },
  break: { tag: '다시 확인할 날', say: [
    '다 된 줄 알았던 일에 빈칸이 하나 보일 수 있어요. 마지막 확인은 직접 하세요.',
    '말로 한 약속이 흐려지기 쉬워요. 문자 한 줄로 남겨 두면 깔끔해요.',
    '계획이 조금 틀어져도 다른 길이 금방 보여요. 예비 계획 하나만 챙기세요.'] },
  plain: { tag: '무난한 날', say: [
    '크게 부딪히는 글자도, 밀어 주는 글자도 없어요. 늘 하던 일을 하던 대로 하면 돼요.',
    '조용히 내 할 일 하기 좋은 날이에요. 미뤄 둔 자잘한 일 두 개만 지워 보세요.',
    '남의 일에 덜 휘둘리는 날이에요. 혼자 쓰는 시간을 삼십 분만 떼어 두세요.'] },
};

// 그날 하늘 글자(천간)의 기운이 띠의 기운에게 무엇이 되는지. 기운마다 네 벌
export const AREA = {
  people: { tag: '사람', hook: '오늘 만나는 사람이 내 편이 될지, 나와 겨룰지는 태어난 날의 글자에 따라 달라요.', say: ['모임이나 단체 대화방에서 할 일이 생겨요. 맡을 것과 못 맡을 것을 처음에 나눠 말하세요.', '비슷한 처지의 사람에게서 힌트를 얻기 좋아요. 요즘 어떠냐고 물어보세요.', '같이 쓰는 돈은 그 자리에서 나눠 계산하는 게 편해요.', '남과 비교하는 마음이 들면 휴대폰을 잠깐 내려놓으세요. 내 속도도 괜찮아요.'] },
  learn: { tag: '배움', hook: '누구에게 도움을 받기 좋은지는 태어난 날의 글자를 보면 더 또렷해요.', say: ['모르는 것을 물으면 친절한 답이 돌아와요. 어른이나 선배에게 물어보세요.', '읽다 만 글이나 강의를 이어 보기 좋아요. 십 분이면 충분해요.', '서류와 증명서를 챙기기 좋은 날이에요. 한곳에 모아 두세요.', '쉬는 것도 일정에 넣어 주세요. 잘 쉬어야 다음 일이 보여요.'] },
  express: { tag: '표현', hook: '말로 풀 때 좋은 사람이 있고 손으로 풀 때 좋은 사람이 있어요. 태어난 날의 글자가 그걸 알려 줘요.', say: ['말과 글이 잘 풀려요. 미뤄 둔 답장이나 소개 글을 오늘 써 보세요.', '아이디어가 여러 개 떠올라요. 다 하려 하지 말고 하나만 고르세요.', '솔직한 건 좋은데 말이 길어질 수 있어요. 할 말의 절반만 해도 통해요.', '손으로 만드는 일이 즐거운 날이에요. 요리든 정리든 몸을 움직여 보세요.'] },
  money: { tag: '돈', hook: '같은 날인데 누구는 돈이 들어오는 날, 누구는 나가는 날로 읽어요. 태어난 날의 글자가 달라서예요.', say: ['나가는 돈이 눈에 잘 보이는 날이에요. 안 쓰는 구독 하나를 찾아보세요.', '사고 싶은 것이 생겨요. 장바구니에 담아 두고 내일 다시 보세요.', '받을 돈과 낼 돈의 날짜를 달력에 적어 두면 마음이 놓여요.', '값을 비교하는 눈이 좋아져요. 필요한 것만 적어 들고 나가세요.'] },
  duty: { tag: '맡은 일', hook: '맡은 일이 기회가 될지 짐이 될지는 내 기운이 얼마나 센지에 따라 달라요. 그건 생일로 봐요.', say: ['맡는 일이 늘 수 있어요. 언제까지 해야 하는지부터 물어보세요.', '윗사람이나 기관과 이야기할 일이 생기면 메모를 들고 가세요.', '지키기로 한 것을 지키면 믿음이 쌓이는 날이에요. 작은 약속부터요.', '할 일이 많아 보여도 순서만 정하면 절반은 끝난 거예요. 제일 짧은 것부터 하세요.'] },
};
export function areaOf(branch, stem) {
  const me = BRANCH_ELEMENT[branch], it = STEM_ELEMENT[stem];
  return ['people', 'express', 'money', 'duty', 'learn'][(it - me + 5) % 5];
}

export const ACTS = ['물 한 컵 천천히 마시기', '고마운 사람에게 한 줄 보내기', '가방이나 지갑 속 영수증 비우기', '창문 열고 오 분 환기하기', '내일 입을 옷 미리 꺼내 두기', '한 정거장 먼저 내려 걷기', '휴대폰 사진 열 장 지우기', '책상 위 물건 세 개 제자리에 두기', '자기 전 좋았던 일 하나 적기', '미뤄 둔 전화 한 통 하기', '따뜻한 차 한 잔 마시기', '어깨를 열 번 돌리고 시작하기', '이번 주 할 일 중 하나 지우기'];

/** 날짜와 띠(0 쥐 ~ 11 돼지) → 화면에 보일 내용 */
export function fortuneOf(date, b) {
  const { stem, branch } = pillarFromIndex(dayPillarIndex(date.year, date.month, date.day));
  const n = julianDayNumber(date.year, date.month, date.day);
  const kind = kindOf(b, branch), area = areaOf(b, stem);
  return {
    stem, branch, kind, area, tag: KIND[kind].tag,
    main: KIND[kind].say[(Math.floor(n / 12) + n + b) % 3],
    hook: AREA[area].hook, areaTag: AREA[area].tag, areaSay: AREA[area].say[(stem % 2) + 2 * (Math.floor(n / 10) % 2)],
    act: ACTS[(n * 5 + b) % ACTS.length],
  };
}
/** 그 띠로 태어난 해(최근 것이 위). 어린이는 빼고 만 14세가 되는 해까지 */
export const yearsOf = (b, now) => Array.from({ length: 90 }, (_, i) => now - 14 - i).filter((y) => (((y - 4) % 12) + 12) % 12 === b);
/** 고른 달의 날수 */
export const daysIn = (calendar, y, m) => (calendar === 'lunar' ? lunarMonthDays(y, m) || 30 : new Date(Date.UTC(y, m, 0)).getUTCDate());

/** 「신사일 · 뱀의 날 · 하늘 글자는 쇠」 */
export const dayName = (date) => {
  const { stem, branch } = pillarFromIndex(dayPillarIndex(date.year, date.month, date.day));
  return `${STEMS_KO[stem]}${BRANCHES_KO[branch]}일 · ${ANIMALS[branch]}의 날 · 하늘 글자는 ${ELEMENT_WORD[STEM_ELEMENT[stem]]}`;
};

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const store = { get: () => { try { return localStorage.getItem(SAVE); } catch { return null; } }, set: (v) => { try { localStorage.setItem(SAVE, v); } catch { /* 기억하지 못해도 화면은 그대로 */ } } };
  let plus = 0, pick = -1, listed = -1;
  const known = (() => { try { const p = JSON.parse(localStorage.getItem('unmyeong2099.profile')); return !!(p && p.year && p.gender && p.concern); } catch { return false; } })();
  const form = $('t-form');
  // v0.98 꿈해몽 글에서 온 사람: 꿈 이야기를 이어받고, 궁금한 것을 미리 고르고, 사주 풀이 단추를 앞에 둔다
  const dream = dreamOf(location.search);
  if (dream) {
    $('t-title').textContent = `${dream.name} 꾼 날, 내 운세는?`;
    $('t-dream').textContent = `${dream.line} 이제 내 띠를 누르면 오늘 운세가 바로 나와요.`; $('t-dream').hidden = false;
    if (dream.concern) form.concern.value = dream.concern;
    const [a, b] = form.querySelectorAll('[type=submit]');
    a.before(b); a.className = 't-sub'; b.className = 'u-btn';
  }
  const fill = (sel, rows) => { const keep = sel.value; sel.replaceChildren(...rows.map(([v, label]) => new Option(label, v))); if (rows.some(([v]) => String(v) === keep)) sel.value = keep; };
  const fillDays = () => fill(form.day, [['', '일'], ...Array.from({ length: form.year.value && form.month.value ? daysIn(form.calendar.value, +form.year.value, +form.month.value) : 31 }, (_, i) => [i + 1, `${i + 1}일`])]);
  const fillYears = () => {
    if (listed === pick) return; listed = pick;
    const now = todayKST().year, mine = yearsOf(pick, now), group = (label, ys) => { const g = document.createElement('optgroup'); g.label = label; g.append(...ys.map((y) => new Option(`${y}년`, y))); return g; };
    form.year.replaceChildren(new Option('태어난 해', ''), group(`${ANIMALS[pick]}띠 해`, mine), group('다른 해', Array.from({ length: 90 }, (_, i) => now - 14 - i).filter((y) => !mine.includes(y))));
    fillDays();
  };
  const draw = () => {
    const date = dayAfter(todayKST(), plus);
    $('t-date').textContent = `${date.month}월 ${date.day}일 ${date.week}요일`;
    $('t-day').textContent = dayName(date);
    document.querySelectorAll('[data-plus]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.plus === plus)));
    document.querySelectorAll('[data-tti]').forEach((x) => x.setAttribute('aria-pressed', String(KEYS[pick] === x.dataset.tti)));
    $('t-out').hidden = pick < 0;
    if (pick < 0) return;
    const f = fortuneOf(date, pick), name = `${ANIMALS[pick]}띠`;
    $('t-img').src = `/assets/char/sm/${KEYS[pick]}_s3.webp`;
    $('t-name').textContent = `${name} ${plus ? '내일' : '오늘'} 운세`;
    $('t-tag').textContent = f.tag;
    $('t-main').textContent = f.main;
    $('t-area').textContent = f.areaTag;
    $('t-say').textContent = f.areaSay;
    $('t-act').textContent = f.act;
    $('t-hook').textContent = dream ? `띠는 태어난 해만 본 거예요. ${known ? '저장해 둔 생일로' : '생일을 넣으면'} 태어난 날의 글자까지 이어서 풀어 드려요.` : f.hook;
    if (!known) fillYears();
    $('t-year').href = `/unse/2027/${KEYS[pick]}`;
    $('t-year').textContent = `${name} 2027년 운세 보기 →`;
  };
  document.querySelectorAll('[data-plus]').forEach((x) => x.addEventListener('click', () => { plus = +x.dataset.plus; draw(); }));
  document.querySelectorAll('[data-tti]').forEach((x) => x.addEventListener('click', () => {
    pick = KEYS.indexOf(x.dataset.tti); store.set(x.dataset.tti); draw(); hit('tti');
    $('t-out').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); }); // 자정이 지나 다시 보면 새 날짜로
  // 이미 앱을 쓰던 사람은 생일을 다시 묻지 않고 바로 이어 준다
  form.querySelector('.t-fields').hidden = known; $('t-agree').hidden = known;
  if (dream) $('t-ask').textContent = dream.ask;
  else if (known) $('t-ask').textContent = '저장해 둔 내 생일로 이어서 볼까요?';
  fill(form.month, [['', '월'], ...Array.from({ length: 12 }, (_, i) => [i + 1, `${i + 1}월`])]); fillDays();
  for (const k of ['calendar', 'year', 'month']) form[k].addEventListener('change', fillDays);
  form.addEventListener('change', () => { $('t-err').textContent = ''; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const go = e.submitter?.value === 'saju' ? 'saju' : 'today';
    const miss = known ? '' : !form.year.value || !form.month.value || !form.day.value ? '태어난 해와 월, 일을 골라 주세요' : !form.gender.value ? '여성인지 남성인지 골라 주세요' : '';
    if (miss) { $('t-err').textContent = miss; (!form.year.value ? form.year : !form.month.value ? form.month : !form.day.value ? form.day : form.querySelector('[name=gender]')).focus(); return; }
    putHandoff(known ? { go } : { go, calendar: form.calendar.value, year: +form.year.value, month: +form.month.value, day: +form.day.value, gender: form.gender.value, concern: form.concern.value });
    location.href = '/';
  });
  pick = KEYS.indexOf(store.get());
  hit('today');
  draw();
}
