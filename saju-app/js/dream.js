// v0.98 블로그 꿈해몽 글 → 오늘의 띠 운세(/today/?dream=돼지꿈 이름). 꿈 이야기를 한 줄 이어받고 궁금한 것(고민)을 미리 골라 둔다.
// 전통 꿈풀이를 전하는 말투로만 쓰고 결과를 단정하지 않는다. 모르는 이름은 etc로 보인다.
export const DREAMS = {
  pig: { name: '돼지꿈', line: '돼지꿈은 예부터 재물과 복에 빗대어 읽어 온 꿈이에요.', concern: 'wealth', ask: '꿈은 재물 이야기였죠. 타고난 내 재물운은 어떨까요?' },
  poop: { name: '똥 꿈', line: '똥 꿈은 예부터 재물이 붙는 모습에 빗대어 읽어 왔어요.', concern: 'wealth', ask: '꿈은 재물 이야기였죠. 타고난 내 재물운은 어떨까요?' },
  money: { name: '돈 줍는 꿈', line: '돈 줍는 꿈은 반가운 소식이나 주고받을 일로 읽는 풀이가 많아요.', concern: 'wealth', ask: '나는 돈을 모으는 쪽일까요, 굴리는 쪽일까요?' },
  water: { name: '물 꿈', line: '맑은 물은 반가운 소식으로, 흙탕물은 더디게 풀리는 일로 읽어 왔어요.', concern: 'wealth', ask: '내 사주에는 물 기운이 얼마나 있을까요?' },
  fire: { name: '불나는 꿈', line: '밝게 타오르는 불은 살림이 활발해지는 모습에 빗대어 읽어 왔어요.', concern: 'wealth', ask: '내 사주에는 불 기운이 얼마나 있을까요?' },
  sunrise: { name: '해 뜨는 꿈', line: '해 뜨는 꿈은 예부터 새 출발로 반긴 꿈이에요.', concern: 'job', ask: '해를 닮은 글자가 내 사주에도 있을까요?' },
  snake: { name: '뱀 꿈', line: '뱀 꿈은 새로 들어온 일이나 관계를 돌아보게 하는 꿈으로 읽어요.', concern: 'people', ask: '요즘 내 둘레의 흐름은 어떨까요?' },
  tooth: { name: '이빨 빠지는 꿈', line: '이빨 빠지는 꿈은 요즘 마음 쓰는 일을 돌아보는 계기로 읽으면 좋아요.', concern: 'people', ask: '가까운 사람과 나는 어떤 사이로 타고났을까요?' },
  parent: { name: '부모님 꿈', line: '돌아가신 부모님 꿈은 그리움이나 당부로 읽어 왔어요.', concern: 'people', ask: '부모님께 받은 내 기질은 어떤 모습일까요?' },
  hair: { name: '머리카락 꿈', line: '머리카락 꿈은 내가 원해서 잘랐는지에 따라 풀이가 달라져요.', concern: 'change', ask: '나는 변화를 반기는 쪽일까요, 신중한 쪽일까요?' },
  shoes: { name: '신발 꿈', line: '신발 꿈은 내 자리와 가까운 사람을 떠올리게 하는 꿈으로 읽어요.', concern: 'change', ask: '나는 먼저 뛰어드는 쪽일까요, 발밑부터 보는 쪽일까요?' },
  baby: { name: '아기 꿈', line: '아기 꿈은 새로 맡아 키워 갈 일에 빗대어 읽는 풀이가 많아요.', concern: 'people', ask: '나는 무엇을 돌볼 때 힘이 나는 사람일까요?' },
  wedding: { name: '결혼하는 꿈', line: '결혼하는 꿈은 새 약속을 맺는 모습으로 많이 읽어요.', concern: 'love', ask: '약속 앞에서 나는 끌고 가는 쪽일까요, 맞춰 가는 쪽일까요?' },
  etc: { name: '꿈', line: '꿈은 요즘 내 마음이 어디에 가 있는지 보여 주는 이야기로 읽으면 좋아요.', concern: '', ask: '꿈 말고, 타고난 나는 어떤 사람일까요?' },
};

// 2026년 12월에 올린 꿈해몽 글의 표시. 글을 고치지 않고도 맞는 꿈으로 이어 준다.
export const OLD_POSTS = { d1218_dream: 'tooth', d1220_pigdream: 'pig', d1221_poopdream: 'poop', d1222_firedream: 'fire', d1223_parentdream: 'parent', d1224_waterdream: 'water', d1225_hairdream: 'hair', d1226_moneydream: 'money', d1227_babydream: 'baby', d1228_shoes: 'shoes', d1230_wedding: 'wedding', d1231_sunrise: 'sunrise' };

/** 주소의 dream= 값 → 꿈 하나. 없으면 null */
export function dreamOf(search) {
  const k = new URLSearchParams(search).get('dream');
  return k === null ? null : DREAMS[Object.hasOwn(DREAMS, k) ? k : 'etc'];
}
/** 예전 꿈해몽 글에서 앱 첫 화면으로 온 사람을 보낼 주소. 글 표시(utm)는 그대로 이어 준다 */
export function oldDreamUrl(search) {
  const q = new URLSearchParams(search), c = q.get('utm_campaign') || '';
  if (!Object.hasOwn(OLD_POSTS, c)) return '';
  q.set('dream', OLD_POSTS[c]);
  return `/today/?${q}`;
}
