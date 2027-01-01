// v0.97 오늘의 띠 운세(/today/)에서 적은 생일을 앱으로 넘긴다. 주소(URL)에는 싣지 않고 이 탭의 sessionStorage에 잠깐 두었다가 앱이 읽는 순간 지운다.
export const HANDOFF_KEY = 'unmyeong2099.handoff';
export const HANDOFF_TABS = ['today', 'saju'];
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;

/** 믿을 수 있는 값만 남긴다. 생일이 온전하지 않으면 갈 곳(go)만 돌려준다 */
export function cleanHandoff(x) {
  if (!x || typeof x !== 'object' || !HANDOFF_TABS.includes(x.go)) return null;
  const ok = ['solar', 'lunar'].includes(x.calendar) && int(x.year, 1900, 2100) && int(x.month, 1, 12) && int(x.day, 1, 31)
    && ['female', 'male'].includes(x.gender) && typeof x.concern === 'string' && /^[a-z]{1,20}$/.test(x.concern);
  return ok ? { go: x.go, calendar: x.calendar, year: x.year, month: x.month, day: x.day, gender: x.gender, concern: x.concern } : { go: x.go };
}
export function putHandoff(data, s = sessionStorage) { try { s.setItem(HANDOFF_KEY, JSON.stringify(data)); return true; } catch { return false; } }
export function takeHandoff(s) {
  try { const st = s || sessionStorage; const raw = st.getItem(HANDOFF_KEY); st.removeItem(HANDOFF_KEY); return raw ? cleanHandoff(JSON.parse(raw)) : null; } catch { return null; }
}
