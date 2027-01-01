import { novelBlock } from './novel.js'; // v0.94 이야기체
import {
  computeSaju, tenGod, seededRandom, BIRTH_CITIES, cityLon, STEMS, STEMS_KO, BRANCHES, BRANCHES_KO, STEM_ELEMENT, BRANCH_ELEMENT,
  BRANCH_MAIN_STEM, ELEMENT_KO, ELEMENT_HANJA, pillarLabel, pillarLabelKo,
} from './saju.js';
import { josa, tailJosa } from './josa.js';
import { MOODS, LEVELS, pickUmbrella, missionById, habitDay, setMood, pickLevel, completeHabit, setAfter, weekDone, needsCare, habitStats } from './habit.js';
import { computeFortune, CATEGORIES, DAY_MASTER_PROFILE, TEN_GOD_INFO } from './fortune.js';
import {
  createTalisman, renderTalismanSVG, downloadSVGAsPNG, TALISMAN_TYPES, THEMES, RARITIES, EMBLEM_NAME,
} from './talisman.js';
import { renderEmoticonSVG, EMOTES, todayEmote, MOOD_PROP } from './emoticon.js';
import {
  CONCERNS, characterInfo, renderCharacterSVG, characterStats, STAGE_UNLOCKS, characterMarkup, ZODIAC,
} from './character.js';
import { compatStory, computeCompat, renderCompatSVG } from './compat.js';
import { personalityOf, speak } from './personality.js';
import { pairDialogue, pairLine } from './pairtalk.js';
import { computeDex, emptyDex, recordDiscoveries, claimMilestone } from './dex.js';
import {
  computeDaewoon, daewoonAt, fiveYearForecast, emptyLuck, addCharge, rollYear, luckIndex, luckTierText,
  daewoonComment, pillarTheme, pillarLabelFull, CHARGE_BY_RARITY, STAGE_LUCK_GATE, STAGE_LIFETIME_GATE, chargeTargets, yearPillar, pillarScore,
} from './luck.js';
import { STICKERS, renderStickerSVG } from './stickers.js';
import { RATES, PITY, PRICES, EXTRA_PER_DAY, drawPack, emptyGacha, todayGacha, isSubscribed, drawsLeft, rarityRank } from './gacha.js';
import { ASCENSION, abilitiesAt, nextAscension, ascensionOf, trialProgress, growthBoost, TRIALS } from './ascension.js';
import { journeyStep, emptyJourney, completeStep, JOURNEY_DAYS, JOURNEYS } from './journey.js';
import { isCrisis, crisisReply, buildInstructions, buildMessages, offlineReply, QUICK_ASKS, FREE_CHATS } from './chat.js';
import { SCENE_NAME } from './season.js';
import { seasonStatus, SEASON_PACKS, SEASON_MISSIONS, FREE_TIERS, PACK_PRICE, emptySeason, recordSeason, missionProgress, tiersDone, buyPack, ownedItems, seasonLook, activeTitle, seasonsAround, itemName, titleName, withEul } from './season.js';
import { dateToJdn } from './lunar.js';
import { layersAt, monthPeriod, explainParts, TEN_GOD_MOD, weekOf, yearOf, monthDays, sajuYearOf, categoryScores } from './period.js';
import { orderedMenu, buildAnswer, concernAsk, ASK_MENU } from './ask.js';
import { buildReading, FIELD_LABEL, closingLine, GOD_READING, crossLine, turnLine } from './reading.js';
import { analyzeGyeok, GYEOK_PROFILE, strengthMission } from './gyeokguk.js';
import { buildBooklet, todayLetter } from './booklet.js';
import { natalRelations } from './relations.js';
import { buildIlju } from './ilju.js';
import { retroQuestions, retroSummary, RETRO_ANSWERS, retroCalib } from './retro.js';
import { HOUR_QUESTIONS, guessHours } from './hourguess.js';
import { formal, hasPoliteYo } from './formal.js';
import { kaiunPower, kaiunFor, kaiunLine, fieldKaiunSentence, withKaiun, logKaiun, kaiunTrend, capState } from './kaiun.js';
import { tenGodProfile, pillarReadings, personSummary, natalWatch } from './natal.js';
import { growEquipped, fillOf, replaceCharm, pairType, fiveDone, elementsOwned, setUnlocked, boostRarity, offerUnlocked, offerValue, offerable, removeOffered, equipLine, charmKey, GROW_FULL, RARITY_KO as CC_RARITY_KO, TYPE_KO, OFFER_UNLOCK } from './charmcare.js';
import { buildNote, markNote, weekStamps, stampRarity, AREA_CHARM, RARITY_KO, MONTH_KEY_NEED, monthStamps, STORY_STEPS, newStoryIndex, storiesOpen, buildStories } from './note.js';
import { ELEMENT_LUCK } from './fortune.js';
import { TAROT_TOPICS, TAROT_SPREADS, TAROT_SITU, shuffleDeck, readTarot, cardOf, ROMAN, markSeen, repeatLine, KID, KID_REV, plainTarot, tarotSaga } from './tarot.js';
import { fiveScores } from './todayfive.js';
import { todayStory, setEmpathy, empathyReply } from './todaystory.js';
import { plainText, yearize, EL_NAME } from './storybook.js';
import { bookletStory, sajuStory, yearSummary, textsOf } from './storyreport.js';
import { weekStory, yearStory, decadeStory, weekGuide, weekPlain } from './flowstory.js'; // v0.59 4단계 나의 흐름 요약판
import { kiStory, kiQuote } from './funstory.js';
import { claimItem, PIECES_PER_ITEM, tarotUsed } from './tteok.js';
import { PATH, dailyPath, nextLabel as pathNextLabel } from './coach.js';
import { TTEOK, visit as tteokVisit, doTask as tteokDoTask, todayTasks, doneCount, isOpen as scrollOpen, spend as tteokSpend, buy as tteokBuy, SCROLLS, PACKS, TASKS as TTEOK_TASKS, ALL_BONUS } from './tteok.js';
import { emoImage, charImage } from './assets.js';
import { PRODUCTS, buildPremiumYear, buildLifeReport, buildCompatReport, premiumTeaser, compatTeaser, tarotBridge, bundleWorth, BUNDLE_COMPAT, BUNDLE_TTEOK } from './premium.js';
import { tarotPrice, useTarot, TAROT_COST, TAROT_FREE_PER_DAY, gift as tteokGift, COMPAT_COST, CHARM_TTEOK, CHARM_PRICE, friendKey, useCompat, compatOpen, grandfatherCompat, useCharmTteok, LANTERN_TTEOK, charmTteokCost } from './tteok.js';
import { autoRoll as coordiRoll, rollsLeft as coordiRollsLeft, ROLLS_PER_DAY as COORDI_ROLLS, pickSlot as coordiPick, claimStars as coordiStars, lockedOn as coordiLocked, STAR_REWARD, PICKS_PER_SLOT, triesLeft as coordiTries, isDone as coordiDone, canFinish as coordiCanFinish, finishDay as coordiFinish } from './coordi.js';
import { VIEW_DAYS, viewUntil, markOpened, expired as shopExpired, emptyShop, owns as shopOwns, priceOf, grant as shopGrant, yearKey, compatKey, bundleKey, grantBundle, useCompatCredit, compatCredits, kindOf } from './shop.js';
import { preloadCharImages, itemImage, tarotImage, coordiImage } from './assets.js';
/** 계절 한정 소품 그림 (없으면 빈칸) */
const itemThumb = (key, cls = 'item-thumb') => { const u = itemImage(key); return u ? `<img class="${cls}" src="${u}" alt="" loading="lazy">` : ''; };
import { GUIDE_STEPS, emptyGuide, showNextYear, nextStep, progress as guideProgress, isUnlocked, stepFor, completeStep as completeGuideStep, setAll as guideSetAll } from './guide.js';
import { emptyMemory, extractMemories, mergeMemory, memoryLines, followUp, markAsked, recallFor, describe as describeMemory, forget, forgetAll, needsSummary, applySummary, summaryMessages, offlineSummary, SUMMARY_EVERY, MEMORY_LIMIT } from './memory.js';
import { festivalStatus } from './festivals.js';
import { yearCard, monthRange, savePledge, pledgeReviewDue, reviewPledge, PLEDGE_MAX } from './yearcard.js';
import { buildMissions, markDone as dmMarkDone, allDone as dmAllDone, claimBonus as dmClaimBonus, DM_BONUS_EXP } from './daymission.js';
import { ensureStart, inFirstWeek, plainTerms, hasGameTerms } from './firstweek.js';
import { emptyEasy, setEasy, dismissEasy, suggestEasy, easyTerms, hasEasyTerms, parseEasyLink, acceptLink, linkAskText, easyLinkQuery, FROM_MAX } from './easymode.js';
import { expertTable, sinsalOf, calcBasis, STAGE_NOTE, twelveStage, makeChart, addChart, removeChart, emptyCharts, RELATIONS , sinsal12Of, SINSAL12_NOTE } from './expert.js';
import { CARD_AREAS, SPREADS, drawReading } from './cards.js';
import { weekWealth, SAFETY_LINES } from './wealthweek.js';
import { makeBackup, parseBackup, backupText, backupFileName, BACKUP_MIME, packBackup, unpackBackup, inAppBrowser, IN_APP_NAME, externalOpenUrl, MOVE_HASH, PREFIX as BACKUP_PREFIX, BACKUP_INFO_KEY, backupNeed, markBackedUp, snoozeBackup, daysSinceBackup, backupNudgeLine, backupSummary, paidItems } from './backup.js';
import { emptyRecords, logDay, pendingFeedback, setFeedback, addItem, hasItem, setItemMemo, removeItem, dayList, stats as recordStats, streak as recordStreak, FEEDBACK, ITEM_KIND, MEMO_MAX } from './records.js';
import { makeCode, normalizeCode, publicCard, cardToSaju, cleanCard, pendingCheers, joinTeamRoom, openMailbox, CHEER_MESSAGES, CHEER_DAILY_LIMIT, CHEER_CHARGE, cheerText, cheerId } from './realtime.js';
import { dailySpots, distanceM, treasureRarity, bearingName, ARRIVE_RADIUS, DEMO_CENTER, PARTNER_SAMPLES } from './fengshui.js';
import { renderStoryCanvas, shareStory, STORY_TEMPLATES } from './story.js';
import {
  QUESTS, STAGES, STREAK_REWARDS, emptyGrowth, checkIn, complete, addExp, evolve, claimStreakReward, summary, stageName,
} from './growth.js';
import { drawKiCard, todayKiCard, stageForDays, nextStage, kiCardText, rarityLabel, CARD_RARITY, LACK_RATE } from './dailycard.js';
import { buildDiary, logVisit, markRead, isRead } from './diary.js';
import { scratchedOn, markScratched, clearedRatio } from './scratch.js';
import { cookieReaction, specialOf, isGolden, GOLD_NOTE, tierOf } from './cookieplus.js';
import { SOUND_KEY, soundOn, toggleSound, setSoundEnabled, unlockSound, sfx, jingle } from './sound.js';
import { COOKIE_KEY, isOpened as cookieOpened, markOpened as cookieMark, todayTodo, cookieTiles } from './cookie.js';
import { DHABIT_KEY, HABIT_REWARD, HABIT_MAX, isSet as habitsSet, recommendHabits, setHabits, checkTarget, checksOn, checkHabit, recentChecks } from './dailyhabit.js';
import { fortuneImage } from './assets.js';
import { SANTONG_KEY, drawYear as santongDraw, openYear as santongOpen, santongCard } from './santong.js';
import { ohengGuide, roleOf, defaultOheng } from './oheng.js';
import { omenOf, checkable, markOmen, markShown, omenStats, markPeek, peekedFor, tomorrowTeaser, shiftDay, dateOfKey, CHECK_HOUR, OMEN_REWARD } from './omen.js';
import { BOWLS, STAGE_POINTS, DECOR, EMO_ORDER, EMO_KO, seedFood, feed, todayBowls, fedDays, stageForPoints, growthOf, daysLeft, heightCm, decorCount, emotesUnlocked, conditionOf, feedLine,
  secondUnlocked, recommendSecond, adoptSecond, secondPoints, secondStage, duoScene, cleanName, SECOND_UNLOCK, SECOND_RATE, NAME_MAX } from './jisin.js';
import { emptyTteok } from './tteok.js';
import { WISH_MAX, WISH_DAYS_DEFAULT, WISH_LATER, cleanWish, dueFromInput, inputOf as wishInputOf, dueLabel as wishDueLabel, attachWish, dueWish, fulfill as wishFulfill, postpone as wishPostpone, wallOf as wishWall, waitingOf as wishWaiting, trimCollection, askLine as wishAskLine, doneLine as wishDoneLine, laterLine as wishLaterLine, madeLine as wishMadeLine, midWish, markMid as wishMarkMid } from './wish.js';
import { LANTERN_PRICE, LANTERN_DAYS, isLantern, makeLantern, activeLanterns, lanternDay, lanternStage, lanternLine, letterDue, readLetter, lanternLetter, lanternAsk, keepLantern, keptLine, pray as lanternPray, prayedToday, FOR_MAX, forLabel, lanternDue, canBurnToday, markBurned, LANTERN_STEPS, RIBBON_NEED, WICK_NEED, FLOAT_NEED, lanternPlan, letterStates, lotusOf, petalLine, floatLine, PETALS_PER_LOTUS } from './lantern.js';
import { paidCharmSVG, drawWallpaper, sealChars as sealCharsOf, PAY_GETS, RITUAL_STEPS, INK_NEED, TRACE_NEED, SEAL_HOLD, STAMP_BUZZ, inkShare, traceText, ritualLine, plantSeed, seedToAsk, answerSeed, seedStage, BRUSH_FONT, paperImage } from './paidcharm.js';
import { SLOTS as COORDI_SLOTS, WARDROBE as COORDI_WARDROBE, SEASON_HAND as COORDI_SEASON, STREAK_NEED as COORDI_NEED, itemOf as coordiItemOf, itemHearts as coordiItemHearts, coordiHearts, MOOD_BY_HEARTS as COORDI_MOOD, coordiLine, suggestOutfit as coordiSuggest, emptyCoordi, saveDay as coordiSaveDay, streakOf as coordiStreakOf, claimStreak as coordiClaim } from './coordi.js';
import { WORRY_MAX, BURN_DONE, cleanWorry, burnable as burnableCharms, needsCare as burnNeedsCare, CARE_LINES as BURN_CARE, burnResult, takeLine as burnTakeLine, makeGrid, ignite, stepFire, burntShare, isBurning, rekindle } from './burn.js';
import {
  lunarToSolar, solarToLunar, leapMonthOf, lunarMonthDays, formatLunar,
} from './lunar.js';
// v0.59 소원·태우기 추천 문구, 부적 결제 기록(체험판)
const WISH_RECS = ['자격증 시험 합격', '가족 모두 건강하기', '좋은 인연 만나기', '이직에 성공하기', '저축 100만 원 모으기', '꾸준히 운동하기'];
const BURN_RECS = ['괜히 불안한 마음', '나를 지치게 한 말', '자꾸 미루는 버릇', '꽉 막힌 일의 답답함', '다툰 뒤 남은 서운함', '잠 못 들게 하는 걱정'];
const CHARMPAY_KEY = 'unmyeong2099.charmpay';
import { hit } from './hit.js';
import { takeHandoff } from './handoff.js';
import { oldDreamUrl } from './dream.js';
import { PAY, payMode, fillBiz, inApp } from './site.js';
const IN_APP = inApp(); // v0.74 앱(A안)에서는 유료 부적·등불·결제를 숨김
import { PAY_PRODUCTS, EASY_PAYS, easyPayOrder, ABANDON_LINE, PENDING_KEY, CUSTOMER_KEY, makeCustomerKey, validCustomerKey, makeOrder, tossRequest, parseReturn, cleanSearch, checkReturn, pendingAlive, payLogEntry, failLine, alreadyDone } from './pay.js';
const SEEDS_KEY = 'unmyeong2099.seeds'; // v0.60 걱정 씨앗 {list:[{at, el, answer}]} — 걱정 글은 없음

const STORE_KEY = 'unmyeong2099.profile';
// v0.62 부적 만들기 창(아래 openCharmMaker) — 시작할 때 그리는 화면이 쓰므로 위에 둠
const MAKER_SAMPLE = { wish: '소원 한 줄이 여기에 붓글씨로', burn: '걱정 한 줄이 여기에' };
const TAROT_WISH = { love: '좋은 인연 만나기', job: '이직에 성공하기', money: '저축 100만 원 모으기', health: '가족 모두 건강하기', people: '소중한 사람과 사이좋게 지내기', day: '' };
const CMNUDGE_KEY = 'unmyeong2099.cmnudge';
const BURNDAY_KEY = 'unmyeong2099.burnday'; // v0.64 걱정 태우기 무료 하루 한 번 {last, count} — 걱정 글 없음
const COLLECTION_KEY = 'unmyeong2099.collection';
const COACH_KEY = 'unmyeong2099.coach'; // v0.77 손가락 안내 끄기
const COORDI_KEY = 'unmyeong2099.coordi'; // v0.57 지신 데일리 코디
const MISSION_KEY = 'unmyeong2099.missions';
const HABIT_KEY = 'unmyeong2099.habit'; // v0.30 마음 날씨 + 오늘의 우산
const EQUIP_KEY = 'unmyeong2099.equip';
const GROWTH_KEY = 'unmyeong2099.growth';
const KICARD_KEY = 'unmyeong2099.kicard'; // v0.43 오늘의 기운 카드
const EMPATHY_KEY = 'unmyeong2099.empathy'; // v0.50 오늘 이야기 공감
const FRIENDS_KEY = 'unmyeong2099.friends';
const DEX_KEY = 'unmyeong2099.dex';
const LUCK_KEY = 'unmyeong2099.luck';
const STICKER_KEY = 'unmyeong2099.stickers';
const EMO_OWN_KEY = 'unmyeong2099.emotes';
const DAILY_KEY = 'unmyeong2099.daily';
const GACHA_KEY = 'unmyeong2099.gacha';
const JOURNEY_KEY = 'unmyeong2099.journey';
const FENG_KEY = 'unmyeong2099.feng';
const SOC_KEY = 'unmyeong2099.social';
const CHAT_KEY = 'unmyeong2099.chat';
const MEM_KEY = 'unmyeong2099.memory';
const SEASON_KEY = 'unmyeong2099.season';
const RT_KEY = 'unmyeong2099.realtime';
const GUIDE_KEY = 'unmyeong2099.guide';
const RECORDS_KEY = 'unmyeong2099.records';
const CHARTS_KEY = 'unmyeong2099.charts';
const FW_KEY = 'unmyeong2099.firstweek';
const EASY_KEY = 'unmyeong2099.easy'; // v0.31 쉬운 모드
const NOTE_KEY = 'unmyeong2099.note'; // 수호신의 쪽지
const CARRY_KEY = 'unmyeong2099.carry'; // v0.41 개운 이월 { 사주연도: 다음 해로 넘길 값 }
const KAIUNLOG_KEY = 'unmyeong2099.kaiunlog'; // v0.41 개운 그래프 { 날짜: {base, plus} }
const RETRO_KEY = 'unmyeong2099.retro'; // v0.41 지난 일 맞히기 답 { 연도: yes|some|no }
const NOTESTAT_KEY = 'unmyeong2099.notestat'; // 쪽지 누적 도장 { total }
const CHARMGROW_KEY = 'unmyeong2099.charmgrow'; // v0.38 장착 부적 기운 { 부적 키: 칸 }
const FIVE_KEY = 'unmyeong2099.five'; // 오행 완성 칭호를 받았는지
const DM_KEY = 'unmyeong2099.dmission';
const PLEDGE_KEY = 'unmyeong2099.pledge';
const CONCERN_ICONS = { exam: '📝', job: '💼', wealth: '💰', business: '📈', love: '💕', marriage: '💍', health: '🌿', people: '🤝', change: '🧭' };
const EL_COLORS = ['#4fae82', '#ef6f88', '#d99a3c', '#9690ad', '#5d9ad8']; // 파스텔 테마(2026-11-04)

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const state = {
  profile: null,
  saju: null,
  fortune: null,
  charm: { type: 'protect', theme: 'neon', element: null, reroll: 0, current: null },
  emojiStyle: 'neon',
  storyTemplate: 'fortune',
  storyCanvas: null,
};

// 저장소(v0.64.3): 로그인하지 않은 미리보기·비공개 창처럼 브라우저 저장소가 막힌 곳에서도
// 앱 전체가 그대로 돌아가게, 저장이 안 되면 이 창의 메모리에 보관(새로고침하면 처음부터)
const MEM_STORE = new Map();
let storeBlocked = false;
function load(key, fallback) {
  if (MEM_STORE.has(key)) { try { return JSON.parse(MEM_STORE.get(key)) ?? fallback; } catch { return fallback; } }
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { storeBlocked = true; return fallback; }
}
function save(key, value) {
  const text = JSON.stringify(value);
  try { localStorage.setItem(key, text); MEM_STORE.delete(key); } catch { storeBlocked = true; MEM_STORE.set(key, text); }
}


/** 🔔 효과음(v0.66): 머리줄 🔊 버튼으로 켜고 끔, 첫 손가락 누름에서 소리 장치를 깨움, 버튼을 누르면 작은 「톡」 */
function setupSound() {
  const on = soundOn(load(SOUND_KEY, {})); setSoundEnabled(on); paintSoundBtn(on);
  const wake = () => unlockSound();
  document.addEventListener('pointerdown', wake, { capture: true, passive: true });
  document.addEventListener('keydown', wake, { capture: true, passive: true });
  document.addEventListener('click', (e) => {
    if (e.target.closest('#btn-sound')) {
      const st = toggleSound(load(SOUND_KEY, {})); save(SOUND_KEY, st); const now = soundOn(st);
      setSoundEnabled(now); paintSoundBtn(now); if (now) { unlockSound(); sfx('pop'); }
      toast(now ? '🔊 효과음을 켰어요' : '🔇 효과음을 껐어요'); return;
    }
    // 탭은 따로 「탭 바꾸기」 소리, 긁기 칸·인장·태우기는 각자 소리가 있어 「톡」은 빼고
    const b = e.target.closest('button, [role="button"], summary, a[href], [data-tab]');
    if (!b || b.disabled || b.closest('[data-tab], #tabs, #subnav, .sc-tile, .rt-sealbtn')) return;
    sfx('tap');
  }, true);
}
/** 📱 폰 자판(v0.66): 입력 칸을 누르면 자판이 올라온 뒤 그 칸이 가려지지 않게 화면을 위로 올려 줌
 *  (iOS 사파리는 고정 창 안 입력 칸을 자판 뒤에 두는 일이 있어, 화면 높이가 바뀌면 칸을 가운데로) */
function keepFieldVisible(el) {
  if (!el || !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.type === 'checkbox' || el.type === 'radio') return;
  const vv = window.visualViewport;
  const fix = () => {
    if (document.activeElement !== el) return;
    const r = el.getBoundingClientRect(); const h = vv ? vv.height : window.innerHeight;
    if (r.bottom > h - 12 || r.top < 0) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  setTimeout(fix, 320); vv?.addEventListener('resize', fix, { once: true });
}
document.addEventListener('focusin', (e) => keepFieldVisible(e.target));
function paintSoundBtn(on) {
  const b = $('#btn-sound'); if (!b) return;
  b.textContent = on ? '🔊' : '🔇'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
  const t = on ? '효과음 끄기' : '효과음 켜기'; b.title = t; b.setAttribute('aria-label', t);
}

function toast(msg, ms) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms || Math.min(5200, 2000 + msg.length * 35));
}

// ---------- 입력 ----------

/** 예전 형식({date: 'YYYY-MM-DD'})의 저장 정보를 새 형식으로 */
function normalizeProfile(p) {
  if (!p) return null;
  if (p.date && !p.year) {
    const [year, month, day] = p.date.split('-').map(Number);
    return { ...p, calendar: 'solar', year, month, day, leap: false };
  }
  return p;
}

/** 프로필 → 양력 날짜. 음력이면 변환 (오류 시 {error}) */
function solarDateOf(p) {
  if (p.calendar === 'lunar') return lunarToSolar(p.year, p.month, p.day, !!p.leap);
  return { year: p.year, month: p.month, day: p.day };
}

/** 균시차(2026-11-04)로 기존 사용자의 시주·일주가 바뀌었으면 한 번만 알림(되돌리는 방법 포함) */
function eotNotice(profile, mode) {
  if (mode === 'summon' || profile.eotSeen || profile.timeUnknown || profile.eot === false || profile.lonCorr === false) return;
  const old = computeSaju({ ...profileToInput(profile), eot: false });
  state.profile = { ...profile, eotSeen: true }; save(STORE_KEY, state.profile);
  const P = (x) => (x ? pillarLabel(x) : '');
  if (P(old.pillars.hour) === P(state.saju.pillars.hour) && P(old.pillars.day) === P(state.saju.pillars.day)) return;
  const e = state.saju.eotMinutes;
  setTimeout(() => toast(`🕰️ 계산이 더 정밀해졌어요. 태어난 날 해의 실제 위치(균시차 ${e > 0 ? '+' : ''}${e}분)까지 반영해 ${P(old.pillars.day) !== P(state.saju.pillars.day) ? `일주가 ${P(old.pillars.day)} → ${P(state.saju.pillars.day)}, ` : ''}시주가 ${P(old.pillars.hour)} → ${P(state.saju.pillars.hour)}로 바뀌었어요. 예전 방식으로 보려면 정보 수정 > 고급 설정에서 「균시차 반영」을 꺼 주세요.`, 10000), 1500);
}

function profileToInput(p) {
  const solar = solarDateOf(p);
  const [hour, minute] = (p.time || '12:00').split(':').map(Number);
  return {
    year: solar.year, month: solar.month, day: solar.day, hour, minute,
    timeKnown: !p.timeUnknown,
    longitudeCorrection: p.lonCorr,
    zasiMode: p.zasi,
    birthLon: cityLon(p.city || ''),
    dst: p.dstAuto === false ? 'off' : 'auto',
    eot: p.eot !== false, // 균시차(2026-11-04, 기본 켬)
  };
}

const solarDaysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const validYear = (y) => Number.isInteger(y) && y >= 1900 && y <= 2100;

function start(profile, mode = 'today') {
  state.profile = profile;
  state.saju = computeSaju(profileToInput(profile));
  state.fortune = computeFortune(state.saju, undefined, { gender: state.profile.gender });
  state.fortune = applyAbilities(state.fortune);
  state.charm.element = state.saju.weakest;
  state.charm.reroll = 0;
  state.charm.type = (CONCERNS.find((c) => c.key === profile.concern) || CONCERNS[2]).talisman;
  $('#view-input').classList.add('hidden');
  $('#view-result').classList.remove('hidden');
  $('#btn-edit').classList.remove('hidden');
  renderAll();
  selectTab(mode === 'summon' ? 'today' : (state.lastTab || 'today'));
  if (storeBlocked && !state.memNoticeShown) { // 로그인하지 않은 미리보기 등: 기능은 모두 되고, 기록만 이 창에 남음
    state.memNoticeShown = true;
    setTimeout(() => toast('👀 지금 화면은 기록 저장이 꺼져 있어요. 모든 기능은 그대로 쓸 수 있고, 새로고침하면 처음부터 시작해요', 6000), 900);
  }
  if (mode === 'summon') setTimeout(showSajuCard, 200);
  preloadCharImages(characterInfo(state.saju, profile).zodiac.key).then((n) => { if (n && !$('[data-panel="hero"]').classList.contains('hidden')) renderHero(false); });
  const lastSeen = loadGrowth().streak.last;
  state.backLine = null;
  state.heroLine = null;
  if (lastSeen && lastSeen !== state.fortune.dateKey) {
    const dn = (k) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d) / 86400000; };
    if (dn(state.fortune.dateKey) - dn(lastSeen) >= 2) state.backLine = say('back');
  }
  grow((g) => checkIn(g, state.fortune.dateKey));
  save(FW_KEY, ensureStart(load(FW_KEY, null), state.fortune.dateKey, loadGrowth().exp));
  setupPlainTerms();
  setupFormal();
  eotNotice(profile, mode);
  renderToday();
  setTimeout(() => { processDexRewards(); renderCompat(); }, 2600);
  setTimeout(initRealtime, 900);
  const abS = abilitiesAt(loadGrowth().evolved);
  if (abS.autoCharge) setTimeout(() => { const { fills } = luckNow(); const low = fills.indexOf(Math.min(...fills)); charge(low, abS.autoCharge, 'taeguk', '☯ 태극 순환'); }, 5200);
}

function initForm() {
  const form = $('#birth-form');
  const saved = normalizeProfile(load(STORE_KEY, null));
  const preview = $('#conv-preview');
  const leapRow = $('.leap-row');

  for (let m = 1; m <= 12; m++) form.month.add(new Option(`${m}월`, m));
  BIRTH_CITIES.forEach(([k, label, lon]) => form.city.add(new Option(k ? `${label} (동경 ${lon}°)` : label, k)));
  $('#concern-grid').innerHTML = CONCERNS.map((c) => `<label><input type="radio" name="concern" value="${c.key}"><span><i>${CONCERN_ICONS[c.key]}</i>${c.label}</span></label>`).join('');
  const goStep = (n) => {
    $$('.step', form).forEach((st) => st.classList.toggle('hidden', st.dataset.step !== String(n)));
    $$('.steps-dots i').forEach((d, i) => d.classList.toggle('on', i < n));
  };
  $$('[data-next]', form).forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.next);
    if (n === 2) {
      if (!validYear(Number(form.year.value))) { toast('태어난 해를 1900~2100 사이로 입력해 주세요'); return; }
      const sd = solarDateOf(readForm()); if (sd.error) { toast(sd.error); return; }
    }
    if (n === 3) {
      if (!form.concern.value) { toast('지금 가장 큰 고민을 하나 골라 주세요'); return; }
      if (!form.gender.value) { toast('성별을 선택해 주세요'); return; }
    }
    goStep(n);
  }));
  $$('[data-prev]', form).forEach((b) => b.addEventListener('click', () => goStep(Number(b.dataset.prev))));
  $('#btn-skip-time').addEventListener('click', () => { form.timeUnknown.checked = true; form.requestSubmit(); });

  const readForm = () => ({
    calendar: form.calendar.value,
    year: Number(form.year.value),
    month: Number(form.month.value),
    day: Number(form.day.value),
    leap: form.calendar.value === 'lunar' && form.leap.checked && !leapRow.classList.contains('hidden'),
  });

  // 달력 종류·연·월에 맞춰 윤달 선택과 일수를 갱신하고, 변환 결과를 미리 보여 준다
  function refresh() {
    const f = readForm();
    const lunar = f.calendar === 'lunar';
    const ok = validYear(f.year);

    const hasLeap = lunar && ok && leapMonthOf(f.year) === f.month;
    leapRow.classList.toggle('hidden', !hasLeap);
    $('#leap-label').textContent = hasLeap ? `윤${f.month}월 (${f.year}년은 ${f.month}월 다음에 윤달이 있습니다)` : '윤달';
    if (!hasLeap) form.leap.checked = false;

    let maxDay = 31;
    if (ok) maxDay = lunar ? (lunarMonthDays(f.year, f.month, hasLeap && form.leap.checked) || 30) : solarDaysInMonth(f.year, f.month);
    const keep = Number(form.day.value) || 1;
    form.day.length = 0;
    for (let d = 1; d <= maxDay; d++) form.day.add(new Option(`${d}일`, d));
    form.day.value = String(Math.min(keep, maxDay));

    preview.classList.remove('err');
    if (!ok) { preview.textContent = form.year.value ? '1900~2100년 사이로 입력해 주세요.' : ''; return; }
    const now = readForm();
    if (lunar) {
      const s = lunarToSolar(now.year, now.month, now.day, now.leap);
      if (s.error) { preview.textContent = s.error; preview.classList.add('err'); return; }
      preview.textContent = `→ 양력 ${s.year}년 ${s.month}월 ${s.day}일`;
    } else {
      const l = solarToLunar(now.year, now.month, now.day);
      preview.textContent = l ? `→ ${formatLunar(l)}` : '';
    }
  }

  if (saved) {
    form.name.value = saved.name || '';
    form.calendar.value = saved.calendar || 'solar';
    form.year.value = saved.year;
    form.month.value = String(saved.month);
    form.day.add(new Option(`${saved.day}일`, saved.day));
    form.day.value = String(saved.day);
    form.time.value = saved.time || '12:00';
    form.timeUnknown.checked = !!saved.timeUnknown;
    form.lonCorr.checked = saved.lonCorr !== false;
    form.zasi.value = saved.zasi || 'early';
    form.city.value = saved.city || '';
    form.dstAuto.checked = saved.dstAuto !== false;
    if (form.eot) form.eot.checked = saved.eot !== false;
    if (saved.gender) form.gender.value = saved.gender;
    if (saved.concern) form.concern.value = saved.concern;
  }
  refresh();
  if (saved?.leap) { form.leap.checked = true; refresh(); }

  ['calendar', 'month', 'day', 'leap'].forEach((n) => {
    const els = form.elements[n] instanceof RadioNodeList ? [...form.elements[n]] : [form.elements[n]];
    els.forEach((el) => el.addEventListener('change', refresh));
  });
  form.year.addEventListener('input', refresh);
  form.timeUnknown.addEventListener('change', () => { form.time.disabled = form.timeUnknown.checked; });
  form.time.disabled = form.timeUnknown.checked;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = readForm();
    if (!validYear(f.year)) { toast('1900~2100년 사이로 입력해 주세요'); return; }
    if (!form.gender.value) { toast('성별을 선택해 주세요'); return; }
    if (!form.concern.value) { toast('지금 가장 큰 고민을 하나 골라 주세요'); return; }
    const profile = {
      name: form.name.value.trim(),
      ...f,
      time: form.time.value || '12:00',
      timeUnknown: form.timeUnknown.checked,
      lonCorr: form.lonCorr.checked,
      zasi: form.zasi.value,
      city: form.city.value,
      dstAuto: form.dstAuto.checked,
      eot: form.eot ? form.eot.checked : true,
      gender: form.gender.value,
      concern: form.concern.value,
    };
    const solar = solarDateOf(profile);
    if (solar.error) { toast(solar.error); return; }
    const firstTime = !load(GROWTH_KEY, null);
    if (form.easy && form.easy.checked !== easyOn()) save(EASY_KEY, setEasy(loadEasy(), form.easy.checked, todayKeyNow(), 'self'));
    applyEasyClass();
    const prev = load(STORE_KEY, null);
    if (!prev || prev.concern !== profile.concern) save(JOURNEY_KEY, emptyJourney(profile.concern));
    save(STORE_KEY, profile);
    const go = state.handGo; state.handGo = null;
    start(profile, firstTime && !go ? 'summon' : 'today');
    if (go) { openHandoff(go); hit('saju'); } // v0.97 띠 운세에서 생일을 적고 온 사람은 고른 화면(오늘·내 사주)으로 바로
  });

  $('#btn-edit').addEventListener('click', () => {
    $('#view-result').classList.add('hidden');
    $('#view-input').classList.remove('hidden');
    $('#btn-edit').classList.add('hidden');
  });

  applyEasyClass();
  setupSound();
  const dreamUrl = !saved && !IN_APP ? oldDreamUrl(location.search) : ''; // v0.98 예전 꿈해몽 글에서 처음 온 사람은 꿈에서 이어지는 띠 운세로
  if (dreamUrl) { location.replace(dreamUrl); return; }
  if (!saved) hit('land');
  const qs = new URLSearchParams(location.search);
  const hand = takeHandoff(); // v0.97 오늘의 띠 운세(/today/)에서 넘어온 생일·갈 곳
  if (saved && saved.gender && saved.concern && !solarDateOf(saved).error && qs.get('auto') !== '0') { start(saved); if (hand) openHandoff(hand.go); }
  else if (hand && hand.year && CONCERNS.some((c) => c.key === hand.concern)) {
    form.calendar.value = hand.calendar; form.year.value = hand.year; form.month.value = String(hand.month); refresh();
    form.day.value = String(hand.day); form.gender.value = hand.gender; form.concern.value = hand.concern;
    form.timeUnknown.checked = true; form.time.disabled = true; refresh();
    if (Number(form.day.value) === hand.day) { state.handGo = hand.go; form.requestSubmit(); } // 없는 날짜면 채워 둔 채 첫 화면에서 고치게
    else toast('태어난 날을 한 번 더 확인해 주세요');
  }
  else if (qs.has('gallery')) start({ name: '미리보기', calendar: 'solar', year: 1998, month: 5, day: 20, time: '09:30', timeUnknown: false, lonCorr: true, zasi: 'early', gender: 'female', concern: 'job' }); // 저장하지 않는 견본 프로필
  if (qs.has('gallery') && state.saju) selectTab('gallery');
  handleEasyLink();
  fillBiz(document);
  if (IN_APP) { document.documentElement.classList.add('in-app'); setupAppShell(); }
  if (!IN_APP) setTimeout(resumePay, 0); // 모듈이 끝까지 준비된 뒤에(아래쪽 상수들을 쓰므로)
  // v0.75·v0.76 상품 안내 페이지의 「결제창 보기」(?buy=life · ?buy=year): 생년월일을 넣지 않아도 결제 창까지 바로(토스 심사 「결제창 확인 경로」)
  const buy = qs.get('buy');
  if (!IN_APP && ['life', 'year'].includes(buy) && !qs.has('pay')) {
    qs.delete('buy'); history.replaceState(null, '', `${location.pathname}${qs.toString() ? `?${qs}` : ''}${location.hash}`);
    setTimeout(() => openReportPay(buy), 0);
  }
  // v0.71.1 결제창에서 브라우저 뒤로 가기로 돌아오면 페이지가 저장된 채로 되살아나(bfcache) init이 다시 돌지 않음 → 열려 있던 결제 창을 닫고 이어서 처리
  window.addEventListener('pageshow', (e) => { if (!e.persisted || IN_APP) return; document.querySelectorAll('.pay-modal').forEach((x) => x.remove()); resumePay(); });
  setTimeout(handleMovedBackup, 0); // v0.70.4 카카오톡 안 브라우저에서 넘어온 기록
  if (!showBackup()) document.querySelectorAll('.bk-signup').forEach((x) => { x.hidden = true; }); // v0.70.5 가입 화면 백업 가져오기도 숨김
}

// ---------- 탭 ----------

// 주 탭 5개 + 하위 화면 묶음
// v0.43 단순화(2026-11-04 사용자 결정): 주 탭 4개(오늘·타로·궁합·지신). 운세 보기는 오늘 아래, 상담은 지신 아래
const TAB_PARENT = { ask: 'today', cards: 'today', saju: 'today', report: 'today', feng: 'today', chat: 'hero', charm: 'hero', emoji: 'hero', story: 'hero', gallery: 'hero', records: 'hero' };
const SUBNAV = {
  today: [['today', '← 오늘'], ['ask', '🔮 운세 더 보기'], ['saju', '🀄 내 사주'], ['feng', '🧭 풍수 지도']],
  hero: [['hero', '← 지신']],
};

function selectTab(name) {
  state.lastTab = name;
  const parent = TAB_PARENT[name] || name;
  $$('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === parent)));
  $$('.panel').forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== name));
  const sub = $('#subnav');
  const items = SUBNAV[parent];
  const showSub = items && name !== parent;
  sub.classList.toggle('hidden', !showSub);
  if (showSub) {
    sub.innerHTML = items.map(([k, label]) => `<button type="button" data-sub="${k}" aria-current="${k === name ? 'page' : 'false'}">${label}</button>`).join('');
  }
  if (name === 'ask') renderAsk();
  if (name === 'tarot') renderTarot();
  if (name === 'compat') renderCompat(); // 복떡 개수(습관 체크 등으로 바뀜)를 탭을 열 때마다 새로 읽음
  if (name === 'gallery') renderGallery();
  if (name === 'records') renderRecords();
  if (name === 'cards') renderCards();
  if (name === 'story') renderStory();
  if (name === 'hero') renderHero(true);
  if (name === 'feng') renderFeng();
  if (name === 'chat') { renderChat(); getSample().then(() => renderChat()); }
  if (name === 'today' && state.fortune) grow((g) => complete(g, state.fortune.dateKey, 'fortune', qBonus('fortune')));
  sfx('tab');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('#subnav').addEventListener('click', (e) => {
  const b = e.target.closest('[data-sub]'); if (!b) return;
  if (b.dataset.sub === 'ask') state.askOpen = null;
  selectTab(b.dataset.sub);
});

// ---------- 운세 보기 (질문형 메뉴판) ----------

function weekFortunes() {
  const key = `${state.fortune.dateKey}|${JSON.stringify(state.saju.input)}`;
  if (state.week?.key === key) return state.week.list;
  const d0 = state.fortune.date;
  const list = Array.from({ length: 7 }, (_, i) => {
    if (i === 0) return state.fortune;
    const dt = new Date(Date.UTC(d0.year, d0.month - 1, d0.day + i));
    return applyAbilities(computeFortune(state.saju, { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() }, { gender: state.profile.gender }));
  });
  state.week = { key, list };
  return list;
}

function openAsk(key) {
  const item = ASK_MENU.find((x) => x.key === key);
  if (!item) return;
  if (item.go) { state.askOpen = null; selectTab(item.go); return; }
  state.askOpen = key;
  selectTab('ask');
}

function renderAsk() {
  const panel = $('[data-panel="ask"]');
  if (!panel || !state.saju) return;
  if (state.askOpen) { panel.innerHTML = askAnswerHTML(state.askOpen); return; }
  const menu = orderedMenu(state.profile.concern);
  panel.innerHTML = `
    <div class="card flow-card"><h3>📅 나의 흐름 <small>이번 주 · 이달 · 올해 · 10년</small></h3>${timelineHTML()}</div>
    <div class="card ask-menu">
      <h3>🔮 무엇이 궁금하세요?</h3>
      <p class="muted" style="margin:-4px 0 12px;font-size:0.84rem">궁금한 것을 누르면 ${characterInfo(state.saju, state.profile).zodiac.name} 수호신이 내 사주로 바로 풀어 드려요.</p>
      <div class="ask-grid">${menu.map((m) => `<button type="button" class="ask-item ${m.mine ? 'mine' : ''}" data-ask-open="${m.key}">
        <span class="ask-ic">${m.icon}</span><b>${m.q}</b><small>${m.sub}</small>${m.mine ? '<em>내 고민</em>' : ''}</button>`).join('')}</div>
    </div>`;
}

function trendSVG(trend, color) {
  const w = 300; const h = 70; const step = w / (trend.length - 1);
  const pts = trend.map((t, i) => [i * step, h - 8 - ((t.score - 20) / 80) * (h - 20)]);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return `<svg viewBox="-12 -6 ${w + 24} ${h + 30}" class="ask-trend" role="img" aria-label="7일 흐름">
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
    ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 0 ? 5 : 3.5}" fill="${color}"/><text x="${x}" y="${y - 9}" font-size="10" text-anchor="middle" fill="#fff">${trend[i].score}</text><text x="${x}" y="${h + 18}" font-size="10" text-anchor="middle" fill="#a9a3d6">${trend[i].short}</text>`).join('')}
  </svg>`;
}

function askAnswerHTML(key) {
  const a = buildAnswer(key, state.saju, weekFortunes());
  const color = scoreColor(a.score);
  const tier = a.score >= 80 ? 3 : a.score >= 60 ? 2 : a.score >= 40 ? 1 : 0;
  const line = speak(zIdx(), 'tier', { tier, stage: heroOptions().stage, vars: { score: a.score } });
  const face = faceSVG(characterInfo(state.saju, state.profile), heroOptions().stage, a.score >= 60 ? 'smile' : 'fighting', 44);
  return `
    <div class="card ask-answer">
      <button class="ghost ask-back" type="button" data-ask-back>← 다른 운세 보기</button>
      <h3 style="margin:10px 0 4px">${a.icon} ${a.q}</h3>
      <div class="ask-score">
        <div class="num" style="color:${color};text-shadow:0 0 12px ${color}">${a.score}<small>점</small></div>
        <div><b>${a.when} ${a.catLabel}, ${a.tone}</b><p>${a.text}</p></div>
      </div>
      <div class="ask-block"><h4>📜 사주로 보면</h4><p>${a.basis}</p></div>
      <div class="ask-block"><h4>✨ 이렇게 해 보세요</h4><p>${a.tip}</p>${a.weak ? `<p class="muted" style="margin:6px 0 0;font-size:0.84rem">오늘 가장 약한 건 <b>${a.weak.label}(${a.weak.score}점)</b>이에요.</p>` : ''}</div>
      <div class="ask-block"><h4>📈 앞으로 7일 ${a.catLabel}</h4>${trendSVG(a.trend, color)}
        <p class="muted" style="margin:0;font-size:0.84rem">가장 좋은 날은 <b style="color:var(--wood)">${a.best.full} ${a.best.score}점</b>${a.low ? `, 조심할 날은 <b style="color:var(--fire)">${a.low.full}</b>${tailJosa(a.low.full, '이에요/예요')}` : '이에요'}</p></div>
      <div class="ask-guardian"><div class="av">${face}</div><p>${esc(line)}</p></div>
      <button class="primary ask-cta" type="button" data-ask-cta="${key}">${a.cta.label} →</button>
      ${saveBtnHTML('ask', key)}
      <p class="muted" style="font-size:0.72rem;margin:8px 0 0;text-align:center">운세는 재미와 마음가짐을 위한 참고예요. 의료·법률·투자 결정은 전문가와 상의하세요.</p>
    </div>`;
}

function runAskCta(key) {
  const a = buildAnswer(key, state.saju, weekFortunes());
  const c = a.cta;
  state.askOpen = null;
  if (c.action === 'charm') { state.charm.type = c.talisman; state.charm.element = state.saju.yongsin; selectTab('charm'); renderCharm(true); return; }
  if (c.action === 'chat') { selectTab('chat'); setTimeout(() => { const i = $('#chat-form input'); if (i) { i.value = c.ask; i.focus(); } }, 50); return; }
  if (c.action === 'journey') { selectTab('today'); ensureUnlocked('journey'); setTimeout(() => ($('#btn-journey') || $('.journey'))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); return; }
  selectTab(c.action);
}

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-ask-open]');
  if (open) { openAsk(open.dataset.askOpen); return; }
  if (e.target.closest('[data-ask-back]')) { state.askOpen = null; selectTab('ask'); return; }
  const cta = e.target.closest('[data-ask-cta]');
  if (cta) runAskCta(cta.dataset.askCta);
});

/** 홈: 무엇이 궁금하세요? (질문 칩 4개) */
function askChipsHTML() {
  const top = concernAsk(state.profile.concern);
  const keys = [...new Set([top, 'tomorrow', 'love', 'saju'])].slice(0, 4);
  return `<div class="card ask-home"><h3>🔮 무엇이 궁금하세요?</h3>
    <div class="ask-chips">${keys.map((k) => { const m = ASK_MENU.find((x) => x.key === k); return `<button type="button" class="chip" data-ask-open="${k}">${m.icon} ${m.q}</button>`; }).join('')}
    <button type="button" class="chip more" data-tab-go="ask">전체 메뉴 →</button></div></div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-tab-go]'); if (b) { state.askOpen = null; selectTab(b.dataset.tabGo); } });

function renderAll() {
  renderSaju();
  renderToday();
  renderCharm(false);
  renderHero(false);
  renderEmoji();
  renderCompat();
  renderReport();
  renderFeng();
  renderAsk();
}

// ---------- 사주 분석 ----------

function charCell(stemOrBranch, isStem) {
  const idx = stemOrBranch;
  const el = isStem ? STEM_ELEMENT[idx] : BRANCH_ELEMENT[idx];
  const hanja = isStem ? STEMS[idx] : BRANCHES[idx];
  const ko = isStem ? STEMS_KO[idx] : BRANCHES_KO[idx];
  return `<div class="char el-${el}">${hanja}<small>${ko} · ${ELEMENT_KO[el]}</small></div>`;
}

function radarSVG(scores) {
  const cx = 140; const cy = 140; const R = 100;
  const pt = (i, r) => {
    const a = (-90 + i * 72) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const max = Math.max(40, ...scores);
  let rings = '';
  for (let k = 1; k <= 4; k++) {
    rings += `<polygon points="${[0, 1, 2, 3, 4].map((i) => pt(i, (R * k) / 4).join(',')).join(' ')}" fill="none" stroke="rgba(214,150,175,0.35)"/>`;
  }
  const poly = scores.map((s, i) => pt(i, (R * s) / max).join(',')).join(' ');
  const labels = scores.map((s, i) => {
    const [x, y] = pt(i, R + 22);
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="${EL_COLORS[i]}" font-size="14" font-weight="800">${ELEMENT_HANJA[i]} ${s}</text>`;
  }).join('');
  return `<svg viewBox="0 0 280 280" role="img" aria-label="오행 분포">
    ${rings}
    ${[0, 1, 2, 3, 4].map((i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}" stroke="rgba(214,150,175,0.3)"/>`).join('')}
    <polygon points="${poly}" fill="rgba(236,127,160,0.2)" stroke="#ec7fa0" stroke-width="2.2" stroke-linejoin="round"/>
    ${labels}
  </svg>`;
}

/** v0.42 내 사주 풀이는 두루마리: 오늘 할 일 3가지를 하거나 복떡으로 연 사람만 */
function renderSaju() {
  if (!state.fortune || scrollOpenNow('saju')) { renderSajuFull(); return; }
  $('[data-panel="saju"]').innerHTML = scrollLockHTML('saju');
}

/** v0.56 내 오행 · 모자란 기운 채우기: 막대를 누르면 그 기운이 하는 일과 채우는 법 */
function ohengCardHTML() {
  const s = state.saju; const sel = state.ohengSel ?? defaultOheng(s); const g = ohengGuide(sel, s);
  const row = (e) => {
    const r = roleOf(e, s); const v = s.elements[e];
    return `<button type="button" class="oh-row ${e === sel ? 'on' : ''} ${r}" data-oheng="${e}" aria-pressed="${e === sel}">
      <span class="oh-n">${EL_NAME[e]}<small>${ELEMENT_KO[e]}</small></span>
      <span class="oh-track"><i style="width:${Math.max(3, v)}%;background:${EL_COLORS[e]}"></i></span>
      <span class="oh-v">${v}%</span>${r === 'need' || r === 'weak' || r === 'low' ? `<em class="oh-tag">${r === 'need' ? '★ 필요' : '부족'}</em>` : ''}</button>`;
  };
  return `<article class="card oh-card" id="oh-card">
    <h3>🌈 내 오행 · 모자란 기운 채우기</h3>
    <p class="muted oh-hint">기운을 누르면 그 기운이 하는 일과 채우는 법이 나와요. ★는 나에게 가장 필요한 기운이에요.</p>
    <div class="oh-rows">${[0, 1, 2, 3, 4].map(row).join('')}</div>
    <section class="oh-panel" style="--el:${EL_COLORS[sel]}">
      <h4>${g.name} 기운 <small>${g.value}% · ${g.tag}</small></h4>
      <p><b>이 기운이 하는 일</b> ${esc(g.nature)}</p>
      <p class="oh-status">${esc(g.status)}</p>
      <p class="oh-bh">✅ ${g.fill ? '이렇게 채워 보세요' : '기운이 처질 때 이렇게'}</p>
      <ul class="oh-bring">${g.bring.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      <div class="oh-chips">${g.chips.map(([k, v]) => `<span><b>${k}</b>${esc(v)}</span>`).join('')}</div>
    </section>
  </article>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-oheng]'); if (!b) return;
  state.ohengSel = Number(b.dataset.oheng);
  if ($('#oh-card')) $('#oh-card').outerHTML = ohengCardHTML();
});

function renderSajuFull() {
  const s = state.saju;
  const name = state.profile.name ? `${esc(state.profile.name)}님의` : '나의';
  const order = [['hour', '시주'], ['day', '일주'], ['month', '월주'], ['year', '연주']];
  const pillarsHTML = order.map(([key, cap]) => {
    const p = s.pillars[key];
    if (!p) return `<div class="pillar empty"><div class="cap">${cap}</div><div class="god">-</div><div class="char">?</div><div class="char">?</div><div class="god">시간 모름</div></div>`;
    const stemGod = key === 'day' ? '나 (일간)' : tenGod(s.dayMaster, p.stem);
    const branchGod = tenGod(s.dayMaster, BRANCH_MAIN_STEM[p.branch]);
    return `<div class="pillar ${key === 'day' ? 'me' : ''}">
      <div class="cap">${cap}</div>
      <div class="god">${stemGod}</div>
      ${charCell(p.stem, true)}
      ${charCell(p.branch, false)}
      <div class="god">${branchGod}</div>
    </div>`;
  }).join('');

  const prof = DAY_MASTER_PROFILE[s.dayMaster];
  const me = STEM_ELEMENT[s.dayMaster];
  const bars = s.elements.map((v, i) => `<div class="bar"><span class="el-${i}">${ELEMENT_KO[i]}(${ELEMENT_HANJA[i]})</span><div class="track"><div class="fill" style="width:${v}%;background:${EL_COLORS[i]};color:${EL_COLORS[i]}"></div></div><span class="num">${v}</span></div>`).join('');
  const hero = characterInfo(s, state.profile);
  const i = s.input;

  $('[data-panel="saju"]').innerHTML = `
    <div class="card">
      <h3>${name} 사주 원국 <span class="tag">${i.year}.${i.month}.${i.day}${i.timeKnown ? ` ${String(i.hour).padStart(2, '0')}:${String(i.minute).padStart(2, '0')}` : ''}</span></h3>
      <p class="muted" style="margin-top:-6px">${birthDatesText(state.profile, i)}</p>
      <div class="pillars">${pillarsHTML}</div>
      <p class="muted" style="margin-bottom:0">${s.animal}띠 · 일주 ${pillarLabel(s.pillars.day)}(${pillarLabelKo(s.pillars.day)}) · 사주 연도 ${s.sajuYear}년 기준</p>
    </div>

    ${ohengCardHTML()}
    ${sajuStoryHTML()}
    ${lifeOfferHTML()}
    ${hourGuessCardHTML()}
    <details class="card fold sj-expert" id="fold-sj-expert"${state.folds?.['fold-sj-expert'] ? ' open' : ''}><summary><span class="fd-ic">🔎</span><span class="fd-t"><b>전문가용 풀이 자세히</b><small>사주 용어로 된 기질·그릇·일주·십성·오행·10년 흐름 · 궁금한 분만</small></span><span class="fd-arrow" aria-hidden="true">▾</span></summary><div class="fold-body sj-expert-body">
    <div class="card">
      <h3>타고난 기질 <span class="tag">일간 ${STEMS[s.dayMaster]}</span></h3>
      <p><b class="el-${me}">${prof.name} · ${prof.image}</b><br>${prof.text}</p>
      <p class="muted" style="margin-bottom:0">나의 수호 캐릭터: <b>${hero.title}</b> — <a href="#" data-go="hero" style="color:var(--neon)">캐릭터 탭에서 만나 보세요 →</a></p>
    </div>

    ${personCardHTML()}
    ${natalWatchHTML()}
    ${retroCardHTML()}
    ${iljuCardHTML()}
    ${gyeokCardHTML()}
    ${tenGodCardHTML()}
    ${pillarCardHTML()}
    ${relationsCardHTML()}
    ${sinsalCardHTML()}

    <div class="card">
      <h3>오행 스탯 <span class="tag">ELEMENT STATS</span></h3>
      <div class="split">
        <div class="radar">${radarSVG(s.elements)}</div>
        <div>
          <div class="bars">${bars}</div>
          <div class="stats">
            <div class="stat"><div class="k">신강/신약 (7단계)</div><div class="v">${s.strengthLevel || s.strength}</div><small class="muted">강약 점수 ${s.strengthScore ?? s.support}</small></div>
            <div class="stat"><div class="k">용신 (필요한 기운)</div><div class="v el-${s.yongsin}">${ELEMENT_KO[s.yongsin]}(${ELEMENT_HANJA[s.yongsin]})</div><small class="muted">${s.yongsinBasis || '억부'}</small></div>
            <div class="stat"><div class="k">가장 부족</div><div class="v el-${s.weakest}">${ELEMENT_KO[s.weakest]}(${ELEMENT_HANJA[s.weakest]})</div></div>
          </div>
        </div>
      </div>
      <p class="muted">${strengthText(s)}</p>
    </div>
    ${daewoonCardHTML()}
    ${expertCardHTML()}
    </div></details>`;
  $('[data-panel="saju"] .sj-expert-body').insertAdjacentHTML('afterbegin', readingCardHTML());
  $$('[data-go]', $('[data-panel="saju"]')).forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); selectTab(b.dataset.go); }));
}

/** v0.50.2 내 사주 「이야기로 읽는 나」: 정통사주 1장 + 2장 앞부분 + 예고(쉬운 말) */
function sajuStoryNow() {
  const s = state.saju; const g = analyzeGyeok(s);
  return sajuStory({ saju: s, gyeok: g, gp: GYEOK_PROFILE[g.name], name: state.profile.name, gender: state.profile.gender, curAge: sajuYearOf(state.fortune.date) - s.input.year, watch: natalWatch(s) });
}
function sajuStoryHTML() {
  const st = sajuStoryNow();
  const P = (t) => `<p>${esc(plainText(t))}</p>`;
  return `<article class="card sj-story"><h3>📖 쉽게 읽는 나</h3>
    <p class="bk-hook">${esc(plainText(st.hook))}</p>
    ${[...st.blocks, st.hard, ...st.more].map((b) => { const n = novelBlock({ ...b, h: plainText(b.h), paras: b.paras.map((x) => plainText(x)) }); const br = st.bridges?.[b.key]; return `${br ? `<p class="bk-orn" aria-hidden="true">✦ ✦ ✦</p><p class="bk-bridge"><b>${esc(plainText(br))}</b></p>` : ''}${n.paras.map((x) => `<p>${esc(x)}</p>`).join('')}`; }).join('')}
    <p class="bk-cliff">${esc(plainText(st.cliff))}</p>
  </article>`;
}

/** A4 「나라는 사람」 한 장 요약 */
function personNow() { const s = state.saju; const g = analyzeGyeok(s); return personSummary(s, DAY_MASTER_PROFILE[s.dayMaster], buildIlju(s), g, GYEOK_PROFILE[g.name]); }
function personCardHTML() {
  const ps = personNow();
  return `<div class="card person-card"><h3>나라는 사람 <span class="tag">한 장 요약</span></h3><p class="gk-title"><b>${esc(ps.headline)}</b></p>${ps.lines.map((l) => `<p>${esc(l)}</p>`).join('')}<small class="muted">아래 카드에서 일주·그릇·성향을 하나씩 더 자세히 볼 수 있어요.</small></div>`;
}

/** 타고난 사주에서 조심할 습관(natal.js natalWatch): 근거 → 장면 → 행동 */
function natalWatchHTML() {
  const list = natalWatch(state.saju); if (!list.length) return '';
  return `<div class="card bk-part bk-checks nw-card"><h3>🧭 타고난 사주에서 조심할 습관 <small>강점의 뒷면이라, 알고 있으면 충분히 다룰 수 있어요</small></h3>
    <ul class="ck-list">${list.map((c) => `<li class="ck watch"><b>⚠️ <em>${esc(c.basis)}</em> ${esc(c.title)}</b><p>${esc(c.text)}</p><p class="ck-act">👉 ${esc(c.act)}</p></li>`).join('')}</ul></div>`;
}

/** A6 시간 모름: 성향 질문 3개로 시주 후보 */
function hourGuessCardHTML() {
  if (state.saju.pillars.hour) return state.profile.guessedTime ? '<p class="muted" style="margin:-4px 0 12px;font-size:0.8rem">🕰️ 지금 사주는 성향 질문으로 추정한 태어난 시간으로 보고 있어요. 정확한 시간을 알게 되면 정보 수정에서 바꿔 주세요.</p>' : '';
  const ans = state.hourAns || [null, null, null];
  const ready = ans.every((x) => x != null);
  const res = ready ? guessHours(state.saju.dayMaster, ans) : [];
  return `<div class="card hg-card" id="hourguess"><h3>태어난 시간, 함께 추정해 볼까요? <span class="tag">시간 모름</span></h3>
    <p class="muted" style="margin-top:0">시간을 몰라도 세 가지 성향으로 가장 잘 맞는 시주(태어난 시진) 후보를 좁혀 볼 수 있어요. 추정이라 참고로만 봐 주세요.</p>
    ${HOUR_QUESTIONS.map((q, i) => `<div class="hg-q"><b>${q.q}</b><div class="hg-opts">${q.a.map((a, g) => `<button type="button" class="${ans[i] === g ? 'primary' : 'ghost'}" data-hg="${i}:${g}">${a}</button>`).join('')}</div></div>`).join('')}
    ${ready ? `<h5>가장 잘 맞는 후보</h5><ul class="hg-res">${res.map((r, i) => `<li><span>${i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'} <b>${r.name}</b> <small>${r.range} · 시주 ${r.god}</small></span><button type="button" class="ghost" data-hg-apply="${r.clock}">이 시간으로 보기</button></li>`).join('')}</ul>` : ''}
  </div>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-hg]');
  if (b) { const [i, g] = b.dataset.hg.split(':').map(Number); state.hourAns = [...(state.hourAns || [null, null, null])]; state.hourAns[i] = g; const el = $('#hourguess'); if (el) { const t = document.createElement('div'); t.innerHTML = hourGuessCardHTML(); el.replaceWith(t.firstElementChild); } return; }
  const ap = e.target.closest('[data-hg-apply]');
  if (ap) { const p = { ...state.profile, time: ap.dataset.hgApply, timeUnknown: false, guessedTime: true }; save(STORE_KEY, p); toast('🕰️ 추정한 시간으로 사주를 다시 계산했어요'); start(p); selectTab('saju'); }
});

/** A1 지난 일 맞히기 */
function retroCardHTML() {
  const d = timelineData(); const qs = retroQuestions(state.saju, d.dw, state.fortune.date.year);
  if (!qs.length) return '';
  const ans = load(RETRO_KEY, {}); const sum = retroSummary(qs, ans);
  // 기본은 숨김(사용자 요청): 궁금한 사람만 눌러서 확인
  if (!state.retroOpen) return `<div class="card retro-card" id="retro"><button type="button" class="linkish" data-retro-open>🔎 내 사주가 지난 일과 맞는지 궁금하면 확인해 보기</button></div>`;
  return `<div class="card retro-card" id="retro"><h3>내 사주, 지난 일과 맞을까요? <span class="tag">지난 흐름 확인</span></h3>
    <p class="muted" style="margin-top:0">사주로 보면 아래 해에 큰 흐름이 들어왔어요. 기억나는 대로 눌러 주세요.</p>
    ${qs.map((q) => `<div class="rt-q"><p><b>${esc(q.q)}</b><small>${esc(q.why)}</small></p><div class="yday-btns">${RETRO_ANSWERS.map(([k, l]) => `<button type="button" class="${ans[q.year] === k ? 'primary' : 'ghost'}" data-retro="${q.year}:${k}">${l}</button>`).join('')}</div></div>`).join('')}
    ${sum ? `<p class="rt-sum">🔎 ${esc(sum.text)}</p>` : ''}
    ${(() => { if (!sum || sum.done < sum.total) return ''; const c = retroCalibNow(d.dw); return c?.n ? `<p class="rt-sum">🧭 ${esc(c.text)} 이 답은 2027년 「조심할 점」을 고르는 순서에 반영돼요.</p>` : ''; })()}
  </div>`;
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-retro-open]')) { state.retroOpen = true; const el = $('#retro'); if (el) { const t = document.createElement('div'); t.innerHTML = retroCardHTML(); el.replaceWith(t.firstElementChild); } return; }
  const b = e.target.closest('[data-retro]'); if (!b) return;
  const [y, k] = b.dataset.retro.split(':'); const a = load(RETRO_KEY, {}); const first = !a[y];
  a[y] = k; save(RETRO_KEY, a);
  const el = $('#retro'); if (el) { const t = document.createElement('div'); t.innerHTML = retroCardHTML(); el.replaceWith(t.firstElementChild); }
  if (first) grow((g) => addExp(g, 1));
  renderToday(); // 2026-11-04 답이 바뀌면 2027년 「조심할 점」 순서(개인 보정)도 바로 반영
});

/** ③ 나의 일주(60일주론) + 공유(모습·한마디만, 생일·간지 없음) */
function iljuCardHTML() {
  const j = buildIlju(state.saju);
  return `<div class="card ilju-card"><h3>나의 일주 <span class="tag">${j.name} · ${j.hanja}</span></h3>
    <p class="gk-title"><b>「${esc(j.image)}」</b> <small>${esc(j.keyword)}</small></p>
    <h5>성격</h5><p>${esc(j.paras.personality)}</p>
    <h5>연애·배우자</h5><p>${esc(j.paras.love)}</p>
    <h5>일·재물</h5><p>${esc(j.paras.work)}</p>
    <p class="gk-mission">🌱 ${esc(j.step)}</p>
    <button type="button" class="ghost" data-ilju-share style="width:100%">↗ 「나는 ${esc(j.image)} 같은 사람」 친구에게 보내기</button>
    <small class="muted" style="display:block;margin-top:6px;font-size:0.74rem">보내는 글에는 일주의 모습과 한마디만 들어가고, 생년월일·간지는 들어가지 않아요.</small>
  </div>`;
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-ilju-share]')) return;
  const j = buildIlju(state.saju); const z = characterInfo(state.saju, state.profile).zodiac.name;
  const text = `나는 「${j.image}」 같은 사람 — ${j.keyword}. ${j.paras.personality.split('. ')[0]}. (${z}띠 수호신 · 12지신 강림)`;
  if (navigator.share) navigator.share({ title: '나의 일주', text }).catch(() => {});
  else navigator.clipboard?.writeText(text).then(() => toast('📋 글을 복사했어요. 친구에게 붙여 넣어 보내세요'), () => toast(text));
});

/** ④ 십성으로 본 성향 */
function tenGodCardHTML() {
  const t = tenGodProfile(state.saju);
  return `<div class="card tg-card"><h3>십성으로 본 성향 <span class="tag">${esc(t.type)}</span></h3>
    <ul class="tg-list">${t.groups.map((g) => `<li class="${g === t.top ? 'top' : ''}"><span title="${g.mean}">${g.icon} ${g.label}</span><i style="--w:${g.pct}%"></i><b>${g.pct}%</b></li>`).join('')}</ul>
    <p class="muted" style="font-size:0.78rem;margin:0 0 8px">비겁 = 나를 세우는 힘 · 식상 = 재능을 펼치는 힘 · 재성 = 결실을 거두는 힘 · 관성 = 책임과 자리의 힘 · 인성 = 배우고 품는 힘</p>
    <p>${esc(t.summary)}</p><p class="muted" style="margin:0">${esc(t.lowLine)}</p>
  </div>`;
}

/** ⑥ 기둥 자리별 풀이 */
function pillarCardHTML() {
  return `<div class="card pl-card"><h3>기둥 자리별 풀이 <span class="tag">뿌리·줄기·꽃·열매</span></h3>
    ${pillarReadings(state.saju).map((r) => `<div class="pl-item"><h5>${esc(r.head)}</h5><p>${esc(r.body)}</p></div>`).join('')}
    ${state.saju.pillars.hour ? '' : '<p class="muted" style="margin:0">태어난 시간을 넣으면 시주(열매) 자리도 풀어 드려요.</p>'}
  </div>`;
}

/** ⑤ 사주에 숨은 별(신살) — 뜻은 「이렇게 쓰면 힘이 돼요」 */
function sinsalCardHTML() {
  const list = sinsalOf(state.saju);
  const POSK = { year: '연지', month: '월지', day: '일지', hour: '시지' };
  const s12 = sinsal12Of(state.saju);
  return `<div class="card ss-card"><h3>사주에 숨은 별 <span class="tag">신살 ${list.length}개 · 12신살</span></h3>
    ${list.length ? `<ul class="rel-list">${list.map((x) => `<li><p><b>${x.name}</b> <small class="muted">${x.where.join('·')} ${x.branch}</small></p><small>✨ ${esc(x.note)}</small></li>`).join('')}</ul>` : ''}
    <h4 style="margin:12px 0 6px">12신살 <small class="muted">띠(연지) 기준</small></h4>
    <ul class="rel-list">${s12.map((x) => `<li><p><b>${POSK[x.k]} ${BRANCHES[x.branch]} · ${x.name}</b></p><small>✨ ${esc(SINSAL12_NOTE[x.name].mean)} — 💡 ${esc(SINSAL12_NOTE[x.name].act)}</small></li>`).join('')}</ul>
  </div>`;
}

/** 글자들의 관계(v0.37): 원국 안의 합·충·형·파·해·원진 + 천간합의 합화 */
function relationsCardHTML() {
  const s = state.saju; const rels = natalRelations(s.pillars); const hwa = s.hwa || [];
  if (!rels.length && !hwa.length) return `<div class="card rel-card"><h3>글자들의 관계 <span class="tag">합·충·형·파·해</span></h3><p>원국 글자끼리 크게 묶이거나 부딪히는 관계가 없어요. 흐름이 고르고 담백한 사주예요.</p></div>`;
  return `<div class="card rel-card"><h3>글자들의 관계 <span class="tag">합·충·형·파·해</span></h3>
    <p class="muted" style="margin-top:0">사주 여덟 글자가 서로 어떻게 끌어당기고 부딪히는지 보여 드려요. 자리마다 뜻이 달라요(연주 = 어린 시절, 월주 = 일터, 일주 = 나·배우자, 시주 = 자녀·노후).</p>
    <ul class="rel-list">${rels.slice(0, 6).map((r) => `<li><p>${esc(r.text)}</p><small>💡 ${esc(r.act)}</small></li>`).join('')}</ul>
    ${hwa.length ? `<h5>천간합과 합화</h5>${hwa.map((h) => `<p class="rel-hwa">${esc(h.text)}</p>`).join('')}` : ''}
  </div>`;
}

/** 타고난 그릇(격국, v0.36): 근거 → 강점 → 일하는 방식 → 다듬을 점 → 강점 미션 하나 */
function gyeokCardHTML() {
  const g = analyzeGyeok(state.saju); const p = GYEOK_PROFILE[g.name];
  const mark = g.quality === 'good' ? '잘 짜인 그릇' : g.quality === 'care' ? '다듬으면 빛나는 그릇' : '기본 그릇';
  return `<div class="card gyeok-card">
    <h3>타고난 그릇 <span class="tag">격국 · ${g.name}</span></h3>
    <p class="gk-title"><b>「${p.title}」</b> <small>${mark}</small></p>
    <p class="muted gk-basis">${g.basisText}</p>
    <h5>타고난 강점</h5>
    <ul class="gk-list">${p.strengths.map((x) => `<li>${x}</li>`).join('')}</ul>
    <h5>잘 맞는 일하는 방식</h5><p>${p.work}</p>
    <h5>${g.quality === 'good' ? '그릇이 잘 짜인 이유' : '더 빛나게 하는 법'}</h5><p>${g.note}</p>
    <p class="gk-care">💡 ${p.care}</p>
    <p class="gk-mission">🌱 오늘의 강점 키우기: <b>${strengthMission(g, state.fortune.dateKey)}</b></p>
  </div>`;
}

/** 대운 첫 교운 시점: 만 ○세 ○개월(YYYY년 M월) */
function dwExact(dw) {
  const e = dw.startExact; const sd = dw.pillars[0]?.startDate;
  return e && sd ? `만 ${e.years}세${e.months ? ` ${e.months}개월` : ''}(${sd.year}년 ${sd.month}월)` : `${dw.startAge}세`;
}

function birthDatesText(p, i) {
  const lunar = solarToLunar(i.year, i.month, i.day);
  const solarText = `양력 ${i.year}년 ${i.month}월 ${i.day}일`;
  const lunarText = lunar ? `${formatLunar(lunar)}` : '';
  return p.calendar === 'lunar'
    ? `입력: <b>${lunarText}</b> → ${solarText}`
    : `입력: <b>${solarText}</b>${lunarText ? ` · ${lunarText}` : ''}`;
}

function strengthText(s) {
  const me = ELEMENT_KO[STEM_ELEMENT[s.dayMaster]];
  // v0.37: 지장간까지 센 오행 비율 + 득령·득지·통근으로 강약 7단계
  const F = { 득령: '태어난 달이 나를 도움(득령)', 실령: '태어난 달은 나를 직접 돕지 않음(실령)', 득지: '태어난 날의 지지가 나를 받침(득지)', 실지: '태어난 날의 지지는 다른 기운(실지)', 통근: '지지 속에 내 뿌리가 있음(통근)', '뿌리 없음': '지지 속에 내 뿌리가 없음(바람을 타기 쉬움)', 득세: '천간에 도와주는 글자가 많음(득세)', 실세: '' };
  // 2026-11-04 사용자 의견 「이해하기 어려운 문장」: 한 줄로 이어 붙이지 않고 「비율 → 근거 번호 → 결론」 세 토막으로
  const NUM = '①②③④⑤';
  const why = (s.strengthFactors || []).map((k) => F[k]).filter(Boolean).map((t, n) => `${NUM[n] || '·'} ${t}`).join(' ');
  const lv = s.strengthLevel || s.strength;
  const base = `나(${me})와 나를 돕는 기운이 사주 전체(속 글자인 지장간 포함)의 ${s.support}%를 차지합니다. ${why ? `여기에 ${why}. ` : ''}이를 합친 강약 점수는 ${s.strengthScore}점, 7단계 중 「${lv}」입니다. ${s.strength === '신강' ? '힘을 밖으로 써 주는 기운이 균형을 잡아 줍니다.' : s.strength === '신약' ? '나를 북돋아 주는 기운이 힘이 됩니다.' : lv === '중화신약' ? '균형에 가깝지만 조금 여린 쪽이라, 나를 받쳐 주는 기운이 반가워요.' : lv === '중화신강' ? '균형에 가깝지만 조금 센 쪽이라, 힘을 써 줄 기운이 반가워요.' : '가장 부족한 기운을 채우면 더 좋아집니다.'}`;
  const el = (e) => `${ELEMENT_KO[e]}(${ELEMENT_HANJA[e]})`;
  const eul = (e) => ['을', '를', '를', '을', '를'][e]; // 목·금은 받침 있음
  const i = (e) => ['이', '가', '가', '이', '가'][e];
  const j = s.johu || { level: 'none', text: '' };
  const tail = s.yongsinBasis === '조후 우선'
    ? ` 강약으로만 보면 ${el(s.eokbuYongsin)}${i(s.eokbuYongsin)} 필요하지만, ${j.text} 그래서 계절을 맞추는 ${el(s.yongsin)}${eul(s.yongsin)} 용신으로, ${el(s.heesin)}${eul(s.heesin)} 희신(두 번째로 반가운 기운)으로 봅니다.`
    : s.yongsinBasis === '억부 + 조후 보완'
      ? ` 그래서 용신은 ${el(s.yongsin)}입니다. 또 ${j.text} 그래서 ${el(s.heesin)}${eul(s.heesin)} 희신으로 함께 챙기면 좋아요.`
      : s.yongsinBasis === '억부·조후 일치'
        ? ` 그래서 용신은 ${el(s.yongsin)}입니다. ${j.text} 강약과 계절 두 기준이 같은 기운을 가리켜 용신이 더 분명해요.`
        : ` 그래서 용신은 ${el(s.yongsin)}입니다. ${j.text || ''}`;
  const table = j.table && !String(j.text).includes(j.table) ? ` ${j.table}` : ''; // v0.35 천간 단위 처방
  // v0.39 종격·통관·병약
  const sp = s.special ? ` ${s.special.text} 그래서 용신을 ${el(s.yongsin)}, 희신을 ${josa(el(s.heesin), '으로/로')} 봐요.` : '';
  const tg = s.tonggwan ? ` 또 ${el(s.tonggwan.a)}${i(s.tonggwan.a)} ${el(s.tonggwan.b)}${eul(s.tonggwan.b)} 누르며 맞서 있어, 둘 사이를 이어 주는 ${el(s.tonggwan.el)}${i(s.tonggwan.el)} 반가운 다리 역할을 해요(통관).` : '';
  const by = s.byeongyak ? ` 사주에서 가장 넘치는 ${el(s.byeongyak.byeong)}${i(s.byeongyak.byeong)} 병(病)이라면, 그것을 다스리는 ${el(s.byeongyak.yak)}${i(s.byeongyak.yak)} 약(藥)이에요${s.byeongyak.match ? ' — 용신과 같아 처방이 더 분명해요' : ''}.` : '';
  return s.special ? `${base}${sp}${tg}${by} (지장간 오행 · 강약 7단계 · 종격 판단)` : `${base}${tail}${table}${tg}${by} (지장간 오행 · 강약 7단계 · 억부 + 궁통보감 조후표 · 통관·병약)`;
}

// ---------- 오늘의 운세 ----------

const md2 = (d) => `${d.month}/${d.day}`;

/** 오늘 점수가 어디서 왔는지: 대운 → 올해 → 이달 → 오늘 (모두 같은 엔진) */
function whyTodayHTML(f) {
  const L = f.layers; if (!L) return '';
  const godMod = TEN_GOD_MOD[f.tenGod][0];
  const relSum = f.scores.total - Math.round(L.day.score + godMod);
  const pl = (p) => `${STEMS[p.stem]}${BRANCHES[p.branch]}`;
  const row = (icon, label, val, note) => `<li><span>${icon} ${label}</span><b style="color:${scoreColor(val)}">${val}</b><small>${note}</small></li>`;
  return `<details class="why"><summary>왜 ${f.scores.total}점인가요? <small>근거 보기</small></summary>
    <ul class="why-layers">
      ${L.daewoon ? row('🏔️', `대운 ${pl(L.daewoon.pillar)} (${L.daewoon.startAge}~${L.daewoon.endAge}세)`, L.daewoon.score, `${L.daewoon.god} · ${explainParts(L.daewoon.parts)}`) : ''}
      ${row('📅', `올해 ${pl(L.year.pillar)}년`, L.year.score, `세운 ${L.year.base}${L.daewoon ? ` × 70% + 대운 × 30%` : ''} · ${L.year.god}`)}
      ${row('🌙', `이달 ${pl(L.month.pillar)}월 (${f.period.term} ${md2(f.period.start)}~${md2(f.period.end)})`, L.month.score, `월운 ${L.month.base} × 60% + 올해 × 40% · ${L.month.god}`)}
      ${row('☀️', `오늘 ${pl(L.day.pillar)}일`, L.day.score, `일진 ${L.day.base} × 70% + 이달 × 30%`)}
    </ul>
    <p class="why-calc">오늘 총운 <b>${f.scores.total}</b> = 오늘 층 ${L.day.score} ${godMod >= 0 ? '+' : '−'} 십신(${f.tenGod}) ${Math.abs(godMod)}${relSum ? ` ${relSum > 0 ? '+' : '−'} 원국과의 합·충 ${Math.abs(relSum)}` : ''}</p>
    <p class="why-calc">일진 근거: ${f.why}</p>
    <p class="muted" style="font-size:0.74rem;margin:6px 0 0">같은 생년월일·같은 날짜는 언제 봐도 같은 점수가 나와요. 무작위 요소는 쓰지 않습니다.</p>
  </details>`;
}

// ---------- 운세 풀이: 대운·올해·이달 (읽을거리) ----------

function readingFor(kind) {
  const s = state.saju; const f = state.fortune; const L = f.layers; const g = state.profile.gender;
  const d = timelineData();
  if (kind === 'daewoon') {
    if (!L.daewoon) return null;
    const age = f.date.year - s.input.year;
    const left = L.daewoon.endAge - age + 1;
    const next = d.dw.pillars.find((p) => p.startAge === L.daewoon.endAge + 1);
    return buildReading('daewoon', L.daewoon, {
      saju: s, concern: state.profile.concern, range: `${L.daewoon.startAge}~${L.daewoon.endAge}세 · ${s.input.year + L.daewoon.startAge}~${s.input.year + L.daewoon.endAge}년`,
      highlights: [`지금 ${age}세, 이 대운이 ${left}년 남았어요.`, next ? `다음 대운은 ${next.startAge}세부터 ${STEMS[next.stem]}${BRANCHES[next.branch]}(${pillarTheme(s, next).theme}) — 점수 ${next.score}점이에요.` : ''].filter(Boolean),
    });
  }
  if (kind === 'next') {
    const y = d.next; if (!y) return null;
    const diff = y.year.score - d.year.year.score;
    return buildReading('year', { ...y.year, god: tenGod(s.dayMaster, y.year.pillar.stem) }, {
      saju: s, concern: state.profile.concern, when: `${y.sajuYear}년은`, range: `${y.sajuYear}년 입춘(${y.months[0].start.month}/${y.months[0].start.day})부터 1년`,
      highlights: [`올해(${d.year.sajuYear}년 ${d.year.year.score}점)보다 ${diff === 0 ? '비슷한 흐름이에요' : `${Math.abs(diff)}점 ${diff > 0 ? '올라가요' : '내려가요'}`}.`, `좋은 달: ${y.best.map((m) => `${m.solarMonth}월(${m.score})`).join(', ')}`, `조심할 달: ${y.caution.map((m) => `${m.solarMonth}월(${m.score})`).join(', ')}`].filter(Boolean),
    });
  }
  if (kind === 'year') {
    const y = d.year;
    return buildReading('year', { ...L.year, god: tenGod(s.dayMaster, L.year.pillar.stem) }, {
      saju: s, concern: state.profile.concern, range: `${y.sajuYear}년 입춘(${md2(y.months[0].start)})부터`,
      highlights: [`좋은 달: ${y.best.map((m) => `${m.solarMonth}월(${m.score})`).join(', ')}`, `조심할 달: ${y.caution.map((m) => `${m.solarMonth}월(${m.score})`).join(', ')}`, L.daewoon ? `지금 대운(${STEMS[L.daewoon.pillar.stem]}${BRANCHES[L.daewoon.pillar.branch]})이 올해 점수의 30%를 함께 만들어요.` : '', L.daewoon ? crossLine(L.daewoon.god || tenGod(s.dayMaster, L.daewoon.pillar.stem), tenGod(s.dayMaster, L.year.pillar.stem)) : '', L.daewoon ? turnLine(y.sajuYear - s.input.year, L.daewoon, d.dw?.pillars.find((p) => p.startAge > y.sajuYear - s.input.year)) : ''].filter(Boolean),
    });
  }
  if (kind === 'nextmonth') { // 🔑 쪽지 도장 20개로 여는 다음 달 미리보기
    const per0 = d.month.period; const nd = per0.nextStart;
    const nm = monthDays(s, nd, g); const lay = layersAt(s, nd, g).month;
    return buildReading('month', lay, {
      saju: s, concern: state.profile.concern, when: '다음 달은', range: `${nm.period.term} ${md2(nm.period.start)} ~ ${md2(nm.period.end)} (미리보기)`,
      highlights: [`좋은 날: ${nm.best.map((x) => `${md2(x.date)}(${dowOf(x.date)}) ${x.score}점`).join(', ')}`, `조심할 날: ${nm.caution.map((x) => `${md2(x.date)}(${dowOf(x.date)})`).join(', ')}`, '쪽지 도장 20개로 연 미리보기예요. 좋은 날을 달력에 적어 두세요.'],
    });
  }
  const md = d.month; const per = md.period;
  return buildReading('month', L.month, {
    saju: s, concern: state.profile.concern, range: `${per.term} ${md2(per.start)} ~ ${md2(per.end)}`,
    highlights: [`좋은 날: ${md.best.map((x) => `${md2(x.date)}(${dowOf(x.date)}) ${x.score}점`).join(', ')}`, `조심할 날: ${md.caution.map((x) => `${md2(x.date)}(${dowOf(x.date)})`).join(', ')}`, `70점 이상인 날이 ${md.good}일 있어요. 다음 달(${per.nextTerm})은 ${md2(per.nextStart)}부터예요.`],
  });
}

function readingCardHTML() {
  const nx = timelineData().next;
  const kind = state.readKind === 'next' && !nx ? 'year' : (state.readKind || 'year');
  const kinds = [...(nx ? [['next', `🎁 ${nx.sajuYear}년`]] : []), ['daewoon', '🏔️ 대운'], ['year', '📅 올해'], ['month', '🌙 이달'], ...(kind === 'nextmonth' ? [['nextmonth', '🔑 다음 달']] : [])];
  const r = readingFor(kind);
  const info = characterInfo(state.saju, state.profile);
  const face = faceSVG(info, heroOptions().stage, r && r.score >= 55 ? 'smile' : 'fighting', 40);
  const body = !r ? '<p class="muted">대운은 성별에 따라 순행·역행이 달라져요. 정보 수정에서 성별을 넣으면 풀이가 열려요.</p>' : `
    <div class="rd-head">
      <div class="rd-pillar"><b>${STEMS[r.pillar.stem]}</b><b>${BRANCHES[r.pillar.branch]}</b></div>
      <div><h4>${r.god} · ${r.keyword}</h4><small>${r.range}</small></div>
      <em class="tl-score" style="color:${scoreColor(r.score)};border-color:${scoreColor(r.score)}">${r.score}</em>
    </div>
    ${r.intro.map((t) => `<p class="rd-p">${t}</p>`).join('')}
    <div class="rd-box why-box"><h5>🔍 왜 이런 흐름일까요</h5>${r.why.map((t) => `<p>${t}</p>`).join('')}</div>
    <div class="rd-two">
      <div class="rd-box good"><h5>🌟 살리면 좋은 점</h5><ul>${r.good.map((t) => `<li>${t}</li>`).join('')}</ul></div>
      <div class="rd-box watch"><h5>🌧️ 미리 챙길 점</h5><ul>${r.watch.map((t) => `<li>${t}</li>`).join('')}</ul></div>
    </div>
    ${r.focusLine ? `<div class="rd-box focus"><h5>🎯 내 고민(${info.concern.label})에는</h5><p>${r.focusLine}</p></div>` : ''}
    <div class="rd-fields">${Object.entries(r.fields).map(([k, t]) => `<div class="rd-field ${k === r.focus ? 'mine' : ''}"><b>${FIELD_LABEL[k]}</b><p>${t}</p></div>`).join('')}</div>
    <div class="rd-box when"><h5>📌 실제 흐름</h5><ul>${r.highlights.map((t) => `<li>${t}</li>`).join('')}</ul></div>
    ${monthsTableHTML(kind)}
    <div class="rd-box tips"><h5>✅ 이렇게 해 보세요</h5><ol>${r.tips.map((t) => `<li>${t}</li>`).join('')}</ol></div>
    <div class="ask-guardian"><div class="av">${face}</div><p>${esc(closingLine(r.kind, r.score, personalityOf(zIdx()).key === 'rooster'))}</p></div>
    ${saveBtnHTML('reading', kind)}
    <p class="muted" style="font-size:0.72rem;margin:6px 0 0">풀이는 정통 계산(십신·용신·합충)을 바탕으로 한 참고용 해석이에요. 중요한 결정은 여러 상황을 함께 살펴 주세요.</p>`;
  return `<div class="card reading" id="reading-card">
    <h3>📖 나의 운세 풀이</h3>
    <div class="gal-tabs rd-tabs">${kinds.map(([k, l]) => `<button type="button" data-read="${k}" aria-pressed="${k === kind}">${l}</button>`).join('')}</div>
    ${body}
  </div>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-read]'); if (!b) return;
  state.readKind = b.dataset.read;
  const el = $('#reading-card'); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = readingCardHTML(); el.replaceWith(tmp.firstElementChild);
});

/** 타임라인 카드에서 풀이로 바로 가기 */
function openReading(kind) {
  state.readKind = kind; selectTab('saju');
  const el = $('#reading-card');
  if (el) { const tmp = document.createElement('div'); tmp.innerHTML = readingCardHTML(); el.replaceWith(tmp.firstElementChild); }
  setTimeout(() => $('#reading-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

// ---------- 운의 타임라인 (v0.20) ----------
// 오늘 → 이번 주 → 이달 → 올해 → 대운 → 타고난 나. 모든 숫자는 period.js 한 엔진에서 나온다.
const TL_ORDER = ['today', 'week', 'month', 'year', 'daewoon', 'natal'];
const TL_META = {
  today: { icon: '☀️', label: '오늘' }, week: { icon: '🗓️', label: '이번 주' }, month: { icon: '🌙', label: '이달' },
  year: { icon: '📅', label: '올해' }, daewoon: { icon: '🏔️', label: '대운 (10년)' }, natal: { icon: '🌱', label: '타고난 나' },
};
const DOW_KO = ['월', '화', '수', '목', '금', '토', '일'];
const dowOf = (d) => '일월화수목금토'[new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()];
const plKo = (p) => `${STEMS[p.stem]}${BRANCHES[p.branch]}(${STEMS_KO[p.stem]}${BRANCHES_KO[p.branch]})`;
const toneWord = (v) => (v >= 80 ? '아주 좋은' : v >= 60 ? '좋은 편인' : v >= 40 ? '무난한' : '쉬어 가는');

/** 타임라인에 필요한 값을 한 번에 계산 (날짜·사람이 같으면 재사용) */
function timelineData() {
  const f = state.fortune; const s = state.saju; const g = state.profile.gender;
  const key = `${f.dateKey}|${JSON.stringify(s.input)}|${g}`;
  if (state.tl?.key === key) return state.tl;
  const week = weekOf(s, f.date, g);
  const month = monthDays(s, f.date, g);
  const sy = sajuYearOf(f.date);
  const year = yearOf(s, sy, g);
  const dw = g ? computeDaewoon(s, g) : null;
  const next = showNextYear(f.date, sy) ? yearOf(s, sy + 1, g) : null;
  state.tl = { key, week, month, year, dw, next };
  return state.tl;
}

// ---------- 홈 길잡이 (v0.21): 처음엔 내년·오늘·올해만, 나머지는 퀘스트로 하나씩 ----------
const loadGuide = () => ({ ...emptyGuide(), ...load(GUIDE_KEY, {}) });
const guideCtx = () => ({ showNext: !!timelineData().next });
const unlocked = (sec) => isUnlocked(loadGuide(), sec);

/** 퀘스트 완료 → 저장·경험치. 새로 끝냈으면 true */
function finishGuide(key) {
  const r = completeGuideStep(loadGuide(), key);
  if (!r.changed) return false;
  save(GUIDE_KEY, r.guide);
  const nx = nextStep(r.guide, guideCtx());
  grow((g) => addExp(g, 3), `🧭 길잡이 완료!${nx ? ` 다음: ${nx.title(timelineData().next?.sajuYear)}` : ' 모든 기능이 열렸어요'}`);
  return true;
}

/** 다른 화면에서 잠긴 구역을 부르면 그 자리에서 열어 준다 (막다른 길 없음) */
function ensureUnlocked(sec) {
  if (unlocked(sec)) return false;
  const k = stepFor(sec); if (!k) return false;
  finishGuide(k); renderToday();
  return true;
}

/** 홈에 보이는 타임라인 순서 (잠긴 층은 뺌) */
// 첫 화면 개편(2026-11-03): 흐름(이번 주·이달·올해·대운·타고난 나)은 「운세 보기」 탭으로. 오늘은 홈의 한 문단
const FLOW_KEYS = ['week', 'month', 'year', 'daewoon', 'natal'];
function tlVisible() { return FLOW_KEYS; }

function tlCard(k, summary, body) {
  const open = (state.tlOpen || new Set(['week'])).has(k);
  const m = TL_META[k];
  const vis = tlVisible().filter((x) => x !== 'next');
  const i = vis.indexOf(k);
  const nav = i < 0 ? '' : `<div class="tl-nav">${i > 0 ? `<button type="button" class="ghost" data-tl-go="${vis[i - 1]}">▲ ${TL_META[vis[i - 1]].label}</button>` : '<span></span>'}${i < vis.length - 1 ? `<button type="button" class="ghost" data-tl-go="${vis[i + 1]}">더 넓게 보기: ${TL_META[vis[i + 1]].label} ▼</button>` : ''}</div>`;
  return `<section class="tl-card ${k === 'next' ? 'tl-next' : k !== 'today' ? 'compact' : ''} ${open ? 'open' : ''}" data-tl="${k}">
    <button type="button" class="tl-head" data-tl-toggle="${k}" aria-expanded="${open}">
      <span class="tl-ic">${m.icon}</span><span class="tl-sum"><b>${m.label}</b>${summary}</span><span class="tl-caret">${open ? '▴' : '▾'}</span>
    </button>
    ${open ? `<div class="tl-body">${body}${nav}</div>` : ''}
  </section>`;
}

/** v0.59 4단계: 흐름 카드의 읽는 요약(첫 문단은 펼쳐 두고, 나머지는 「요약 더 읽기」) */
const flowStoryHTML = (st) => `<div class="tl-story"><p class="tl-story-lead">${esc(st.paras[0])}</p><details class="tl-story-more"><summary>📖 요약 더 읽기</summary>${st.paras.slice(1).map((x) => `<p>${esc(x)}</p>`).join('')}</details></div>`;
const scoreChip = (v, label = '') => `<em class="tl-score" style="color:${scoreColor(v)};border-color:${scoreColor(v)}">${label}${v}</em>`;
const stepBtn = (label, action) => `<button class="primary tl-step" type="button" data-tl-step="${action}">${label} →</button>`;

function catBars(scores) {
  return `<div class="bars tl-bars">${CATEGORIES.slice(1).map((c) => `<div class="bar"><span>${c.icon} ${c.label}</span><div class="track"><div class="fill" style="width:${scores[c.key]}%;background:${scoreColor(scores[c.key])};color:${scoreColor(scores[c.key])}"></div></div><span class="num">${scores[c.key]}</span></div>`).join('')}</div>`;
}

function tlToday() {
  const f = state.fortune;
  const weak = ['wealth', 'love', 'career', 'health', 'social'].reduce((a, b) => (f.scores[b] < f.scores[a] ? b : a));
  const weakLabel = CATEGORIES.find((c) => c.key === weak).label;
  const sum = `<small>${f.date.month}/${f.date.day}(${dowOf(f.date)}) · ${f.info.title}</small>${scoreChip(f.scores.total)}`;
  const body = `
    ${moodRowHTML()}
    <p class="tl-lead"><b>${toneWord(f.scores.total)} 하루예요.</b> ${f.info.desc}</p>
    ${catBars(f.scores)}
    ${umbrellaHTML()}
    <div class="tl-kit"><span>🎨 ${f.luck.color}</span><span>🔢 ${f.luck.number}</span><span>🧭 ${f.luck.direction}</span><span>⏰ ${f.luck.time.split(' (')[0]}</span></div>
    <p class="tl-do">✅ ${f.info.lucky} &nbsp;·&nbsp; ⚠️ ${f.info.caution}</p>
    ${whyTodayHTML(f)}
    ${bonusLineHTML(f)}
    ${stepBtn(`가장 약한 ${weakLabel}운을 채우는 부적 받기`, 'charm-today')}`;
  return tlCard('today', sum, body);
}

function tlWeek(d) {
  const w = d.week;
  const sum = `<small>평균 ${w.avg}점 · 가장 좋은 날 ${dowOf(w.best.date)}요일</small>${scoreChip(w.avg)}`;
  const max = 100;
  const bars = w.days.map((x, i) => `<div class="wk-col ${x.isToday ? 'now' : ''}"><b style="color:${scoreColor(x.score)}">${x.score}</b><i style="height:${Math.max(8, (x.score / max) * 70)}px;background:${scoreColor(x.score)}"></i><span>${DOW_KO[i]}</span><small>${x.date.month}/${x.date.day}</small></div>`).join('');
  const lines = w.days.map((x, i) => `<li class="${x.isToday ? 'now' : ''}"><span>${DOW_KO[i]} ${x.date.month}/${x.date.day}</span><b style="color:${scoreColor(x.score)}">${x.score}</b><small>${TEN_GOD_INFO[x.god].title}</small></li>`).join('');
  const bestCat = (cat) => w.days.reduce((a, b) => (b.scores[cat] > a.scores[cat] ? b : a));
  const body = `
    <div class="wk-bars">${bars}</div>
    ${flowStoryHTML(weekStory(w))}
    <div class="tl-kit">${['wealth', 'love', 'career'].map((c) => { const b = bestCat(c); return `<span>${CATEGORIES.find((x) => x.key === c).icon} ${CATEGORIES.find((x) => x.key === c).label} 최고: ${dowOf(b.date)}요일 ${b.scores[c]}</span>`; }).join('')}</div>
    ${stepBtn(`${dowOf(w.best.date)}요일을 어떻게 쓸지 수호신과 계획하기`, 'chat-week')}
    ${wealthWeekHTML(w)}`;
  return tlCard('week', sum, body);
}

/** 이번 주 재물 흐름 (v0.23 작은 실험): 재물 점수 7일 · 가장 좋은 날 · 재미로 보는 행운 숫자(만 19세 이상) */
function wealthWeekHTML(week) {
  const i = state.saju.input;
  const ww = weekWealth(week, { birth: { year: i.year, month: i.month, day: i.day }, today: state.fortune.date, yongsin: state.saju.yongsin, seed: `${i.year}-${i.month}-${i.day}-${i.timeKnown ? i.hour : 'x'}` });
  const cols = ww.days.map((x, k) => `<div class="ww-col ${x.isToday ? 'now' : ''} ${x === ww.best ? 'best' : ''}"><i style="height:${Math.max(6, x.score * 0.5)}px;background:${scoreColor(x.score)}"></i><span>${DOW_KO[k]}</span></div>`).join('');
  const b = ww.best.date;
  return `<div class="ww">
    <h5>💰 이번 주 재물 흐름 <small>평균 ${ww.avg}</small></h5>
    <div class="ww-bars">${cols}</div>
    <p>재물운이 가장 좋은 날은 <b>${b.month}/${b.day}(${dowOf(b)}) ${ww.best.score}점</b>이에요. ${ww.tip}</p>
    ${ww.eligible ? `<details class="ww-num"><summary>🎲 재미로 보는 행운 숫자</summary>
      <div class="ww-balls">${ww.numbers.map((n) => `<span>${n}</span>`).join('')}</div>
      <p class="muted">${b.month}/${b.day} 일진과 필요한 기운(${ELEMENT_KO[state.saju.yongsin]})의 수로 만든 숫자예요. 다시 봐도 같은 숫자가 나와요.</p>
      ${SAFETY_LINES.map((l) => `<p class="ww-safe">${l}</p>`).join('')}
    </details>` : ''}
    ${stepBtn('이번 주 재물운을 채우는 부적 받기', 'charm-wealth')}
  </div>`;
}

function tlMonth(d) {
  const f = state.fortune; const L = f.layers; const md = d.month; const per = md.period;
  const th = pillarTheme(state.saju, L.month.pillar);
  const cats = categoryScores(L.month.score, L.month.god);
  const sum = `<small>${per.term} ${md2(per.start)}~${md2(per.end)} · ${th.theme}</small>${scoreChip(L.month.score)}${kaiunChip('month')}`;
  const body = `
    <p class="tl-lead"><b>${plKo(L.month.pillar)}월 · ${th.god}</b> — ${th.theme}의 기운이 흐르는 달이에요. 다음 달(${per.nextTerm})은 ${md2(per.nextStart)}부터 시작돼요.</p>
    ${catBars(cats)}
    ${kaiunBoxHTML('month', L.month.score)}
    <div class="tl-kit"><span>🌟 좋은 날 ${md.best.map((x) => `${md2(x.date)}(${x.score})`).join(' · ')}</span><span>⚠️ 조심할 날 ${md.caution.map((x) => `${md2(x.date)}(${x.score})`).join(' · ')}</span><span>70점 이상 ${md.good}일 / ${md.days.length}일</span></div>
    <p class="why-calc">이달 ${L.month.score} = 월운 ${L.month.base} × 60% + 올해 ${L.year.score} × 40% · 근거: ${explainParts(L.month.parts)}</p>
    <button class="ghost tl-read" type="button" data-tl-step="read-month">📖 이달 운세 풀이 자세히 읽기</button>
    ${stepBtn(`이달 부족한 ${ELEMENT_KO[state.saju.yongsin]} 기운 채우기`, 'charm-month')}`;
  return tlCard('month', sum, body);
}

function tlYear(d) {
  const y = d.year; const th = pillarTheme(state.saju, y.year.pillar);
  const cur = state.fortune.period.solarMonth;
  const h1 = Math.round(y.months.slice(0, 6).reduce((a, b) => a + b.score, 0) / 6);
  const h2 = Math.round(y.months.slice(6).reduce((a, b) => a + b.score, 0) / 6);
  const sum = `<small>${y.sajuYear} ${plKo(y.year.pillar)}년 · ${th.theme}</small>${scoreChip(y.year.score)}${kaiunChip('year')}`;
  const mbars = y.months.map((m) => `<div class="yr-col ${m.solarMonth === cur ? 'now' : ''}" title="${m.term} ${md2(m.start)}~"><i style="height:${Math.max(6, m.score * 0.6)}px;background:${scoreColor(m.score)}"></i><span>${m.solarMonth}</span></div>`).join('');
  const body = `
    ${kaiunBoxHTML('year', y.year.score)}
    ${flowStoryHTML(yearStory(y))}
    <div class="yr-bars">${mbars}</div>
    <p class="muted" style="font-size:0.76rem;margin:2px 0 8px">입춘(${md2(y.months[0].start)})부터 12절기월 · 숫자는 양력 기준 달</p>
    <div class="tl-kit"><span>상반기 ${h1} · 하반기 ${h2}</span><span>🌟 좋은 달 ${y.best.map((m) => `${m.solarMonth}월`).join(' · ')}</span><span>⚠️ 조심할 달 ${y.caution.map((m) => `${m.solarMonth}월`).join(' · ')}</span></div>
    <p class="why-calc">올해 ${y.year.score} = 세운 ${y.year.base}${y.daewoon ? ` × 70% + 대운 ${y.daewoon.score} × 30%` : ''} · 근거: ${explainParts(y.year.parts)}</p>
    <button class="ghost tl-read" type="button" data-tl-step="read-year">📖 올해 운세 풀이 자세히 읽기</button>
    <div class="tl-two">${stepBtn('올해 고민, 30일 해결 여정으로 풀기', 'journey')}<button class="ghost" type="button" data-tl-step="report">월별 리포트 자세히</button></div>`;
  return tlCard('year', sum, body);
}

function tlDaewoon(d) {
  const s = state.saju;
  if (!d.dw) return tlCard('daewoon', '<small>성별을 입력하면 대운을 계산해요</small>', '<p class="muted">대운은 성별에 따라 순행·역행이 달라져요. 정보 수정에서 성별을 넣어 주세요.</p>');
  const age = state.fortune.date.year - s.input.year;
  const cur = daewoonAt(d.dw, age, state.fortune.date);
  const nextStart = cur ? cur.endAge + 1 : d.dw.startAge;
  const sum = cur ? `<small>${plKo(cur)} · ${cur.startAge}~${cur.endAge}세 · 다음 대운까지 ${nextStart - age}년</small>${scoreChip(cur.score)}` : `<small>첫 대운은 ${d.dw.startAge}세부터</small>`;
  const chips = d.dw.pillars.map((p) => `<span class="dw-chip ${cur && p.startAge === cur.startAge ? 'now' : ''}"><b>${p.startAge}세</b>${STEMS[p.stem]}${BRANCHES[p.branch]}<i style="color:${scoreColor(p.score)}">${p.score}</i></span>`).join('');
  const body = `
    ${flowStoryHTML(decadeStory({ dw: d.dw, cur, age, godOf: (p) => tenGod(s.dayMaster, p.stem), name: state.profile.name }))}
    <div class="dw-chips">${chips}</div>
    <p class="why-calc">${d.dw.forward ? '순행' : '역행'} 대운 · ${d.dw.startAge}세 시작 (태어난 날부터 절기까지 ${d.dw.days}일 ÷ 3 · 정확히는 ${dwExact(d.dw)}부터)${cur ? ` · 근거: ${explainParts(layersAt(s, state.fortune.date, state.profile.gender).daewoon.parts)}` : ''}</p>
    <button class="ghost tl-read" type="button" data-tl-step="read-daewoon">📖 대운 풀이 자세히 읽기</button>
`;
  return tlCard('daewoon', sum, body);
}

function tlNatal() {
  const s = state.saju; const prof = DAY_MASTER_PROFILE[s.dayMaster];
  const info = characterInfo(s, state.profile);
  const sum = `<small>${prof.name} · ${prof.image} · ${s.strength}</small>`;
  const els = s.elements.map((v, e) => `<div class="bar"><span>${ELEMENT_HANJA[e]} ${ELEMENT_KO[e]}</span><div class="track"><div class="fill" style="width:${v}%;background:${EL_COLORS[e]};color:${EL_COLORS[e]}"></div></div><span class="num">${v}</span></div>`).join('');
  const body = `
    <p class="tl-lead"><b>${prof.image} 같은 사람</b> — ${prof.text}</p>
    <div class="bars tl-bars">${els}</div>
    <p class="tl-do">💡 필요한 기운(용신): <b>${ELEMENT_HANJA[s.yongsin]} ${ELEMENT_KO[s.yongsin]}</b> · 가장 부족한 기운: ${ELEMENT_HANJA[s.weakest]} ${ELEMENT_KO[s.weakest]} · 띠: ${info.zodiac.name}띠</p>
    <div class="tl-two">${stepBtn(`내 ${info.zodiac.name} 수호신 만나기`, 'hero')}<button class="ghost" type="button" data-tl-step="saju">사주 원국 자세히</button></div>`;
  return tlCard('natal', sum, body);
}

/** 내년 운세 (9월 이후·입춘 전에만, v0.28 신년운세 구성): 총평·키워드 → 분야별 별 → 사계절 → 꼭 기억할 달 → 행운 키트 → 다짐 */
function tlNext(d) {
  const y = d.next; const c = yearCard(y, d.year, state.saju);
  const diffTxt = Math.abs(c.diff) <= 2 ? '올해와 비슷' : `올해보다 ${c.diff > 0 ? '▲' : '▼'}${Math.abs(c.diff)}`;
  const isOpen = (state.tlOpen || new Set(['today'])).has('next');
  const sum = `<span class="ny-title">「${c.title}」</span><small>${plKo(y.year.pillar)}년 · ${diffTxt}<span class="ny-tags">${c.tags.map((t) => `#${t}`).join(' ')}</span>${isOpen ? '' : '<i class="tl-next-hint">👆 눌러서 분야별 운·좋은 달 보기</i>'}</small>${scoreChip(y.year.score)}`;
  const pledge = load(PLEDGE_KEY, {})[c.year];
  const st = '★★★★★';
  const body = `
    <p class="tl-lead">${c.summary}</p>
    <div class="ny-sec"><h5>분야별 ${c.year}년</h5>
      <ul class="ny-fields">${c.fields.map((f) => `<li><span>${f.icon} ${f.label}</span><b class="ny-stars" aria-label="별 ${f.stars}개">${st.slice(0, f.stars)}<i>${st.slice(f.stars)}</i></b><small>${f.line}</small></li>`).join('')}</ul></div>
    <div class="ny-sec"><h5>계절별 흐름</h5>
      <div class="ny-seasons">${c.seasons.map((x) => `<div class="ny-season ${x.tone}"><b>${x.icon} ${x.label}</b><small>${x.months.join('·')}월</small><em>${x.mark} ${x.word}</em><p>${x.advice}</p></div>`).join('')}</div></div>
    <div class="ny-sec"><h5>꼭 기억할 달</h5>
      <ul class="ny-months">${c.keyMonths.map((m) => `<li class="${m.kind}"><span>${m.kind === 'good' ? '🌟' : '⚠️'} <b>${m.month}월</b><small>${m.range}</small></span><p>${m.line}</p></li>`).join('')}</ul></div>
    <div class="ny-sec"><h5>${c.year} 행운 키트</h5>
      <div class="tl-kit"><span><i class="ny-dot" style="background:${c.luck.hex}"></i>${c.luck.color}</span><span>🔢 ${c.luck.numbers.join(' · ')}</span><span>🧭 ${c.luck.direction}</span><span>🤝 힘이 되는 띠 ${c.luck.zodiac.join(' · ')}</span><span>🎁 ${c.luck.item}</span></div></div>
    <div class="ny-sec ny-pledge"><h5>✍️ ${c.year} 다짐 한 줄</h5>
      ${pledge ? `<p class="ny-pledged">「${esc(pledge.text)}」 <button type="button" class="linkish" data-pledge-edit>고치기</button></p><small class="muted">${c.year}년 12월에 수호신이 얼마나 이뤘는지 물어볼게요.</small>`
        : `<form data-pledge="${c.year}" class="ny-pledge-form"><input name="text" maxlength="${PLEDGE_MAX}" placeholder="예: 매일 30분 걷기 · 자격증 하나 따기" aria-label="${c.year} 다짐"><button class="primary" type="submit">저장</button></form><small class="muted">기록함에 저장되고, ${c.year}년 12월에 돌아보기 미션으로 다시 만나요.</small>`}</div>
    <p class="why-calc">${c.year}년 ${y.year.score} = 세운 ${y.year.base}${y.daewoon ? ` × 70% + 대운 ${y.daewoon.score} × 30%` : ''} · 분야 별은 같은 점수의 구간(★5 75+ · ★4 65+ · ★3 55+) · 근거: ${explainParts(y.year.parts)}</p>
    <button class="ghost tl-read" type="button" data-tl-step="read-next">📖 12달 자세히 보기 · ${c.year}년 운세 풀이</button>`;
  TL_META.next = { icon: '🎁', label: `${y.sajuYear}년 운세` };
  return tlCard('next', sum, body);
}

document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-pledge]'); if (!f) return;
  e.preventDefault();
  const year = Number(f.dataset.pledge); const text = f.text.value;
  const r = savePledge(load(PLEDGE_KEY, {}), year, text);
  if (!r.ok) { toast('다짐을 한 줄 적어 주세요'); return; }
  save(PLEDGE_KEY, r.store);
  save(RECORDS_KEY, addItem(loadRecords(), { kind: 'pledge', key: String(year), dateKey: state.fortune.dateKey, title: `✍️ ${year}년 다짐`, summary: r.store[year].text, lines: [`${year}년 12월에 돌아보기 미션으로 다시 물어볼게요.`] }).rec);
  state.tlOpen = new Set(['next']); refreshTimeline('next');
  toast(`✍️ ${year}년 다짐을 기록함에 저장했어요`);
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-pledge-edit]')) {
    const y = timelineData().next?.sajuYear; const st = load(PLEDGE_KEY, {}); const old = st[y]?.text || '';
    delete st[y]; save(PLEDGE_KEY, st); refreshTimeline('next');
    setTimeout(() => { const i = $('[data-pledge] input'); if (i) { i.value = old; i.focus(); } }, 30);
    return;
  }
  const rv = e.target.closest('[data-pledge-rv]');
  if (rv) {
    save(PLEDGE_KEY, reviewPledge(load(PLEDGE_KEY, {}), Number(rv.dataset.year), rv.dataset.pledgeRv));
    dmDone('check');
    grow((g) => addExp(g, 3), rv.dataset.pledgeRv === 'yes' ? '✍️ 다짐을 이뤘군요! 정말 멋져요' : '✍️ 돌아본 것만으로도 한 걸음이에요. 내년 다짐도 함께 세워요');
    renderToday();
  }
});

/** 운세 풀이(내년·올해)의 12달 표: 절기월 기간 · 점수 · 그달 기운 */
function monthsTableHTML(kind) {
  const d = timelineData(); const y = kind === 'next' ? d.next : kind === 'year' ? d.year : null;
  if (!y) return '';
  const km = yearCard(y, d.year, state.saju).keyMonths; // 카드의 「꼭 기억할 달」과 같은 표시
  const top = new Set(km.filter((m) => m.kind === 'good').map((m) => m.month)); const low = new Set(km.filter((m) => m.kind === 'caution').map((m) => m.month));
  return `<div class="rd-box months"><h5>🗓️ 12달 자세히 <small>입춘부터 절기월 · 기간은 양력</small></h5><ul class="rd-months">${y.months.map((m, i) => `<li class="${top.has(m.solarMonth) ? 'good' : low.has(m.solarMonth) ? 'caution' : ''}"><span>${m.solarMonth}월 <small>${monthRange(y.months, i)}</small></span><b style="color:${scoreColor(m.score)}">${m.score}</b><small>${GOD_READING[m.god].keyword}${top.has(m.solarMonth) ? ' 🌟' : low.has(m.solarMonth) ? ' ⚠️' : ''}</small></li>`).join('')}</ul></div>`;
}

function timelineHTML() {
  const d = timelineData();
  const R = { next: () => tlNext(d), today: tlToday, week: () => tlWeek(d), month: () => tlMonth(d), year: () => tlYear(d), daewoon: () => tlDaewoon(d), natal: tlNatal };
  const vis = tlVisible();
  return `<div class="timeline" id="timeline">
    ${vis.map((k) => R[k]()).join('')}
    <p class="tl-hint">카드를 누르면 펼쳐져요 · 모든 점수는 같은 계산으로 이어져요</p>
  </div>`;
}

/** 「오늘의 미션 3가지」(v0.27): 이달 운세에서 이어지는 하루 퀘스트 — 이달의 실천 · 돌아보기 · 새 기능 열기 */
function missionCardHTML() {
  const f = state.fortune; const d = timelineData(); const per = d.month.period;
  const g = loadGuide(); const gctx = guideCtx();
  const ms = buildMissions({
    dateKey: f.dateKey,
    month: { term: per.term, start: per.start, end: per.end, theme: pillarTheme(state.saju, f.layers.month.pillar).theme, best: d.month.best },
    today: { mission: todayUmbrella().pick.text, umbrella: todayUmbrella().u, score: f.scores.total },
    pending: pendingFeedback(loadRecords(), f.date), pledgeReview: pledgeReviewDue(load(PLEDGE_KEY, {}), f.date),
    discovery: g.all ? null : nextStep(g, gctx), steps: GUIDE_STEPS, nextYear: d.next?.sajuYear, progress: guideProgress(g, gctx),
    actDone: !!load(MISSION_KEY, {})[f.dateKey] || !!todayUmbrella().h.done, state: load(DM_KEY, {})[f.dateKey],
  });
  const n = ms.filter((m) => m.done).length;
  const row = (m, i) => {
    let act = '';
    if (!m.done) {
      if (m.action.type === 'pledge') act = `<div class="yday-btns">${[['yes', '🎯 이뤘어요'], ['half', '🤔 절반쯤'], ['no', '🌱 다음 해에']].map(([k, l]) => `<button type="button" class="ghost" data-pledge-rv="${k}" data-year="${m.action.year}">${l}</button>`).join('')}</div>`;
      else if (m.action.type === 'feedback') act = `<div class="yday-btns">${Object.entries(FEEDBACK).map(([k, v]) => `<button type="button" class="ghost" data-fb="${k}" data-fb-day="${m.action.dateKey}">${v.icon} ${v.label}</button>`).join('')}</div>
        <input type="text" class="yday-memo" maxlength="${MEMO_MAX}" placeholder="한 줄 메모 (선택)" aria-label="어제 메모"><button type="button" class="linkish" data-fb-skip="${m.action.dateKey}">기억이 안 나요 · 건너뛰기</button>`;
      else act = `<button type="button" class="${i === ms.findIndex((x) => !x.done) ? 'primary' : 'ghost'} dm-go" data-dm="${m.key}">${m.btn} →</button>`;
    }
    return `<li class="dm-item ${m.done ? 'done' : ''}" ${m.action.type === 'feedback' && !m.done ? 'id="yday"' : ''}>
      <span class="dm-num">${m.done ? '✓' : i + 1}</span>
      <div class="dm-body"><small>${m.icon} ${m.tag}</small><b>${esc(m.title)}</b>${m.done ? '' : `<p>${m.desc}</p>${act}`}</div>
    </li>`;
  };
  let foot = '';
  if (n === 3) {
    const t = new Date(Date.UTC(f.date.year, f.date.month - 1, f.date.day + 1));
    const tm = computeFortune(state.saju, { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }, { gender: state.profile.gender });
    foot = `<div class="dm-done"><b>🎉 오늘의 미션 완료!</b><p>내일 미리보기 · ${tm.date.month}/${tm.date.day}(${dowOf(tm.date)}) <b style="color:${scoreColor(tm.scores.total)}">${tm.scores.total}점</b> — ${tm.info.title}. 내일도 세 가지가 기다리고 있어요.</p></div>`;
  }
  return `<div class="card dmission" id="dmission">
    <div class="dm-top"><b>✅ 오늘의 미션</b><small>${n} / 3</small></div>
    <div class="guide-track"><i style="width:${Math.round((n / 3) * 100)}%"></i></div>
    <ol class="dm-list">${ms.map(row).join('')}</ol>
    ${foot}
    <div class="guide-foot"><small>${n === 3 ? '내일 새 미션이 열려요' : `세 가지를 모두 하면 +${DM_BONUS_EXP} EXP와 내일 미리보기가 열려요`}</small><button type="button" class="linkish" data-guide-all="${g.all ? 0 : 1}">${g.all ? '처음처럼 간단히 보기' : '모든 기능 한 번에 펼치기'}</button></div>
  </div>`;
}

/** 미션 ②·③ 완료 저장 → 셋 다 했으면 보너스 */
function dmDone(key, openKey) {
  const dk = state.fortune.dateKey;
  const r = dmMarkDone(load(DM_KEY, {}), dk, key, openKey);
  if (r.changed) save(DM_KEY, r.store);
  checkDayBonus();
}
function checkDayBonus() {
  const dk = state.fortune.dateKey;
  const st = load(DM_KEY, {})[dk] || {};
  if (!(load(MISSION_KEY, {})[dk] && st.check && st.open)) return;
  const b = dmClaimBonus(load(DM_KEY, {}), dk);
  if (b.changed) { save(DM_KEY, b.store); setTimeout(() => grow((gg) => addExp(gg, DM_BONUS_EXP), '🎉 오늘의 미션 3가지 완료! 내일 미리보기가 열렸어요'), 900); }
}

/** 미션 ① 이달의 실천 = 오늘의 액땜 미션 (완료하면 액막이 부적 정화 + 용신 충전) */
function completeActMission() {
  const f = state.fortune; const m = load(MISSION_KEY, {});
  // v0.30: 미션 ① = 오늘의 우산. 어디서 완료하든 우산 기록도 함께 남긴다
  const { pick, h } = todayUmbrella();
  if (!h.done) { const r = completeHabit(load(HABIT_KEY, {}), f.dateKey, pick); if (r.changed) save(HABIT_KEY, r.store); }
  if (m[f.dateKey]) return;
  m[f.dateKey] = true; save(MISSION_KEY, m);
  grow((g) => complete(g, f.dateKey, 'mission', qBonus('mission')), `${say('missionDone')} (액막이 부적 등급 +1)`);
  setTimeout(() => charge(state.saju.yongsin, 4, 'mission', '🧧 실천 완료'), 2400);
  renderCharm(false);
  checkDayBonus();
}

// ---------- 마음 날씨 + 오늘의 우산 (v0.30, habit.js): 날씨(운세) → 우산(5분 안에 할 행동 하나) → 확인·보상 ----------

/** 오늘의 우산과 저장 상태. pick = 지금 고른(또는 이미 한) 미션 */
function todayUmbrella() {
  const f = state.fortune; const s = state.saju;
  const h = habitDay(load(HABIT_KEY, {}), f.dateKey);
  const u = pickUmbrella({ dateKey: f.dateKey, scores: f.scores, yongsin: s.yongsin, heesin: s.heesin, mood: h.before ?? null });
  const pick = (h.done && missionById(h.id)) || u.options[(h.level || 1) - 1];
  return { u, h, pick };
}

function moodRowHTML() {
  const f = state.fortune; const st = load(HABIT_KEY, {}); const h = habitDay(st, f.dateKey);
  const care = needsCare(st, f.dateKey)
    ? '<p class="mood-care">요즘 마음에 천둥이 자주 치네요. 혼자 견디지 않아도 괜찮아요. 이야기 나눌 곳이 있어요: ☎ <b>109</b>(24시간 상담) · ☎ <b>1577-0199</b>(정신건강 상담)</p>' : '';
  if (h.before) {
    const m = MOODS.find((x) => x.v === h.before);
    return `<div class="mood-row set"><span>오늘 마음 날씨 <b>${m.icon} ${m.label}</b></span>${h.done ? '' : '<button type="button" class="linkish" data-mood-edit>바꾸기</button>'}</div>${care}`;
  }
  return `<div class="mood-row"><b>지금 마음 날씨는?</b>
    <div class="mood-btns">${MOODS.map((m) => `<button type="button" data-mood="${m.v}" title="${m.label}" aria-label="${m.label}">${m.icon}</button>`).join('')}</div>
    <small>한 번만 눌러 주세요. 마음에 맞춰 오늘의 우산을 골라 드려요.</small></div>${care}`;
}

function umbrellaHTML() {
  const f = state.fortune; const st = load(HABIT_KEY, {}); const { u, h, pick } = todayUmbrella();
  const wk = weekDone(st, f.dateKey);
  const week = `<small class="umb-week">이번 주 우산 ${wk}번${wk >= 3 ? ' · 🔥 이번 주 지켰어요' : ` · ${3 - wk}번 더 하면 이번 주 연속 유지`}</small>`;
  if (h.done) {
    const L = LEVELS[pick.level - 1];
    const after = h.after
      ? `<p class="umb-after-msg">${h.after === 'lighter' ? '🌤️ 마음이 가벼워졌다니 다행이에요.' : '☁️ 괜찮아요. 해낸 것만으로도 어제보다 한 걸음 나아갔어요.'}</p>`
      : `<div class="umb-after"><b>해 보니 마음이 조금 가벼워졌나요?</b><div class="yday-btns"><button type="button" class="ghost" data-umb-after="lighter">🌤️ 가벼워졌어요</button><button type="button" class="ghost" data-umb-after="same">☁️ 그대로예요</button></div></div>`;
    return `<div class="umb done"><h5>☂️ 오늘의 우산 <small>완료</small></h5><p class="umb-doneline">✓ ${L.icon} ${esc(pick.text)}</p>${after}${week}</div>`;
  }
  const sel = h.level || (easyOn() ? loadEasy().level : 1) || 1;
  return `<div class="umb"><h5>☂️ 오늘의 우산 <small>${u.byMood ? `${u.areaIcon} 마음 돌보기` : `${u.areaIcon} ${u.areaLabel} ${u.score}점`} · 필요한 기운 ${ELEMENT_KO[u.el]}(${ELEMENT_HANJA[u.el]})</small></h5>
    <p class="umb-frame">${u.frame}</p>
    <div class="umb-opts">${u.options.map((o) => { const L = LEVELS[o.level - 1]; return `<button type="button" class="umb-opt ${o.level === sel ? 'on' : ''}" data-umb-pick="${o.level}" aria-pressed="${o.level === sel}"><span>${L.icon} ${L.label}${L.exp ? ` <i>+${L.exp} EXP</i>` : ''}</span>${esc(o.text)}</button>`; }).join('')}</div>
    <button type="button" class="primary umb-do" data-umb-done>☂️ 했어요</button>
    ${week}</div>`;
}

document.addEventListener('click', (e) => {
  const mood = e.target.closest('[data-mood]');
  if (mood) {
    const v = Number(mood.dataset.mood); const r = setMood(load(HABIT_KEY, {}), state.fortune.dateKey, v);
    if (r.changed) save(HABIT_KEY, r.store);
    const m = MOODS.find((x) => x.v === v);
    toast(v <= 2 ? `${m.icon} 알려 줘서 고마워요. 오늘은 마음을 돌보는 우산부터 챙겨요` : `${m.icon} 기록했어요. 오늘의 우산을 확인해 보세요`);
    renderToday(); return;
  }
  if (e.target.closest('[data-mood-edit]')) {
    const st = load(HABIT_KEY, {}); const dk = state.fortune.dateKey;
    if (st[dk] && !st[dk].done) { delete st[dk].before; save(HABIT_KEY, st); }
    renderToday(); return;
  }
  const pk = e.target.closest('[data-umb-pick]');
  if (pk) { const r = pickLevel(load(HABIT_KEY, {}), state.fortune.dateKey, Number(pk.dataset.umbPick)); if (r.changed) save(HABIT_KEY, r.store); renderToday(); return; }
  if (e.target.closest('[data-umb-done]')) { completeUmbrella(); return; }
  const af = e.target.closest('[data-umb-after]');
  if (af) {
    const r = setAfter(load(HABIT_KEY, {}), state.fortune.dateKey, af.dataset.umbAfter);
    if (r.changed) { save(HABIT_KEY, r.store); grow((g) => addExp(g, 1), af.dataset.umbAfter === 'lighter' ? '🌤️ 오늘도 나를 잘 돌봤어요' : '☁️ 솔직하게 알려 줘서 고마워요'); }
    renderToday();
  }
});

/** 우산 완료: 미션 ①과 같은 보상(액막이 정화·용신 충전) + 난이도 보너스 */
function completeUmbrella() {
  const { pick, h } = todayUmbrella(); if (h.done) return;
  const L = LEVELS[pick.level - 1];
  completeActMission();
  if (L.exp) setTimeout(() => grow((g) => addExp(g, L.exp), `${L.icon} ${L.label} 우산 보너스`), 1600);
  renderToday();
}

/** 홈 안의 구역으로 가기 ('home:next' · 'home:week' · 'home:.css선택자') */
function goHomeTarget(t) {
  let k = t.slice(5);
  if (FLOW_KEYS.includes(k)) { // 흐름 카드는 「운세 보기」 탭에 있음
    state.tlOpen = new Set([k]); state.askOpen = null; selectTab('ask');
    setTimeout(() => $(`[data-tl="${k}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    return;
  }
  if (k === 'next' || k === 'today') k = k === 'next' ? '#booklet' : '#today-card';
  renderToday(); selectTab('today');
  setTimeout(() => {
    const el = $(k);
    (el?.closest('.card, .tl-card') || el)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 40);
}

document.addEventListener('click', (e) => {
  const all = e.target.closest('[data-guide-all]');
  if (all) { save(GUIDE_KEY, guideSetAll(loadGuide(), all.dataset.guideAll === '1')); renderToday(); return; }
  const b = e.target.closest('[data-dm]'); if (!b) return;
  const key = b.dataset.dm;
  if (key === 'act') { completeUmbrella(); return; }
  // ②·③은 그 화면으로 이동하면 완료
  const f = state.fortune; const g = loadGuide(); const gctx = guideCtx(); const d = timelineData(); const per = d.month.period;
  const ms = buildMissions({ dateKey: f.dateKey, month: { term: per.term, start: per.start, end: per.end, theme: '', best: d.month.best }, today: { mission: '', score: f.scores.total }, pending: pendingFeedback(loadRecords(), f.date), discovery: g.all ? null : nextStep(g, gctx), nextYear: d.next?.sajuYear, progress: guideProgress(g, gctx), state: {} });
  const m = ms.find((x) => x.key === key); if (!m) return;
  const a = m.action;
  dmDone(key, a.type === 'guide' ? a.key : a.type === 'tab' ? a.tab : undefined);
  if (a.type === 'open-month') { goHomeTarget('home:month'); return; }
  if (a.type === 'why') { renderToday(); setTimeout(() => { const w = $('#today-card details.why'); if (w) { w.open = true; w.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 40); return; }
  if (a.type === 'guide') finishGuide(a.key);
  const go = a.type === 'guide' ? a.go : a.tab;
  if (go.startsWith('home:')) { goHomeTarget(go); return; }
  if (go === 'ask') state.askOpen = null;
  renderToday();
  selectTab(go);
});

// ---------- 기록함 (v0.22): 날마다 본 운세 저장 + "어제 운세 맞았나요?" + 결과 저장·메모 ----------
const loadRecords = () => ({ ...emptyRecords(), ...load(RECORDS_KEY, {}) });

/** 오늘 운세를 기록함에 남김 (홈을 볼 때마다, 같은 날은 덮어씀) */
function logToday() {
  const f = state.fortune; if (!f) return;
  save(RECORDS_KEY, logDay(loadRecords(), { dateKey: f.dateKey, title: f.info.title, score: f.scores.total, best: catLabel(f.best), worst: catLabel(f.worst), mission: todayUmbrella().pick.text }));
}

/** 결과 저장 버튼 (질문 답·운세 풀이·신수 카드) */
function saveBtnHTML(kind, key) {
  const saved = state.fortune && hasItem(loadRecords(), kind, state.fortune.dateKey, key);
  return `<button type="button" class="ghost rec-save ${saved ? 'saved' : ''}" data-rec-save="${kind}" data-rec-key="${key}">${saved ? '📌 기록함에 저장됨 · 보러 가기' : '📌 기록함에 저장'}</button>`;
}

/** 저장할 내용 만들기 (그때 본 문장을 그대로 보관) */
function recordItemFor(kind, key) {
  const dk = state.fortune.dateKey;
  if (kind === 'ask') {
    const a = buildAnswer(key, state.saju, weekFortunes());
    return { kind, key, dateKey: dk, title: `${a.icon} ${a.q}`, score: a.score, summary: `${a.when} ${a.catLabel}, ${a.tone}`, lines: [a.text, a.basis, a.tip, `가장 좋은 날: ${a.best.full} ${a.best.score}점`] };
  }
  if (kind === 'reading') {
    const r = readingFor(key); if (!r) return null;
    const label = { next: `${timelineData().next?.sajuYear}년`, daewoon: '대운', year: '올해', month: '이달' }[key] || '';
    return { kind, key, dateKey: dk, title: `📖 ${label} 운세 풀이 · ${r.god}`, score: r.score, summary: `${r.keyword} · ${r.range}`, lines: [r.intro[0], ...r.highlights.slice(0, 2), ...r.tips.slice(0, 2)] };
  }
  return null;
}

function renderRecords() {
  const panel = $('[data-panel="records"]'); if (!panel || !state.fortune) return;
  const rec = loadRecords(); const st = recordStats(rec); const days = dayList(rec, 30);
  const md = (k) => { const [, m, d] = k.split('-'); return `${m}/${d}`; };
  const filter = state.recFilter || 'all';
  const items = rec.items.filter((x) => filter === 'all' || x.kind === filter);
  panel.innerHTML = `
    <div class="card rec-head">
      <h3>📒 나의 기록함</h3>
      <p class="muted" style="margin:-4px 0 12px;font-size:0.84rem">날마다 본 운세가 자동으로 남고, 다음 날 맞았는지 체크할 수 있어요. 기록은 이 기기에만 저장돼요.</p>
      <div class="rec-stats">
        <div><b>${st.logged}</b><small>기록한 날</small></div>
        <div><b>${recordStreak(rec, state.fortune.date)}</b><small>연속으로 본 날</small></div>
        <div><b>${st.hitRate === null ? '-' : `${st.hitRate}%`}</b><small>맞았어요 비율</small></div>
        <div><b>${st.items}</b><small>저장한 결과</small></div>
      </div>
      ${st.answered >= 5 && st.highHit !== null && st.lowHit !== null ? `<p class="rec-insight">🔎 점수가 높았던 날은 ${st.highHit}%, 낮았던 날은 ${st.lowHit}% "맞았다"고 답했어요.</p>` : st.answered ? `<p class="rec-insight">🔎 ${5 - st.answered > 0 ? `${5 - st.answered}번 더 답하면 점수와 실제 하루가 얼마나 맞는지 분석해 드려요.` : ''}</p>` : ''}
      ${(() => { const hs = habitStats(load(HABIT_KEY, {})); if (!hs.doneDays && !hs.moodDays) return ''; const mood = hs.avgMood == null ? null : MOODS.reduce((x, y) => (Math.abs(y.v - hs.avgMood) < Math.abs(x.v - hs.avgMood) ? y : x));
        return `<div class="rec-stats rec-habit">
        <div><b>${hs.doneDays}</b><small>☂️ 우산 챙긴 날</small></div>
        <div><b>${hs.lighterRate === null ? '-' : `${hs.lighterRate}%`}</b><small>마음이 가벼워진 비율</small></div>
        <div><b>${mood ? mood.icon : '-'}</b><small>평균 마음 날씨</small></div>
        <div><b>${hs.byLevel[2]}</b><small>🌳 30분 도전</small></div>
      </div>`; })()}
    </div>
    <div class="card">
      <h3>🗓️ 날마다 운세 <small class="muted">최근 30일</small></h3>
      ${days.length ? `<ul class="rec-days">${days.map((d) => `<li>
        <span class="rec-date">${md(d.dateKey)}</span>
        <span class="rec-title"><b>${esc(d.title)}</b>${d.memo ? `<small>“${esc(d.memo)}”</small>` : ''}</span>
        <em style="color:${scoreColor(d.score)}">${d.score}</em>
        <span class="rec-fb">${d.feedback ? `${FEEDBACK[d.feedback].icon}` : d.dateKey === state.fortune.dateKey ? '<small>오늘</small>' : `<button type="button" class="linkish" data-rec-ask="${d.dateKey}">체크</button>`}</span>
      </li>`).join('')}</ul>` : '<p class="muted">아직 기록이 없어요. 오늘 탭을 열면 오늘 운세가 자동으로 남아요.</p>'}
    </div>
    <div class="card">
      <h3>📌 저장한 결과</h3>
      <div class="gal-tabs">${[['all', '전체'], ...Object.entries(ITEM_KIND).map(([k, v]) => [k, `${v.icon} ${v.label}`])].map(([k, l]) => `<button type="button" data-rec-filter="${k}" aria-pressed="${k === filter}">${l}</button>`).join('')}</div>
      ${items.length ? items.map((x) => `<details class="rec-item">
        <summary><span class="rec-date">${md(x.dateKey)}</span><span class="rec-title"><b>${esc(x.title)}</b><small>${esc(x.summary)}</small></span>${x.score !== null ? `<em style="color:${scoreColor(x.score)}">${x.score}</em>` : ''}</summary>
        ${x.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
        <div class="rec-memo-row"><input type="text" maxlength="${MEMO_MAX}" value="${esc(x.memo || '')}" placeholder="메모 남기기" data-rec-memo="${esc(x.id)}" aria-label="메모"><button type="button" class="ghost" data-rec-del="${esc(x.id)}">삭제</button></div>
      </details>`).join('') : `<p class="muted">${filter === 'all' ? '운세 보기의 질문 답이나 운세 풀이 아래 「📌 기록함에 저장」을 누르면 여기에 모여요.' : '이 종류로 저장한 결과가 아직 없어요.'}</p>`}
    </div>
    ${showBackup() ? backupCardHTML() : ''}`;
}

// ---------- 백업 (v0.23 → v0.70): 로그인이 없으니 기록을 지키는 길 = 백업 ----------
// v0.70(2026-11-12 사용자 결정 「로그인 없음 · 기기 저장 + 백업 안내」): 지신 탭 접힘 「📦 기록 백업 · 새 폰으로 옮기기」,
// 결제 뒤·오래되면 홈·지신 탭 안내 카드, 폰은 공유 창(카카오톡 나에게·드라이브), 가입 첫 화면에서 가져오기
function backupInfo() { return load(BACKUP_INFO_KEY, {}) || {}; }
function backupSub() {
  const n = state.fortune ? daysSinceBackup(backupInfo(), state.fortune.dateKey) : null;
  return n === null ? '아직 백업한 적 없어요 · 폰을 바꿔도 이어서 쓰려면' : n === 0 ? '오늘 백업했어요' : `마지막 백업 ${n}일 전`;
}
function backupCardHTML() {
  const info = backupInfo(); const today = state.fortune?.dateKey; const n = today ? daysSinceBackup(info, today) : null;
  const paid = paidItems(load(COLLECTION_KEY, [])).length;
  return `<div class="card backup">
    <h3>📦 기록 백업 · 새 폰으로 옮기기</h3>
    <p class="muted bk-why">로그인 없이 쓰는 앱이라 사주 정보·지신·부적·등불이 <b>이 기기에만</b> 저장돼요. 폰을 바꾸거나 앱·사이트 기록을 지우기 전에 백업해 두면, 새 폰에서 그대로 이어서 쓸 수 있어요.</p>
    <p class="bk-state">${n === null ? '아직 백업한 적이 없어요' : n === 0 ? '✅ 오늘 백업했어요' : `마지막 백업: ${n}일 전`}${paid ? ` · 산 부적·등불 ${paid}개` : ''}</p>
    <button type="button" class="primary bk-one" data-bk="save">📦 지금 백업하기</button>
    <p class="bk-tip">누르면 <b>백업 파일</b>(zodiac12-backup-날짜.txt)이 폰의 <b>「다운로드」 폴더(내 파일)</b>에 저장돼요. 아이폰은 「파일」 앱 → 다운로드에 있어요. 폰을 바꿀 땐 이 파일을 구글 드라이브·컴퓨터 등에 옮겨 두고, 새 폰 가입 화면 「📦 백업 가져오기」에서 고르면 돼요.</p>
    ${backupImportHTML()}
    <p class="bk-warn">⚠️ 백업에는 생년월일이 들어 있어요. 다른 사람에게 보내거나 공개된 곳에 올리지 마세요.</p>
  </div>`;
}
/** 가져오기 칸(지신 탭·기록함·가입 첫 화면이 같이 씀) */
function backupImportHTML(summary = '📥 새 폰에서 백업 가져오기') {
  return `<details class="bk-in"><summary>${summary}</summary>
      <label class="bk-file">백업 파일 고르기<input type="file" accept=".txt,.json,text/plain,application/json" data-bk-file></label>
      <textarea rows="3" placeholder="(파일이 없을 때) 예전에 복사해 둔 백업 글자를 붙여 넣기" data-bk-text></textarea>
      <button type="button" class="ghost" data-bk="import" style="width:100%">가져오기</button>
    </details>`;
}
/** 홈·지신 탭 맨 위 안내(결제한 뒤 백업 안 함 · 마지막 백업이 오래됨) */
function backupNudgeHTML() {
  if (!state.fortune) return '';
  const info = backupInfo(); const need = backupNeed(info, load(COLLECTION_KEY, []), state.fortune.dateKey);
  if (!need) return '';
  return `<div class="card bk-nudge" role="note"><p><b>📦 ${need === 'paid' ? '산 부적·등불을 지켜 주세요' : '기록 백업할 때가 됐어요'}</b><br>${esc(backupNudgeLine(need, info, state.fortune.dateKey))}</p>
    <div class="bk-row"><button type="button" class="primary" data-bk="save">📦 지금 백업하기</button><button type="button" class="ghost" data-bk="snooze">나중에</button></div></div>`;
}
function afterBackup() {
  if (state.fortune) save(BACKUP_INFO_KEY, markBackedUp(backupInfo(), state.fortune.dateKey));
  if (state.fortune) { renderToday(); renderHero(false); if ($('[data-panel="records"]') && !$('[data-panel="records"]').classList.contains('hidden')) renderRecords(); }
}

function currentBackup() {
  const entries = {};
  try { for (let k = 0; k < localStorage.length; k++) { const key = localStorage.key(k); if (key.startsWith(BACKUP_PREFIX)) entries[key] = localStorage.getItem(key); } } catch { /* 저장소 없음 */ }
  MEM_STORE.forEach((v, key) => { if (key.startsWith(BACKUP_PREFIX)) entries[key] = v; }); // 저장소가 막힌 창의 기록도 백업에
  if (state.fortune) entries[BACKUP_INFO_KEY] = JSON.stringify(markBackedUp(backupInfo(), state.fortune.dateKey)); // 백업 파일 안에도 「오늘 백업함」
  return makeBackup(entries);
}

function restoreBackup(text, opt = {}) {
  const r = parseBackup(text);
  if (!r.ok) { toast(`⚠️ ${r.error}`); return; }
  const when = r.savedAt ? r.savedAt.slice(0, 10) : '알 수 없는 날';
  let inside = ''; try { inside = backupSummary(JSON.parse(text.trim())); } catch { /* 위에서 이미 확인 */ }
  const had = !!load(STORE_KEY, null);
  const ask = opt.moved ? `카카오톡 등 앱 안에서 쓰던 기록(${r.count}가지${inside ? ` · ${inside}` : ''})을 이 브라우저로 옮길까요?` : `${when}에 만든 백업(${r.count}가지 기록${inside ? ` · ${inside}` : ''})을 가져올까요?`;
  if (!confirm(`${ask}${had ? '\n지금 이 브라우저의 기록은 옮겨 온 내용으로 덮어써져요.' : ''}`)) return;
  try {
    Object.keys(localStorage).filter((k) => k.startsWith(BACKUP_PREFIX)).forEach((k) => localStorage.removeItem(k));
    Object.entries(r.entries).forEach(([k, v]) => localStorage.setItem(k, v));
  } catch {
    // 저장소가 막힌 창: 이 창의 메모리로 불러와 바로 다시 그림(새로고침하면 사라짐)
    [...MEM_STORE.keys()].filter((k) => k.startsWith(BACKUP_PREFIX)).forEach((k) => MEM_STORE.delete(k));
    Object.entries(r.entries).forEach(([k, v]) => MEM_STORE.set(k, v));
    const p = load(STORE_KEY, null); toast('📦 백업을 이 창에 불러왔어요'); if (p) start(p, 'today'); return;
  }
  if (opt.moved) { try { sessionStorage.setItem('z12moved', '1'); } catch { /* 없어도 됨 */ } }
  toast(opt.moved ? '📦 기록을 옮겼어요. 다시 불러올게요' : '📦 백업을 가져왔어요. 다시 불러올게요');
  setTimeout(() => location.reload(), 700);
}
/** v0.70.3 지금 백업하기 = 백업 파일 내려받기(폰은 「다운로드」 폴더, 아이폰은 「파일」 앱) — 사용자 결정: 버튼 하나, 파일로 보관 */
function saveBackupFile() {
  const app = inAppBrowser(navigator.userAgent);
  if (app) { openInAppBackup(app); return; } // 앱 안 브라우저는 내려받기를 막음
  const bk = currentBackup(); const name = backupFileName(bk);
  const url = URL.createObjectURL(new Blob([backupText(bk)], { type: BACKUP_MIME }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  afterBackup();
  toast(`📦 백업 파일 「${name}」을 저장했어요. 폰의 「다운로드」 폴더(아이폰은 「파일」 앱)에서 찾을 수 있어요`, 6000);
}

/** 가져오기(파일·붙여 넣은 글자): 옮기기 코드면 풀어서 */
async function importBackup(raw) {
  try { restoreBackup(await unpackBackup(raw)); } catch (err) { toast(`⚠️ ${err.message}`, 6000); }
}
/** v0.70.4 카카오톡 등 앱 안 브라우저: 기록을 바깥 브라우저(크롬·사파리)로 옮긴 뒤 거기서 파일로 저장 */
function openInAppBackup(app) {
  const name = IN_APP_NAME[app] || '앱';
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box bk-move" role="dialog" aria-label="다른 브라우저로 옮겨 백업하기">
    <h3>📦 ${esc(name)} 안에서는 파일을 저장할 수 없어요</h3>
    <p>${esc(name)} 안의 브라우저는 파일 내려받기를 막고, 기록도 따로 보관해요. 그래서 <b>지금 기록을 크롬(아이폰은 사파리)으로 옮긴 뒤</b> 거기서 백업 파일로 저장할게요.</p>
    <button type="button" class="primary bk-one" data-mv="go">🌐 크롬·사파리로 옮겨서 저장하기</button>
    <div class="bk-move-help" hidden>
      <p>다른 브라우저가 열리지 않았다면: 아래 버튼으로 기록을 복사한 뒤, 크롬·사파리에서 <b>12jisin.ockstar.com</b>을 열고 가입 화면 「📦 예전 폰에서 쓰던 기록이 있나요?」 칸에 붙여 넣어 주세요.</p>
      <button type="button" class="ghost bk-one" data-mv="copy">📋 기록 복사하기</button>
      <textarea rows="3" readonly hidden></textarea>
    </div>
    <button type="button" class="ghost" data-mv="close" style="width:100%">닫기</button>
  </div>`;
  document.body.appendChild(box);
  const help = box.querySelector('.bk-move-help');
  let code = null; const getCode = async () => (code ||= await packBackup(currentBackup()));
  box.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-mv]');
    if (e.target === box || b?.dataset.mv === 'close') { box.remove(); return; }
    if (!b) return;
    if (b.dataset.mv === 'go') {
      const url = `${location.origin}${location.pathname}${MOVE_HASH}${encodeURIComponent(await getCode())}`;
      const ext = externalOpenUrl(app, url);
      if (ext) location.href = ext;
      setTimeout(() => { help.hidden = false; }, ext ? 1500 : 0);
      return;
    }
    if (b.dataset.mv === 'copy') {
      const txt = await getCode();
      try { await navigator.clipboard.writeText(txt); toast('📋 기록을 복사했어요. 크롬·사파리 가입 화면 「백업 가져오기」 칸에 붙여 넣어 주세요', 6000); } catch {
        const ta = help.querySelector('textarea'); ta.hidden = false; ta.value = txt; ta.select(); toast('복사가 막혀 있어요. 칸의 글자를 길게 눌러 모두 선택해 복사해 주세요');
      }
    }
  });
}
/** 바깥 브라우저에 도착: 주소 # 뒤의 기록을 가져오고, 다시 열리면 파일 저장을 권함 */
async function handleMovedBackup() {
  let moved = false; try { moved = sessionStorage.getItem('z12moved') === '1'; if (moved) sessionStorage.removeItem('z12moved'); } catch { /* 없음 */ }
  if (location.hash.startsWith(MOVE_HASH)) {
    const raw = decodeURIComponent(location.hash.slice(MOVE_HASH.length));
    history.replaceState(null, '', location.pathname + location.search); // 생년월일이 든 주소를 바로 지움
    try { restoreBackup(await unpackBackup(raw), { moved: true }); } catch (err) { toast(`⚠️ ${err.message}`, 6000); }
    return;
  }
  if (!moved || !state.fortune) return;
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box bk-move" role="dialog" aria-label="백업 파일 저장"><h3>📦 기록을 옮겨 왔어요</h3>
    <p>이제 이 브라우저에서 이어서 쓰면 돼요. 아래 버튼을 눌러 <b>백업 파일</b>도 저장해 두세요.</p>
    <button type="button" class="primary bk-one" data-bk="save">📦 지금 백업하기</button>
    <button type="button" class="ghost" data-mv="close" style="width:100%">나중에</button></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-mv="close"]') || e.target.closest('[data-bk="save"]')) setTimeout(() => box.remove(), 0); });
}

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-bk]'); if (!b) return;
  const act = b.dataset.bk; const box = b.closest('.backup, .bk-in, .bk-nudge, .step') || document;
  if (act === 'save' || act === 'file') { saveBackupFile(); return; }
  if (act === 'snooze') { if (state.fortune) save(BACKUP_INFO_KEY, snoozeBackup(backupInfo(), state.fortune.dateKey)); renderToday(); renderHero(false); toast('일주일 뒤에 다시 알려 드릴게요. 지신 탭 「📦 기록 백업」에서 언제든 할 수 있어요'); return; }
  if (act === 'import') importBackup(box.querySelector('[data-bk-text]')?.value || '');
});
document.addEventListener('change', (e) => {
  const inp = e.target.closest('[data-bk-file]'); if (!inp || !inp.files[0]) return;
  const reader = new FileReader();
  reader.onload = () => importBackup(String(reader.result || ''));
  reader.readAsText(inp.files[0]);
  inp.value = '';
});

// ---------- 12지신 신수 카드 (v0.24): 60장(12지신 × 오행) 뽑기, 결과는 기록함에 자동 저장 ----------
const cardPerson = () => { const i = state.saju.input; return `${i.year}-${i.month}-${i.day}-${i.timeKnown ? `${i.hour}:${i.minute}` : 'x'}`; };

function cardFaceHTML(r, i) {
  const info = characterInfo(galSaju(r.zodiac, r.element), state.profile);
  const art = renderCharacterSVG(info, { stage: 3, width: 120, backdrop: false, mood: r.fit === 'slow' ? 'calm' : 'smile' });
  return `<div class="sc-card el-${r.element}" style="--el:${EL_COLORS[r.element]};animation-delay:${i * 0.18}s">
    <small class="sc-pos">${r.position}</small>
    <div class="sc-art">${art}</div>
    <b>${r.name}</b>
    <span>${ZODIAC[r.zodiac].hanja} · ${['木', '火', '土', '金', '水'][r.element]} · ${r.keyword}</span>
  </div>`;
}

function renderCards() {
  const panel = $('[data-panel="cards"]'); if (!panel || !state.fortune) return;
  const c = state.cards = state.cards || { area: 'today', spread: 'one', shown: false };
  const dk = state.fortune.dateKey;
  const res = c.shown ? drawReading({ person: cardPerson(), dateKey: dk, area: c.area, spread: c.spread, saju: state.saju }) : null;
  const A = CARD_AREAS.find((a) => a.key === c.area);
  panel.innerHTML = `
    <div class="card sc-pick">
      <h3>🃏 12지신 신수 카드</h3>
      <p class="muted" style="margin:-4px 0 12px;font-size:0.84rem">궁금한 것을 마음속으로 떠올리고 카드를 뽑아 보세요. 12지신 × 오행 60장이 모두 같은 확률(1/60)로 나오고, 같은 날 같은 질문에는 같은 카드가 나와요.</p>
      <div class="sc-areas">${CARD_AREAS.map((a) => `<button type="button" data-card-area="${a.key}" aria-pressed="${a.key === c.area}">${a.icon} ${a.label}</button>`).join('')}</div>
      <div class="gal-tabs sc-spread">${Object.entries(SPREADS).map(([k, v]) => `<button type="button" data-card-spread="${k}" aria-pressed="${k === c.spread}">${v.label}</button>`).join('')}</div>
      ${res ? '' : `<button type="button" class="primary sc-draw" data-card-draw>${A.icon} ${A.label} 카드 ${c.spread === 'one' ? '한 장' : '세 장'} 뽑기</button>`}
    </div>
    ${res ? `<div class="card sc-result">
      <div class="sc-cards n${res.readings.length}">${res.readings.map(cardFaceHTML).join('')}</div>
      <p class="sc-summary">${A.icon} <b>${A.label}</b> · ${esc(res.summary)}</p>
      ${res.readings.map((r) => `<div class="sc-read">
        <h4>${res.readings.length > 1 ? `<em>${r.position}</em> ` : ''}${r.name}</h4>
        <p>${r.message}</p>
        <p class="sc-area">${A.icon} ${r.areaLine}</p>
        <p class="sc-fit">${r.fitLine}</p>
        <ul><li>✅ ${r.action}</li><li>🌧️ ${r.caution}</li></ul>
      </div>`).join('')}
      <p class="muted" style="font-size:0.78rem;margin:8px 0">📒 이 결과는 기록함에 저장됐어요. 다른 질문을 고르면 새 카드를 뽑을 수 있어요.</p>
      <div class="bk-row"><button type="button" class="ghost" data-card-again>다른 질문 뽑기</button><button type="button" class="ghost" data-sub-go="records">기록함 보기</button></div>
      <p class="muted" style="font-size:0.72rem;margin:8px 0 0;text-align:center">카드는 마음을 정리하는 재미 요소예요. 의료·법률·투자 결정은 전문가와 상의하세요.</p>
    </div>` : ''}`;
  if (res) {
    const item = { kind: 'card', key: `${c.area}|${c.spread}`, dateKey: dk, title: `🃏 ${A.label} · ${res.readings.map((r) => r.name).join(' / ')}`, score: null, summary: res.summary,
      lines: res.readings.flatMap((r) => [`${res.readings.length > 1 ? `[${r.position}] ` : ''}${r.name}: ${r.message}`, `${r.areaLine} ${r.action}`]) };
    const added = addItem(loadRecords(), item);
    save(RECORDS_KEY, added.rec);
    if (added.isNew && state.cards.justDrew) grow((g) => addExp(g, 2), '🃏 신수 카드가 기록함에 저장됐어요');
    state.cards.justDrew = false;
  }
}

document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-sub-go]');
  if (go) { if (go.dataset.subGo === 'records') state.recFilter = 'card'; selectTab(go.dataset.subGo); return; }
  if (!state.cards) return;
  const ar = e.target.closest('[data-card-area]');
  if (ar) { state.cards.area = ar.dataset.cardArea; state.cards.shown = hasItem(loadRecords(), 'card', state.fortune.dateKey, `${state.cards.area}|${state.cards.spread}`); renderCards(); return; }
  const sp = e.target.closest('[data-card-spread]');
  if (sp) { state.cards.spread = sp.dataset.cardSpread; state.cards.shown = hasItem(loadRecords(), 'card', state.fortune.dateKey, `${state.cards.area}|${state.cards.spread}`); renderCards(); return; }
  if (e.target.closest('[data-card-draw]')) { state.cards.shown = true; state.cards.justDrew = true; renderCards(); $('.sc-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (e.target.closest('[data-card-again]')) { state.cards.shown = false; renderCards(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
});

// ---------- 전문가 보기 (v0.25): 지장간·12운성·신살·공망·대운표·계산 기준 + 가족·지인 명식 ----------
const loadCharts = () => ({ ...emptyCharts(), ...load(CHARTS_KEY, {}) });

/** 선택한 명식의 {label, profile, saju} */
function chartSubject(cs) {
  const c = cs.list.find((x) => x.id === cs.sel);
  if (!c) return { id: 'me', label: state.profile.name ? `${state.profile.name}(나)` : '나', profile: state.profile, saju: state.saju };
  const solar = solarDateOf(c);
  if (!solar || solar.error) return { id: c.id, label: c.name, profile: c, saju: null, error: '날짜를 변환할 수 없어요.' };
  return { id: c.id, label: c.name, profile: c, saju: computeSaju(profileToInput(c)) };
}

function expertCardHTML() {
  const cs = loadCharts();
  const head = `<div class="ex-head"><h3>🔬 전문가 보기</h3><button type="button" class="ex-switch ${cs.on ? 'on' : ''}" data-ex-toggle aria-pressed="${cs.on}"><i></i>${cs.on ? '켜짐' : '꺼짐'}</button></div>`;
  if (!cs.on) return `<div class="card expert" id="expert">${head}<p class="muted" style="margin:0;font-size:0.84rem">지장간·12운성·신살·공망·대운표와 계산 기준을 한 번에 봐요. 가족·지인 명식도 여러 개 저장할 수 있어요(이 기기에만 보관).</p></div>`;
  const sub = chartSubject(cs);
  const people = [{ id: 'me', name: state.profile.name || '나' }, ...cs.list];
  const chips = `<div class="ex-people">${people.map((p) => `<button type="button" data-ex-sel="${p.id}" aria-pressed="${p.id === sub.id}">${p.id === 'me' ? '🙋 ' : ''}${esc(p.name)}${p.relation ? `<small>${esc(p.relation)}</small>` : ''}</button>`).join('')}<button type="button" data-ex-add>➕ 명식 추가</button></div>`;
  const form = state.exAdd ? `<form class="ex-form" data-ex-form autocomplete="off">
    <div class="ex-grid"><label>이름·별명<input name="name" maxlength="12" required placeholder="예: 엄마"></label>
      <label>관계<select name="relation">${RELATIONS.map((r) => `<option>${r}</option>`).join('')}</select></label></div>
    <div class="ex-grid three"><label>년<input name="year" type="number" inputmode="numeric" min="1900" max="2100" required placeholder="1965"></label>
      <label>월<input name="month" type="number" inputmode="numeric" min="1" max="12" required></label>
      <label>일<input name="day" type="number" inputmode="numeric" min="1" max="31" required></label></div>
    <div class="ex-grid"><label>달력<select name="calendar"><option value="solar">양력</option><option value="lunar">음력</option></select></label>
      <label>태어난 시간 (모르면 비움)<input name="time" type="time"></label></div>
    <div class="ex-grid"><label>성별 (대운용)<select name="gender"><option value="">모름</option><option value="female">여성</option><option value="male">남성</option></select></label>
      <label class="check" style="align-self:end"><input type="checkbox" name="leap"> 음력 윤달</label></div>
    <div class="bk-row"><button type="button" class="ghost" data-ex-cancel>취소</button><button type="submit" class="primary">저장</button></div>
    <p class="muted" style="font-size:0.74rem;margin:6px 0 0">명식은 이 기기에만 저장되고 친구·서버로 보내지 않아요. 본인 동의를 받고 저장해 주세요.</p>
  </form>` : '';
  if (!sub.saju) return `<div class="card expert" id="expert">${head}${chips}${form}<p class="muted">${sub.error}</p></div>`;
  const s = sub.saju; const tb = expertTable(s);
  const cell = (r, f) => (r.empty ? '<td class="ex-empty">-</td>' : `<td>${f(r)}</td>`);
  const table = `<div class="ex-table-wrap"><table class="ex-table">
    <tr><th></th>${tb.map((r) => `<th>${r.label}</th>`).join('')}</tr>
    <tr><th>십신</th>${tb.map((r) => cell(r, (x) => x.stemGod)).join('')}</tr>
    <tr class="ex-big"><th>천간</th>${tb.map((r) => cell(r, (x) => x.stem)).join('')}</tr>
    <tr class="ex-big"><th>지지</th>${tb.map((r) => cell(r, (x) => `${x.branch}${x.gongmang ? '<sup title="공망">空</sup>' : ''}`)).join('')}</tr>
    <tr><th>십신</th>${tb.map((r) => cell(r, (x) => x.branchGod)).join('')}</tr>
    <tr><th>지장간</th>${tb.map((r) => cell(r, (x) => x.hidden.map((h) => `${h.stem}<small>${h.god}</small>`).join('<br>'))).join('')}</tr>
    <tr><th>12운성</th>${tb.map((r) => cell(r, (x) => `<span title="${STAGE_NOTE[x.stage]}">${x.stage}</span>`)).join('')}</tr>
  </table></div>`;
  const ss = sinsalOf(s);
  const gm = tb.find((r) => r.key === 'day');
  const sinsal = `<div class="ex-block"><h5>⭐ 신살 · 공망</h5>${ss.length ? `<ul>${ss.map((x) => `<li><b>${x.name}</b> ${x.branch} <small>(${x.where.join('·')})</small> — ${x.note}</li>`).join('')}</ul>` : '<p class="muted">대표 신살(천을귀인·문창·역마·도화·화개·양인)이 원국에 없어요.</p>'}
    <p class="muted" style="margin:4px 0 0;font-size:0.8rem">공망(空): 일주 ${gm.stem}${gm.branch} 기준 ${(() => { const i = [...Array(60).keys()].find((n) => n % 10 === s.pillars.day.stem && n % 12 === s.pillars.day.branch); const b = (i - (i % 10)) % 12; return `${BRANCHES[(b + 10) % 12]}${BRANCHES[(b + 11) % 12]}`; })()} — 원국에 있으면 표에 空 표시. 신살은 성향을 보는 참고 자료예요.</p></div>`;
  const g = sub.profile.gender;
  const dw = g ? computeDaewoon(s, g) : null;
  const dwHTML = `<div class="ex-block"><h5>🏔️ 대운표 ${dw ? `<small>${dw.forward ? '순행' : '역행'} · ${dw.startAge}세 시작</small>` : ''}</h5>${dw ? `<div class="ex-dw">${dw.pillars.map((p) => `<span><small>${p.startAge}세</small><b>${STEMS[p.stem]}${BRANCHES[p.branch]}</b><i style="color:${scoreColor(p.score)}">${p.score}</i><small>${tenGod(s.dayMaster, p.stem)}</small></span>`).join('')}</div>` : '<p class="muted">성별을 넣으면 대운표가 나와요.</p>'}</div>`;
  const p = sub.profile;
  const basis = `<div class="ex-block"><h5>⚙️ 계산 기준</h5><ul class="ex-basis">${calcBasis(s).map((x) => `<li><b>${x.k}</b><span>${x.v}</span></li>`).join('')}</ul>
    <div class="ex-grid"><label class="check"><input type="checkbox" data-ex-lon ${p.lonCorr !== false ? 'checked' : ''} ${p.timeUnknown ? 'disabled' : ''}> 경도 보정(출생지 기준)</label>
      <label>자시 처리<select data-ex-zasi><option value="early" ${p.zasi !== 'late' ? 'selected' : ''}>23시에 날짜 변경</option><option value="late" ${p.zasi === 'late' ? 'selected' : ''}>야자시(0시)</option></select></label></div>
    <p class="muted" style="font-size:0.76rem;margin:4px 0 0">바꾸면 ${sub.id === 'me' ? '오늘 운세·대운까지 모든 화면이' : '이 명식이'} 바로 다시 계산돼요.</p></div>`;
  const i = s.input;
  return `<div class="card expert" id="expert">${head}${chips}${form}
    <p class="ex-who"><b>${esc(sub.label)}</b> · 양력 ${i.year}.${i.month}.${i.day}${i.timeKnown ? ` ${String(i.hour).padStart(2, '0')}:${String(i.minute).padStart(2, '0')}` : ' (시간 모름)'} · ${s.animal}띠 · 일간 ${STEMS[s.dayMaster]}(${ELEMENT_KO[STEM_ELEMENT[s.dayMaster]]}) · ${s.strengthLevel || s.strength}(${s.strengthScore ?? s.support}) · 용신 ${ELEMENT_KO[s.yongsin]} (${s.yongsinBasis || '억부'}) · 희신 ${ELEMENT_KO[s.heesin]} · 격국 ${analyzeGyeok(s).name}${s.johu && s.johu.season ? ` · 조후 ${s.johu.season}${s.johu.level === 'none' ? ' 충족' : s.johu.level === 'urgent' ? ' 급함' : ' 보완'}${s.johu.stems ? `(조후표 ${s.johu.stems.map((x) => STEMS[x]).join('·')})` : ''}` : ''}</p>
    ${table}${sinsal}${dwHTML}${basis}
    ${sub.id !== 'me' ? `<button type="button" class="ghost" data-ex-del="${sub.id}" style="width:100%;margin-top:8px">이 명식 삭제</button>` : ''}
  </div>`;
}

function refreshExpert() {
  const el = $('#expert'); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = expertCardHTML(); el.replaceWith(tmp.firstElementChild);
}

/** 내 계산 기준을 바꾸면 모든 화면을 다시 계산 */
function applyMyBasis(patch) {
  const profile = { ...state.profile, ...patch };
  save(STORE_KEY, profile);
  state.profile = profile;
  state.saju = computeSaju(profileToInput(profile));
  state.fortune = applyAbilities(computeFortune(state.saju, undefined, { gender: profile.gender }));
  state.tl = null; state.week = null;
  renderAll();
  toast('⚙️ 계산 기준을 바꿔 모든 화면을 다시 계산했어요');
  setTimeout(() => $('#expert')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('#expert')) return;
  if (e.target.closest('[data-ex-toggle]')) { const cs = loadCharts(); save(CHARTS_KEY, { ...cs, on: !cs.on }); refreshExpert(); return; }
  const sel = e.target.closest('[data-ex-sel]');
  if (sel) { save(CHARTS_KEY, { ...loadCharts(), sel: sel.dataset.exSel }); state.exAdd = false; refreshExpert(); return; }
  if (e.target.closest('[data-ex-add]')) { state.exAdd = true; refreshExpert(); $('#expert input[name=name]')?.focus(); return; }
  if (e.target.closest('[data-ex-cancel]')) { state.exAdd = false; refreshExpert(); return; }
  const del = e.target.closest('[data-ex-del]');
  if (del && confirm('이 명식을 삭제할까요?')) { save(CHARTS_KEY, removeChart(loadCharts(), del.dataset.exDel)); refreshExpert(); toast('명식을 삭제했어요'); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-ex-form]'); if (!f) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f).entries());
  const m = makeChart({ ...d, leap: !!d.leap });
  if (!m.ok) { toast(`⚠️ ${m.error}`); return; }
  const r = addChart(loadCharts(), m.chart);
  if (!r.ok) { toast(`⚠️ ${r.error}`); return; }
  save(CHARTS_KEY, r.store); state.exAdd = false; refreshExpert(); toast(`🔬 ${m.chart.name}님의 명식을 저장했어요`);
});
document.addEventListener('change', (e) => {
  if (!e.target.closest('#expert')) return;
  const lon = e.target.closest('[data-ex-lon]'); const zasi = e.target.closest('[data-ex-zasi]');
  if (!lon && !zasi) return;
  const patch = lon ? { lonCorr: lon.checked } : { zasi: zasi.value };
  const cs = loadCharts();
  if (cs.sel === 'me' || !cs.list.some((c) => c.id === cs.sel)) { applyMyBasis(patch); return; }
  save(CHARTS_KEY, { ...cs, list: cs.list.map((c) => (c.id === cs.sel ? { ...c, ...patch } : c)) });
  refreshExpert();
});

// ---------- 첫 7일 (v0.26): 첫 주에는 EXP·Lv. 대신 쉬운 말 (기능 소개는 v0.27부터 「오늘의 미션」 ③이 맡음) ----------
const firstWeek = () => load(FW_KEY, null);

/** 첫 주에는 화면에 나오는 게임 용어를 쉬운 말로 바꿔 보여 준다 (한 곳에서 처리) */
let plainObserver = null;
// 합니다체(2026-11-03 사용자 요청): 풀이 화면([data-formal] 안)의 「~요.」를 「~니다.」로. 수호신 편지·쪽지·대사는 해당 없음
let formalObserver = null;
function setupFormal() {
  if (formalObserver) return;
  const fix = (root) => {
    const conv = (n) => { if (n.parentElement?.closest('[data-formal]') && !n.parentElement.closest('[data-casual], input, textarea, .speech, .td-letter, .td-note') && hasPoliteYo(n.nodeValue)) n.nodeValue = formal(n.nodeValue); };
    if (root.nodeType === 3) { conv(root); return; }
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) conv(n);
  };
  fix(document.body);
  formalObserver = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(fix)));
  formalObserver.observe(document.body, { childList: true, subtree: true });
}

let plainMode = null;
function setupPlainTerms() {
  // v0.31: 첫 주 || 쉬운 모드. 쉬운 모드면 사주 용어까지 쉬운 말로(easyTerms)
  const mode = easyOn() ? 'easy' : (state.fortune && inFirstWeek(firstWeek(), state.fortune.dateKey)) ? 'plain' : null;
  if (mode !== plainMode) { plainObserver?.disconnect(); plainObserver = null; plainMode = mode; }
  if (!mode || plainObserver) return;
  const [has, conv] = mode === 'easy' ? [hasEasyTerms, easyTerms] : [hasGameTerms, plainTerms];
  const skip = (n) => n.parentElement?.closest('script, style, textarea, input, [data-raw]');
  const fix = (root) => {
    if (root.nodeType === 3) { if (!skip(root) && has(root.nodeValue)) root.nodeValue = conv(root.nodeValue); return; }
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (!skip(n) && has(n.nodeValue)) n.nodeValue = conv(n.nodeValue);
  };
  fix(document.body);
  plainObserver = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(fix)));
  plainObserver.observe(document.body, { childList: true, subtree: true });
}

function answerFeedback(dateKey, value, memo) {
  const r = setFeedback(loadRecords(), dateKey, value, memo);
  save(RECORDS_KEY, r.rec);
  if (r.changed) grow((g) => addExp(g, 2), value === 'yes' ? '🎯 기록 완료! 수호신이 기뻐해요' : '📒 기록 완료! 솔직한 답이 다음 풀이에 도움이 돼요');
  else if (value === 'skip') toast('오늘은 건너뛸게요');
}

document.addEventListener('click', (e) => {
  const fb = e.target.closest('[data-fb]');
  if (fb) { const memo = $('#yday .yday-memo')?.value; answerFeedback(fb.dataset.fbDay, fb.dataset.fb, memo); dmDone('check'); renderToday(); return; }
  const sk = e.target.closest('[data-fb-skip]');
  if (sk) { answerFeedback(sk.dataset.fbSkip, 'skip'); dmDone('check'); renderToday(); return; }
  const sv = e.target.closest('[data-rec-save]');
  if (sv) {
    const { recSave: kind, recKey: key } = sv.dataset;
    if (sv.classList.contains('saved')) { state.recFilter = kind; selectTab('records'); return; }
    const item = recordItemFor(kind, key); if (!item) return;
    save(RECORDS_KEY, addItem(loadRecords(), item).rec);
    sv.classList.add('saved'); sv.textContent = '📌 기록함에 저장됨 · 보러 가기';
    toast('📒 기록함에 저장했어요 (내 수호신 > 기록함)');
    return;
  }
  const flt = e.target.closest('[data-rec-filter]');
  if (flt) { state.recFilter = flt.dataset.recFilter; renderRecords(); return; }
  const del = e.target.closest('[data-rec-del]');
  if (del) { save(RECORDS_KEY, removeItem(loadRecords(), del.dataset.recDel)); renderRecords(); toast('삭제했어요'); return; }
  const ask = e.target.closest('[data-rec-ask]');
  if (ask) {
    const k = ask.dataset.recAsk; const d = loadRecords().days[k];
    const box = document.createElement('div'); box.className = 'evo-modal';
    box.innerHTML = `<div class="evo-box"><h3 style="margin:0 0 6px">📒 ${k.split('-').slice(1).join('/')} 운세, 맞았나요?</h3>
      <p class="muted" style="margin:0 0 12px">${esc(d.title)} · ${d.score}점</p>
      <div class="yday-btns">${Object.entries(FEEDBACK).map(([v, x]) => `<button type="button" class="ghost" data-fb-modal="${v}">${x.icon} ${x.label}</button>`).join('')}</div>
      <input type="text" class="yday-memo" maxlength="${MEMO_MAX}" placeholder="한 줄 메모 (선택)" value="${esc(d.memo || '')}">
      <button type="button" class="ghost" data-fb-close style="width:100%;margin-top:8px">닫기</button></div>`;
    document.body.appendChild(box);
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-fb-modal]');
      if (b) { answerFeedback(k, b.dataset.fbModal, box.querySelector('.yday-memo').value); box.remove(); renderRecords(); return; }
      if (ev.target.closest('[data-fb-close]') || ev.target === box) box.remove();
    });
  }
});
document.addEventListener('change', (e) => {
  const m = e.target.closest('[data-rec-memo]');
  if (m) { save(RECORDS_KEY, setItemMemo(loadRecords(), m.dataset.recMemo, m.value)); toast('메모를 저장했어요'); }
});

function refreshTimeline(scrollTo) {
  const el = $('#timeline'); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = timelineHTML();
  el.replaceWith(tmp.firstElementChild);
  if (scrollTo) setTimeout(() => $(`[data-tl="${scrollTo}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
}

document.addEventListener('click', (e) => {
  const tg = e.target.closest('[data-tl-toggle]');
  if (tg) {
    const k = tg.dataset.tlToggle; const set = new Set(state.tlOpen || ['today']);
    if (set.has(k)) set.delete(k); else set.add(k);
    state.tlOpen = set;
    if (k === 'next' && set.has(k) && finishGuide('next')) { renderToday(); return; }
    refreshTimeline(); return;
  }
  const go = e.target.closest('[data-tl-go]');
  if (go) { const k = go.dataset.tlGo; state.tlOpen = new Set([k]); refreshTimeline(k); return; }
  const st = e.target.closest('[data-tl-step]');
  if (!st) return;
  const a = st.dataset.tlStep; const d = timelineData();
  if (a.startsWith('read-')) { openReading(a.slice(5)); return; }
  if (a === 'charm-today') { runAskCta('today'); return; }
  if (a === 'charm-wealth') { state.charm.type = 'wealth'; state.charm.element = state.saju.yongsin; selectTab('charm'); renderCharm(true); return; }
  if (a === 'charm-month') { state.charm.type = 'luck'; state.charm.element = state.saju.yongsin; selectTab('charm'); renderCharm(true); return; }
  if (a === 'chat-week') { const b = d.week.best.date; selectTab('chat'); setTimeout(() => { const i = $('#chat-form input'); if (i) { i.value = `이번 주 ${b.month}/${b.day}(${dowOf(b)})이 좋은 날이래. 그날 뭘 하면 좋을까?`; i.focus(); } }, 50); return; }
  if (a === 'journey') { ensureUnlocked('journey'); setTimeout(() => ($('#btn-journey') || $('.journey'))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); return; }
  if (a === 'five') { selectTab('report'); setTimeout(() => $('.dw-row')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200); return; }
  selectTab(a);
});

/** 게임 보너스는 정통 점수와 따로 표시 (설계 원칙 2) */
function bonusLineHTML(f) {
  const b = Object.entries(f.abilityBonus || {}).filter(([, v]) => v);
  if (!b.length) return '';
  const label = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.label]));
  return `<p class="bonus-line">🐉 수호신 능력 보너스(게임): ${b.map(([k, v]) => `${label[k]} +${v}`).join(' · ')} <small>— 캐릭터 능력치에만 쓰이고, 위 정통 점수에는 더하지 않았어요</small></p>`;
}

// ---------- 개운 반영 (v0.40): 장착 부적·지신 성장이 올해·이달 운에 게임 요소로 조금씩 ----------
function kaiunNow() {
  const { eq, unlock } = heroOptions();
  const equipped = eq.charms.slice(0, unlock.charmSlots).filter(Boolean);
  return kaiunPower(equipped, loadGrowth().evolved, state.saju.yongsin, { pair: pairType(equipped), five: fiveDone(load(COLLECTION_KEY, [])), charge: luckNow().index, carry: load(CARRY_KEY, {})[timelineData().year.sajuYear - 1] || 0 });
}
function kaiunBoxHTML(period, base) {
  const L = kaiunLine(kaiunNow(), period);
  const score = base != null && !L.empty ? `<b>정통 ${base}점 → 개운 반영 ${withKaiun(base, L.k.total)}점</b> ` : '';
  const cs = period === 'year' ? capState(kaiunNow(), 'year') : { capped: false };
  const hasLegend = load(COLLECTION_KEY, []).some((r) => r.rarity === 'legend');
  const capLine = cs.capped ? `<p class="kaiun-cap">🏆 올해 개운이 가득 찼어요. 넘친 기운은 <b>다음 해 개운 +${cs.carry}</b>로 이월돼요.${hasLegend ? ' 다음 목표: 전설 부적을 7칸 키워 신화 부적 만들기!' : ' 다음 목표: 전설 부적 모으기!'}</p>` : '';
  return `<div class="kaiun-box ${L.empty ? 'empty' : ''}"><p>🧧 ${score}${esc(L.text)}</p>${capLine}
    ${SHOW_CHARM_SLOTS ? `<button type="button" class="linkish" data-go-equip>${L.empty ? '부적 달아 주러 가기 →' : '부적·지신 돌보러 가기 →'}</button> ` : ''}<button type="button" class="linkish" data-kaiun-graph>📈 나의 개운 그래프</button>
    <small>개운은 게임 요소예요. 타고난 사주와 정통 점수는 바뀌지 않아요.</small></div>`;
}
/** B1 오늘의 개운 반영 올해 점수를 기록(하루 한 번 갱신) */
function recordKaiun() {
  const y = timelineData().year; const kp = kaiunNow(); const plus = kaiunFor(kp, 'year').total;
  const cs = capState(kp, 'year'); const carry = load(CARRY_KEY, {});
  if (cs.carry > (carry[y.sajuYear] || 0)) save(CARRY_KEY, { ...carry, [y.sajuYear]: cs.carry }); // B6 넘친 기운은 다음 해로
  save(KAIUNLOG_KEY, logKaiun(load(KAIUNLOG_KEY, {}), state.fortune.dateKey, { base: y.year.score, plus }));
}
function kaiunGraphHTML() {
  const tr = kaiunTrend(load(KAIUNLOG_KEY, {}));
  if (tr.pts.length < 2) return `<p>아직 기록이 ${tr.pts.length}일뿐이에요. 내일부터 선이 그려져요. 부적을 달고 쪽지를 해낼수록 선이 올라가요.</p>`;
  const w = 300; const h = 110; const vals = tr.pts.map((p) => p.value); const lo = Math.min(...vals) - 2; const hi = Math.max(...vals) + 2;
  const x = (i) => 10 + (i * (w - 20)) / (tr.pts.length - 1); const yv = (v) => h - 16 - ((v - lo) / Math.max(1, hi - lo)) * (h - 34);
  const line = tr.pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${yv(p.value).toFixed(1)}`).join(' ');
  const base = yv(tr.pts[0].base);
  return `<svg viewBox="0 0 ${w} ${h}" class="kaiun-graph" role="img" aria-label="개운 그래프">
    <line x1="10" x2="${w - 10}" y1="${base}" y2="${base}" stroke="#9a94c4" stroke-dasharray="4 4"/><text x="${w - 10}" y="${base - 4}" font-size="10" text-anchor="end" fill="#9a94c4">정통 ${tr.pts[0].base}</text>
    <path d="${line}" fill="none" stroke="#ffc93c" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${x(tr.pts.length - 1)}" cy="${yv(tr.last.value)}" r="5" fill="#ffc93c"/><text x="${x(tr.pts.length - 1)}" y="${yv(tr.last.value) - 9}" font-size="12" text-anchor="end" fill="#fff">${tr.last.value}</text>
    <text x="10" y="${h - 2}" font-size="10" fill="#9a94c4">${tr.first.dateKey.slice(5)}</text><text x="${w - 10}" y="${h - 2}" font-size="10" text-anchor="end" fill="#9a94c4">${tr.last.dateKey.slice(5)}</text></svg>
    <p><b>개운 첫날 +${tr.first.plus} → 지금 +${tr.last.plus}</b> (지금 올해 정통 ${tr.last.base}점 → 개운 반영 ${tr.last.value}점) · ${tr.pts.length}일 기록 · 가장 높았던 날 ${tr.best.dateKey.slice(5)} (+${tr.best.plus})</p>`;
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-kaiun-graph]')) return;
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box"><h3 style="margin:0 0 8px">📈 나의 개운 그래프</h3><p class="muted" style="margin:0 0 8px;font-size:0.84rem">올해 정통 점수(점선)에 부적·지신·오행 충전으로 더한 개운 반영 점수(금색 선)예요. 게임 요소라 정통 점수는 그대로예요.</p>${kaiunGraphHTML()}<button type="button" class="primary" data-close-reward style="width:100%;margin-top:8px">닫기</button></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (ev) => { if (ev.target.closest('[data-close-reward]') || ev.target === box) box.remove(); });
});
const numIga = (n) => ([2, 4, 5, 9].includes(Math.abs(n) % 10) && Math.abs(n) % 10 !== 0 ? '가' : '이'); // 숫자 읽기 받침(이·사·오·구는 받침 없음)
const kaiunChip = (period) => { const k = kaiunFor(kaiunNow(), period); return k.total ? `<em class="kaiun-chip">🧧+${k.total}</em>` : ''; };
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-go-equip]')) {
    document.querySelectorAll('.evo-modal').forEach((x) => x.remove());
    state.equipOpen = true; renderHero(false);
    selectTab('hero'); setTimeout(() => revealAndScroll($('.equip-list') || $('.slots'), 'center'), 120);
  }
  if (e.target.closest('[data-go-booklet]')) {
    document.querySelectorAll('.evo-modal').forEach((x) => x.remove());
    renderToday(); selectTab('today'); setTimeout(() => revealAndScroll('.kaiun-box', 'center'), 120);
  }
  if (e.target.closest('[data-go-bundle]')) {
    e.preventDefault(); document.querySelectorAll('.evo-modal').forEach((x) => x.remove());
    selectTab('today'); setTimeout(() => { document.querySelectorAll('.hj-quiet').forEach((d) => { d.open = true; }); revealAndScroll('#hj-year-offer .hj-bundle', 'center'); }, 120);
  }
  if (e.target.closest('[data-go-today]')) { selectTab('today'); setTimeout(() => revealAndScroll('#five-card'), 120); }
});

// ---------- 신년운세 책자 (첫 화면 개편 1단계): 게이지·별 없이 글로 읽는 한 해 ----------
/** 책자 계산은 한 번만 (총운 카드 · 분야 카드가 함께 씀) */
/** 지난 일 맞히기 답 → 개인 보정(retro.js retroCalib). 다른 계산 후보: 균시차 끔·자시 처리 반대·시간 ±1시간 */
function retroCalibNow(dw) {
  const ans = load(RETRO_KEY, {}); if (!Object.keys(ans).length) return null;
  const p = state.profile; const g = p.gender; const alt = [];
  if (!p.timeUnknown) {
    const base = profileToInput(p);
    const mk = (label, inp) => { const s = computeSaju(inp); alt.push({ label, saju: s, daewoon: computeDaewoon(s, g) }); };
    if (base.eot !== false) mk('균시차 반영 끔', { ...base, eot: false });
    mk(base.zasiMode === 'late' ? '자시 23시 날짜 변경' : '야자시(0시 날짜 변경)', { ...base, zasiMode: base.zasiMode === 'late' ? 'early' : 'late' });
    for (const dh of [-1, 1]) { const h = (base.hour + dh + 24) % 24; mk(`태어난 시간 ${String(h).padStart(2, '0')}:${String(base.minute).padStart(2, '0')}`, { ...base, hour: h }); }
  }
  return retroCalib(state.saju, dw, ans, alt);
}

function bookletData() {
  const d = timelineData(); const y = d.next || d.year; const prev = d.next ? d.year : null;
  const ageY = y.sajuYear - state.saju.input.year; const nextDw = d.dw?.pillars.find((p) => (p.turnAge ?? p.startAge) >= ageY && (!y.daewoon || p.startAge > y.daewoon.startAge)) || null;
  bkYear = { Y: y.sajuYear, now: sajuYearOf(state.fortune.date) };
  const b = buildBooklet({ y, thisYear: prev, saju: state.saju, gyeok: analyzeGyeok(state.saju), name: state.profile.name, concern: state.profile.concern, gender: state.profile.gender, nextDaewoon: nextDw, calib: retroCalibNow(d.dw) });
  const st = bookletStory({ y, thisYear: prev, saju: state.saju, name: state.profile.name, gender: state.profile.gender });
  // v0.59 4단계: 첫 화면 = 요약판(결론·할 일), 「자세히 보기」 = 요약판과 같은 문장을 뺀 상세판
  // v0.63 사용자 「한눈에 정리는 한 줄 요약까지만, 꼭 할 일은 삭제」 → v0.63.1 「피할 일만 다시」: 한 줄 요약 + ⛔ 피할 일(상세판 겹침 빼기도 이 둘만 기준)
  // v0.91 사용자 「2027년 신년운세와 내 사주의 한눈에 정리 삭제」: 첫 화면에서 빼고, 상세판의 「한눈에 정리」 안내 문장도 premium.js가 지움
  st.brief = null;
  return { d, y, b, sum: yearSummary({ b, st }) };
}

/** v0.51 「한눈에 정리」 상자: 할 일·피할 일·언제를 맨 앞에 그대로(테스터 의견 「무엇을 해야 할지 헷갈린다」) */
function briefHTML(br, T = PT) {
  if (!br) return '';
  return `<section class="brief-box"><h3>${esc(T(br.h))}</h3>${br.blocks.map((b) => `<div class="brief-row"><h4>${esc(T(b.h))}</h4>${b.paras.some((x) => x.startsWith('·')) ? `<ul>${b.paras.map((x) => `<li>${esc(T(x.replace(/^·\s*/, '')))}</li>`).join('')}</ul>` : b.paras.map((x) => `<p>${esc(T(x))}</p>`).join('')}</div>`).join('')}</section>`;
}
/** 첫 화면 위: 표지 + 총운(펼쳐 둠). 바로 아래가 오늘의 운세 (2026-11-03 사용자 요청: 스크롤 줄이기) */
// 신년운세 책자에서는 「그해」·(내년을 미리 볼 때) 「올해」를 실제 연도로 — bookletData()가 bkYear를 정함
let bkYear = { Y: null, now: null };
const PT = (t) => (bkYear.Y ? yearize(plainText(t), bkYear.Y, bkYear.now) : plainText(t));
function bookletHTML(bd = bookletData()) {
  const { b, sum } = bd; const st = sum.story; const P = (t) => `<p>${esc(PT(t))}</p>`;
  return `<article class="card booklet" id="booklet" data-formal>
    <header class="bk-head">
      <small>${b.year} 신년운세</small>
      <h2>「${esc(PT(b.title))}」</h2>
      <p class="bk-sub">${esc(PT(b.name))}${state.profile.name ? ` · ${esc(state.profile.name)} 님` : ''}</p>
    </header>
    <section class="bk-story">
      ${st.scene ? `<p class="bk-scene">🎬 ${esc(PT(st.scene))}</p>` : ''}
      <p class="bk-hook"><b>쉽게 말하면,</b> ${esc(PT(st.hook))}</p>
      ${st.chapters.map((c, i) => `${c.h ? `<h3>${esc(PT(c.h))}</h3>` : i ? '<p class="bk-orn" aria-hidden="true">✦ ✦ ✦</p>' : ''}${c.paras.map(P).join('')}`).join('')}
      <p class="bk-cliff">${esc(PT(IN_APP ? st.cliff.replace(/[^.]*「자세히 보기」[^.]*\./, '').trim() || st.cliff : st.cliff))}</p>
    </section>
    ${IN_APP ? `<p class="bk-lead">${esc(PT(sum.lead))}</p>
    ${kaiunBoxHTML('year', b.score)}
    ${sum.general.length ? `<section class="bk-part bk-general">${sum.general.map((x) => `<h4>${esc(PT(x.h))}</h4>${x.paras.map(P).join('')}`).join('')}</section>` : ''}
    ${checksHTML(sum.checks, b.calibText)}` : `${premiumYearOfferHTML(bd)}
    ${kaiunBoxHTML('year', b.score)}`}
  </article>`;
}

/** 한 해 조심할 점 · 참고할 점(yearcheck.js): 내 원국과 그해 글자가 만나는 방식이라 사람마다 다름 */
function checksHTML(list = [], calibText = '') {
  if (!list.length) return '';
  const ICON = { watch: '⚠️', good: '🌟', note: '📌' }; const TAG = { watch: '조심', good: '기회', note: '참고' };
  return `<section class="bk-part bk-checks"><h3>⚠️ 조심할 점 · 참고할 점 <small>내 사주 글자와 ${bkYear.Y ? `${bkYear.Y}년` : '그해'} 글자가 만나는 방식으로 골랐어요</small></h3>${calibText ? `<p class="ck-calib">🔎 ${esc(PT(calibText))}</p>` : ''}
    <ul class="ck-list">${list.map((c) => `<li class="ck ${c.kind}"><b>${ICON[c.kind]} <em>${TAG[c.kind]}</em> ${esc(PT(c.title.replace(/\s*\([^)]*\)$/, '')))}</b><p>${esc(PT(c.text))}</p><p class="ck-act">👉 ${esc(PT(c.act))}${c.when ? ` <span class="ck-when">· 특히 ${esc(c.when)}</span>` : ''}</p></li>`).join('')}</ul>
  </section>`;
}

const FIELD_ICON = { wealth: '💰', business: '🏪', career: '💼', love: '💗', family: '🏡', children: '🧸', health: '🌿', social: '🤝' };

/** 첫 화면 아래: 분야별 운세(모두 접힘, 눌러서 펼치기) + 달마다 두 줄 */
function bookletFieldsHTML(bd = bookletData()) {
  const { d, b, sum } = bd; const P = (t) => `<p>${esc(PT(t))}</p>`; const kp = kaiunNow();
  return `<article class="card booklet bk-fields" id="booklet-fields" data-formal>
    <h3 class="bk-fields-h">${b.year} 분야별 운세 <small>궁금한 분야를 눌러 펼쳐 보세요</small></h3>
    ${sum.fields.map((f) => { const kx = ['family', 'business', 'children'].includes(f.key) ? '' : fieldKaiunSentence(kp, f.key, 'year'); return `<details class="bk-part bk-fold"><summary><h3>${FIELD_ICON[f.key] || ''} ${f.label}${f.focus ? ' <small>내 고민</small>' : ''}</h3><span class="bk-peek">${esc(PT(f.title))}</span></summary>${f.paras.map(P).join('')}${kx ? `<p class="bk-kaiun">${esc(PT(kx))}</p>` : ''}</details>`; }).join('')}
    <div class="bk-next"><button class="ghost" type="button" data-tl-step="read-${d.next ? 'next' : 'year'}">📖 12달 자세히</button></div>
  </article>`;
}

// ---------- 유료 상세 풀이 (v0.46, premium.js · shop.js): 무료 책자 끝에서 990원 상세판, 내 사주에서 평생 정통사주, 궁합에서 궁합 상세 ----------
// 디자인(2026-11-04 사용자 결정): 매일 쓰는 화면은 파스텔 그대로, 돈을 내고 여는 풀이는 「한지와 인주」 책자 스타일(.hanji)
const SHOP_KEY = 'unmyeong2099.shop';
const loadShop = () => load(SHOP_KEY, emptyShop());
const won = (n) => `${n.toLocaleString('ko-KR')}원`;
const kChars = (n) => `${Math.round(n / 100) * 100 >= 1000 ? (Math.round(n / 100) * 100).toLocaleString('ko-KR') : n}자`;
function premiumYearOf(bd) {
  const key = `${bd.y.sajuYear}|${JSON.stringify(state.saju.input)}|${state.profile.gender}|${state.profile.name}|${state.profile.concern}|${bd.b.calibText}`;
  if (state.pyear?.key === key) return state.pyear.rep;
  const d = bd.d; const prev = d.next ? d.year : null; const ageY = bd.y.sajuYear - state.saju.input.year;
  const nextDw = d.dw?.pillars.find((p) => (p.turnAge ?? p.startAge) >= ageY && (!bd.y.daewoon || p.startAge > bd.y.daewoon.startAge)) || null;
  const rep = buildPremiumYear({ y: bd.y, thisYear: prev, saju: state.saju, gyeok: analyzeGyeok(state.saju), name: state.profile.name, gender: state.profile.gender, concern: state.profile.concern, nextDaewoon: nextDw, calib: retroCalibNow(d.dw), nowYear: sajuYearOf(state.fortune.date), skip: textsOf({ story: bd.sum.story }) }); // v0.93 첫 화면 분야별 운세를 뺐으니 상세판에서 분야 문장은 빼지 않음 // v0.76 무료 화면에 실제로 남은 글만 빼기(조심할 점·한 해의 열쇠는 이제 상세판에서만)
  state.pyear = { key, rep }; return rep;
}
function lifeReportNow() {
  const key = `${JSON.stringify(state.saju.input)}|${state.profile.gender}|${state.profile.name}|${state.fortune.date.year}`;
  if (state.plife?.key === key) return state.plife.rep;
  const rep = buildLifeReport({ saju: state.saju, gyeok: analyzeGyeok(state.saju), daewoon: state.profile.gender ? computeDaewoon(state.saju, state.profile.gender) : null, name: state.profile.name, gender: state.profile.gender, nowYear: sajuYearOf(state.fortune.date), skip: textsOf(sajuStoryNow()) });
  state.plife = { key, rep }; return rep;
}
function compatReportNow() {
  const cp = state.compat; if (!cp?.friendSaju || cp.fr?.card) return null;
  const Y = timelineData().next ? timelineData().next.sajuYear : sajuYearOf(state.fortune.date);
  const fg = cp.fr.gender || (state.profile.gender === 'male' ? 'female' : 'male');
  return buildCompatReport({ me: state.saju, friend: cp.friendSaju, compat: cp.compat, myName: state.profile.name || '나', friendName: cp.fr.name || '상대', myGender: state.profile.gender, friendGender: fg, yMe: yearOf(state.saju, Y, state.profile.gender), yFriend: yearOf(cp.friendSaju, Y, fg) });
}
const tocHTML = (rep, freeKey) => `<ul class="hj-toc">${rep.toc.map((t) => `<li${t.key === freeKey ? ' class="free"' : ''}><span>${esc(t.h)}</span><span>${kChars(t.chars)}</span></li>`).join('')}</ul>`;
const priceTag = (key) => { const p = priceOf(loadShop(), key); return `${p.was ? `<s>${won(p.was)}</s> ` : ''}${won(p.price)}`; };

// v0.49 결제 노출 규칙(2026-11-04 사용자 결정 「가격이 많아 거부감이 들까 걱정」):
// ① 화면 하나에 돈 이야기는 한 번 — 올인원 상자는 2027년 운세(상세판 상자) 한 곳에만, 내 사주·궁합에는 한 줄만
// ② 결제 상자는 무료 풀이 맨 끝에만 ③ 처음 3일(기록된 날 FAMILIAR_DAYS 미만)은 결제 상자를 접힌 한 줄로
// ④ 가게는 「지신 상점」 하나(openTteokShop) ⑤ 뽑기 추가권·수호 구독은 판매하지 않음(SELL_SUBSCRIPTION)
const SELL_SUBSCRIPTION = false;
const quietPay = () => !familiar();
/** 처음 3일: 결제 상자를 「더 자세한 풀이가 있어요」 한 줄로 접어 둠(눌러야 펼침) */
const quietWrap = (html, label) => (!html || !quietPay()) ? html : `<details class="hj-quiet"><summary>${label} <small>(유료 · 눌러서 보기)</small></summary>${html}</details>`;
/** 내 사주·궁합에서 올인원을 알리는 한 줄(상자는 2027년 운세에만) */
function bundleMentionHTML() { return ''; } // v0.59: 결제 없앰
const bundleYear = () => bookletData().y.sajuYear;
function bundleOfferHTML() { return ''; }

/** v0.59(2026-11-06 사용자 결정 「자세히 보기 결제는 모두 삭제」): 요약판 아래 「자세히 보기」를 누르면 상세판이 무료로 열림 */
function premiumYearOfferHTML(bd) { return premiumYearOfferBox(bd); }
/** v0.76(2026-11-18 사용자 「요약 끝 문장 바로 아래를 자세히 보기로, 990원」): 신년운세 자세히 보기 = 유료(990원, 결제일부터 6개월 열람)
 *  상세판은 「조심할 일과 넘는 법」부터 시작(premium.js crisisChapter). 앱(1차 무료)에서는 보이지 않음 */
function premiumYearOfferBox(bd) {
  if (IN_APP) return '';
  const rep = premiumYearOf(bd); const Y = bd.y.sajuYear; const key = yearKey(Y);
  if (shopOwns(loadShop(), key)) {
    const until = viewUntil(loadShop(), key);
    return `<section class="hanji hj-offer owned" id="hj-year-offer"><p class="hj-eyebrow">📜 ${Y}년 운세 · 내 서재</p><h3>${Y}년, 나를 주인공으로 한 한 편의 이야기 ${kChars(rep.chars)}</h3><p class="hj-note">${until ? `${ymd(until)}까지 이 기기에서 볼 수 있어요` : '이 기기에서 볼 수 있어요'}</p><button type="button" class="hj-buy" data-read="year">📖 자세히 보기</button></section>`;
  }
  const was = shopExpired(loadShop(), key);
  return `<section class="hanji hj-offer" id="hj-year-offer"><p class="hj-eyebrow">📜 ${Y}년 운세 · 자세히 보기</p>
    <h3>${Y}년, 나를 주인공으로 한 한 편의 이야기 ${kChars(rep.chars)}</h3>
    <p class="hj-desc">주인공인 내가 어떤 사람인지(타고난 장점과 약점), 지난해 어떤 길을 지나왔는지에서 시작해 ${Y}년에 만날 고비와 넘는 법, 곁에 나타날 사람, 나에게 맞는 일과 돈의 흐름, 그리고 열두 달의 장면까지 소설처럼 이어서 읽어요.</p>
    ${lifeTocHTML(rep)}
    <p class="hj-note">${PAY.freeReports ? '🎁 지금은 결제 없이 바로 열려요 · 정식 판매 때 ' : ''}${was && !PAY.freeReports ? '열람 기간이 끝났어요 · ' : ''}${won(PAY_PRODUCTS.year.price)} · 결제일부터 ${VIEW_DAYS / 30}개월 동안 열람 · 자동 결제 아님 · 운세 점수는 결제와 상관없이 같아요</p>
    <button type="button" class="hj-buy" data-report-buy="year">📖 ${was ? '다시 열기' : '자세히 보기'} · ${PAY.freeReports ? `<s>${won(PAY_PRODUCTS.year.price)}</s> 지금 무료` : won(PAY_PRODUCTS.year.price)}</button></section>`;
}
function lifeOfferHTML() { return lifeOfferBox(); }
/** v0.75 평생 정통사주 자세히 보기 = 유일한 유료 상품(2,900원, 결제일부터 6개월 열람) — 토스 심사 대응(사용자 결정 2026-11-18)
 *  앱(1차 무료, A안)에서는 보이지 않음. 요약판(위 sajuStoryHTML)은 계속 무료 */
const lifeOwned = () => shopOwns(loadShop(), 'life');
/** v0.76 돈으로 여는 보고서 두 가지: 평생 정통사주(life) · 신년운세 자세히 보기(year, 그해마다 따로) */
const PAID_REPORT = {
  life: { icon: '🀄', head: '여덟 글자를 처음부터 끝까지', toast: '평생 정통사주' },
  year: { icon: '📜', head: '나를 주인공으로 한 한 해의 이야기', toast: '신년운세 자세히 보기' },
};
/** 신년운세가 보여 주는 해: 프로필이 있으면 책자와 같은 해, 없으면(결제창 바로 보기) 오늘 날짜로 정함 */
function bookletYearNow() {
  if (state.saju && state.fortune) { const d = timelineData(); return (d.next || d.year).sajuYear; }
  const t = new Date(); const date = { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
  const sy = sajuYearOf(date); return showNextYear(date, sy) ? sy + 1 : sy;
}
const reportKey = (kind) => (kind === 'year' ? yearKey(bookletYearNow()) : kind);
const lifeTocHTML = (rep) => `<details class="lp-toc"><summary>${rep.saga ? `📖 이야기 흐름 미리 보기 · ${rep.toc.length}개 장면` : `📑 차례 미리 보기 · ${rep.toc.length}개 장`}</summary>${tocHTML(rep)}</details>`;
const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`; };
function lifeOfferBox() {
  if (IN_APP) return '';
  const rep = lifeReportNow();
  if (lifeOwned()) {
    const until = viewUntil(loadShop(), 'life');
    return `<section class="card hanji hj-offer owned"><p class="hj-eyebrow">🀄 평생 정통사주 · 내 서재</p><h3>여덟 글자를 처음부터 끝까지 ${kChars(rep.chars)}</h3><p class="hj-note">${until ? `${ymd(until)}까지 이 기기에서 볼 수 있어요` : '이 기기에서 볼 수 있어요'}</p><button type="button" class="hj-buy" data-read="life">📖 자세히 보기</button></section>`;
  }
  const was = shopExpired(loadShop(), 'life');
  return `<section class="card hanji hj-offer" id="hj-life-offer"><p class="hj-eyebrow">🀄 평생 정통사주 · 자세히 보기</p>
    <h3>여덟 글자를 처음부터 끝까지 ${kChars(rep.chars)}</h3>
    <p class="hj-desc">위 요약은 계속 무료예요. 자세히 보기는 요약에서 말한 것은 빼고, 차례대로 깊이 풀어 드려요.</p>
    ${lifeTocHTML(rep)}
    <p class="hj-note">${PAY.freeReports ? '🎁 지금은 결제 없이 바로 열려요 · 정식 판매 때 ' : ''}${was && !PAY.freeReports ? '열람 기간이 끝났어요 · ' : ''}${won(PAY_PRODUCTS.life.price)} · 결제일부터 ${VIEW_DAYS / 30}개월 동안 열람 · 자동 결제 아님 · 운세 점수는 결제와 상관없이 같아요</p>
    <button type="button" class="hj-buy" data-report-buy="life">📖 ${was ? '다시 열기' : '자세히 보기'} · ${PAY.freeReports ? `<s>${won(PAY_PRODUCTS.life.price)}</s> 지금 무료` : won(PAY_PRODUCTS.life.price)}</button></section>`;
}
function compatOfferHTML(fr) { return compatOfferBox(fr); }
function compatOfferBox(fr) {
  if (fr.card) return `<p class="muted hj-mini">💞 궁합 자세히 보기는 생일로 추가한 친구와 볼 수 있어요. 공유 카드로 받은 친구는 생활 자리(일지)를 몰라 자세히 풀 수 없어요.</p>`;
  return `<div class="hanji hj-offer owned slim"><p class="hj-eyebrow">💞 궁합 · 자세히 보기</p><button type="button" class="hj-buy" data-read="compat">📖 ${esc(fr.name || '상대')} 님과의 궁합 자세히 보기</button></div>`;
}

/** 타로 결과 끝: 같은 고민을 그해 상세판의 해당 분야로 잇는 다리(가장 궁금한 답은 흐림)
 *  보류(2026-11-04 사용자 결정 「초반에 결제 종류를 늘리면 싫어할 수 있으니 추후에」): 지금은 화면에 붙이지 않음. 다시 쓸 때 타로 결과 끝에 ${tarotBridgeHTML(r.topic.key)} */
function tarotBridgeHTML(topic) {
  const bd = bookletData(); const Y = bd.y.sajuYear; const rep = premiumYearOf(bd); const key = yearKey(Y);
  const br = tarotBridge(rep, topic); const jump = `hj-s${br.sec}-b${br.block}`;
  const what = br.field ? `${br.label} 전략` : '12달 달력';
  if (shopOwns(loadShop(), key)) return `<div class="hanji hj-offer owned slim tr-bridge"><p class="hj-eyebrow">📜 ${Y}년 상세판 · 내 서재</p><button type="button" class="hj-buy" data-read="year" data-jump="${jump}">📖 이 고민, 상세판 「${esc(what)}」에서 이어 읽기</button></div>`;
  return `<div class="hanji hj-offer tr-bridge" id="hj-tarot-offer">
    <p class="hj-eyebrow">📜 ${Y}년 상세판</p>
    <h3>이 고민, ${Y}년 상세판에서 더 자세히</h3>
    <p class="hj-desc">카드는 오늘 마음을 비춰 주고, 상세판은 내 사주로 ${Y}년 ${esc(br.field ? br.label : '열두 달')}의 「언제·무엇을」을 짚어 줘요.</p>
    <ul class="hj-qa">${br.q.map((x) => `<li><b>Q. ${esc(x.q)}</b><span class="hj-blur" aria-hidden="true">${esc(x.a)}</span></li>`).join('')}</ul>
    <p class="hj-note">상세판 ${kChars(rep.chars)} · 12달 달력과 분야 8개 전략 · 한 번 열면 계속 보관 · 운 점수는 결제와 상관없이 같아요</p>
    <button type="button" class="hj-buy" data-pay="${key}" data-jump="${jump}">답 보기 · ${priceTag(key)}</button>
  </div>`;
}

/** 결제 창(체험판: 결제 없이 기록만). 정식 출시 때 이 자리에 웹 결제(PG)·스토어 결제를 붙임 */
function openPay(key) {
  document.querySelectorAll('.pay-modal').forEach((x) => x.remove());
  const kind = key.split(':')[0]; const P = PRODUCTS[kind]; const pr = priceOf(loadShop(), key);
  const label = kind === 'year' || kind === 'bundle' ? `${key.split(':')[1]}년 ${P.label}` : kind === 'compat' ? `${state.compat?.fr?.name || '상대'} 님과의 ${P.label}` : P.label;
  const box = document.createElement('div'); box.className = 'evo-modal pay-modal';
  box.innerHTML = `<div class="evo-box hanji hj-pay" role="dialog" aria-label="${esc(label)} 결제">
    <p class="hj-eyebrow">${P.icon} 결제</p>
    <h3>${esc(label)}</h3>
    <p class="hj-desc">${P.desc}</p>
    <p class="hj-price">${pr.credit ? `<b>🎟️ 이용권 1장</b> <small>${pr.note}</small>` : `${pr.was ? `<s>${won(pr.was)}</s> ` : ''}<b>${won(pr.price)}</b>${pr.note ? ` <small>${pr.note}</small>` : ''}`}</p>
    ${kind === 'bundle' ? `<p class="hj-note">따로 사면 약 ${won(bundleWorth())} · 상세판·정통사주는 바로 열리고, 궁합 이용권 ${BUNDLE_COMPAT}장과 복떡 ${BUNDLE_TTEOK}개가 들어와요</p>` : ''}
    <ul class="hj-promise"><li>한 번 결제하면 이 기기에서 계속 볼 수 있어요</li><li>운 점수·부적·지신 성장은 결제와 상관없이 같아요</li><li>풀이는 확률적 해석이에요. 의료·법률·투자 판단은 전문가와 함께 하세요</li></ul>
    <button type="button" class="hj-buy" data-pay-ok="${key}">${pr.credit ? '이용권으로 열기' : '체험판으로 열기 (결제 없음)'}</button>
    <p class="hj-note">지금은 체험판이라 실제 결제 없이 열려요. 정식 출시 때 이 자리에서 ${won(pr.price)}이 결제돼요.</p>
    <button type="button" class="ghost" data-pay-close style="width:100%">닫기</button>
  </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-pay-close]')) box.remove(); });
}
function completePay(key) {
  const pr = priceOf(loadShop(), key); const kind = key.split(':')[0];
  if (kind === 'bundle') {
    const r = grantBundle(loadShop(), Number(key.split(':')[1]), { paid: pr.price, via: 'trial' }); save(SHOP_KEY, r.store);
    if (!r.already) save(TTEOK_KEY, tteokGift(loadTteok(), '올인원 패키지', BUNDLE_TTEOK).store);
  } else if (pr.credit) save(SHOP_KEY, useCompatCredit(loadShop(), key).store);
  else save(SHOP_KEY, shopGrant(loadShop(), key, { paid: pr.price, via: 'trial' }).store);
  document.querySelectorAll('.pay-modal, .tteok-modal').forEach((x) => x.remove());
  renderToday(); if (state.saju) { renderSaju(); }
  if (kind === 'compat' || kind === 'bundle') { const ph = $('[data-panel="compat"]'); if (ph) renderCompat(); }
  if (state.tarot?.step === 'result') renderTarot();
  if (kind === 'bundle') { toast(`🎁 올인원이 열렸어요. 상세판·정통사주는 내 서재에, 궁합 이용권 ${BUNDLE_COMPAT}장·복떡 ${BUNDLE_TTEOK}개를 받았어요`); openReader('year'); return; }
  toast(pr.credit ? `🎟️ 이용권 1장을 썼어요. 남은 이용권 ${compatCredits(loadShop())}장` : '📖 열렸어요. 내 서재에 보관했어요');
  openReader(kind, state.readerJump); state.readerJump = null;
}

/** 읽기 화면: 한지 책자(전체 화면) */
function openReader(kind, jump = null) {
  if (PAID_REPORT[kind]) { // v0.75·v0.76 유료: 열람 기간 안에서만
    const k = reportKey(kind);
    if (!shopOwns(loadShop(), k)) { if (PAY.freeReports && !IN_APP) { /* v0.93 토스 심사 기간: 결제 없이 열기 */ } else { if (!IN_APP) openReportPay(kind); return; } }
    else save(SHOP_KEY, markOpened(loadShop(), k));
  }
  const rep = kind === 'year' ? premiumYearOf(bookletData()) : kind === 'life' ? lifeReportNow() : compatReportNow();
  if (!rep) return;
  document.querySelectorAll('.hj-reader').forEach((x) => x.remove());
  const P = (t) => `<p>${esc(t)}</p>`;
  const secHTML = (s, i) => `<section class="hj-sec${s.saga ? ' saga' : ''}" id="hj-s${i}" aria-label="${esc(s.h)}">${s.saga ? (i ? '<p class="hj-orn" aria-hidden="true">✦ ✦ ✦</p>' : '') : `<h3>${esc(s.h)}</h3>`}${s.intro ? `<p class="hj-intro">${esc(s.intro)}</p>` : ''}${s.blocks.map((b, j) => `<div class="hj-blk${b.cliff ? ' hj-cliff' : ''}${b.novel ? ' novel' : ''}${b.bridge ? ' hj-bridge' : ''}" id="hj-s${i}-b${j}">${b.h && !b.novel ? `<h4>${esc(b.h)}</h4>` : ''}${b.paras.map(P).join('')}</div>`).join('')}</section>`;
  const box = document.createElement('div'); box.className = 'hj-reader hanji'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', rep.title);
  box.innerHTML = `<header class="hj-bar"><button type="button" class="hj-close" data-reader-close aria-label="닫기">✕</button><span>${esc(rep.title)}</span><small>${kChars(rep.chars)}</small></header>
    <article class="hj-book" data-formal>
      <header class="hj-cover"><p class="hj-eyebrow">${PRODUCTS[rep.kind].icon} ${esc(rep.title)}</p><h2>${esc(rep.sub)}</h2><span class="hj-seal" aria-hidden="true">${esc(state.profile.name ? state.profile.name.slice(0, 2) : '符')}</span></header>
      ${rep.saga ? '' : `<nav class="hj-index">${rep.sections.map((s, i) => s.appendix ? '' : `<a href="#hj-s${i}" data-hj-jump="hj-s${i}">${esc(s.h)}</a>`).join('')}${rep.sections.some((s) => s.appendix) ? `<a href="#hj-appendix" data-hj-jump="hj-appendix" class="hj-ap-link">📎 부록 · 풀이의 근거</a>` : ''}</nav>`}
      ${rep.sections.map((s, i) => s.appendix ? '' : secHTML(s, i)).join('')}
      ${rep.sections.some((s) => s.appendix) ? `<details class="hj-appendix" id="hj-appendix"><summary>📎 부록 · 풀이의 근거 <small>사주 용어로 된 계산 근거예요. 궁금한 분만 펼쳐 보세요</small></summary>${rep.sections.map((s, i) => s.appendix ? secHTML(s, i) : '').join('')}</details>` : ''}
      <footer class="hj-end"><p>— 끝 —</p>${PAID_REPORT[kind] ? `<p class="hj-free" data-raw>🍵 여기까지 ${kChars(rep.chars)}, 끝까지 읽어 주셔서 고마워요.<small>${viewUntil(loadShop(), reportKey(kind)) ? `${ymd(viewUntil(loadShop(), reportKey(kind)))}까지 이 기기에서 다시 볼 수 있어요.` : ''}</small></p>` : `<p class="hj-free" data-raw>🍵 여기까지 ${kChars(rep.chars)}, 광고 없이 무료로 읽으셨어요.<small>12지신 강림의 운세는 광고가 없어요. <a href="legal/free.html" target="_blank" rel="noopener" data-web-only>어떻게 운영하나요?</a></small></p>`}<button type="button" class="hj-buy" data-reader-close>닫기</button></footer>
    </article>`;
  document.body.appendChild(box); document.body.classList.add('hj-open');
  if (jump) requestAnimationFrame(() => { const t = box.querySelector(`#${jump}`); const d = t?.closest('details'); if (d) d.open = true; t?.scrollIntoView({ block: 'start' }); });
  box.addEventListener('click', (e) => {
    const j = e.target.closest('[data-hj-jump]'); if (j) { e.preventDefault(); const t = box.querySelector(`#${j.dataset.hjJump}`); if (t?.tagName === 'DETAILS') t.open = true; t?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (e.target.closest('[data-reader-close]')) { box.remove(); document.body.classList.remove('hj-open'); }
  });
}
document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-pay]'); if (p) { e.preventDefault(); const key = p.dataset.pay; state.readerJump = p.dataset.jump || null; if (shopOwns(loadShop(), key)) { openReader(key.startsWith('bundle') ? 'year' : key.split(':')[0], state.readerJump); state.readerJump = null; } else openPay(key); return; }
  const ok = e.target.closest('[data-pay-ok]'); if (ok) { completePay(ok.dataset.payOk); return; }
  const r = e.target.closest('[data-read]'); if (r) { openReader(r.dataset.read, r.dataset.jump || null); return; }
  const rb = e.target.closest('[data-report-buy]'); if (rb) { if (PAY.freeReports) openReader(rb.dataset.reportBuy); else openReportPay(rb.dataset.reportBuy); }
});

// ---------- 쉬운 모드 (v0.31, easymode.js): 큰 글씨 · 쉬운 말 · 카드 3장 홈 ----------
const loadEasy = () => ({ ...emptyEasy(), ...load(EASY_KEY, {}) });
const easyOn = () => !!loadEasy().on;

/** 글씨 크기·대비(html.easy)와 머리줄 버튼을 지금 상태에 맞춤 */
function applyEasyClass() {
  const on = easyOn();
  document.documentElement.classList.toggle('easy', on);
  const b = $('#btn-easy');
  if (b) { b.innerHTML = `<span class="ez-ic" aria-hidden="true">🔍</span><span class="ez-t">${on ? '작게' : '크게'}</span>`; b.setAttribute('aria-pressed', String(on)); b.title = on ? '글씨 원래 크기로 돌아가기 (글씨 작게)' : '글씨 크게 보기 (어려운 말도 쉬운 말로)'; b.setAttribute('aria-label', b.title); }
  const c = $('#birth-form [name="easy"]'); if (c) c.checked = on;
}

/** 켜고 끄기 (가입 체크 상자 · 머리줄 버튼 · 추천 카드 · 링크) */
function setEasyMode(on, by = 'self', quiet = false) {
  const dk = state.fortune?.dateKey || todayKeyNow();
  save(EASY_KEY, setEasy(loadEasy(), on, dk, by));
  applyEasyClass();
  if (state.saju) {
    setupPlainTerms();
    const tab = state.lastTab || 'today';
    renderAll();
    selectTab(tab);
  }
  if (!quiet) toast(on ? '🔍 글씨를 크게, 말을 쉽게 바꿨어요. 오른쪽 위 「🔍 작게」를 누르면 돌아가요' : '원래 글씨로 돌아왔어요. 오른쪽 위 「🔍 크게」로 언제든 다시 켤 수 있어요');
}
const todayKeyNow = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

/** 추천 카드: 만 50세 이상·16세 이하에게 한 번만 */
function easySuggestHTML() {
  if (!state.profile) return '';
  const birth = solarDateOf(state.profile); if (birth.error) return '';
  if (!suggestEasy(birth, state.fortune.date, loadEasy())) return '';
  return `<div class="card easy-suggest" id="easy-suggest"><b>🔍 글씨를 크게 볼까요?</b><p>글씨를 크게, 어려운 사주 말은 쉬운 말로 바꿔 보여 드려요. 언제든 오른쪽 위 「🔍 작게」로 되돌릴 수 있어요.</p>
    <div class="yday-btns"><button type="button" class="primary" data-easy-suggest="on">크게 보기</button><button type="button" class="ghost" data-easy-suggest="no">괜찮아요</button></div></div>`;
}

/** 내 수호신 > 쉬운 모드 설정 · 부모님·아이 폰에 켜 주기 링크 */
function easySettingsHTML() {
  const e = loadEasy();
  return `<div class="card easy-set" id="easy-set">
    <h3>🔍 글씨 크게 · 쉬운 말 <span class="tag">${e.on ? '켜짐' : '꺼짐'}</span></h3>
    <p class="muted" style="margin-top:0">글씨를 1.25배로 크게, 사주 용어는 쉬운 말로, 홈은 카드 3장으로 보여 드려요.</p>
    <button type="button" class="${e.on ? 'ghost' : 'primary'}" data-easy-toggle style="width:100%">${e.on ? '글씨 작게 (원래 크기로)' : '🔍 글씨 크게 보기 (쉬운 모드 켜기)'}</button>
    <details class="easy-link-box"><summary>👨‍👩‍👧 부모님·아이 폰에 쉬운 모드 켜 주기</summary>
      <p class="muted">링크를 보내면, 받은 사람이 열 때 「켤까요?」를 물어봐요. 링크에는 생년월일·이름이 들어가지 않아요.</p>
      <form data-easy-link class="easy-link-form">
        <label>나를 부르는 말 (선택)<input name="from" maxlength="${FROM_MAX}" placeholder="예: 큰딸 · 아빠 (이름은 넣지 마세요)"></label>
        <label>아침 알림 시각 <small>(정식 앱에서 쓰여요)</small><input name="remind" type="time" value="08:00"></label>
        <button type="submit" class="primary">링크 만들기</button>
      </form>
      <div class="easy-link-out" id="easy-link-out"></div>
    </details>
  </div>`;
}

document.addEventListener('click', (e) => {
  const sg = e.target.closest('[data-easy-suggest]');
  if (sg) { if (sg.dataset.easySuggest === 'on') setEasyMode(true); else { save(EASY_KEY, dismissEasy(loadEasy())); toast('알겠어요. 오른쪽 위 「🔍 크게」로 언제든 켤 수 있어요'); renderToday(); } return; }
  if (e.target.closest('#btn-easy') || e.target.closest('[data-easy-toggle]')) { setEasyMode(!easyOn()); return; }
  const cp = e.target.closest('[data-easy-copy]');
  if (cp) {
    const url = cp.dataset.easyCopy;
    (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('🔗 링크를 복사했어요. 카톡·문자로 보내 주세요'), () => { const i = $('#easy-link-out input'); i?.select(); toast('링크를 길게 눌러 복사해 주세요'); });
  }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-easy-link]'); if (!f) return;
  e.preventDefault();
  const url = `${location.origin}${location.pathname}${easyLinkQuery({ remind: f.remind.value, level: 1, from: f.from.value })}`;
  $('#easy-link-out').innerHTML = `<input type="text" readonly value="${esc(url)}" aria-label="쉬운 모드 링크" data-raw>
    <div class="yday-btns"><button type="button" class="primary" data-easy-copy="${esc(url)}">🔗 복사하기</button>${navigator.share ? `<button type="button" class="ghost" data-easy-share="${esc(url)}">↗ 보내기</button>` : ''}</div>`;
});
document.addEventListener('click', (e) => {
  const sh = e.target.closest('[data-easy-share]'); if (!sh) return;
  navigator.share?.({ title: '12지신 강림 · 쉬운 모드', text: '글씨를 크게, 말을 쉽게 볼 수 있게 쉬운 모드를 추천해요', url: sh.dataset.easyShare }).catch(() => {});
});

/** ?easy=1 링크로 들어오면 확인창. 거절하면 아무것도 바꾸지 않음 */
function handleEasyLink() {
  const link = parseEasyLink(location.search); if (!link) return;
  const clean = () => { const q = new URLSearchParams(location.search); ['easy', 'remind', 'level', 'from'].forEach((k) => q.delete(k)); history.replaceState(null, '', `${location.pathname}${q.toString() ? `?${q}` : ''}${location.hash}`); };
  if (easyOn()) { clean(); return; }
  const box = document.createElement('div'); box.className = 'evo-modal'; box.id = 'easy-link-ask';
  box.innerHTML = `<div class="evo-box"><h3 style="margin:0 0 8px">🔍 글씨 크게 · 쉬운 말</h3>
    <p style="margin:0 0 6px">${esc(linkAskText(link))}</p>
    <p class="muted" style="margin:0 0 14px">글씨가 커지고, 어려운 말은 쉬운 말로 바뀌어요. 언제든 오른쪽 위 「🔍 작게」로 되돌릴 수 있어요.</p>
    <div class="yday-btns"><button type="button" class="primary" data-link-yes>네, 켤게요</button><button type="button" class="ghost" data-link-no>아니요</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-link-yes]')) {
      save(EASY_KEY, acceptLink(loadEasy(), link, state.fortune?.dateKey || todayKeyNow()));
      box.remove(); clean(); applyEasyClass();
      if (state.saju) { setupPlainTerms(); renderAll(); selectTab('today'); }
      toast('🔍 글씨를 크게 바꿨어요');
      return;
    }
    if (ev.target.closest('[data-link-no]')) { box.remove(); clean(); }
  });
}

/** 여러 날 들어와 익숙해졌는지 (기록된 날 수). 3일째부터 오늘 할 일(미션)·기능 구역을 보여 줌 */
const FAMILIAR_DAYS = 3;
const visitDays = () => Object.keys(loadRecords().days || {}).length;
const familiar = () => visitDays() >= FAMILIAR_DAYS;

/** 수호신의 쪽지: 오늘 할 일(우산 미션 문장) + 이번 주 좋은 날 + 보상 */
function noteData(polite) {
  const f = state.fortune; const d = timelineData(); const { pick } = todayUmbrella();
  let nextWeek = null;
  if (new Date(Date.UTC(f.date.year, f.date.month - 1, f.date.day)).getUTCDay() === 0) {
    const n = new Date(Date.UTC(f.date.year, f.date.month - 1, f.date.day + 1));
    nextWeek = weekOf(state.saju, { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() }, state.profile.gender);
  }
  return buildNote({ today: f.date, task: pick.text, week: d.week, nextWeek, store: load(NOTE_KEY, {}), polite });
}
function noteHTML(polite) {
  const n = noteData(polite);
  return `<div class="td-note ${n.done ? 'done' : ''}" id="td-note">
    <small class="td-from">📝 수호신의 쪽지</small>
    <p>${esc(n.opening)}</p>
    <p class="nt-task"><b>${esc(n.task)}</b></p>
    <p>${esc(n.weekLine)}</p>
    <div class="nt-stamps" aria-label="이번 주 도장 ${n.stamps}개">${n.days.map((x) => `<span class="${x.done ? 'on' : ''} ${x.today ? 'now' : ''}" title="${x.dow}요일${x.best ? ' · 가장 좋은 날' : ''}">${x.done ? '🧧' : x.best ? '🌟' : ''}<i>${x.dow}</i></span>`).join('')}</div>
    <p class="nt-reward">${esc(n.reward)}</p>
    ${monthKeyHTML()}
    ${n.done ? '' : '<button type="button" class="primary nt-do" data-note-done>✓ 오늘 했어요</button>'}
  </div>`;
}

// ---------- 부적 돌보기 (v0.38): A 장착 연출 · C 부적 성장 · D 세트 · E 바치기 ----------
const isRooster = () => characterInfo(state.saju, state.profile).zodiac.key === 'rooster';
/** C: 장착한 부적의 기운 칸 */
function growMeter(rec) {
  if (!rec) return '';
  const n = fillOf(load(CHARMGROW_KEY, {}), rec);
  if (rec.rarity === 'myth') return '<small class="cg-meter">✨ 가장 높은 등급</small>';
  return `<small class="cg-meter" title="쪽지를 해낼 때마다 1칸, ${GROW_FULL}칸이면 등급이 올라요">${'●'.repeat(n)}${'○'.repeat(GROW_FULL - n)}</small>`;
}
/** A: 장착하는 순간 — 빛 + 수호신 대사 + 성장 안내 */
function showEquipMoment(r) {
  const info = characterInfo(state.saju, state.profile); const t = charmFromRecord(r);
  const n = fillOf(load(CHARMGROW_KEY, {}), r);
  const pair = pairType(loadEquip().charms);
  const box = document.createElement('div'); box.className = 'evo-modal'; sfx('sparkle');
  box.innerHTML = `<div class="evo-box eq-moment"><div class="eq-glow"><div class="nt-charm">${renderTalismanSVG(t)}</div></div>
    <h3 style="margin:10px 0 4px">${esc(labelForRec(r))} 장착</h3>
    <div class="speech"><p>${esc(equipLine(r.type, isRooster()))}</p></div>
    <p class="muted" style="font-size:0.86rem;margin:8px 0">🌱 이 부적은 쪽지를 해낼 때마다 기운이 한 칸씩 차요. 지금 ${n}/${GROW_FULL}칸 · 다 차면 ${r.rarity === 'myth' ? '이미 가장 높은 등급이에요' : '한 등급 올라가요'}.</p>
    ${pair ? `<p class="eq-pair">🎎 쌍부적 완성! ${TYPE_KO[pair]}부 두 장 — 쪽지 보상 부적이 한 등급 높아져요.</p>` : ''}
    <p class="eq-pair">🧧 ${esc(kaiunLine(kaiunNow(), 'year').text)} · 이달 개운 +${kaiunFor(kaiunNow(), 'month').total}</p>
    <div class="yday-btns" style="grid-template-columns:1fr 1fr"><button type="button" class="ghost" data-close-reward>좋아요</button><button type="button" class="primary" data-go-booklet>📜 올해 운세에서 보기 →</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target.closest('[data-close-reward]') || e.target === box) box.remove(); });
  void info;
}
const labelForRec = (r) => `${CC_RARITY_KO[r.rarity]} ${TYPE_KO[r.type]}부`;

/** D·E: 세트 효과·오행 수집·바치기 (조건이 되면 보임) */
function charmCareHTML(eq, collection) {
  const parts = [];
  const pair = pairType(eq.charms);
  if (pair) parts.push(`<p class="cc-line on">🎎 <b>쌍부적</b> · ${TYPE_KO[pair]}부 두 장 — 쪽지 보상 부적 등급 +1</p>`);
  else if (setUnlocked(collection)) parts.push(`<p class="cc-line">🎎 같은 종류 부적 두 장을 함께 달면 <b>쌍부적</b>이 돼요(쪽지 보상 등급 +1).</p>`);
  if (setUnlocked(collection) || fiveDone(collection)) {
    const own = elementsOwned(collection);
    parts.push(fiveDone(collection) ? '<p class="cc-line on">🌈 <b>오행 완성</b> · 목·화·토·금·수 부적을 모두 모았어요</p>'
      : `<p class="cc-line">🌈 오행 수집 ${own.size}/5 · ${[0, 1, 2, 3, 4].map((e) => (own.has(e) ? ELEMENT_HANJA[e] : '·')).join(' ')} — 다 모으면 「오행 완성」 칭호</p>`);
  }
  if (offerUnlocked(collection)) parts.push(`<button type="button" class="ghost cc-offer" data-offer-open>🔥 부적 바치기 · 장착하지 않은 부적으로 수호신 키우기</button>`);
  else if (collection.length >= 5) parts.push(`<p class="cc-line">🔥 부적이 ${OFFER_UNLOCK}장 모이면 수호신에게 바쳐 키울 수 있어요 (${collection.length}/${OFFER_UNLOCK})</p>`);
  return parts.length ? `<div class="cc-box">${parts.join('')}</div>` : '';
}

/** E: 바치기 창 */
function openOffer() {
  const col = load(COLLECTION_KEY, []); const eq = loadEquip(); const gs = load(CHARMGROW_KEY, {});
  const list = offerable(col, eq.charms).filter(({ r }) => !r.wish); // 소원 부적은 지켜 둠
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box"><h3 style="margin:0 0 6px">🔥 부적 바치기</h3>
    <p class="muted" style="margin:0 0 10px;font-size:0.86rem">고른 부적은 도감에서 사라지고 수호신 성장 점수가 돼요. 등급이 높고 기운을 많이 키운 부적일수록 많이 올라요. 장착한 부적은 바칠 수 없어요.</p>
    <div class="offer-list">${list.map(({ r, i }) => `<label><input type="checkbox" value="${i}" data-exp="${offerValue(r, fillOf(gs, r))}"><span class="nt-charm sm">${renderTalismanSVG(charmFromRecord(r))}</span><small>${esc(labelForRec(r))}<br>+${offerValue(r, fillOf(gs, r))}</small></label>`).join('')}</div>
    <p class="offer-sum">고른 부적 0장 · +0</p>
    <div class="yday-btns" style="grid-template-columns:1fr 1fr"><button type="button" class="ghost" data-offer-close>그만두기</button><button type="button" class="primary" data-offer-do>바치기</button></div></div>`;
  document.body.appendChild(box);
  const sum = () => { const c = [...box.querySelectorAll('input:checked')]; box.querySelector('.offer-sum').textContent = `고른 부적 ${c.length}장 · +${c.reduce((a, x) => a + Number(x.dataset.exp), 0)}`; };
  box.addEventListener('change', sum);
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-offer-close]') || e.target === box) { box.remove(); return; }
    if (!e.target.closest('[data-offer-do]')) return;
    const c = [...box.querySelectorAll('input:checked')]; if (!c.length) { toast('바칠 부적을 골라 주세요'); return; }
    const exp = c.reduce((a, x) => a + Number(x.dataset.exp), 0);
    save(COLLECTION_KEY, removeOffered(load(COLLECTION_KEY, []), c.map((x) => Number(x.value))));
    box.remove();
    grow((g) => addExp(g, exp), isRooster() ? `🔥 부적 ${c.length}장 고마워요. 덕분에 제가 한 뼘 자랐어요 (+${exp})` : `🔥 부적 ${c.length}장 고마워. 덕분에 내가 한 뼘 자랐어 (+${exp})`);
    renderHero(false);
  });
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-offer-open]')) openOffer(); });

/** 같은 종류 부적이 처음 2장 모이면 두 번째 슬롯이 열렸다고 한 번 알림 */
const SLOT2_KEY = 'unmyeong2099.slot2';
function checkPairSlot() {
  if (load(SLOT2_KEY, false) || !setUnlocked(load(COLLECTION_KEY, []))) return false;
  save(SLOT2_KEY, true);
  setTimeout(() => toast(isRooster() ? '🎎 같은 종류 부적이 두 장 모였어요! 두 번째 부적 슬롯이 열렸어요. 함께 달면 쌍부적이에요' : '🎎 같은 종류 부적이 두 장 모였어! 두 번째 부적 슬롯이 열렸어. 함께 달면 쌍부적이야'), 2600);
  return true;
}

/** 오행 완성 칭호: 처음 모았을 때 한 번 알림 */
function checkFive() {
  if (load(FIVE_KEY, false) || !fiveDone(load(COLLECTION_KEY, []))) return;
  save(FIVE_KEY, true);
  setTimeout(() => toast(isRooster() ? '🌈 오행 완성! 목·화·토·금·수 부적을 모두 모으셨어요' : '🌈 오행 완성! 목·화·토·금·수 부적을 모두 모았어'), 3200);
}

/** ③ 다음 달 미리보기 열쇠: 이달 도장 20개 */
function monthKeyHTML() {
  const f = state.fortune; const n = monthStamps(load(NOTE_KEY, {}), f.date.year, f.date.month);
  const per = timelineData().month.period;
  if (n >= MONTH_KEY_NEED) return `<button type="button" class="ghost nt-key" data-next-month>🔑 다음 달(${per.nextTerm}부터) 운세 미리 보기</button>`;
  return `<p class="nt-month">🔑 이달 도장 ${n}/${MONTH_KEY_NEED} · ${MONTH_KEY_NEED}개를 모으면 다음 달 운세를 미리 열어 ${characterInfo(state.saju, state.profile).zodiac.key === 'rooster' ? '드릴게요' : '줄게'}.</p>`;
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-next-month]')) openReading('nextmonth'); });

/** ② 수호신의 이야기에 넣을 사주 사실들 */
function storyFacts() {
  const s = state.saju; const p = DAY_MASTER_PROFILE[s.dayMaster]; const g = analyzeGyeok(s); const P = GYEOK_PROFILE[g.name];
  const L = ELEMENT_LUCK[s.yongsin]; const st = twelveStage(s.dayMaster, s.pillars.day.branch);
  const d = timelineData(); const age = state.fortune.date.year - s.input.year;
  const nd = d.dw?.pillars.find((x) => x.startAge > age);
  return {
    name: state.profile.name, animal: characterInfo(s, state.profile).zodiac.name,
    dayName: p.name, dayImage: p.image, dayText: p.text, gyeokName: g.name, gyeokTitle: P.title, strengths: P.strengths.slice(0, 2),
    johu: s.johu?.table || s.johu?.text || '', luck: { color: L.color, direction: L.direction, item: L.item },
    sinsal: sinsalOf(s).slice(0, 3).map((x) => ({ name: x.name, note: x.note })), stage: st, stageNote: STAGE_NOTE[st],
    nextDaewoon: nd ? `${nd.startAge}세부터 ${STEMS[nd.stem]}${BRANCHES[nd.branch]} 대운 — 「${GOD_READING[tenGod(s.dayMaster, nd.stem)].keyword}」의 10년이 시작되는 문.` : null,
  };
}
const storyList = () => buildStories(storyFacts(), characterInfo(state.saju, state.profile).zodiac.key === 'rooster');

/** 내 수호신 > 수호신의 이야기 */
function storiesCardHTML() {
  const total = load(NOTESTAT_KEY, {}).total || 0; const list = storyList();
  return `<div class="card stories-card" id="stories"><h3>📖 수호신의 이야기 <span class="tag">${storiesOpen(total)} / ${list.length}</span></h3>
    <p class="muted" style="margin-top:0">쪽지 도장이 쌓일 때마다 수호신이 나만 아는 이야기를 하나씩 들려줘요. (지금까지 도장 ${total}개)</p>
    ${list.map((x) => total >= x.need ? `<details class="st-item"><summary>📜 ${esc(x.title)}</summary><p>${esc(x.text)}</p></details>` : `<div class="st-item locked">🔒 도장 ${x.need}개 · ${esc(x.title)}</div>`).join('')}
  </div>`;
}

/** ① 일요일 주간 편지 */
/** v0.78 이번 주 운세(매일 보임, 토·일요일엔 다음 주 미리 보기) — 예전 일요일 「이번 주 편지」 자리 */
function weekGuideNow() {
  const f = state.fortune; const dow = new Date(Date.UTC(f.date.year, f.date.month - 1, f.date.day)).getUTCDay();
  let next = null;
  if (dow === 0 || dow === 6) {
    const nx = new Date(Date.UTC(f.date.year, f.date.month - 1, f.date.day + (dow === 0 ? 1 : 2)));
    next = weekOf(state.saju, { year: nx.getUTCFullYear(), month: nx.getUTCMonth() + 1, day: nx.getUTCDate() }, state.profile.gender);
  }
  return weekGuide(timelineData().week, next);
}
function weekFortuneFold() {
  const G = weekGuideNow();
  const sub = G.next ? `🔭 다음 주 미리 보기 · 가장 좋은 날 ${G.next.best.text.split(' ').pop()}` : `⭐ ${G.best.dow}요일이 가장 좋아요 · ☂️ ${G.low.dow}요일은 조심`;
  return foldHTML('weekly', '📅', '이번 주 운세', sub, weekFortuneHTML(G));
}
/** v0.79 포춘 쿠키처럼: 7일 점수 한 줄 → 쉽게 말하면(한 문단) → 조심할 점 */
function weekFortuneHTML(G) {
  const mark = (x) => (x.best ? '⭐ 최고' : x.low ? '☂️ 조심' : x.isToday ? '오늘' : '');
  const t = weekPlain(G);
  return `<div class="wf">
    <div class="wf-days">${G.days.map((x) => `<div class="wf-day${x.isToday ? ' now' : ''}${x.best ? ' best' : ''}${x.low ? ' low' : ''}${x.past ? ' past' : ''}"><span>${x.dow}</span><b style="color:${scoreColor(x.score)}">${x.score}</b><small>${mark(x)}</small></div>`).join('')}</div>
    <p class="ts-why"><span><b class="ts-plain">쉽게 말하면,</b> ${esc(t.plain)}</span></p>
    <section class="ts-tile watch ts-one"><h4>⚠️ ${G.next ? '다음 주 조심할 점' : '이번 주 조심할 점'}</h4><p>${esc(t.watch)}</p></section>
  </div>`;
}

/** 쪽지 완료 → 부적 보상(이번 주 도장이 많을수록 등급 상승) + 우산 미션 완료(성장 점수·용신 충전) */
function completeNote() {
  const f = state.fortune; const store = load(NOTE_KEY, {});
  if (store[f.dateKey]?.done) return;
  setTimeout(() => feedJisin('dinner'), 600);
  const { u } = todayUmbrella();
  const eqNow = loadEquip(); const pair = pairType(eqNow.charms);
  const rarity = boostRarity(stampRarity(weekStamps(store, timelineData().week) + 1), pair); // D: 쌍부적이면 한 등급 위
  const t = createTalisman(state.saju, f, { type: AREA_CHARM[u.area] || 'luck', element: state.saju.yongsin, rarity });
  const label = `${t.rarity.label} ${t.type.label}부`;
  const list = load(COLLECTION_KEY, []); list.unshift({ ...recordOf(t), label: `쪽지 보상 ${label}` }); save(COLLECTION_KEY, trimCollection(list, 80));
  save(NOTE_KEY, markNote(store, f.dateKey, label).store);
  const before = load(NOTESTAT_KEY, {}).total || 0; save(NOTESTAT_KEY, { total: before + 1 });
  // C: 장착한 부적에 기운 1칸, 다 차면 등급 +1 (도감·장착 모두 바꿔 끼움)
  const g = growEquipped(load(CHARMGROW_KEY, {}), eqNow.charms); save(CHARMGROW_KEY, g.store);
  for (const u of g.upgrades) {
    save(COLLECTION_KEY, replaceCharm(load(COLLECTION_KEY, []), u.from, u.to));
    const e2 = loadEquip(); save(EQUIP_KEY, { ...e2, charms: replaceCharm(e2.charms, u.from, u.to) });
  }
  const grownLines = g.upgrades.map((u) => `🌟 장착한 ${josa(labelForRec(u.from), '이/가')} 다 자라 ${josa(labelForRec(u.to), '으로/로')} 올라갔어요!`);
  const fedLines = g.upgrades.length ? [] : eqNow.charms.filter(Boolean).map((r) => `🌱 장착한 ${labelForRec(r)}에 기운 한 칸 (${fillOf(g.store, r)}/${GROW_FULL})`);
  checkFive(); const slotOpened = checkPairSlot();
  const si = newStoryIndex(before, before + 1); const story = si >= 0 ? storyList()[si] : null;
  completeActMission();
  renderToday(); renderHero(false);
  setTimeout(() => tteokTask('habit'), 50);
  const box = document.createElement('div'); box.className = 'evo-modal'; jingle('charm');
  box.innerHTML = `<div class="evo-box" style="text-align:center"><h3 style="margin:0 0 6px">🧧 쪽지 보상</h3>
    <div class="nt-charm">${renderTalismanSVG(t)}</div>
    <p style="margin:10px 0 4px"><b>${label}</b>를 받았어요</p>
    <p class="muted" style="margin:0 0 14px;font-size:0.86rem">내 수호신 > 부적 장착에서 수호신에게 달아 줄 수 있어요. 이번 주 도장을 더 모으면 더 높은 등급의 부적을 드려요.</p>
    ${pair ? `<p class="eq-pair">🎎 쌍부적 효과로 한 등급 높은 부적이에요</p>` : ''}
    ${slotOpened ? '<p class="eq-pair">🎎 같은 종류 부적이 두 장 모여 <b>두 번째 부적 슬롯</b>이 열렸어요. 함께 달면 쌍부적!</p>' : ''}
    ${[...grownLines, ...fedLines].map((x) => `<p class="cg-line">${esc(x)}</p>`).join('')}
    ${story ? `<div class="nt-story"><b>📖 새 이야기가 열렸어요 · ${esc(story.title)}</b><p>${esc(story.text)}</p><small>내 수호신 > 수호신의 이야기에서 다시 볼 수 있어요</small></div>` : ''}
    ${SHOW_CHARM_SLOTS ? `<div class="yday-btns" style="grid-template-columns:1fr 1fr"><button type="button" class="ghost" data-close-reward>고마워요</button><button type="button" class="primary" data-go-equip>🧧 부적 달아 주기 →</button></div>` : '<div class="yday-btns"><button type="button" class="primary" data-close-reward>고마워요</button></div>'}</div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target.closest('[data-close-reward]') || e.target === box) box.remove(); });
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-note-done]')) completeNote(); });

/** 오늘 운세 한 문단 + 근거 + 앱 쓰는 법 한 줄 */
function todayCardHTML() {
  const f = state.fortune; const z = characterInfo(state.saju, state.profile).zodiac;
  const t = todayLetter(f, { name: state.profile.name, animal: z.name, polite: z.key === 'rooster' });
  return `<article class="card today-card" id="today-card">
    <h3>✉️ 수호신의 아침 편지 <small>${t.head}</small></h3>
    <div class="td-letter">
      <small class="td-from">✉️ ${esc(t.from)}</small>
      ${t.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
      ${(() => { // B3 오늘의 개운 한 줄(이달 개운을 오늘에)
        const kp = kaiunNow(); const km = kaiunFor(kp, 'month');
        if (!km.total) return '';
        const best = Object.entries(km.fields).reduce((x, y) => (y[1] > x[1] ? y : x));
        const FK = { wealth: '재물', love: '애정', career: '일·공부', health: '건강', social: '사람 사이' };
        const src = kp.sources.filter((x) => !x.label.startsWith('오행')).map((x) => x.label)[0] || '키운 기운';
        return `<p class="td-kaiun">🧧 ${esc(src)} 덕에 오늘 ${FK[best[0]]} 기운에 개운 +${best[1]}${numIga(best[1])} 실려 있어${z.key === 'rooster' ? '요' : ''}. <small>(게임 요소)</small></p>`;
      })()}
      <p class="td-sign">${esc(t.sign)}</p>
    </div>
    <h4 class="td-qh">오늘의 세 가지 질문</h4>
    <dl class="td-qa">${t.qa.map((x) => `<dt>Q. ${esc(x.q)}</dt><dd>${esc(x.a)}</dd>`).join('')}</dl>
    <p class="td-why">${esc(t.why)}</p>
    ${whyTodayHTML(f)}
  </article>`;
}

// ---------- v0.42 오늘 5분야 · 좋은 습관 하나 · 할 일 3가지와 복떡 · 두루마리(2027년 운세·내 사주) · 12지신 타로 ----------
const TTEOK_KEY = 'unmyeong2099.tteok';
const loadTteok = () => load(TTEOK_KEY, null);
// v0.43: 두루마리 잠금 없앰(누르면 바로 결과). 복떡 저장 자료는 그대로 둠
const scrollOpenNow = () => 'free';
const myZodiac = () => characterInfo(state.saju, state.profile).zodiac;
/** 내 띠 표정 그림(없으면 이모지) */
const zodiacFace = (mood, cls = 'z-face', key = myZodiac().key) => {
  const u = emoImage(key, mood, 0) || charImage(key, 3, 0);
  return u ? `<img class="${cls}" src="${u}" alt="" loading="lazy">` : '<span class="z-face-emoji">🐉</span>';
};

/** 오늘 할 일 완료 → 복떡. 셋 다 하면 두루마리 열림 창 */
function tteokTask(key) {
  return; // v0.59: 복떡은 습관 체크·코디 별로만 모음(할 일 보상 없앰)
  if (!state.fortune) return;
  const r = tteokDoTask(loadTteok(), state.fortune.dateKey, key);
  if (!r.gained) return;
  save(TTEOK_KEY, r.store);
  const t = TTEOK_TASKS.find((x) => x.key === key);
  renderToday(); renderSaju();
  void t;
  if (r.itemReady) setTimeout(grantSeasonItem, 0);
}

/** v0.42.1 꾸미기 조각 6개 → 계절 소품 하나(지금 시즌부터 다가오는 순서로 아직 없는 것) */
function grantSeasonItem() {
  if (!SHOW_SEASON_ITEMS) return;
  const today = dateToJdn(state.fortune.date.year, state.fortune.date.month, state.fortune.date.day);
  const y = state.fortune.date.year;
  const list = [...seasonsAround(y), ...seasonsAround(y + 1)].filter((x, i, a) => x.endJdn >= today && a.findIndex((z) => z.id === x.id) === i).sort((a, b) => a.startJdn - b.startJdn);
  const st = loadSeason();
  const ownedKeys = new Set(ownedItems(st).map((it) => it.key));
  const r = claimItem(loadTteok(), list.filter((x) => !ownedKeys.has(x.key)), new Set(Object.keys(st.owned || {}).filter((k) => st.owned[k]?.item)));
  if (!r.item) return;
  save(TTEOK_KEY, r.store);
  const owned = { ...(st.owned || {}) }; owned[r.item.id] = { ...(owned[r.item.id] || {}), item: true };
  save(SEASON_KEY, { ...st, owned, equipped: r.item.id }); // v0.64.5: 꾸미기 칸을 없애 새 소품을 바로 착용
  renderToday(); renderHero(false);
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box scroll-pop">${itemThumb(r.item.key, 'item-big') || '<span style="font-size:3rem">🎀</span>'}
    <h3>🎀 계절 소품을 받았어요!</h3>
    <p>꾸미기 조각 ${PIECES_PER_ITEM}개를 모아 <b>${esc(r.item.icon || '')} ${esc(r.item.name)} 「${esc(r.item.item)}」</b>${withEul(r.item.item).slice(-1)} 받았어요. 지신이 바로 착용했어요!</p>
    <div class="yday-btns"><button type="button" class="primary" data-go-wardrobe>🐉 지신 보러 가기</button><button type="button" class="ghost" data-close-reward>고마워요</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-close-reward]')) box.remove(); });
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-go-wardrobe]')) return;
  document.querySelectorAll('.evo-modal').forEach((x) => x.remove());
  selectTab('hero'); setTimeout(() => revealAndScroll('#hero-stage', 'center'), 200);
});

function showScrollsOpened() {
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box scroll-pop">${zodiacFace('excited', 'z-face big')}
    <h3>🎉 오늘 할 일 3가지 완료!</h3>
    <p>지신이 떡을 먹고 기운이 나서 두루마리 두 개를 펼쳐 줬어요. 오늘은 <b>2027년 운세</b>와 <b>내 사주 풀이</b>를 마음껏 보세요.</p>
    <p class="eq-pair">${TTEOK} 보너스 복떡 +${ALL_BONUS}</p>
    <div class="yday-btns"><button type="button" class="primary" data-open-scroll="next">📜 2027년 운세 보기</button><button type="button" class="ghost" data-open-scroll="saju">🀄 내 사주 보기</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box) box.remove(); });
}

// ---------- v0.54 오늘의 작은 예언(저녁에 「봤나요?」) · 내일 맛보기(한 줄만, 내일 열림) ----------
const OMEN_KEY = 'unmyeong2099.omen';
const kstHour = () => new Date(Date.now() + 9 * 3600 * 1000).getUTCHours();
const omenSeedKey = () => `${zIdx()}|${state.saju.dayMaster}|${state.profile.name || ''}`;
const fortuneOn = (dateKey) => {
  (state.fortuneCache ||= {});
  return (state.fortuneCache[dateKey] ||= computeFortune(state.saju, dateOfKey(dateKey), { gender: state.profile.gender }));
};
/** 행운의 색·숫자 예언은 그 칸을 긁기 전까지 값을 숨김 */
function omenVisibleText(o) {
  if (!o.hidden) return o.text;
  const open = scratchedOn(load(SCRATCH_KEY, {}), state.fortune.dateKey);
  return open.has(o.kind) ? o.text : `${o.hidden} (🍀 위에서 ${o.kind === 'color' ? '행운의 색을' : '행운의 숫자를'} 긁어 보세요)`;
}
function omenHTML() {
  const f = state.fortune; let st = load(OMEN_KEY, {});
  const shown = markShown(st, f.dateKey); if (shown !== st) { save(OMEN_KEY, shown); st = shown; }
  const o = omenOf(f, omenSeedKey()); const c = checkable(st, f.dateKey, kstHour()); const stats = omenStats(st, f.dateKey);
  const DOW = ['월', '화', '수', '목', '금', '토', '일'];
  const yRow = c.yesterday ? `<div class="omen-y"><p>📮 어제 예언: ${esc(omenOf(fortuneOn(c.yesterday), omenSeedKey()).sign)} 좋은 신호라고 했어요. 봤나요?</p>
    <div class="omen-btns"><button type="button" class="primary" data-omen="yes" data-omen-day="${c.yesterday}">👀 봤어요</button><button type="button" class="ghost" data-omen="no" data-omen-day="${c.yesterday}">못 봤어요</button></div></div>` : '';
  const body = c.answered ? `<p class="omen-done">${c.answered === 'yes' ? '👀 예언이 맞았어요! 도장 쾅' : '오늘은 못 봤어도 괜찮아요. 내일 예언이 또 찾아와요.'}</p>`
    : c.today ? `<p class="omen-ask">오늘 하루, 이 신호를 봤나요?</p><div class="omen-btns"><button type="button" class="primary" data-omen="yes" data-omen-day="${f.dateKey}">👀 봤어요</button><button type="button" class="ghost" data-omen="no" data-omen-day="${f.dateKey}">아직 못 봤어요</button></div>`
      : `<p class="omen-wait">⏰ 오후 ${CHECK_HOUR - 12}시부터 「봤나요?」를 확인할 수 있어요. 하루 동안 살짝 눈여겨봐 주세요.</p>`;
  return `<details class="omen-box mini-fold" id="omen-box" data-mini="omen"${state.miniOpen?.omen ? ' open' : ''}>
    <summary><h4>🔮 오늘의 작은 예언</h4><small class="mini-hint">${c.answered ? '오늘 확인 끝' : c.today || c.yesterday ? '👀 확인할 예언이 있어요' : '눌러서 보기'}</small></summary>
    <p class="omen-text">${esc(omenVisibleText(o))}</p>
    ${body}
    ${yRow}
    <p class="omen-stamps"><span>이번 주 예언 도장</span>${stats.week.map((w, i) => `<i class="${w.v === 'yes' ? 'on' : w.v ? 'miss' : ''}" title="${DOW[i]}">${w.v === 'yes' ? '👀' : DOW[i]}</i>`).join('')}<small>누적 ${stats.hits}번 맞음</small></p>
  </details>`;
}
function peekHTML() {
  const f = state.fortune; const st = load(OMEN_KEY, {}); const tk = shiftDay(f.dateKey, 1);
  if (!(st.peek || {})[tk]) {
    return `<section class="peek-box" id="peek-box"><button type="button" class="ghost peek-btn" data-peek>🌙 내일 운세 살짝 보기 <small>한 줄만 먼저 보여 드려요</small></button></section>`;
  }
  const tf = fortuneOn(tk); const tv = fiveScores(tf); const t = tomorrowTeaser(todayStory(tf, state.saju, tv).head, tv.total, fiveScores(f).total);
  const d = dateOfKey(tk);
  return `<section class="peek-box open" id="peek-box">
    <p class="peek-h">🌙 내일 ${d.month}월 ${d.day}일 미리 보기</p>
    <p class="peek-head">「${esc(t.head)}」</p>
    <p class="peek-hint">${esc(t.hint)}</p>
    <p class="peek-lock">🔒 자세한 이야기·점수·내일의 예언은 내일 아침에 열려요</p>
  </section>`;
}
document.addEventListener('click', (e) => {
  const ob = e.target.closest('[data-omen]');
  if (ob) {
    const r = markOmen(load(OMEN_KEY, {}), ob.dataset.omenDay, ob.dataset.omen);
    if (!r.already) {
      save(OMEN_KEY, r.store);
      if (r.reward) toast('👀 예언이 맞았어요! 도장 쾅');
      else toast('괜찮아요. 내일 예언이 또 찾아와요');
    }
    if ($('#omen-box')) $('#omen-box').outerHTML = omenHTML();
    return;
  }
  if (e.target.closest('[data-peek]')) {
    save(OMEN_KEY, markPeek(load(OMEN_KEY, {}), shiftDay(state.fortune.dateKey, 1)));
    if ($('#peek-box')) $('#peek-box').outerHTML = peekHTML();
  }
});

// ---------- v0.55 지신의 기록(관찰 일기) · 오늘의 행운 긁기 · 지신 라디오 ----------
const DIARY_KEY = 'unmyeong2099.diary';
const SCRATCH_KEY = 'unmyeong2099.scratch';
function logVisitNow() {
  const st = load(DIARY_KEY, {}); const next = logVisit(st, state.fortune.dateKey, kstHour());
  if (next !== st) save(DIARY_KEY, next);
}
/** 어제 기기에 남은 기록 → 일기 재료 */
function diaryFacts() {
  const f = state.fortune; const today = f.dateKey; const y = shiftDay(today, -1);
  const di = load(DIARY_KEY, {}); const food = loadFood().days || {};
  const history = Object.keys(di.visits || {}).some((k) => k !== today) || Object.keys(food).some((k) => k !== today);
  if (!history) return null;
  const fd = food[y] || null;
  const tarots = (loadRecords()?.items || []).filter((it) => it.kind === 'tarot' && it.dateKey === y);
  let tarot = null;
  if (tarots.length) {
    const it = tarots[0]; const cards = String(it.summary || '').split(' · ');
    const last = cards[cards.length - 1] || '';
    const TL = { '취업·일': '일과 취업', '오늘·궁금한 일': '마음에 걸린 일' }; const tl = String(it.title || '').split(' · ')[1] || '고민';
    tarot = { topic: TL[tl] || tl, card: last.replace('(쉬어 가기)', '').trim(), reversed: last.includes('(쉬어 가기)'), count: tarots.length };
  }
  const h = habitDay(load(HABIT_KEY, {}), y);
  const mood = h.before || null;
  const sec = loadSecond();
  return {
    dateKey: y, todayKey: today,
    visits: (di.visits || {})[y] || [], visitedKnown: !!fd,
    bowls: fd ? BOWLS.filter((b) => fd[b.key]).length : 0,
    tarot, habitDone: !!(load(NOTE_KEY, {})[y]?.done || h.done),
    mood, moodLabel: MOODS.find((m) => m.v === mood)?.label || '',
    omen: (load(OMEN_KEY, {}).days || {})[y] || null,
    empathy: load(EMPATHY_KEY, {})[y] || null,
    todayHead: todayStory(f, state.saju, fiveScores(f)).head,
    zodiac: myZodiac().name, polite: myZodiac().key === 'rooster',
    second: sec ? secondLabel(sec) : null,
  };
}
function diaryHTML() {
  const x = diaryFacts(); if (!x) return '';
  const d = buildDiary(x); const dt = dateOfKey(d.date); const today = state.fortune.dateKey;
  const st = load(DIARY_KEY, {});
  if (!isRead(st, today)) { (state.folds ||= {})['fold-diary'] = true; save(DIARY_KEY, markRead(st, today)); }
  const body = `<div class="diary-paper" data-casual>
    <p class="diary-date">${dt.month}월 ${dt.day}일의 기록${x.mood ? ` · 마음 날씨 ${esc(x.moodLabel)}` : ''}</p>
    ${d.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
    ${d.ps ? `<p class="diary-ps">${esc(d.ps)}</p>` : ''}
    <p class="diary-sign">${esc(d.sign)}</p>
  </div>`;
  return foldHTML('diary', '📔', '지신의 기록', `어제의 ${x.polite ? '당신' : '너'}를 적어 두었다`, body);
}

/** 🍀 오늘의 행운 긁기 */
const todayTiles = () => cookieTiles(state.fortune.luck, todayTodo(state.saju, state.fortune.dateKey, omenSeedKey()));
function scratchHTML() {
  const f = state.fortune; const open = scratchedOn(load(SCRATCH_KEY, {}), f.dateKey); const tiles = todayTiles();
  const all = tiles.every((t) => open.has(t.key));
  setTimeout(initScratch, 0);
  return `<section class="sc-box" id="sc-box">
    <p class="sc-h">🍀 오늘의 행운 · 오늘 할 일 <small>${all ? '모두 열었어요' : '손가락으로 좌우로 문질러 보세요'}</small></p>
    <div class="sc-grid">${tiles.map((t) => `<div class="sc-tile ${open.has(t.key) ? 'open' : ''} ${t.wide ? 'wide' : ''}" data-sc="${t.key}" tabindex="0" role="button" aria-label="${t.label} 긁어서 보기">
      <span class="sc-l">${t.icon} ${t.label}</span><b class="sc-v">${esc(t.value)}</b>${t.sub ? `<small class="sc-sub">${esc(t.sub)}</small>` : ''}${open.has(t.key) ? '' : '<canvas class="sc-foil" aria-hidden="true"></canvas>'}</div>`).join('')}</div>
    ${all ? '' : '<button type="button" class="linkish sc-all" data-sc-all>한 번에 모두 열기</button>'}
  </section>`;
}
function revealScratch(tile) {
  if (!tile || tile.classList.contains('open')) return;
  sfx('pop');
  if (tile.dataset.santong) { // v0.59 산통 점괘: 그해에 한 번 열면 계속 열린 채
    const Y = Number(tile.dataset.santong); save(SANTONG_KEY, santongOpen(load(SANTONG_KEY, {}), Y));
    const b = $('#st-box'); if (b) b.outerHTML = santongHTML(Y);
    toast(`🎋 ${Y}년 산통 점괘가 열렸어요`); return;
  }
  const key = tile.dataset.sc; const dk = state.fortune.dateKey;
  save(SCRATCH_KEY, markScratched(load(SCRATCH_KEY, {}), dk, key));
  tile.classList.add('open');
  const ob = $('#omen-box'); if (ob && (key === 'color' || key === 'number')) ob.outerHTML = omenHTML();
  const cv = tile.querySelector('canvas'); if (cv) { cv.classList.add('gone'); setTimeout(() => cv.remove(), 400); }
  const open = scratchedOn(load(SCRATCH_KEY, {}), dk);
  if (todayTiles().every((t) => open.has(t.key))) {
    const box = $('#sc-box'); if (box) { box.querySelector('.sc-h small').textContent = '모두 열었어요'; box.querySelector('[data-sc-all]')?.remove(); }
    toast('🍀 오늘의 행운을 모두 열었어요');
  }
}
function initScratch() {
  $$('.sc-tile:not(.open) canvas.sc-foil').forEach((cv) => {
    if (cv.dataset.ready) return; cv.dataset.ready = '1';
    const tile = cv.parentElement; const r = tile.getBoundingClientRect(); if (!r.width) { cv.dataset.ready = ''; return; }
    const dpr = window.devicePixelRatio || 1; cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, cv.width, cv.height); g.addColorStop(0, '#e4dff0'); g.addColorStop(0.5, '#c9c1dc'); g.addColorStop(1, '#ded8ec');
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 40; i++) ctx.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2 * dpr, 2 * dpr);
    ctx.fillStyle = '#6a5a8a'; ctx.font = `600 ${13 * dpr}px "Gowun Dodum", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(tile.querySelector('.sc-l').textContent, cv.width / 2, cv.height / 2 - 10 * dpr);
    ctx.font = `${11 * dpr}px "Gowun Dodum", sans-serif`; ctx.fillText('✦ 좌우로 문질러요 ✦', cv.width / 2, cv.height / 2 + 12 * dpr);
    ctx.globalCompositeOperation = 'destination-out';
    let down = false; let moves = 0; let lastP = null;
    const at = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr]; };
    const scrape = (p) => {
      ctx.lineWidth = 30 * dpr; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(...(lastP || p)); ctx.lineTo(...p); ctx.stroke();
      ctx.beginPath(); ctx.arc(p[0], p[1], 15 * dpr, 0, Math.PI * 2); ctx.fill(); lastP = p; sfx('scratch');
      if (++moves % 6 === 0 && clearedRatio(ctx.getImageData(0, 0, cv.width, cv.height).data) > 0.45) { down = false; revealScratch(tile); }
    };
    cv.addEventListener('pointerdown', (e) => { down = true; lastP = null; cv.setPointerCapture?.(e.pointerId); scrape(at(e)); });
    cv.addEventListener('pointermove', (e) => { if (down) scrape(at(e)); });
    const up = () => { down = false; lastP = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  });
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-sc-all]')) $$('.sc-tile:not(.open):not([data-santong])').forEach(revealScratch);
  if (e.target.closest('[data-st-all]')) revealScratch($('[data-santong]'));
  if (e.target.closest('[data-go-burn]')) { selectTab('hero'); setTimeout(() => revealAndScroll('#fold-burn', 'start'), 200); }
});

/** 🎋 새해 산통 점괘(v0.59): 9단계 무작위 · 그해 고정 · 긁어서 확인 */
function santongHTML(Y) {
  const d = santongDraw(load(SANTONG_KEY, {}), Y); if (d.fresh) save(SANTONG_KEY, d.store);
  const c = santongCard(d.grade);
  if (!d.opened) {
    setTimeout(initScratch, 0);
    return `<section class="st-box" id="st-box"><p class="st-h">🎋 ${Y}년 산통 점괘 <small>산가지 통을 흔들어 뽑았어요 · 긁어서 확인하세요</small></p>
      <div class="sc-grid"><div class="sc-tile wide st-tile" data-sc="santong" data-santong="${Y}" tabindex="0" role="button" aria-label="${Y}년 산통 점괘 긁어서 보기"><span class="sc-l">🎋 ${Y}년 산통 점괘</span><b class="sc-v st-grade">${c.label}</b><canvas class="sc-foil" aria-hidden="true"></canvas></div></div>
      <p class="st-foot"><button type="button" class="linkish" data-st-all>한 번에 열기</button> · 한 해에 한 번만 뽑아요. 다시 들어와도 같은 점괘예요.</p></section>`;
  }
  return `<section class="st-box open st-${c.tier}" id="st-box"><p class="st-h">🎋 ${Y}년 산통 점괘</p>
    <div class="st-slip">
      <p class="st-grade"><b>${c.label}</b><small>${c.hanja}</small></p>
      <p class="st-head">${esc(c.head)}</p><p>${esc(c.body)}</p>
      <p class="st-act">✅ 올해의 한 가지: ${esc(c.act)}</p>
      <p class="muted st-note">산통 점괘는 새해에 재미로 뽑는 점이에요.</p>
    </div></section>`;
}
// v0.63 접어 둔 작은 칸(작은 예언·매일 습관)의 열림 상태 기억
document.addEventListener('toggle', (e) => { const d = e.target; if (d?.dataset?.mini) { state.miniOpen = { ...(state.miniOpen || {}), [d.dataset.mini]: d.open }; } }, true);
document.addEventListener('keydown', (e) => { const t = e.target.closest?.('.sc-tile'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); revealScratch(t); } });


/** 오늘의 운세(v0.59 쪽지): 제목·기분 → 한 장면 + 쉽게 말하면 → ⚠️ 조심할 점 하나 → 긁기(행운 색·숫자·오늘 할 일) → 공감 → 작은 예언 → 분야별 점수(접힘) */
function fiveCardHTML() {
  const f = state.fortune; const v = fiveScores(f); const t = todayStory(f, state.saju, v);
  const emp = load(EMPATHY_KEY, {})[f.dateKey];
  return `<section class="five-card fc-slip" id="five-card">
    <div class="five-head">
      <div class="five-total" style="--c:${scoreColor(v.total)}"><b>${v.total}</b><small>오늘 점수</small></div>
      <div class="five-hi"><small>${f.date.month}월 ${f.date.day}일 ${dowOf(f.date)}요일 · 오늘의 운세</small><h2>${esc(t.head)}</h2>
        <p>${esc(t.mood)}</p></div>
    </div>
    <p class="ts-why"><span>${t.scene ? `<em class="ts-scene">🎬 오늘의 한 장면 · ${esc(t.scene)}</em>` : ''}<b class="ts-plain">쉽게 말하면,</b> ${esc(t.story.replace('오늘 할 일:', '오늘의 한 걸음:'))}</span></p>
    <section class="ts-tile watch ts-one"><h4>⚠️ 오늘 조심할 점</h4><p>${esc(t.watch)}</p></section>
    ${scratchHTML()}
    <div class="ts-react" aria-live="polite">${emp ? `<p class="ts-thanks">${emp === 'yes' ? '💗' : '🙏'} ${esc(empathyReply(emp, state.profile.name))}</p>`
      : `<p>오늘 이야기, 와닿았나요?</p><div class="ts-btns"><button type="button" class="primary" data-empathy="yes">💗 공감해요</button><button type="button" class="ghost" data-empathy="meh">🤔 글쎄요</button></div>`}</div>
    ${omenHTML()}
    <details class="five-more"><summary><span>📊 분야별 점수</span><span class="five-chips">${v.list.map((x) => `<i>${x.icon}<b style="color:${scoreColor(x.score)}">${x.score}</b></i>`).join('')}</span></summary>
      <ul class="five-list">${v.list.map((x) => `<li><span class="fv-ic">${x.icon}</span><span class="fv-l">${x.label}</span><span class="fv-bar"><i style="width:${x.score}%;background:${scoreColor(x.score)}"></i></span><b class="fv-n" style="color:${scoreColor(x.score)}">${x.score}</b><small class="fv-line">${esc(x.line)}</small></li>`).join('')}</ul>
      ${t.low ? `<p class="five-note">${v.low.icon} ${esc(t.low)}</p>` : ''}
    </details>
  </section>`;
}

// ---------- v0.59 오늘의 포춘 쿠키: 지신 누르기 → 기계가 돌고 쿠키가 굴러 나옴 → 쿠키를 쪼개면 오늘의 운세 ----------
const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** 그림이 없을 때 쓰는 코드 기계 */
const MACHINE_SVG = `<svg class="fc-msvg" viewBox="0 0 200 210" aria-hidden="true">
  <path d="M100 6 v12" stroke="#b8382a" stroke-width="3"/><circle cx="100" cy="8" r="5" fill="#d9534f"/>
  <circle cx="100" cy="78" r="60" fill="#eaf3ff" fill-opacity=".75" stroke="#4b3942" stroke-width="4"/>
  ${[[72, 92], [98, 104], [124, 94], [84, 116], [112, 120], [70, 62], [100, 72], [128, 64], [92, 46], [116, 40]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${(i * 47) % 360})" d="M-11 2 Q0 -12 11 2 Q4 -2 0 6 Q-4 -2 -11 2Z" fill="#e8b04a" stroke="#9a6a1f" stroke-width="1.5"/>`).join('')}
  <path d="M60 58 Q70 34 96 26" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>
  <rect x="38" y="126" width="124" height="74" rx="20" fill="#fff8ee" stroke="#4b3942" stroke-width="4"/>
  <rect x="38" y="140" width="124" height="14" fill="#2f3e5c"/>
  <path d="M60 176 q8 -8 16 0 M124 176 q8 -8 16 0" stroke="#d0a03a" stroke-width="3" fill="none"/>
  <rect x="82" y="164" width="36" height="26" rx="10" fill="#2f3e5c" stroke="#4b3942" stroke-width="3"/>
  <g class="fc-crank"><path d="M160 150 L186 128" stroke="#d0a03a" stroke-width="7" stroke-linecap="round"/><circle cx="188" cy="126" r="9" fill="#2f3e5c" stroke="#4b3942" stroke-width="3"/><circle cx="160" cy="150" r="7" fill="#d0a03a" stroke="#4b3942" stroke-width="3"/></g>
</svg>`;
const COOKIE_PATH = 'M8 52 Q20 8 60 10 Q100 8 112 52 Q92 40 74 58 Q64 70 60 82 Q56 70 46 58 Q28 40 8 52Z';
const cookieSVG = (part = '') => `<svg class="fc-csvg" viewBox="0 0 120 90" aria-hidden="true">
  ${part ? `<defs><clipPath id="fc-clip-${part}"><rect x="${part === 'l' ? 0 : 60}" y="0" width="60" height="90"/></clipPath></defs>` : ''}
  <g ${part ? `clip-path="url(#fc-clip-${part})"` : ''}><path d="${COOKIE_PATH}" fill="#eab65a" stroke="#8a5a1a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M24 40 Q40 22 60 22 Q80 22 96 40" stroke="#fff3cf" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
  ${part ? '' : '<path d="M56 66 l10 -4 l2 6 l-10 4z" fill="#fff" stroke="#8a5a1a" stroke-width="1.2"/>'}</g>
</svg>`;
const fcImg = (id, cls) => { const im = fortuneImage(id); return im ? `<img class="${cls}" src="${im.src}" alt="" draggable="false">` : ''; };
function machineHTML() {
  const z = myZodiac(); const combo = fcImg(z.key, 'fc-combo');
  if (combo) return combo;
  const ch = charImage(z.key, 5, state.saju.yongsin);
  return `<span class="fc-mwrap">${fcImg('machine', 'fc-mimg') || MACHINE_SVG}</span>${ch ? `<img class="fc-jisin" src="${ch}" alt="" draggable="false">` : ''}`;
}
/** v0.61 오늘의 쿠키 정보: 황금 여부(10%) · 절기·명절 · 지신 반응(점수대 4단계 × 띠 말투) */
function cookieInfo() {
  const f = state.fortune; const z = myZodiac();
  const gold = isGolden(f.dateKey, omenSeedKey());
  const sp = specialOf(f.date);
  const r = cookieReaction(fiveScores(f).total, z.key, gold);
  return { gold, sp, r, z };
}
/** 명절 쿠키 덧그림(동지 팥빛 띠 · 설 붉은 끈 · 대보름 달 · 단오 창포 잎 · 칠석 별 · 추석 금빛 띠) */
const SHAPE_SVG = {
  string: '<path d="M12 47 Q60 28 108 47" stroke="#c62828" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 33 l-12 -9 v16z M60 33 l12 -9 v16z" fill="#d32f2f" stroke="#8e1b1b" stroke-width="1.2"/><circle cx="60" cy="33" r="3.5" fill="#ffcf5a"/><path d="M58 36 l-6 16 M62 36 l6 16" stroke="#c62828" stroke-width="3" stroke-linecap="round"/>',
  redbean: '<path d="M22 40 Q60 22 98 40 L102 50 Q60 32 18 50Z" fill="#8e2b2b" opacity=".88"/>' + [[34, 41], [48, 35], [62, 33], [76, 35], [89, 41]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.8" fill="#f3d6c8"/>`).join(''),
  moon: '<circle cx="98" cy="16" r="11" fill="#ffe27a" stroke="#d0a03a" stroke-width="2"/><circle cx="94" cy="13" r="2" fill="#f2c94c"/>',
  leaf: '<path d="M40 30 Q60 4 86 20 Q64 22 40 30Z" fill="#5fa86a" stroke="#2f6b3a" stroke-width="1.5"/><path d="M44 28 Q62 16 82 20" stroke="#2f6b3a" stroke-width="1" fill="none"/>',
  stars: [[22, 18], [60, 8], [98, 18]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8Z" fill="#fff3a0" stroke="#c9a227" stroke-width="1"/>`).join(''),
  ribbon: '<path d="M18 44 Q60 26 102 44 L104 50 Q60 32 16 50Z" fill="#e6b422" stroke="#9a6a1f" stroke-width="1.2"/>',
};
const shapeSVG = (shape) => SHAPE_SVG[shape] ? `<svg class="fc-shape" viewBox="0 0 120 90" aria-hidden="true">${SHAPE_SVG[shape]}</svg>` : '';
const cookieWhole = (gold) => (gold && fcImg('cookie_gold', 'fc-cimg fc-gold-img')) || fcImg('cookie', 'fc-cimg') || cookieSVG();
// 반쪽 쿠키(v0.64.2): 황금 날은 황금 쿠키 그림을 지그재그로 갈라 쓰고(`.fc-gcut`), 명절 덧그림도 반쪽에 남김(띠·별은 양쪽, 달은 오른쪽, 창포 잎은 왼쪽)
const HALF_SHAPE = { string: 'lr', redbean: 'lr', ribbon: 'lr', stars: 'lr', moon: 'r', leaf: 'l' };
const halfShape = (s, sp) => (sp && (HALF_SHAPE[sp.shape] || '').includes(s) ? shapeSVG(sp.shape) : '');
const cookieHalf = (s, gold = false, sp = null) => ((gold && fcImg('cookie_gold', `fc-cimg fc-gold-img fc-gcut ${s}`)) || fcImg(`cookie_${s}`, 'fc-cimg') || cookieSVG(s)) + halfShape(s, sp);
const specialLine = (sp) => sp ? `<p class="fc-special">${sp.icon} <b>${esc(sp.name)}${sp.termName ? ` · ${esc(sp.termName)}` : ''} 특별 쿠키</b> ${esc(sp.line)}</p>` : '';
function reactFace(r, z) {
  const u = emoImage(z.key, r.mood, state.saju.yongsin) || charImage(z.key, 5, state.saju.yongsin);
  return u ? `<img src="${u}" alt="" draggable="false">` : '<span>🐾</span>';
}
/** v0.97 띠 운세에서 온 사람: 내 사주 또는 펼쳐진 오늘 운세로 바로. 쿠키는 연 것으로 적지 않아 「한 번 더 굴려 보기」의 첫 보상이 남는다 */
function openHandoff(go) {
  if (go === 'saju') { selectTab('saju'); return; }
  state.fortunePeek = true; renderToday(); selectTab('today');
  setTimeout(() => { const c = $('#five-card'); if (c) window.scrollTo(0, window.scrollY + c.getBoundingClientRect().top - ($('.tabs')?.offsetHeight || 0) - 16); }, 350); // 위에 붙는 탭에 제목이 가리지 않게
}
function cookieCardHTML() {
  const f = state.fortune; const opened = cookieOpened(load(COOKIE_KEY, {}), f.dateKey);
  const { gold, sp, r, z } = cookieInfo();
  const g = gold ? ' gold' : '';
  if ((opened || state.fortunePeek) && !state.cookieReplay) {
    return `<article class="card fc-card open${g}" id="fc-card">
      <div class="fc-top"><span class="fc-broken${g}"><i class="l">${cookieHalf('l', gold, sp)}</i><i class="r">${cookieHalf('r', gold, sp)}</i></span>
        <span class="fc-top-t"><b>${gold ? '✨ 오늘은 황금 쿠키' : '🥠 오늘의 포춘 쿠키'}</b><small class="fc-say-s" data-casual>${esc(z.name)} 지신 · 「${esc(r.line)}」</small><button type="button" class="linkish" data-fc-replay>🔄 한 번 더 굴려 보기</button></span></div>
      ${gold ? `<p class="fc-goldnote">✨ ${esc(GOLD_NOTE)}</p>` : ''}
      ${specialLine(sp)}
      ${fiveCardHTML()}
      ${state.fortunePeek ? '<div class="fc-next" style="text-align:center;margin:14px 0"><p style="margin:0 0 8px">이 운세는 태어난 날의 글자에서 나왔어요. 타고난 성격과 앞으로의 흐름도 이어서 볼까요?</p><button class="primary" type="button" data-tl-step="saju" style="width:100%">🀄 내 사주 풀이 보기 →</button></div>' : ''}
      ${charmNudgeHTML('today')}
    </article>`;
  }
  const paper = gold ? '✨ 황금 쪽지' : sp ? `${sp.icon} ${sp.name} 쪽지` : '오늘의 운세';
  return `<article class="card fc-card${g}" id="fc-card">
    <p class="fc-h">🥠 오늘의 포춘 쿠키</p>
    ${sp ? `<p class="fc-badge">${sp.icon} 오늘은 ${esc(sp.name)} · 특별 쿠키가 기다려요</p>` : ''}
    <div class="fc-stage${fortuneImage(myZodiac().key) ? ' combo' : ''}${g}" id="fc-stage" data-step="idle">
      <button type="button" class="fc-machine" data-fc-turn aria-label="지신이 포춘 기계를 돌려요">${machineHTML()}</button>
      <button type="button" class="fc-cookie" data-fc-crack aria-label="${gold ? '황금 ' : ''}포춘 쿠키 쪼개기"><span class="fc-whole">${cookieWhole(gold)}${sp ? shapeSVG(sp.shape) : ''}</span><span class="fc-half l">${cookieHalf('l', gold, sp)}</span><span class="fc-half r">${cookieHalf('r', gold, sp)}</span><span class="fc-paper">${esc(paper)}</span>${gold ? '<span class="fc-sparkle" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i></span>' : ''}</button>
      <div class="fc-react${r.big ? ' big' : ''}" aria-live="polite" hidden><span class="fc-face">${reactFace(r, z)}</span><p class="fc-say" data-casual>${esc(r.line)}</p></div>
    </div>
    <ol class="fc-steps" aria-hidden="true"><li>① 지신 누르기</li><li>② 쿠키 쪼개기</li><li>③ 오늘 운세 보기</li></ol>
    <p class="fc-guide" id="fc-guide">${opened ? '같은 운세가 한 번 더 굴러 나와요. 지신을 눌러 보세요' : `${esc(myZodiac().name)} 지신을 누르면 포춘 기계가 돌아가요`}</p>
    <p class="fc-odds">✨ ${esc(GOLD_NOTE)}</p>
  </article>`;
}
function turnMachine() {
  const st = $('#fc-stage'); if (!st || st.dataset.step !== 'idle') return;
  st.dataset.step = 'spin'; $('#fc-guide').textContent = '드르륵… 기계가 돌아가요';
  setTimeout(() => {
    st.dataset.step = 'ready';
    $('#fc-guide').textContent = st.classList.contains('gold') ? '✨ 반짝이는 황금 쿠키예요! 눌러서 쪼개 보세요' : '🥠 굴러 나온 쿠키를 눌러 쪼개 보세요';
    markCoach();
  }, reduceMotion() ? 60 : 1700);
  markCoach();
}
/** 쿠키가 갈라지면 지신이 1.5초쯤 표정을 바꾸고 한마디 → 그다음 오늘의 운세 */
const REACT_MS = 1500;
function crackCookie() {
  const st = $('#fc-stage'); if (!st || st.dataset.step !== 'ready') return;
  st.dataset.step = 'crack'; $('#fc-guide').textContent = ''; markCoach();
  sfx('crack'); if (st.classList.contains('gold')) setTimeout(() => jingle('gold'), 250);
  const showFortune = () => {
    const dk = state.fortune.dateKey; const first = !cookieOpened(load(COOKIE_KEY, {}), dk);
    save(COOKIE_KEY, cookieMark(load(COOKIE_KEY, {}), dk));
    state.cookieReplay = false;
    const card = $('#fc-card'); if (card) card.outerHTML = cookieCardHTML();
    initScratch();
    if (first) feedJisin('morning'); // 포춘 쿠키를 연 것 = 지신 아침밥
    $('#five-card')?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
  };
  setTimeout(() => {
    const rx = st.querySelector('.fc-react');
    if (rx) { rx.hidden = false; st.dataset.step = 'react'; }
    setTimeout(showFortune, REACT_MS);
  }, reduceMotion() ? 60 : 800);
}
document.addEventListener('click', (e) => {
  const stage = e.target.closest('#fc-stage');
  if (stage && stage.dataset.step === 'idle') turnMachine(); // 그림 어디를 눌러도 시작
  else if (stage && stage.dataset.step === 'ready') crackCookie();
  else if (e.target.closest('[data-fc-replay]')) {
    state.cookieReplay = true; const card = $('#fc-card'); if (card) card.outerHTML = cookieCardHTML();
    $('#fc-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// ---------- v0.59 나만의 매일 습관 2가지: 다음 날 체크 · 체크 하나 = 복떡 2개(첫날은 오늘 바로 2개) ----------
function habitsCardHTML() {
  const f = state.fortune; const st = load(DHABIT_KEY, {}); const set = habitsSet(st);
  const bal = loadTteok()?.balance || 0;
  let body;
  if (!set || state.dhEdit) {
    const list = st.list || ['', ''];
    body = `<p class="dh-lead">매일 하고 싶은 좋은 습관이나 행동 2가지를 직접 적거나 추천에서 골라 주세요. 다음 날 체크하면 하나에 ${TTEOK} ${HABIT_REWARD}개를 드려요.</p>
      ${[0, 1].map((i) => `<label class="dh-in">습관 ${i + 1}<input type="text" id="dh-in-${i}" maxlength="${HABIT_MAX}" value="${esc(list[i] || '')}" placeholder="${i ? '예: 감사한 일 한 줄 쓰기' : '예: 물 여덟 잔 마시기'}"></label>`).join('')}
      <p class="dh-rec-h">💡 내 사주에 맞춘 추천 <small>눌러서 넣기</small></p>
      <div class="chips dh-recs">${recommendHabits(state.saju, f.dateKey).map((r) => `<button type="button" class="chip" data-dh-rec="${esc(r)}">${esc(r)}</button>`).join('')}</div>
      <div class="actions"><button type="button" class="primary" data-dh-save>이 두 가지로 정하기</button>${set ? '<button type="button" class="ghost" data-dh-cancel>그대로 두기</button>' : ''}</div>`;
  } else {
    const target = checkTarget(st, f.dateKey); const first = target === f.dateKey; const row = checksOn(st, target);
    const d = dateOfKey(target);
    body = `<p class="dh-ask">${first ? `🎁 첫날 선물! 오늘은 바로 두 가지 모두 체크할 수 있어요.` : `어제(${d.month}월 ${d.day}일) 했나요? 체크 하나에 ${TTEOK} ${HABIT_REWARD}개`}</p>
      <div class="dh-rows">${st.list.map((h, i) => `<button type="button" class="dh-row ${row[i] ? 'on' : ''}" role="checkbox" aria-checked="${row[i]}" data-dh-check="${i}" ${row[i] ? 'disabled' : ''}><span class="dh-box">${row[i] ? '✓' : ''}</span><span class="dh-t">${esc(h)}</span><small>${row[i] ? `완료 · ${TTEOK}+${HABIT_REWARD}` : `${TTEOK} +${HABIT_REWARD}`}</small></button>`).join('')}</div>
      <p class="dh-week"><span>최근 7일</span>${recentChecks(st, f.dateKey).map((x) => `<i class="n${x.n}" title="${x.dateKey}">${x.n === 2 ? '✓' : x.n ? '·' : ''}</i>`).join('')}</p>
      <p class="dh-note">${first ? '내일부터는 아침에 「어제 했나요?」로 체크해요.' : '오늘 한 것은 내일 아침에 체크해요.'} <button type="button" class="linkish" data-dh-edit>습관 바꾸기</button></p>`;
  }
  const hint = !set ? '두 가지를 정해 보세요' : (() => { const tg = checkTarget(st, f.dateKey); const row = checksOn(st, tg); const left = st.list.filter((_, i) => !row[i]).length; return left ? `✔ 체크할 습관 ${left}개` : '오늘 체크 끝'; })();
  return `<details class="card dh-card mini-fold" id="dh-card" data-mini="habit"${state.miniOpen?.habit || state.dhEdit ? ' open' : ''}><summary><h3>✅ 나만의 매일 습관 2가지 <span class="tag">${TTEOK} ${bal}</span></h3><small class="mini-hint">${hint}</small></summary>${body}</details>`;
}
const redrawHabits = () => { const c = $('#dh-card'); if (c) c.outerHTML = habitsCardHTML(); };
document.addEventListener('click', (e) => {
  const rec = e.target.closest('[data-dh-rec]');
  if (rec) {
    const a = $('#dh-in-0'); const b = $('#dh-in-1'); if (!a || !b) return;
    const v = rec.dataset.dhRec; if (a.value.trim() === v || b.value.trim() === v) return;
    (!a.value.trim() ? a : !b.value.trim() ? b : b).value = v; markCoach(); return;
  }
  if (e.target.closest('[data-dh-save]')) {
    const list = [$('#dh-in-0')?.value || '', $('#dh-in-1')?.value || ''].map((x) => x.trim());
    if (!list[0] || !list[1]) { toast('습관 두 가지를 모두 적거나 골라 주세요'); return; }
    if (isCrisis(list.join(' '))) { showCare(); return; }
    save(DHABIT_KEY, setHabits(load(DHABIT_KEY, {}), list, state.fortune.dateKey)); state.dhEdit = false; redrawHabits(); toast('✅ 오늘부터 함께 지켜 볼게요'); return;
  }
  if (e.target.closest('[data-dh-edit]')) { state.dhEdit = true; redrawHabits(); return; }
  if (e.target.closest('[data-dh-cancel]')) { state.dhEdit = false; redrawHabits(); return; }
  const ck = e.target.closest('[data-dh-check]');
  if (ck) {
    const r = checkHabit(load(DHABIT_KEY, {}), state.fortune.dateKey, Number(ck.dataset.dhCheck));
    if (!r.gained) return;
    save(DHABIT_KEY, r.store);
    save(TTEOK_KEY, tteokGift(loadTteok(), '습관 체크', r.gained).store); sfx('coin');
    toast(`✓ 잘했어요! ${TTEOK} 복떡 +${r.gained}`);
    if (r.all) feedJisin('dinner', { quiet: true }); // 두 가지 모두 체크 = 지신 저녁밥
    redrawHabits();
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-empathy]'); if (!b) return;
  save(EMPATHY_KEY, setEmpathy(load(EMPATHY_KEY, {}), state.fortune.dateKey, b.dataset.empathy));
  const card = $('#five-card'); if (card) card.outerHTML = fiveCardHTML();
});

// ---------- v0.43 단순화: 접힌 줄 · 오늘의 기운 카드(매일 한 장 → 지신 기운·진화) ----------
/** 한 줄 제목으로 접힌 카드. 열림 상태는 다시 그려도 유지 */
function foldHTML(id, icon, title, sub, body) {
  const open = state.folds?.[`fold-${id}`];
  return `<details class="card fold" id="fold-${id}"${open ? ' open' : ''}><summary><span class="fd-ic">${icon}</span><span class="fd-t"><b>${title}</b><small>${sub}</small></span><span class="fd-arrow" aria-hidden="true">▾</span></summary><div class="fold-body">${body}</div></details>`;
}
document.addEventListener('toggle', (e) => {
  const d = e.target; if (!(d instanceof HTMLElement) || !d.matches?.('details.fold') || !d.id) return;
  (state.folds ||= {})[d.id] = d.open;
  if (d.classList.contains('hero-pane') && d.open) { state.heroPane = d.id.replace('fold-', ''); $$('[data-hero-pane]').forEach((x) => x.classList.toggle('on', x.dataset.heroPane === state.heroPane)); }
  if (d.open) setTimeout(initScratch, 30); // 접혀 있던 긁기 칸(산통 점괘 등)은 펼칠 때 준비
}, true);
/** 접힌 곳 안에 있는 대상도 펼친 뒤 보여 주기 */
function revealAndScroll(sel, block = 'start') {
  const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details')) { d.open = true; if (d.classList.contains('fold') && d.id) (state.folds ||= {})[d.id] = true; }
  el.scrollIntoView({ behavior: 'smooth', block });
}

const KI_RAR_COLOR = { common: '#9aa3b2', rare: '#5aa9e6', epic: '#a77be0', legend: '#e0a02c', myth: '#ec7fa0' };
const loadKi = () => load(KICARD_KEY, null);

// ---------- v0.52 지신 밥 주기: 오늘 운세(아침밥)·타로(간식)·습관 체크/기운 카드(저녁밥) → 누적 밥 점수로 진화 ----------
const FOOD_KEY = 'unmyeong2099.food';
function loadFood() {
  const raw = load(FOOD_KEY, null);
  if (raw?.seeded) return raw;
  const s = seedFood(raw, loadKi()?.total || 0); save(FOOD_KEY, s); return s; // 예전 사용자는 기운 카드 누적 일수 × 4점
}
const foodPoints = () => loadFood().points || 0;
/** 지금 진화 단계(예전에 이미 진화한 단계보다 내려가지 않음) */
const jisinStage = () => Math.max(loadGrowth().evolved, stageForPoints(foodPoints()));
let evoQueue = null;
function flushEvolution() {
  if (!evoQueue) return;
  if (document.querySelector('.evo-modal, .hj-reader')) { setTimeout(flushEvolution, 1200); return; }
  const { from, to } = evoQueue; evoQueue = null;
  showEvolution(characterInfo(state.saju, state.profile), from, to);
}
/** 그릇 하나 채우기 → 지신 반응 → 진화 확인 */
function feedJisin(key, { quiet = false } = {}) {
  if (!state.saju || !state.fortune) return;
  const before = foodPoints();
  const r = feed(loadFood(), state.fortune.dateKey, key);
  if (r.already) return;
  if (!quiet) sfx('grow');
  save(FOOD_KEY, r.store);
  checkSecondEvolution(before);
  const b = BOWLS.find((x) => x.key === key);
  if (!quiet) toast(`${b.icon} ${b.label} 냠냠 · 지신이 +${r.gained} 자랐어요${r.full ? ' · 🎉 오늘 세 그릇 완료!' : ''}`);
  state.heroLine = feedLine(key, r.bowls);
  const g = loadGrowth(); const to = stageForPoints(r.store.points);
  if (to > g.evolved) {
    save(GROWTH_KEY, { ...g, evolved: to });
    state.fortune = applyAbilities(computeFortune(state.saju, undefined, { gender: state.profile.gender }));
    evoQueue = { from: evoQueue?.from ?? g.evolved, to };
    setTimeout(flushEvolution, 900);
  }
  if ($('#jisin-grow')) $('#jisin-grow').outerHTML = jisinGrowHTML();
  if ($('#jg-bowls-home')) $('#jg-bowls-home').outerHTML = bowlsHTML(true);
  if ($('#duo-box')) $('#duo-box').outerHTML = secondJisinHTML();
}
/** 오늘 세 그릇 */
function bowlsHTML(compact = false) {
  const bw = todayBowls(loadFood(), state.fortune.dateKey); const n = bw.filter((b) => b.done).length;
  const GO = { morning: 'data-go-tab="today"', snack: 'data-go-tab="tarot"', dinner: 'data-ki-hero' };
  return `<div class="jg-bowls ${compact ? 'compact' : ''}" id="${compact ? 'jg-bowls-home' : 'jg-bowls'}">
    <p class="jg-bh">🍽️ 오늘 지신 밥 <b>${n}/3</b>${n === 3 ? ' · 배불러요!' : ''}${loadSecond() ? ' <small>· 두 지신이 함께 먹어요</small>' : ''}</p>
    <div class="jg-row">${bw.map((b) => `<button type="button" class="jg-bowl ${b.done ? 'done' : ''}" ${b.done ? 'disabled' : GO[b.key]} title="${b.how}"><span>${b.done ? b.icon : '🥣'}</span><b>${b.label}</b><small>${b.done ? '먹었어요' : b.how}</small></button>`).join('')}</div>
  </div>`;
}
/** 성장 막대 · 키 · 다음 진화 · 오늘 컨디션 */
function jisinGrowHTML() {
  const fd = loadFood(); const p = fd.points || 0; const stage = jisinStage(); const go = growthOf(p, stage);
  const female = state.profile.gender === 'female';
  const today = fd.days?.[state.fortune.dateKey]; const todayPts = today ? [0, 2, 3, 4][BOWLS.filter((b) => today[b.key]).length] : 0;
  const cond = conditionOf(fiveScores(state.fortune).total);
  const dc = decorCount(go.ratio);
  return `<section class="jisin-grow" id="jisin-grow">
    ${bowlsHTML()}
    <div class="jg-bar-h"><span>${go.next ? `✨ <b>${stageName(go.next, female)}</b>까지` : '✨ 최종 진화 완료'}</span><span>${go.next ? `밥 <b>${go.left}</b>점 · 세 그릇씩이면 약 <b>${daysLeft(go.left)}</b>일` : ''}</span></div>
    <div class="jg-bar"><i style="width:${Math.round(go.ratio * 100)}%"></i>${[1, 2, 3, 4].map((i) => `<em class="${i <= dc ? 'on' : ''}" style="left:${i * 20}%">${DECOR[i - 1].icon}</em>`).join('')}</div>
    <p class="jg-meta">📏 키 <b>${heightCm(p)}cm</b>${todayPts ? ` <span class="jg-up">오늘 +${Math.round(todayPts * 0.35 * 10) / 10}cm</span>` : ''} · 🎀 꾸밈 ${dc}/4${dc < 4 && go.next ? ` <small>(다음: ${DECOR[dc].label})</small>` : ''}</p>
    <p class="jg-cond">${zodiacFace(cond.mood, 'jg-face')} 오늘 컨디션 <b>${cond.label}</b> · ${cond.line}</p>
  </section>`;
}
/** 지신 무대 꾸밈(진화 사이 하루하루 붙는 것): 볼 터치 · 리본 · 오행 빛 1·2겹 */
function decorWrap(svg) {
  const go = growthOf(foodPoints(), jisinStage()); const dc = decorCount(go.ratio); const el = EL_COLORS[state.saju.yongsin];
  return `<div class="jg-decor d${dc}" style="--el:${el}">${svg}${dc >= 1 ? '<span class="jd jd1">🌸</span>' : ''}${dc >= 2 ? '<span class="jd jd2">🎀</span>' : ''}</div>`;
}
/** 지신을 누르면: 성장 단계 미리 보기(실제 모습) + 표정 해금 */
function openGrowthPreview() {
  const info = characterInfo(state.saju, state.profile); const female = state.profile.gender === 'female';
  const p = foodPoints(); const cur = jisinStage(); const { season } = heroOptions();
  const shows = [1, 2, 3, 4, 5, 8, 11, 14];
  const card = (st) => {
    const need = st === 1 ? 0 : STAGE_POINTS[st]; const done = st <= cur; const left = Math.max(0, need - p);
    return `<div class="gp-item ${st === cur ? 'now' : done ? 'done' : 'locked'}">
      <div class="gp-pic">${renderCharacterSVG({ ...info, stage: st }, { stage: st, width: 120, mood: st === cur ? 'smile' : 'calm', season: st === cur ? season : null, backdrop: true })}</div>
      <b>${st}단계 · ${stageName(st, female)}</b>
      <small>${st === cur ? '👈 지금 모습' : done ? '지나온 모습' : `밥 ${left}점 더 · 약 ${daysLeft(left)}일`}</small>
    </div>`;
  };
  const days = fedDays(loadFood()); const open = emotesUnlocked(days);
  const el = document.createElement('div'); el.className = 'evo-modal gp-modal';
  el.innerHTML = `<div class="evo-box gp-box">
    <h3>🐉 ${info.zodiac.name}띠 지신의 성장 단계</h3>
    <p class="muted" style="margin:0 0 10px">하루 세 그릇(오늘의 운세·타로·좋은 습관 또는 기운 카드)을 채우면 2주 만에 5단계 완성 모습이 돼요. 6단계부터는 승천 단계예요.</p>
    <div class="gp-grid">${shows.map(card).join('')}</div>
    <h4 style="margin:14px 0 6px">😊 표정 모으기 <small class="muted">밥 준 날 3일마다 하나 · ${open}/8</small></h4>
    <div class="gp-emo">${EMO_ORDER.map((m, i) => `<div class="${i < open ? 'on' : 'off'}">${zodiacFace(m, 'gp-face', info.zodiac.key)}<small>${i < open ? EMO_KO[m] : `${(i) * 3}일째`}</small></div>`).join('')}</div>
    <button type="button" class="primary" data-gp-close style="width:100%;margin-top:12px">닫기</button>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('[data-gp-close]')) el.remove(); });
}

// ---------- v0.53 두 번째 지신: 첫 지신 5단계 완성 뒤 다른 띠 하나 더(같은 세 그릇을 나눠 먹고 1.5배 빨리 자람) ----------
const JISIN2_KEY = 'unmyeong2099.jisin2';
const loadSecond = () => { const s = load(JISIN2_KEY, null); return s && Number.isInteger(s.branch) ? s : null; };
const secondInfo = (sec) => { const info = characterInfo(galSaju(sec.branch, sec.element), state.profile); return { ...info, stage: secondStage(sec, foodPoints()) }; };
const secondLabel = (sec) => (sec.name ? `${sec.name}의 ${ZODIAC[sec.branch].name}` : `${ZODIAC[sec.branch].name}띠 지신`);
/** 밥을 먹은 뒤: 두 번째 지신이 진화했으면 알림 */
function checkSecondEvolution(beforePoints) {
  const sec = loadSecond(); if (!sec) return;
  const from = stageForPoints(secondPoints(sec, beforePoints)); const to = secondStage(sec, foodPoints());
  if (to > from) setTimeout(() => showSecondEvolution(sec, from, to), 1100);
}
function showSecondEvolution(sec, from, to) {
  if (document.querySelector('.evo-modal, .hj-reader')) { setTimeout(() => showSecondEvolution(sec, from, to), 1200); return; }
  const info = secondInfo(sec); const nm = stageName(to, info.female);
  const box = document.createElement('div'); box.className = 'evo-modal'; jingle('evolve');
  box.innerHTML = `<div class="evo-box">
    <p class="muted" style="margin:0">두 번째 지신 진화</p>
    <div class="evo-stage"><div class="evo-before">${renderCharacterSVG({ ...info, stage: from }, { stage: from, width: 220, mood: 'wow', backdrop: true })}</div><div class="evo-after">${renderCharacterSVG({ ...info, stage: to }, { stage: to, width: 220, mood: 'excited', backdrop: true, animate: true })}</div><div class="evo-flash"></div></div>
    <h3>${esc(josa(secondLabel(sec), '이/가'))} <span style="color:var(--gold)">${esc(josa(nm, '으로/로'))}</span> 자랐어요!</h3>
    <p class="muted">큰 지신이 가르쳐 줘서 ${SECOND_RATE}배 빨리 크고 있어요.</p>
    <button type="button" class="primary" data-evo-close style="width:100%">좋아요</button>
  </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => {
    if (e.target !== box && !e.target.closest('[data-evo-close]')) return;
    box.remove();
    if (!$('[data-panel="hero"]').classList.contains('hidden')) renderHero(false);
  });
}
/** 지신 탭: 두 번째 지신 칸(잠김 · 데려오기 · 함께 크는 모습) */
function secondJisinHTML() {
  const stage = jisinStage(); const sec = loadSecond(); const female = state.profile.gender === 'female';
  if (!secondUnlocked(stage)) {
    const left = Math.max(0, STAGE_POINTS[SECOND_UNLOCK] - foodPoints());
    const recs = recommendSecond(zIdx(), state.saju.yongsin).slice(0, 3);
    return `<section class="duo-box locked" id="duo-box">
      <h4>🔒 두 번째 지신 <small>${SECOND_UNLOCK}단계(${stageName(SECOND_UNLOCK, female)})가 되면 열려요</small></h4>
      <p>지금 ${stage}단계 · 밥 <b>${left}</b>점 더(세 그릇씩이면 약 <b>${daysLeft(left)}</b>일). 그때 다른 띠 지신 하나를 더 데려와 함께 키울 수 있어요.</p>
      <div class="duo-peek">${recs.map((r) => `<span>${zodiacFace('smile', 'duo-peek-face', ZODIAC[r.branch].key)}<small>${ZODIAC[r.branch].name}</small></span>`).join('')}<em>추천 친구 미리 보기</em></div>
    </section>`;
  }
  if (!sec) {
    return `<section class="duo-box open" id="duo-box">
      <h4>🐣 두 번째 지신을 데려올 수 있어요!</h4>
      <p>가족·연인·친구의 띠로 골라도 좋고, 내 사주와 잘 맞는 띠를 골라도 좋아요. 따로 할 일은 없어요. 지금처럼 세 그릇을 채우면 둘이 나눠 먹고, 작은 지신은 ${SECOND_RATE}배 빨리 자라요.</p>
      <button type="button" class="primary" data-duo-pick style="width:100%">🐾 두 번째 지신 고르기</button>
    </section>`;
  }
  const info2 = secondInfo(sec); const p2 = secondPoints(sec, foodPoints()); const go2 = growthOf(p2, info2.stage);
  const main = characterInfo(state.saju, state.profile);
  const bowls = todayBowls(loadFood(), state.fortune.dateKey).filter((b) => b.done).length;
  const talk = pairDialogue(zIdx(), sec.branch, { stageA: stage, stageB: info2.stage, nameB: sec.name ? `${sec.name}의 ${ZODIAC[sec.branch].name}` : undefined });
  return `<section class="duo-box" id="duo-box">
    <h4>🐾 함께 크는 두 지신 <small>밥은 같이 먹어요</small></h4>
    <div class="duo-row">
      <figure>${renderCharacterSVG(main, { stage, width: 120, mood: 'smile', backdrop: true })}<figcaption><b>큰 지신</b><small>${main.zodiac.name} · ${stage}단계</small></figcaption></figure>
      <figure>${renderCharacterSVG(info2, { stage: info2.stage, width: 120, mood: bowls === 3 ? 'sleepy' : 'excited', backdrop: true })}<figcaption><b>${esc(secondLabel(sec))}</b><small>${stageName(info2.stage, info2.female)} · ${info2.stage}단계</small></figcaption></figure>
    </div>
    <p class="duo-scene">🎬 ${duoScene(state.fortune.dateKey, bowls)}</p>
    <div class="duo-talk" data-casual>${talk.lines.map((l) => `<p><b>${ZODIAC[l.speaker].name}</b> ${esc(l.text)}</p>`).join('')}</div>
    <div class="jg-bar-h"><span>${go2.next ? `작은 지신 ✨ <b>${stageName(go2.next, info2.female)}</b>까지` : '✨ 최종 진화 완료'}</span><span>${go2.next ? `세 그릇씩이면 약 <b>${Math.ceil(go2.left / (4 * SECOND_RATE))}</b>일` : ''}</span></div>
    <div class="jg-bar"><i style="width:${Math.round(go2.ratio * 100)}%"></i></div>
    <p class="muted duo-meta">📏 키 ${heightCm(p2)}cm · ${esc(sec.at)} 데려옴 · <button type="button" class="linkish" data-duo-pick>바꾸기</button></p>
  </section>`;
}
/** 두 번째 지신 고르기 창 */
function openSecondPicker() {
  const cur = loadSecond(); const recs = recommendSecond(zIdx(), state.saju.yongsin); const recSet = new Set(recs.map((r) => r.branch));
  const others = ZODIAC.map((_, b) => b).filter((b) => b !== zIdx() && !recSet.has(b));
  let pick = cur?.branch ?? recs[0]?.branch;
  const box = document.createElement('div'); box.className = 'evo-modal gp-modal';
  const btn = (b, extra = '') => `<button type="button" class="duo-opt ${b === pick ? 'on' : ''}" data-duo-b="${b}">${zodiacFace('smile', 'duo-face', ZODIAC[b].key)}<b>${ZODIAC[b].name}</b>${extra}</button>`;
  box.innerHTML = `<div class="evo-box gp-box">
    <h3>🐾 두 번째 지신 고르기</h3>
    <p class="muted" style="margin:0 0 10px">내 띠(${ZODIAC[zIdx()].name})는 이미 큰 지신이에요. 운세 점수와는 상관없는 재미 요소라 마음에 드는 띠를 골라도 돼요.</p>
    <h4 style="margin:6px 0">⭐ 내 사주 추천</h4>
    <div class="duo-grid">${recs.map((r) => btn(r.branch, `<em>${r.tags.join(' · ')}</em><small>${esc(r.why)}</small>`)).join('')}</div>
    <h4 style="margin:12px 0 6px">👨‍👩‍👧 가족·연인·친구의 띠</h4>
    <div class="duo-grid small">${others.map((b) => btn(b)).join('')}</div>
    <label class="duo-name">부르는 말(선택, ${NAME_MAX}자) <input type="text" maxlength="${NAME_MAX}" placeholder="예: 엄마, 지우" value="${esc(cur?.name || '')}" data-duo-name></label>
    ${cur ? '<p class="duo-warn">⚠️ 다른 띠로 바꾸면 작은 지신은 1단계부터 다시 자라요. (큰 지신은 그대로예요)</p>' : ''}
    <button type="button" class="primary" data-duo-ok style="width:100%;margin-top:10px">${cur ? '이대로 저장하기' : '데려오기'}</button>
    <button type="button" class="ghost" data-gp-close style="width:100%;margin-top:6px">닫기</button>
  </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('[data-gp-close]')) { box.remove(); return; }
    const o = e.target.closest('[data-duo-b]');
    if (o) { pick = Number(o.dataset.duoB); $$('.duo-opt', box).forEach((x) => x.classList.toggle('on', Number(x.dataset.duoB) === pick)); return; }
    if (!e.target.closest('[data-duo-ok]') || !Number.isInteger(pick)) return;
    const name = cleanName($('[data-duo-name]', box).value);
    const same = cur && cur.branch === pick;
    const next = same ? { ...cur, name } : adoptSecond({ branch: pick, name, dateKey: state.fortune.dateKey, totalPoints: foodPoints() });
    save(JISIN2_KEY, next); box.remove();
    if (same) toast('부르는 말을 바꿨어요');
    else { toast(`🐣 ${josa(secondLabel(next), '이/가')} 왔어요! 오늘부터 함께 밥을 먹어요`); state.heroLine = pairLine(zIdx(), pick, { stage: jisinStage() }).text; }
    renderHero(false);
    setTimeout(() => revealAndScroll('#duo-box', 'center'), 100);
  });
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-duo-pick]')) openSecondPicker(); });

/** 지신 기운 게이지: 오행 다섯 칸(오행 충전과 같은 값). 부족한 칸은 ★ */
function kiGaugeHTML(hl = -1) {
  const { fills } = luckNow(); const s = state.saju; const need = new Set([s.yongsin, s.weakest]);
  return `<div class="ki-gauge" role="img" aria-label="지신 기운 게이지 ${fills.map((f, e) => `${ELEMENT_KO[e]} ${Math.round(f * 100)}%`).join(', ')}">${fills.map((f, e) => `<div class="kg ${e === hl ? 'hl' : ''}"><span>${need.has(e) ? '★' : ''}${ELEMENT_HANJA[e]}</span><i><b style="height:${Math.max(4, Math.round(f * 100))}%;background:${EL_COLORS[e]}"></b></i><small>${Math.round(f * 100)}%</small></div>`).join('')}</div>`;
}

function kiProgressHTML(st) {
  const total = st?.total || 0; const streak = st?.streak?.count || 0;
  const stage = jisinStage(); const go = growthOf(foodPoints(), stage); const female = state.profile.gender === 'female';
  const nx = go.next ? { stage: go.next, left: go.left } : null;
  const dots = Array.from({ length: 7 }, (_, i) => `<i class="${i < (streak % 7 || (streak ? 7 : 0)) ? 'on' : ''}"></i>`).join('');
  return `<div class="ki-prog">
    <span>🔥 연속 <b>${streak}</b>일</span><span>📅 누적 <b>${total}</b>일</span>
    <span>${nx ? `✨ <b>${stageName(nx.stage, female)}</b>까지 밥 <b>${nx.left}</b>점` : '✨ 최종 진화 완료'}</span>
  </div>
  <p class="ki-week"><span class="ki-dots">${dots}</span><small>7일 연속이면 부적 1장 · 3일 연속부터 카드 등급 한 단계 위</small></p>`;
}

function kiCardHTML({ inHero = false } = {}) {
  const s = state.saju; const st = loadKi(); const c = todayKiCard(st, state.fortune.dateKey);
  if (!c) {
    return `<article class="card ki-card" id="ki-card">
      <h3>🎴 오늘의 기운 카드 <small>하루 한 장</small></h3>
      <button type="button" class="ki-back" data-ki-draw aria-label="오늘의 기운 카드 뽑기"><span class="ki-star">✦</span><b>눌러서 한 장 뽑기</b><small>지신이 오늘 필요한 기운을 골라 왔어요</small></button>
      <p class="ki-hint">부족한 <b>${ELEMENT_HANJA[s.yongsin]}(${ELEMENT_KO[s.yongsin]})</b> 기운이 나올 확률이 높아요 (부족한 기운 약 ${Math.round(LACK_RATE * 100)}% · 다른 기운 약 ${100 - Math.round(LACK_RATE * 100)}%). 뽑은 기운은 지신에게 바로 쌓여요.</p>
      ${inHero ? '' : `${kiProgressHTML(st)}${bowlsHTML(true)}`}
    </article>`;
  }
  const x = kiCardText(c, s); const Z = ZODIAC[c.zodiac];
  return `<article class="card ki-card drawn" id="ki-card">
    <h3>🎴 오늘의 기운 카드 <small>내일 또 한 장</small></h3>
    <div class="ki-row">
      <div class="ki-face ${state.kiFlip ? 'flip' : ''}" style="--el:${EL_COLORS[c.element]}">
        <em class="ki-rar" style="background:${KI_RAR_COLOR[c.rarity]}">${rarityLabel(c.rarity)}</em>
        ${zodiacFace('smile', 'ki-img', Z.key)}
        <b>${esc(x.name)}</b><small>${Z.hanja} · ${ELEMENT_HANJA[c.element]} · ${esc(x.keyword)}</small>
      </div>
      <div class="ki-text">
        <p class="ki-act">☂️ 오늘 할 한 가지<br><b>${esc(x.action)}</b></p>
      </div>
    </div>
    <p class="ki-story">${esc(kiStory(c, s, state.profile.name))}</p>
    <p class="ki-quote" data-casual>💬 ${esc(Z.name)} 지신의 한마디 ${esc(kiQuote(c))}</p>
    ${inHero ? '' : `<h4 class="ki-gh">🐉 지신 기운 게이지 <small>★ 부족한 기운 · 채울수록 개운이 올라요</small></h4>
    ${kiGaugeHTML(c.element)}
    ${kiProgressHTML(st)}
    ${bowlsHTML(true)}
    <button type="button" class="ghost ki-go" data-go-tab="hero">🐉 지신 보러 가기</button>`}
  </article>`;
}

/** 오늘의 기운 카드 뽑기 → 오행 충전 · 성장 점수 · (7일 연속) 부적 · (누적 일수) 진화 */
function drawKi() {
  const r = drawKiCard(loadKi(), state.saju, cardPerson(), state.fortune.dateKey);
  if (!r.isNew) return;
  save(KICARD_KEY, r.store);
  const c = r.card; const notes = [];
  const lost = r.store.streak.lost;
  // 오행 충전(지신 기운) — 알림은 아래에서 한 번에
  const res = addCharge(loadLuck(), state.saju, { element: c.element, amount: CHARGE_BY_RARITY[c.rarity], source: 'kicard', dateKey: state.fortune.dateKey });
  if (res.added) { save(LUCK_KEY, res.luck); notes.push(`${ELEMENT_HANJA[c.element]} ${ELEMENT_KO[c.element]} 기운 +${res.added}`); }
  save(GROWTH_KEY, addExp(loadGrowth(), 5 + CARD_RARITY.findIndex((x) => x.key === c.rarity) * 3).growth);
  if (c.charm) {
    const cc = CONCERNS.find((x) => x.key === state.profile.concern) || CONCERNS[2];
    const t = createTalisman(state.saju, state.fortune, { type: cc.talisman, theme: 'classic', element: c.element, rarity: 'epic' });
    const list = load(COLLECTION_KEY, []); list.unshift(recordOf(t)); save(COLLECTION_KEY, trimCollection(list, 60));
    notes.push(`🎁 ${c.streak}일 연속! ${t.rarity.label} ${t.type.label}부 도착`);
  }
  if (lost > 1) notes.push(`쉬어 간 날이 있었지만 누적 ${r.store.total}일은 그대로예요`);
  state.kiFlip = true;
  feedJisin('dinner', { quiet: true });
  renderToday();
  if (!$('[data-panel="hero"]').classList.contains('hidden')) renderHero(false);
  setTimeout(() => { state.kiFlip = false; }, 1200);
  toast(`🎴 ${rarityLabel(c.rarity)} 카드 · ${notes.join(' · ')} · 🍲 저녁밥 냠냠`);
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-ki-draw]')) drawKi();
  if (e.target.closest('[data-ki-hero]')) { selectTab('hero'); setTimeout(() => revealAndScroll('#ki-card', 'center'), 150); }
});

/** ② 좋은 습관 하나(수호신의 쪽지) */
function habitCardHTML() {
  return `<article class="card habit-card" id="habit-card"><h3>☂️ 오늘의 좋은 습관 하나</h3>${noteHTML(myZodiac().key === 'rooster')}</article>`;
}

/** ③ 오늘 할 일 3가지 + 복떡 */
function todoTteokHTML() {
  const st = loadTteok(); const tasks = todayTasks(st, state.fortune.dateKey); const n = tasks.filter((t) => t.done).length;
  const GO = { habit: ['data-go-habit', '하러 가기'], tarot: ['data-go-tarot', '타로 보기'], care: ['data-go-care', '지신에게'] };
  return `<article class="card todo3" id="todo3">
    <div class="todo3-head"><h3>✅ 오늘 할 일 <small>${n}/3</small></h3><button type="button" class="tteok-chip" data-tteok-shop>${TTEOK} <b>${st?.balance || 0}</b></button></div>
    <ol class="todo3-list">${tasks.map((t) => `<li class="${t.done ? 'done' : ''}"><span class="t3-ic">${t.done ? '✔' : t.icon}</span><span class="t3-l">${t.label}<small>${TTEOK} +${t.reward}</small></span>${t.done ? '<em>완료</em>' : `<button type="button" class="ghost" ${GO[t.key][0]}>${GO[t.key][1]}</button>`}</li>`).join('')}</ol>
    <div class="todo3-bar"><i style="width:${(n / 3) * 100}%"></i></div>
    ${!SHOW_SEASON_ITEMS ? '' : `<p class="todo3-pieces">🎀 꾸미기 조각 <b>${Math.min(st?.pieces || 0, PIECES_PER_ITEM)}/${PIECES_PER_ITEM}</b> <span class="pc-dots">${Array.from({ length: PIECES_PER_ITEM }, (_, i) => `<i class="${i < (st?.pieces || 0) ? 'on' : ''}"></i>`).join('')}</span><small>할 일 하나에 1개 · 다 모으면 계절 소품(${esc(nextSeasonItemName())})</small></p>`}
    <p class="todo3-foot">${n === 3 ? '🎉 오늘은 2027년 운세와 내 사주가 무료로 열렸어요!' : `세 가지를 다 하면 오늘은 <b>2027년 운세</b>와 <b>내 사주</b>가 무료로 열려요 (보너스 ${TTEOK}+${ALL_BONUS}).`}</p>
  </article>`;
}

/** 다음에 받을 계절 소품 이름 */
function nextSeasonItemName() {
  const today = dateToJdn(state.fortune.date.year, state.fortune.date.month, state.fortune.date.day); const y = state.fortune.date.year;
  const ownedKeys = new Set(ownedItems(loadSeason()).map((it) => it.key));
  const n = [...seasonsAround(y), ...seasonsAround(y + 1)].filter((x) => x.endJdn >= today && !ownedKeys.has(x.key)).sort((a, b) => a.startJdn - b.startJdn)[0];
  return n ? n.item : '모두 모았어요';
}

/** 잠긴 두루마리 */
function scrollLockHTML(what, bd) {
  const sc = SCROLLS[what]; const st = loadTteok(); const bal = st?.balance || 0; const n = doneCount(st, state.fortune.dateKey);
  const tease = what === 'next' && bd ? `<p class="sl-tease">살짝 보기: 「${esc(bd.b.title)}」의 해</p>` : what === 'saju' ? `<p class="sl-tease">살짝 보기: 일간 ${STEMS[state.saju.dayMaster]}(${STEMS_KO[state.saju.dayMaster]}) · ${esc(analyzeGyeok(state.saju).name || '')}</p>` : '';
  return `<article class="card scroll-lock" id="lock-${what}">
    <div class="sl-art">${zodiacFace('sleepy', 'z-face')}<span class="sl-scroll">${sc.icon}</span></div>
    <h3>${sc.icon} ${sc.label} <span class="tag">🔒 두루마리</span></h3>
    <p class="sl-desc">${sc.desc}</p>
    ${tease}
    <div class="sl-ways">
      <button type="button" class="ghost" data-go-todo>✅ 오늘 할 일 하고 무료로 열기 <small>${n}/3</small></button>
      <button type="button" class="primary" data-scroll-buy="${what}">${TTEOK} 복떡 ${sc.cost}개로 계속 열기</button>
    </div>
    <small class="sl-bal">가진 복떡 ${bal}개 · <a href="#" data-tteok-shop>지신 상점</a></small>
  </article>`;
}
function scrollBadgeHTML(what) {
  const how = scrollOpenNow(what);
  return how === 'today' ? `<p class="scroll-badge">🎉 오늘 할 일을 다 해서 <b>${SCROLLS[what].label}</b>가 오늘 무료로 열렸어요 · <a href="#" data-scroll-buy="${what}">${TTEOK}${SCROLLS[what].cost}로 계속 열기</a></p>` : '';
}
function sajuOpenHTML() {
  const s = state.saju;
  return `${scrollBadgeHTML('saju')}<article class="card scroll-open"><h3>🀄 내 사주 풀이 <span class="tag">열림</span></h3>
    <p>일간 ${STEMS[s.dayMaster]}(${STEMS_KO[s.dayMaster]}) · ${esc(s.strengthLevel || s.strength)} · 필요한 기운 ${ELEMENT_KO[s.yongsin]}. 타고난 기질·그릇·일주까지 자세히 볼 수 있어요.</p>
    <button type="button" class="primary" data-open-scroll="saju" style="width:100%">🀄 내 사주 풀이 보기 →</button></article>`;
}

/** 지신 떡방앗간 */
/** 지신 상점(v0.49): 가게를 한 곳으로 — 풀이 단품 · 올인원 · 떡방앗간(복떡) · 계절 꾸미기 세트 · 무료로 모으기 */
function openTteokShop(need = 0) {
  document.querySelectorAll('.tteok-modal').forEach((x) => x.remove());
  const st = loadTteok(); const bal = st?.balance || 0;
  const box = document.createElement('div'); box.className = 'evo-modal tteok-modal';
  box.innerHTML = `<div class="evo-box tteok-shop">
    <div class="ts-art">${zodiacFace('love', 'z-face big')}</div>
    <h3>${TTEOK} 복떡 모으는 법 <small class="ts-bal">가진 복떡 <b>${bal}</b>개</small></h3>
    ${need > 0 ? `<p class="eq-pair">복떡 ${need}개가 더 필요해요</p>` : ''}
    <h4>🎁 모으기 (모두 무료)</h4>
    <ul class="ts-free"><li>✅ 나만의 습관 체크 하나 +2 <small>(첫날은 바로 2개 = +4)</small></li><li>👗 지신 코디 별 ★3 +1 · ★4 +2 · ★5 +3 <small>(부위마다 하루 한 번)</small></li></ul>
    <h4>🍡 쓰기</h4>
    <ul class="ts-free"><li>🃏 타로 한 장 ${TAROT_COST.one}개 · 세 장 ${TAROT_COST.three}개</li><li>💞 새 친구 궁합 ${COMPAT_COST}개 <small>(같은 친구는 다시 무료)</small></li>${IN_APP ? '' : `<li>🌠 소원 부적 ${CHARM_TTEOK}개 · 🏮 100일 등불 ${LANTERN_TTEOK}개 <small>(🔥 걱정 태우기는 늘 무료)</small></li>`}</ul>
    ${(st?.log || []).length ? `<h4>최근 기록</h4><ul class="ts-free">${st.log.slice(0, 6).map((l) => `<li>${esc(l.text)} <b>${l.n > 0 ? '+' : ''}${l.n}</b></li>`).join('')}</ul>` : ''}
    <div class="yday-btns"><button type="button" class="primary" data-go-habits>✅ 습관 체크하러 가기</button><button type="button" class="ghost" data-close-shop>닫기</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-close-shop]')) box.remove(); });
}
/** 오늘 화면의 습관 카드로 */
function goHabits() {
  document.querySelectorAll('.tteok-modal').forEach((x) => x.remove());
  selectTab('today'); setTimeout(() => revealAndScroll('#dh-card', 'center'), 200);
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-go-habits]')) { e.preventDefault(); goHabits(); } });

function buyScroll(what) {
  const r = tteokSpend(loadTteok(), what);
  if (r.already) { openScroll(what); return; }
  if (!r.ok) { openTteokShop(r.need); return; }
  save(TTEOK_KEY, r.store);
  document.querySelectorAll('.tteok-modal').forEach((x) => x.remove());
  renderToday(); renderSaju();
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box scroll-pop">${zodiacFace('thanks', 'z-face big')}<h3>냠냠, 고마워요!</h3>
    <p>지신이 복떡 ${SCROLLS[what].cost}개를 맛있게 먹고 <b>${SCROLLS[what].label}</b> 두루마리를 활짝 펼쳤어요. 이제 언제든 볼 수 있어요.</p>
    <button type="button" class="primary" data-open-scroll="${what}" style="width:100%">${SCROLLS[what].icon} 지금 보기</button></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box) box.remove(); });
}
function openScroll(what) {
  document.querySelectorAll('.evo-modal').forEach((x) => x.remove());
  if (what === 'saju') { renderSaju(); selectTab('saju'); return; }
  selectTab('today'); setTimeout(() => revealAndScroll('#booklet'), 150);
}

document.addEventListener('click', (e) => {
  const shop = e.target.closest('[data-tteok-shop]'); if (shop) { e.preventDefault(); openTteokShop(); return; }
  const pk = e.target.closest('[data-pack]');
  if (pk) { const r = tteokBuy(loadTteok(), pk.dataset.pack); save(TTEOK_KEY, r.store); toast(`${TTEOK} 복떡 +${r.gained}! 지신이 신났어요`); openTteokShop(); renderToday(); return; }
  const sb = e.target.closest('[data-scroll-buy]'); if (sb) { e.preventDefault(); buyScroll(sb.dataset.scrollBuy); return; }
  const os = e.target.closest('[data-open-scroll]'); if (os) { openScroll(os.dataset.openScroll); return; }
  if (e.target.closest('[data-go-todo]')) { selectTab('hero'); setTimeout(() => revealAndScroll('#ki-card', 'center'), 150); return; }
  if (e.target.closest('[data-go-habit]')) { selectTab('today'); setTimeout(() => revealAndScroll('#habit-card'), 150); return; }
  if (e.target.closest('[data-go-tarot]')) { selectTab('tarot'); return; }
  if (e.target.closest('[data-go-care]')) { selectTab('hero'); toast('🐉 지신을 쓰다듬거나 부적을 달아 주세요'); }
});

// ---------- 12지신 타로 ----------
const TAROT_SEEN_KEY = 'unmyeong2099.tarotday'; // v0.47.1 오늘 펼친 카드(다시 나온 카드 문장)
const TAROT_NEED = (sp) => TAROT_SPREADS[sp].positions.length;
function tarotState() { if (!state.tarot) state.tarot = { step: 'topic' }; return state.tarot; }
/** 카드 앞면: 지신 카드 = 지신 표정 그림, 메이저 아르카나 = 로마 숫자·상징·이름 + 내 지신이 작게 곁에 */
const tarotFace = (key, mood, reversed) => {
  const c = cardOf(key);
  const art = c.kind === 'major' ? tarotImage(c.key) : null;
  if (art) return `<div class="tc-face major art ${reversed ? 'rev' : ''}"><img class="tc-art" src="${art}" alt="${c.name} 카드" loading="lazy"><span class="tc-label"><small>${ROMAN[c.num]}</small> ${c.name}</span></div>`;
  if (c.kind === 'major') return `<div class="tc-face major ${reversed ? 'rev' : ''}"><div class="tc-in"><small class="tc-num">${ROMAN[c.num]}</small><span class="tc-sym">${c.icon}</span><b class="tc-name">${c.name}</b></div>${zodiacFace('smile', 'tc-buddy')}</div>`;
  return `<div class="tc-face ${reversed ? 'rev' : ''}">${zodiacFace(mood, 'tc-img', key)}</div>`;
};

function renderTarot() {
  const panel = $('[data-panel="tarot"]'); if (!panel || !state.saju) return;
  const T = tarotState(); const tp = TAROT_TOPICS.find((x) => x.key === T.topic);
  let body = '';
  const tbal = loadTteok()?.balance || 0;
  const tmin = Math.min(TAROT_COST.one, TAROT_COST.three);
  if (tbal < tmin && T.step !== 'result') {
    body = `<div class="tr-lock"><p class="tr-lock-h">🔒 타로는 ${TTEOK} 복떡 ${tmin}개부터 볼 수 있어요</p>
      <p>지금 가진 복떡 <b>${tbal}</b>개 · ${tmin - tbal}개 더 모으면 열려요.</p>
      <p class="muted">복떡은 오늘 화면의 「나만의 매일 습관」을 체크하면(하나에 2개) 모을 수 있어요. 지신 코디에서 별 3개 이상이어도 받아요.</p>
      <button type="button" class="primary" data-go-habits>✅ 습관 체크하러 가기</button></div>`;
  } else if (T.step === 'topic') {
    body = `<p class="tr-guide">무엇이 궁금하세요?</p><div class="tr-topics six">${TAROT_TOPICS.map((x) => `<button type="button" class="tr-topic" data-tarot-topic="${x.key}"><span>${x.icon}</span><b>${x.short || x.label}</b><small>${x.ask}</small></button>`).join('')}</div>`;
  } else if (T.step === 'spread') {
    body = `<p class="tr-guide">${tp.icon} ${tp.label} · 몇 장을 뽑을까요?</p>
      ${(TAROT_SITU[T.topic] || []).length ? `<div class="tr-situ"><p class="muted">지금 내 상황은? <small>(고르면 내 상황에 맞춰 한 번 더 풀어 드려요 · 안 골라도 돼요)</small></p><div class="chips">${TAROT_SITU[T.topic].map((x) => `<button type="button" class="chip" data-tarot-situ="${x.key}" aria-pressed="${T.situ === x.key}">${x.label}</button>`).join('')}</div></div>` : ''}
      <div class="tr-topics two">${Object.entries(TAROT_SPREADS).map(([k, sp]) => { const pr = tarotPrice(loadTteok(), state.fortune.dateKey, k); const short = Math.max(0, pr.cost - tbal); return `<button type="button" class="tr-topic${short ? ' short' : ''}" data-tarot-spread="${k}"><span>${k === 'one' ? '🂠' : '🂠🂠🂠'}</span><b>${sp.label}</b><small>${sp.desc}</small><em class="tr-price">${TTEOK} ${pr.cost}개${short ? ` · ${short}개 모자라요` : ''}</em></button>`; }).join('')}</div>
      ${tarotPriceNoteHTML()}
      <button type="button" class="ghost tr-back" data-tarot-reset>← 질문 다시 고르기</button>`;
  } else if (T.step === 'pick') {
    const need = TAROT_NEED(T.spread);
    body = `<p class="tr-guide">${tp.icon} 「${tp.ask}」<br>마음속으로 질문을 떠올리며 카드 <b>${need}장</b>을 골라 주세요 <small>(${T.picks.length}/${need})</small></p>
      <div class="tr-deck">${T.deck.map((c, i) => { const n = T.picks.indexOf(i); return `<button type="button" class="tc-back ${n >= 0 ? 'on' : ''}" data-tarot-pick="${i}" aria-label="카드 ${i + 1}${n >= 0 ? ` 선택 ${n + 1}` : ''}">${n >= 0 ? `<b>${n + 1}</b>` : '<span>✦</span>'}</button>`; }).join('')}</div>
      ${T.picks.length === need ? (() => { const pr = tarotPrice(loadTteok(), state.fortune.dateKey, T.spread); return `<button type="button" class="primary tr-reveal" data-tarot-reveal>🔮 카드 펼치기 <small>(${TTEOK} ${pr.cost}개)</small></button>`; })() : ''}
      ${T.short ? `<div class="tr-short"><p>${TTEOK} 복떡이 ${T.short.need}개 모자라 세 장은 펼칠 수 없어요. 가진 복떡 ${tbal}개${tbal >= TAROT_COST.one ? ' · 한 장은 바로 볼 수 있어요' : ''}.</p>
        <div class="yday-btns">${tbal >= TAROT_COST.one ? `<button type="button" class="primary" data-tarot-to-one>🂠 한 장으로 바꿔 보기 <small>(${TTEOK} ${TAROT_COST.one}개)</small></button>` : ''}<button type="button" class="ghost" data-go-habits>✅ 습관 체크로 모으기</button></div></div>` : ''}
      <div class="tr-nav"><button type="button" class="ghost tr-back" data-tarot-step="spread">← 장수 다시 고르기</button><button type="button" class="ghost tr-back" data-tarot-shuffle>🔀 다시 섞기</button></div>`;
  } else if (T.step === 'result') {
    // v0.47 이야기 풀이: 카드의 대답(한 줄 결론) → 카드마다 그림 속 이야기·뜻·주제로 읽기·내 상황으로 읽기 → 세 장 이야기 → 오늘 할 한 가지
    const r = T.result; const one = r.cards.length === 1; const w = r.whole; // v0.79 포춘 쿠키처럼: 쉽게 말하면 한 문단 + 조심할 점 + 카드 설명(접힘, 초등학생도 알게)
    const cardName = (c) => `${c.card.kind === 'major' ? `${ROMAN[c.card.num]}. ` : ''}${c.card.name} · ${c.card.title}`;
    body = `<p class="tr-guide">${r.topic.icon} 「${r.topic.ask}」${r.situ ? `<br><small>내 상황: ${r.situ.label}</small>` : ''}</p>
      <div class="tr-cards n${r.cards.length}">${r.cards.map((c) => `<div class="tr-card"><small class="tr-pos">${c.pos}</small>${tarotFace(c.card.key, c.reversed ? 'sleepy' : (c.card.mood || 'smile'), c.reversed)}<b>${cardName(c)}</b><small class="tr-kw">${c.keyword}</small></div>`).join('')}</div>
      <div class="ts-why tr-plain tr-saga">${tarotSaga(r).map((x) => `<p>${esc(x)}</p>`).join('')}</div>
      ${(r.repeats || []).map((x) => `<p class="tr-repeat">${esc(x.line)}</p>`).join('')}
      <p class="muted tr-fold-guide">🃏 카드 설명이 궁금하면 눌러서 열어 보세요</p>
      ${r.cards.map((c) => { const rp = (r.repeats || []).find((x) => x.key === c.card.key); const k = KID[c.card.key] || ['', '']; return `<details class="tr-read">
        <summary>${one ? '' : `<small class="tr-pos tr-pos-line">${c.pos}</small>`}<span class="tr-read-h">${cardName(c)}${c.reversed ? ' <span class="tr-rev">누운 카드</span>' : ''}${rp ? ` <span class="tr-again-badge">✨ 오늘 ${rp.count}번째</span>` : ''}</span></summary>
        <p class="tr-kid">${esc(k[0])}${c.reversed ? ` ${esc(KID_REV)}` : ''}</p>
        <p class="tr-kid-when">📌 ${esc(k[1])}</p>
        <p class="tr-kid-q"><b>${r.topic.icon} 이번 질문에서는</b> ${esc(c.reading)}${c.situLine ? ` ${esc(c.situLine)}` : ''}</p>
      </details>`; }).join('')}
      <div class="yday-btns"><button type="button" class="primary" data-tarot-again>🔀 같은 질문 다시 뽑기 <small>(${(() => { const pr = tarotPrice(loadTteok(), state.fortune.dateKey, T.spread); return `${TTEOK} ${pr.cost}개`; })()})</small></button><button type="button" class="ghost" data-tarot-reset>다른 질문 보기</button></div>
      ${charmNudgeHTML('tarot', r.topic.key)}
      ${tarotPriceNoteHTML()}
      <p class="muted tr-foot">타로는 마음을 비춰 보는 재미예요. 중요한 결정은 충분히 생각하고 정해 주세요.${r.topic.key === 'health' ? ' 몸이 불편하거나 증상이 계속되면 카드보다 병원 진료가 먼저예요.' : ''} 결과는 기록함에 저장했어요.</p>`;
  }
  panel.innerHTML = `<article class="card tarot-card">
    <div class="tr-head">${zodiacFace('wow', 'z-face')}<div><h2>🃏 12지신 타로</h2><p class="muted">12지신 카드 12장과 메이저 아르카나 22장, 모두 34장 중에서 마음 가는 카드를 직접 골라 보세요.</p></div></div>
    ${tarotStepsHTML(T, tbal < tmin)}
    ${body}
  </article>`;
}
/** 타로 진행 순서: 지금 어디쯤인지 · 지난 단계는 눌러서 돌아가기 */
function tarotStepsHTML(T, locked) {
  if (locked && T.step !== 'result') return '';
  const steps = [['topic', '① 질문'], ['spread', '② 장수'], ['pick', '③ 카드 고르기'], ['result', '④ 풀이']];
  const at = steps.findIndex(([k]) => k === T.step);
  return `<ol class="tr-steps">${steps.map(([k, label], i) => i < at && T.step !== 'result'
    ? `<li class="ok"><button type="button" data-tarot-step="${k}">${label}</button></li>`
    : `<li class="${i < at ? 'ok' : i === at ? 'now' : ''}">${label}</li>`).join('')}</ol>`;
}

/** 타로 이용 안내: 하루 1회 무료, 그다음은 복떡(가진 복떡 표시) */
function tarotPriceNoteHTML() {
  const st = loadTteok();
  return `<p class="muted tr-price-note">🃏 타로는 ${TTEOK} 복떡으로 봐요: 한 장 ${TAROT_COST.one}개 · 세 장 ${TAROT_COST.three}개 · 가진 복떡 ${st?.balance || 0}개 · <a href="#" data-tteok-shop>복떡 모으는 법</a></p>`;
}

function tarotNewDeck(T) { T.deck = shuffleDeck(); T.picks = []; T.step = 'pick'; T.short = null; }
/** 앞 단계로 돌아가기(고른 질문은 그대로) */
function tarotStepBack(T, to) {
  T.short = null;
  if (to === 'topic' || !T.topic) { state.tarot = { step: 'topic' }; return; }
  T.step = to;
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tarot-topic],[data-tarot-situ],[data-tarot-spread],[data-tarot-pick],[data-tarot-reveal],[data-tarot-reset],[data-tarot-again],[data-tarot-shuffle],[data-tarot-step],[data-tarot-to-one]');
  if (!el) return; const T = tarotState();
  if (el.dataset.tarotStep) { tarotStepBack(T, el.dataset.tarotStep); }
  else if (el.hasAttribute('data-tarot-to-one')) { T.spread = 'one'; T.picks = T.picks.slice(0, 1); T.short = null; }
  else if (el.dataset.tarotTopic) { T.topic = el.dataset.tarotTopic; T.situ = null; T.step = 'spread'; }
  else if (el.dataset.tarotSitu) { T.situ = T.situ === el.dataset.tarotSitu ? null : el.dataset.tarotSitu; }
  else if (el.dataset.tarotSpread) {
    const pr = tarotPrice(loadTteok(), state.fortune.dateKey, el.dataset.tarotSpread); const bal = loadTteok()?.balance || 0;
    if (!pr.free && bal < pr.cost) { toast(`${TTEOK} 복떡이 ${pr.cost - bal}개 모자라요${bal >= TAROT_COST.one ? ' · 한 장으로 먼저 보세요' : ' · 습관을 체크해 모아 보세요'}`); return; }
    T.spread = el.dataset.tarotSpread; tarotNewDeck(T);
  }
  else if (el.dataset.tarotPick !== undefined) {
    const i = Number(el.dataset.tarotPick); const at = T.picks.indexOf(i);
    if (at >= 0) T.picks.splice(at, 1); else if (T.picks.length < TAROT_NEED(T.spread)) T.picks.push(i);
  } else if (el.hasAttribute('data-tarot-reveal')) {
    const u = useTarot(loadTteok(), state.fortune.dateKey, T.spread);
    if (!u.ok) { T.short = { need: u.need }; renderTarot(); $('.tr-short')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    T.short = null;
    save(TTEOK_KEY, u.store); sfx('flip');
    toast(`${TTEOK} 복떡 ${u.cost}개를 지신에게 줬어요. 카드를 펼칠게요`);
    T.result = readTarot({ topic: T.topic, spread: T.spread, situ: T.situ, picks: T.picks.map((i) => T.deck[i]), name: state.profile.name });
    T.step = 'result';
    const dk = state.fortune.dateKey; const r = T.result;
    { const m = markSeen(load(TAROT_SEEN_KEY, null), dk, r.topic.key, r.cards.map((c) => c.card.key)); save(TAROT_SEEN_KEY, m.store); r.repeats = m.repeats.map((x) => ({ ...x, line: repeatLine(x, r.topic.key) })); }
    save(RECORDS_KEY, addItem(loadRecords(), { kind: 'tarot', dateKey: dk, key: `${r.topic.key}-${Date.now() % 100000}`, title: `12지신 타로 · ${r.topic.label}`, summary: r.cards.map((c) => `${c.card.name}${c.reversed ? '(쉬어 가기)' : ''}`).join(' · '), lines: [`쉽게 말하면, ${plainTarot(r)}`, `조심할 점: ${r.whole.bad}.`, ...r.repeats.map((x) => x.line), ...r.cards.map((c) => `${c.pos} · ${c.card.name}: ${c.reading}${c.situLine ? ` ${c.situLine}` : ''}`)] }).rec);
    renderTarot(); window.scrollTo({ top: 0, behavior: 'smooth' });
    tteokTask('tarot'); feedJisin('snack');
    return;
  } else if (el.hasAttribute('data-tarot-again') || el.hasAttribute('data-tarot-shuffle')) tarotNewDeck(T);
  else if (el.hasAttribute('data-tarot-reset')) { state.tarot = { step: 'topic' }; }
  renderTarot();
});

function renderToday() {
  logToday();
  logVisitNow();
  recordKaiun();
  // v0.43 단순화: 펼친 것은 오늘 운세 점수 + 오늘의 기운 카드 두 개뿐, 나머지는 한 줄 제목으로 접힘
  const bd = bookletData(); const sj = state.saju;
  // v0.84(사용자 「아이폰에서 보니 뭘 해야 할지 모를 만큼 복잡」): 위 = 접힌 창 3개(2027년 운세 → 내 사주 → 이번 주 운세 · v0.92 운세 더 보기 삭제),
  // 아래 = 포춘 쿠키 → 매일 습관. 「오늘 이 순서대로 해 보세요」 카드는 뺌(👆 손가락 안내·화면 아래 「다음」 버튼은 그대로)
  $('[data-panel="today"]').innerHTML = `
    <div class="fold-list home-folds">
      ${foldHTML('next', '📜', `${bd.y.sajuYear}년 운세`, `「${bd.b.title}」의 해 · 총운`, `${santongHTML(bd.y.sajuYear)}${bookletHTML(bd)}`)}
      ${foldHTML('saju', '🀄', '내 사주', `일간 ${STEMS[sj.dayMaster]}(${STEMS_KO[sj.dayMaster]}) · 필요한 기운 ${ELEMENT_KO[sj.yongsin]}`, sajuOpenHTML())}
      ${weekFortuneFold()}
    </div>
    ${easySuggestHTML()}
    ${wishDueHTML()}
    ${wishMidHTML()}
    ${lanternHTML()}
    ${showBackup() ? backupNudgeHTML() : ''}
    ${seedAskHTML()}
    ${cookieCardHTML()}
    ${habitsCardHTML()}`;

  $('#btn-daily')?.addEventListener('click', claimDaily);
  $('#btn-journey')?.addEventListener('click', doJourneyStep);
  $$('[data-todo]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.todo;
    if (k === 'draw') { const el = $('#btn-daily'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (k === 'journey') { const el = $('#btn-journey') || $('.journey'); el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (k === 'friend') selectTab('compat');
    if (k === 'feng') selectTab('feng');
  }));
  $('#btn-buy')?.addEventListener('click', openShop);
}

function scoreColor(v) {
  // 파스텔 테마(2026-11-04): 높을수록 따뜻한 로즈, 낮은 점수는 겁주지 않는 차분한 색
  if (v >= 80) return '#e85d8a';
  if (v >= 60) return '#ef8a5a';
  if (v >= 40) return '#7d5fc4';
  return '#7f8fb5';
}

// ---------- 부적 공방 ----------

function currentCharm() {
  const c = state.charm;
  const opts = { type: c.type, theme: c.theme, element: c.element, reroll: c.reroll };
  let t = createTalisman(state.saju, state.fortune, opts);
  // 액땜 미션을 끝냈으면 액막이 부적 등급 한 단계 상승
  const missions = load(MISSION_KEY, {});
  if (c.type === 'protect' && missions[state.fortune.dateKey]) {
    const idx = Math.min(RARITIES.length - 1, RARITIES.findIndex((r) => r.key === t.rarity.key) + 1);
    t = createTalisman(state.saju, state.fortune, { ...opts, rarity: RARITIES[idx].key });
    t.purified = true;
  }
  return t;
}

function renderCharm(animate) {
  const c = state.charm; const s = state.saju;
  const t = currentCharm();
  c.current = t;
  const collection = load(COLLECTION_KEY, []);
  const chip = (group, key, label, pressed) => `<button class="chip" type="button" data-${group}="${key}" aria-pressed="${pressed}">${label}</button>`;

  $('[data-panel="charm"]').innerHTML = `
    <div class="card">
      <h3>부적 공방 <span class="tag">TALISMAN FORGE</span></h3>
      <div class="controls">
        <div><div class="muted">종류</div><div class="chips">${TALISMAN_TYPES.map((x) => chip('type', x.key, x.label, x.key === c.type)).join('')}</div></div>
        <div><div class="muted">디자인</div><div class="chips">${THEMES.map((x) => chip('theme', x.key, x.label, x.key === c.theme)).join('')}</div></div>
        <div><div class="muted">보충할 기운 (기본값: 가장 부족한 ${ELEMENT_KO[s.weakest]})</div><div class="chips">${[0, 1, 2, 3, 4].map((e) => chip('el', e, `${ELEMENT_HANJA[e]} ${ELEMENT_KO[e]} · ${s.elements[e]}`, e === c.element)).join('')}</div></div>
      </div>
    </div>

    <div class="card">
      <div class="workshop">
        <div class="charm-stage ${animate ? 'reveal' : ''}" id="charm-stage">${renderTalismanSVG(t)}</div>
        <div>
          <p style="margin-top:0"><span class="rarity-badge" style="color:${t.rarity.color}">${t.rarity.label}</span> ${t.purified ? '<span class="rarity-badge" style="color:#3f9c6f">정화됨</span>' : ''}</p>
          <h3 style="margin:8px 0 2px">${t.type.label} 부적 · ${t.type.hanja}</h3>
          <p class="muted" style="margin-top:0">${t.type.reading} — ${t.type.meaning}</p>
          <ul>${t.effects.map((e) => `<li><b>${esc(e.stat)}</b> ${e.value > 0 ? '+' : ''}${e.value}%</li>`).join('')}</ul>
          <div class="formula">효과 = 등급 ${t.rarity.base}% × 부족 보정 ${t.calc.deficit.toFixed(2)} × 오늘 보정 ${t.calc.todayMul.toFixed(1)}<br>= ${t.calc.value}% (${ELEMENT_KO[t.element]} 기운 ${s.elements[t.element]}점 기준)</div>
          <button type="button" class="cm-forge-link" data-cm-open="wish" data-web-only><span class="cm-forge-thumb">${paidCharmSVG(makerData('wish', ''))}</span><span><b>🌠 소원은 금박 부적으로 따로 만들어요</b><small>내 이름·지신 인장·붓글씨가 들어간 세상에 하나뿐인 부적 →</small></span></button>
          <div class="actions" style="margin-top:12px">
            <button class="primary" type="button" id="btn-reroll">다시 뽑기 ✦</button>
            <button class="ghost" type="button" id="btn-save">도감에 저장</button>
            <button class="ghost" type="button" id="btn-png">PNG 저장</button>
            <button class="ghost" type="button" data-story="charm">스토리 공유 ↗</button>
          </div>
          <p class="prob">획득 확률: ${RARITIES.map((r) => `<span style="color:${r.color}">${r.label} ${r.weight}%</span>`).join('')}</p>
          <p class="muted" style="font-size:0.78rem">오늘 첫 부적은 하루 동안 고정됩니다. 다시 뽑기 ${c.reroll}회</p>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>나의 부적 도감 <span class="tag">${collection.length}장</span></h3>
      ${collection.length ? `<div class="collection">${collection.map((o, idx) => `<div class="mini" data-idx="${idx}" title="${esc(o.label)}">${renderTalismanSVG(createTalisman(state.saju, { ...state.fortune, dateKey: o.dateKey, todayElement: o.todayElement }, o))}</div>`).join('')}</div>` : '<p class="muted" style="margin:0">아직 저장한 부적이 없습니다. 마음에 드는 부적을 도감에 모아 보세요.</p>'}
    </div>`;

  const panel = $('[data-panel="charm"]');
  $$('[data-type]', panel).forEach((b) => b.addEventListener('click', () => { c.type = b.dataset.type; c.reroll = 0; renderCharm(true); }));
  $$('[data-theme]', panel).forEach((b) => b.addEventListener('click', () => { c.theme = b.dataset.theme; renderCharm(true); }));
  $$('[data-el]', panel).forEach((b) => b.addEventListener('click', () => { c.element = Number(b.dataset.el); renderCharm(true); }));
  $('#btn-reroll').addEventListener('click', () => {
    c.reroll += 1;
    renderCharm(true);
    const r = c.current.rarity;
    if (r.key === 'legend' || r.key === 'myth') toast(`✨ ${r.label} 등급 획득!`);
  });
  bindWishForm(panel);
  $('#btn-save').addEventListener('click', () => {
    const draft = state.wishDraft;
    const w = withWish({
      type: t.type.key, theme: t.theme, element: t.element, rarity: t.rarity.key,
      dateKey: t.dateKey, todayElement: state.fortune.todayElement, label: `${t.rarity.label} ${t.type.label}부`,
    });
    if (w.stop) return;
    const commit = () => {
      const list = load(COLLECTION_KEY, []);
      list.unshift(w.rec);
      save(COLLECTION_KEY, trimCollection(list, 60));
      renderCharm(false);
      const lead = w.wish ? `🌠 ${wishMadeLine(w.wish, wishDueLabel(w.due, state.fortune.dateKey), politeNow())}` : '';
      if (!lead) toast('도감에 저장했습니다');
      grow((g) => complete(g, state.fortune.dateKey, 'charm', qBonus('charm')), lead);
    };
    // v0.59: 소원 부적은 990원 또는 복떡 50개 · v0.60: 결제 뒤 직접 만드는 의식(먹 → 이름 → 도장 → 기운) 다음에 저장
    // v0.64: 결제는 의식 마지막 인장 찍을 때
    if (w.wish) openWishRitual(w.rec, commit, { onBack: () => { state.wishDraft = draft; } }); else commit();
  });
  $('#btn-png').addEventListener('click', () => downloadSVGAsPNG(renderTalismanSVG(t), `talisman-${t.type.key}-${t.dateKey}.png`, 3));
  $$('.collection .mini', panel).forEach((m) => m.addEventListener('click', () => {
    const o = load(COLLECTION_KEY, [])[Number(m.dataset.idx)];
    if (!o) return;
    const svg = m.innerHTML;
    downloadSVGAsPNG(svg, `talisman-${o.type}-${o.dateKey}.png`, 3);
  }));
}

// ---------- 고민 맞춤 운세 ----------

const CONCERN_ADVICE = {
  exam: ['집중이 흐트러지기 쉬운 날입니다. 새 범위보다 복습에 집중하세요.', '평소 페이스를 지키면 충분합니다. 오답 노트를 정리하세요.', '머리가 맑은 날입니다. 어려운 단원에 도전해 보세요.', '합격 기운이 강합니다. 모의고사나 실전 연습에 최고의 날입니다.'],
  job: ['서류 실수에 주의하세요. 제출 전 한 번 더 확인하세요.', '꾸준히 지원하는 것이 답입니다. 이력서를 다듬어 두세요.', '좋은 소식이 들어올 수 있습니다. 연락에 바로 응답하세요.', '면접운이 강합니다. 자신감 있게 자신을 보여 주세요.'],
  wealth: ['지출이 새는 날입니다. 오늘은 지갑을 닫아 두세요.', '들어오고 나가는 돈이 비슷합니다. 가계부를 점검하세요.', '작은 이익이 생깁니다. 잊고 있던 돈을 챙겨 보세요.', '재물이 들어오는 흐름입니다. 기회를 놓치지 마세요.'],
  business: ['무리한 확장은 피하세요. 지금은 내실을 다질 때입니다.', '현상 유지가 최선입니다. 고객 관리에 신경 쓰세요.', '새 거래처와 인연이 생길 수 있습니다. 미팅을 잡아 보세요.', '사업운이 크게 열립니다. 계약과 협상에 좋은 날입니다.'],
  love: ['감정이 엇갈리기 쉽습니다. 서운한 말은 내일로 미루세요.', '잔잔한 하루입니다. 가벼운 안부가 관계를 데워 줍니다.', '호감을 얻기 쉬운 날입니다. 먼저 연락해 보세요.', '인연의 기운이 강합니다. 고백이나 데이트에 최고의 날입니다.'],
  marriage: ['작은 의견 차이를 키우지 마세요. 한발 양보가 복입니다.', '서두르지 않아도 됩니다. 함께 계획을 세워 보세요.', '가족의 지지가 들어옵니다. 중요한 이야기를 꺼내기 좋습니다.', '백년가약의 기운입니다. 상견례·예식 준비에 좋은 날입니다.'],
  health: ['몸이 신호를 보냅니다. 오늘은 무리하지 말고 푹 쉬세요.', '보통의 컨디션입니다. 물을 자주 마시고 스트레칭하세요.', '몸이 가볍습니다. 가벼운 운동을 시작하기 좋습니다.', '활력이 넘칩니다. 새로운 운동에 도전해 보세요.'],
  people: ['말 한마디가 오해를 부릅니다. 듣는 쪽에 서 보세요.', '무난한 하루입니다. 약속은 꼭 지키세요.', '사람 사이에서 기회가 생깁니다. 모임에 나가 보세요.', '귀인이 나타납니다. 새로운 인연을 반기세요.'],
  change: ['큰 결정은 미루세요. 정보를 더 모으는 날입니다.', '준비 단계에 집중하세요. 체크리스트를 만들어 두세요.', '새 길이 보입니다. 이직·이사 정보를 알아보기 좋습니다.', '변화의 기운이 강합니다. 결단을 내려도 좋은 날입니다.'],
};

function todaySayCard() {
  const s = state.saju; const f = state.fortune; const p = state.profile;
  const info = characterInfo(s, p);
  const pers = personalityOf(zIdx());
  const sticker = renderEmoticonSVG(s, f, { stage: heroOptions().stage, profile: p, style: 'sticker', tag: '', caption: info.zodiac.name });
  return `<div class="card say-card">
      <div class="say-row">
        <div class="say-face" data-go-tab="hero" title="캐릭터 보러 가기">${sticker}</div>
        <div style="flex:1">
          <div class="muted" style="font-size:0.78rem">${info.name} · ${pers.type}</div>
          ${speechBubble(todayLines(), 'left')}
        </div>
      </div>
    </div>`;
}

function concernCard() {
  const s = state.saju; const f = state.fortune;
  const info = characterInfo(s, state.profile);
  const c = info.concern;
  const v = c.category === 'total' ? f.scores.total : f.scores[c.category];
  const tier = v >= 80 ? 3 : v >= 60 ? 2 : v >= 40 ? 1 : 0;
  return `<div class="card">
      <h3>${CONCERN_ICONS[c.key]} 고민 맞춤 운세 <span class="tag">${c.label}</span></h3>
      <div class="concern-card">
        <div style="display:flex;align-items:baseline;gap:10px"><span class="big" style="color:${scoreColor(v)}">${v}</span><b>오늘의 ${c.stat}</b></div>
        <p style="margin:6px 0 0">${CONCERN_ADVICE[c.key][tier]}</p>
      </div>
      <button class="ghost share-row" type="button" data-go-tab="charm" style="width:100%">${c.label}에 맞는 ${TALISMAN_TYPES.find((t) => t.key === c.talisman).label} 부적 만들기 →</button>
    </div>`;
}

// ---------- 수호 캐릭터 + 장착 ----------

function loadEquip() {
  const e = load(EQUIP_KEY, null);
  return { charms: [null, null], emote: null, ...(e || {}) };
}

function charmFromRecord(rec) {
  if (!rec) return null;
  return createTalisman(state.saju, { ...state.fortune, dateKey: rec.dateKey, todayElement: rec.todayElement }, rec);
}

function recordOf(t) {
  return { type: t.type.key, theme: t.theme, element: t.element, rarity: t.rarity.key, dateKey: t.dateKey, todayElement: state.fortune.todayElement, label: `${t.rarity.label} ${t.type.label}부` };
}

const sameRecord = (a, b) => a && b && a.type === b.type && a.theme === b.theme && a.element === b.element && a.rarity === b.rarity && a.dateKey === b.dateKey;

// v0.64.6 사용자 「단순하게」: 부적 슬롯·계절 소품은 잠시 숨김(기록·도감은 그대로, 다시 켜려면 true)
const SHOW_CHARM_SLOTS = false;
// v0.70.5(2026-11-12 사용자 결정 「파일 백업은 보류, 앱 출시 뒤에 추가 — 지금은 숨기기」): 백업 접힘·안내 카드·의식 끝 한 줄·가입 화면 가져오기를 숨김.
// 카카오톡 앱 안 브라우저가 내려받기를 막아서 웹에서는 쓰기 어려움. 코드(backup.js·saveBackupFile·openInAppBackup)는 그대로 두고 true로 바꾸면 다시 켜짐
function showBackup() { return false; }
const SHOW_SEASON_ITEMS = false;
function heroOptions() {
  const eq = loadEquip();
  const stage = loadGrowth().evolved;
  // 두 번째 부적 슬롯: 진화 3단계 또는 같은 종류 부적 2장(쌍부적 재료)이 모이면 열림 (2026-11-03 사용자 요청)
  const base = STAGE_UNLOCKS[stage - 1];
  const unlock = { ...base, charmSlots: Math.max(base.charmSlots, setUnlocked(load(COLLECTION_KEY, [])) ? 2 : 1) };
  const charms = eq.charms.map((r, i) => (SHOW_CHARM_SLOTS && i < unlock.charmSlots ? charmFromRecord(r) : null));
  const emote = unlock.emote ? eq.emote : null;
  const cd = state.fortune && load(COORDI_KEY, {}).days?.[state.fortune.dateKey]; // 오늘 코디했으면 하트에 맞는 표정
  return { eq, charms, mood: emote || (cd ? COORDI_MOOD[cd.hearts - 1] : todayEmote(state.fortune)), emote, stage, unlock, season: SHOW_SEASON_ITEMS ? seasonLook(loadSeason()) : null };
}

/** v0.88 지신 옆 버튼(지신 밥·오늘의 코디): 누르면 아래 칸이 열리고, 다시 누르면 닫힘(하나만 열림) */
function openHeroPane(k, toggle = true) {
  state.heroPane = toggle && state.heroPane === k ? null : k;
  ['food'].forEach((x) => {
    const d = $(`#fold-${x}`); if (d) d.open = state.heroPane === x;
    $(`[data-hero-pane="${x}"]`)?.classList.toggle('on', state.heroPane === x);
  });
  if (state.heroPane) setTimeout(() => $(`#fold-${state.heroPane}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
  markCoach();
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-hero-pane]'); if (b) openHeroPane(b.dataset.heroPane); });
/** v0.85 지신 탭 접힌 창의 한 줄 요약 */
function foodSub() {
  const n = todayBowls(loadFood(), state.fortune.dateKey).filter((b) => b.done).length;
  const go = growthOf(foodPoints(), jisinStage());
  return `오늘 ${n}/3그릇${go.next ? ` · 다음 진화까지 밥 ${go.left}점` : ' · 최종 진화 완료'}`;
}
function duoSub() {
  const stage = jisinStage(); const sec = loadSecond();
  if (!secondUnlocked(stage)) return `${SECOND_UNLOCK}단계가 되면 열려요 · 지금 ${stage}단계`;
  return sec ? `함께 크는 중 · ${secondLabel(sec)}` : '지금 데려올 수 있어요!';
}
function kiSub() {
  const c = todayKiCard(loadKi(), state.fortune.dateKey);
  return c ? `오늘 뽑은 카드 · ${kiCardText(c, state.saju).name}` : '하루 한 장 · 눌러서 뽑아요';
}
function renderHero(animate) {
  const s = state.saju; const f = state.fortune; const p = state.profile;
  checkPairSlot(); // 공방·뽑기 등 다른 곳에서 모인 경우도
  const info = characterInfo(s, p);
  const { eq, charms, mood, emote, stage, unlock, season } = heroOptions();
  info.stage = stage;
  const svg = renderCharacterSVG(info, { mood, charms, emote, stage, season, width: 300, backdrop: true, animate: true, coordi: loadCoordi().days[f.dateKey]?.outfit });
  const gs = summary(loadGrowth(), f.dateKey);

  // 장착 후보: 지금 공방의 부적 + 도감
  const today = state.charm.current ? recordOf(state.charm.current) : null;
  const collection = load(COLLECTION_KEY, []);
  const candidates = [today, ...collection].filter(Boolean)
    .filter((r, i, arr) => arr.findIndex((x) => sameRecord(x, r)) === i);

  const slot = (i) => {
    if (i >= unlock.charmSlots) return `<div class="slot locked"><span>🔒 부적 슬롯 ${i + 1}<br>${i === 1 ? '같은 종류 부적 2장을 모으면 열려요' : '더 진화하면 열려요'}</span></div>`;
    const t = charms[i];
    return `<div class="slot ${t ? 'filled' : ''}" data-slot="${i}" title="${t ? '눌러서 해제' : ''}">
      ${t ? `${renderTalismanSVG(t)}<span>${t.rarity.label} ${t.type.label}부</span>${growMeter(eq.charms[i])}` : `<span>부적 슬롯 ${i + 1}<br>비어 있음</span>`}</div>`;
  };


  // v0.43 단순화: 지신 그림 + 기운 게이지 + 오늘 카드만 펼치고 나머지는 접힘
  const equipBody = `${candidates.length ? `<div class="equip-list">${candidates.map((r, i) => {
        const on = eq.charms.some((c) => sameRecord(c, r));
        return `<button type="button" data-equip="${i}" class="${on ? 'on' : ''}" title="${esc(r.label)}">${renderTalismanSVG(charmFromRecord(r))}</button>`;
      }).join('')}</div><p class="muted" style="font-size:0.8rem;margin-bottom:0">부적을 누르면 빈 슬롯에 장착되고, 장착된 부적을 다시 누르면 해제됩니다. 슬롯이 다 차면 2번 슬롯과 교체됩니다.</p>`
      : '<p class="muted" style="margin:0">기운 카드를 7일 연속 뽑거나 부적 공방에서 부적을 만들면 여기서 장착할 수 있어요.</p>'}
      ${charmCareHTML(eq, collection)}`;
  $('[data-panel="hero"]').innerHTML = `
    <div class="card hero-main">
      <div class="speech hero-say-box"><div class="hero-say">${(state.heroLine ? [state.heroLine] : todayLines().slice(0, 2)).map((l) => `<p>${esc(l)}</p>`).join('')}</div><button type="button" class="say-chat" data-go-tab="chat">💬 지신과 이야기하기</button></div>
      <div class="hero-row">
        <div class="hero-stage ${animate ? 'reveal' : ''}" id="hero-stage" title="눌러서 성장 단계 보기">${coordiWrap(decorWrap(svg), loadCoordi().days[f.dateKey]?.outfit)}</div>
        <div class="hero-side">
          <button type="button" class="hs-btn${state.heroPane === 'food' ? ' on' : ''}" data-hero-pane="food"><span>🍚</span><b>지신 밥</b><small>${esc(foodSub())}</small></button>
          <button type="button" class="hs-btn" data-coordi-roll ${coordiRollsLeft(loadCoordi(), f.dateKey) ? '' : 'disabled'}><span>👗</span><b>오늘의 코디</b><small>${esc(coordiSub())}</small></button>
        </div>
      </div>
      <details class="hero-pane fold" id="fold-food"${state.heroPane === 'food' ? ' open' : ''}><summary hidden>지신 밥</summary><div class="fold-body">${jisinGrowHTML()}</div></details>
      <p class="muted" style="font-size:0.78rem;text-align:center;margin:6px 0 0">👆 지신을 누르면 앞으로 자랄 모습을 미리 볼 수 있어요</p>
      <h3 class="hero-title" style="text-align:center">${info.title}</h3>
      <p style="margin:0 0 10px;text-align:center"><span class="rarity-badge" style="color:var(--gold)">${stageName(gs.stage, info.female)} · 진화 ${gs.stage}단계</span>${currentDex().title ? ` <span class="rarity-badge" style="color:#ff8fb3">📖 ${currentDex().title}</span>` : ''}${seasonTitle() ? ` <span class="rarity-badge season-title">🏮 ${esc(seasonTitle())}</span>` : ''}</p>
      ${charmShowcaseHTML()}
      ${kiCardHTML({ inHero: true })}
      ${showBackup() ? backupNudgeHTML() : ''}
      ${SHOW_CHARM_SLOTS ? `<div class="slots two">${slot(0)}${slot(1)}</div>
      ${state.equipOpen ? `<div class="equip-pop" id="equip-pop">${equipBody}</div>` : `<p class="muted" style="font-size:0.8rem;text-align:center;margin:6px 0 0">빈 슬롯을 누르면 부적을 골라 달 수 있어요 (${candidates.length}장 보유)</p>`}` : ''}
    </div>
    <div class="fold-list hero-folds">${showBackup() ? foldHTML('backup', '📦', '기록 백업 · 새 폰으로 옮기기', backupSub(), backupCardHTML()) : ''}</div>`;

  const panel = $('[data-panel="hero"]');
  bindSeasonWardrobe(panel);
  // 장착하면 개운 반영이 홈 책자에도 바로 보이게 renderToday
  const saveEquip = (next, lead = '') => { save(EQUIP_KEY, next); renderHero(false); renderToday(); grow((g) => complete(g, f.dateKey, 'equip', qBonus('equip')), lead); tteokTask('care'); };
  $$('[data-equip]', panel).forEach((b) => b.addEventListener('click', () => {
    const r = candidates[Number(b.dataset.equip)];
    const next = loadEquip();
    const idx = next.charms.findIndex((c) => sameRecord(c, r));
    if (idx >= 0) { next.charms[idx] = null; toast('부적을 해제했습니다'); } else {
      const allowed = unlock.charmSlots;
      const empty = next.charms.slice(0, allowed).findIndex((c) => !c);
      next.charms[empty >= 0 ? empty : allowed - 1] = r;
      saveEquip(next);
      showEquipMoment(r);
      return;
    }
    saveEquip(next);
  }));
  $$('[data-slot]', panel).forEach((el) => el.addEventListener('click', () => {
    const next = loadEquip();
    if (el.dataset.slot === 'emote') next.emote = null;
    else if (!next.charms[Number(el.dataset.slot)]) { state.equipOpen = !state.equipOpen; renderHero(false); return; }
    else next.charms[Number(el.dataset.slot)] = null;
    saveEquip(next);
  }));
  $$('[data-emote]', panel).forEach((b) => b.addEventListener('click', () => {
    if (!unlock.emote) { toast('🔒 Lv.5 견습 수호령으로 진화하면 이모티콘을 장착할 수 있어요'); return; }
    if (!ownedEmotes().has(b.dataset.emote)) { toast('🔒 아직 모으지 않은 이모티콘이에요. 운명 뽑기에서 모아 보세요!'); return; }
    const next = loadEquip();
    next.emote = next.emote === b.dataset.emote ? null : b.dataset.emote;
    saveEquip(next);
  }));
  bindGrowth(panel, info);
  $('#hero-stage', panel).addEventListener('click', () => {
    tteokTask('care');
    state.heroLine = say('tap');
    const bubble = $('.hero-say', panel);
    bubble.innerHTML = `<p>${esc(state.heroLine)}</p>`;
    const sbox = bubble.closest('.hero-say-box') || bubble;
    sbox.classList.remove('pop'); void sbox.offsetWidth; sbox.classList.add('pop');
    const st = $('#hero-stage', panel);
    st.classList.remove('jump'); void st.offsetWidth; st.classList.add('jump');
    setTimeout(openGrowthPreview, 350);
  });
}

// ---------- 캐릭터 말투 ----------

const zIdx = () => state.saju.pillars.year.branch;

function say(situation, opts = {}) {
  return speak(zIdx(), situation, { stage: heroOptions().stage, ...opts, vars: { name: state.profile.name || '주인', ...(opts.vars || {}) } });
}

function catLabel(key) {
  return (CATEGORIES.find((c) => c.key === key) || CATEGORIES[0]).label;
}

/** 오늘의 대사 묶음: (오랜만이면 반가움) + 인사 + 점수 반응 + 최고 운 */
function todayLines() {
  const f = state.fortune;
  const seed = (n) => (Number(f.dateKey.replace(/-/g, '')) * 7 + n) % 97 / 97;
  const lines = [];
  if (state.backLine) lines.push(state.backLine);
  else lines.push(say('greet', { seed: seed(1) }));
  lines.push(say('tier', { tier: f.tier, vars: { score: f.scores.total } }));
  lines.push(say('best', { vars: { cat: catLabel(f.best) } }));
  return lines;
}

function speechBubble(lines, cls = '') {
  return `<div class="speech ${cls}">${lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`;
}

// ---------- 개운: 오행 충전 · 대운 · 5년 흐름 ----------

function loadLuck() {
  const l = load(LUCK_KEY, null) || emptyLuck(state.fortune.date.year);
  return rollYear(l, state.fortune.date.year);
}

function luckNow() {
  const l = loadLuck();
  return { luck: l, ...luckIndex(l, state.saju) };
}

/** 오행 충전 + 결과 알림 */
function charge(element, amount, source, lead = '') {
  const before = luckNow().index;
  const ab = abilitiesAt(heroOptions().stage);
  const extraMult = ab.chargeMult[element] + (element === state.saju.weakest ? ab.weakBoost : 0);
  const res = addCharge(loadLuck(), state.saju, { element, amount, source, dateKey: state.fortune.dateKey, extraMult });
  if (!res.added) return 0;
  save(LUCK_KEY, res.luck);
  const after = luckIndex(res.luck, state.saju).index;
  toast(`${lead ? `${lead} · ` : ''}${ELEMENT_HANJA[element]} ${ELEMENT_KO[element]} 기운 +${res.added} 충전! 오행 충전도 ${before} → ${after}`);
  return res.added;
}

function forecastNow() {
  const { index } = luckNow();
  const ab = abilitiesAt(heroOptions().stage);
  return fiveYearForecast(state.saju, state.profile.gender, state.fortune.date, index, heroOptions().stage, ab.forecast, ab.yearBonus);
}

function luckCardHTML() {
  const s = state.saju;
  const { index, fills, targets, luck } = luckNow();
  const tier = luckTierText(index);
  const fc = forecastNow();
  const stage = heroOptions().stage;
  const bars = [0, 1, 2, 3, 4].map((e) => {
    const tag = e === s.yongsin ? '<em>용신</em>' : e === s.weakest ? '<em>부족</em>' : '';
    return `<div class="gauge"><span class="el-${e}">${ELEMENT_HANJA[e]} ${ELEMENT_KO[e]}${tag}</span>
      <div class="g-track"><div class="g-fill" style="width:${Math.round(fills[e] * 100)}%;background:${EL_COLORS[e]};color:${EL_COLORS[e]}"></div></div>
      <span class="num">${Math.min(luck.charge[e], targets[e])}/${targets[e]}</span></div>`;
  }).join('');
  const y = fc[0];
  return `<div class="card luck-card">
    <h3>☯ 오행 충전 · 개운 <span class="tag">${state.fortune.date.year}년</span></h3>
    <div class="luck-head">
      <div class="luck-ring" style="--p:${index}"><b>${index}</b><span>오행 충전도</span></div>
      <div>
        <div class="luck-tier">${tier.tier}</div>
        <p style="margin:2px 0 0;font-size:0.88rem">${tier.text}</p>
        <p class="muted" style="margin:6px 0 0;font-size:0.82rem">올해 운세: 기본 <b>${y.base}</b> → 개운 반영 <b style="color:var(--gold)">${y.improved}</b>${stage < 5 ? ` · 신수 진화 시 최대 <b style="color:#ff8fb3">${y.target}</b>` : ' · 🐉 신수의 가호 적용 중'}</p>
      </div>
    </div>
    <div class="gauges">${bars}</div>
    <p class="muted" style="font-size:0.78rem;margin:8px 0 0">매일 받는 오늘의 부적, 액땜 미션, 보상 부적이 오행 게이지를 채웁니다. 용신은 1.5배, 가장 부족한 기운은 1.3배로 차올라요. 진화 조건: 수호 무사·선녀 ${STAGE_LUCK_GATE[3]} · 수호신 ${STAGE_LUCK_GATE[4]} · 신수 ${STAGE_LUCK_GATE[5]}</p>
  </div>`;
}

function forecastChartSVG(fc) {
  const W = 340; const H = 170; const L = 30; const R = 12; const T = 16; const B = 30;
  const x = (i) => L + (i * (W - L - R)) / 4;
  const yv = (v) => T + ((100 - v) / 70) * (H - T - B) - ((30) / 70) * (H - T - B) * 0;
  const ys = (v) => T + ((95 - Math.max(25, v)) / 70) * (H - T - B);
  const path = (k) => fc.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${ys(d[k])}`).join(' ');
  const grid = [30, 50, 70, 90].map((v) => `<line x1="${L}" x2="${W - R}" y1="${ys(v)}" y2="${ys(v)}" stroke="rgba(255,255,255,0.08)"/><text x="${L - 6}" y="${ys(v) + 4}" font-size="9" fill="#9a94c4" text-anchor="end">${v}</text>`).join('');
  const area = `${path('improved')} L${x(4)} ${ys(fc[4].base)} ${fc.slice().reverse().map((d, i) => `L${x(4 - i)} ${ys(d.base)}`).join(' ')} Z`;
  return `<svg viewBox="0 0 ${W} ${H}" class="fc-chart" role="img" aria-label="앞으로 5년 운의 흐름">
    ${grid}
    <path d="${area}" fill="rgba(255,201,60,0.12)"/>
    <path d="${path('target')}" fill="none" stroke="#ff8fb3" stroke-width="1.5" stroke-dasharray="2 4"/>
    <path d="${path('base')}" fill="none" stroke="#9a94c4" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="${path('improved')}" fill="none" stroke="#ffc93c" stroke-width="3" style="filter:drop-shadow(0 0 4px #ffc93c)"/>
    ${fc.map((d, i) => `<circle cx="${x(i)}" cy="${ys(d.improved)}" r="4" fill="#ffc93c"/><text x="${x(i)}" y="${ys(d.improved) - 8}" font-size="10" fill="#fff" text-anchor="middle" font-weight="700">${d.improved}</text><text x="${x(i)}" y="${H - 14}" font-size="10" fill="#cfcaf2" text-anchor="middle">${d.year}</text><text x="${x(i)}" y="${H - 3}" font-size="8.5" fill="#9a94c4" text-anchor="middle">${d.age}세</text>`).join('')}
  </svg>`;
}

function daewoonCardHTML() {
  const s = state.saju; const p = state.profile;
  if (!p.gender) return '';
  const dw = computeDaewoon(s, p.gender);
  const age = state.fortune.date.year - s.input.year;
  const cur = daewoonAt(dw, age, state.fortune.date);
  const { index } = luckNow();
  const fc = forecastNow();
  const cells = dw.pillars.map((d) => {
    const now = cur && d.startAge === cur.startAge;
    return `<div class="dw ${now ? 'now' : ''}"><small>${d.startAge}세~</small><div class="char el-${STEM_ELEMENT[d.stem]}" style="font-size:1.25rem">${STEMS[d.stem]}</div><div class="char el-${BRANCH_ELEMENT[d.branch]}" style="font-size:1.25rem">${BRANCHES[d.branch]}</div><small>${d.score}</small></div>`;
  }).join('');
  const rows = fc.map((d, i) => {
    const th = pillarTheme(s, d.pillar);
    return `<tr><td>${d.year}<br><small>${d.age}세</small></td><td>${pillarLabelFull(d.pillar)}<br><small>${th.god} · ${th.theme}</small></td><td>${d.base}</td><td style="color:var(--gold);font-weight:800">${d.improved}${d.improved > d.base ? ` <small style="color:var(--wood)">▲${d.improved - d.base}</small>` : ''}</td></tr>`;
  }).join('');
  return `<div class="card">
    <h3>📜 대운 · 앞으로 5년 <span class="tag">정통 사주 + 개운</span></h3>
    <p class="muted" style="margin-top:0;font-size:0.84rem">${dw.forward ? '순행' : '역행'} 대운 · ${dw.startAge}세 시작 (태어난 날부터 절기까지 ${dw.days}일 ÷ 3 · 정확히는 ${dwExact(dw)}부터) · 지금 ${age}세${cur ? `, ${cur.startAge}~${cur.endAge}세 대운 진행 중` : ''}</p>
    <div class="dw-row">${cells}</div>
    ${cur ? `<p class="concern-card" style="margin:10px 0 0">🧭 <b>지금의 대운 ${pillarLabelFull(cur)}</b> — ${daewoonComment(s, cur, index)}</p>` : ''}
    <h4 style="margin:14px 0 4px">앞으로 5년의 흐름</h4>
    ${(() => { const gains = fc.map((d) => d.improved - d.base); const avg = Math.round(gains.reduce((a, b) => a + b, 0) / 5); return index > 0 ? `<p class="five-sum">📈 지금처럼 꾸준히 개운하면 5년 동안 평균 <b>▲${avg}</b>, ${fc[4].year}년에는 <b>▲${gains[4]}</b>까지 개선 폭이 커집니다.</p>` : '<p class="five-sum">오늘의 부적을 받아 오행을 채우면, 아래 금색 개운 곡선이 기본 흐름 위로 올라가기 시작합니다.</p>'; })()}
    ${forecastChartSVG(fc)}
    <div class="fc-legend"><span><i style="background:#9a94c4"></i>정통 기본 흐름</span><span><i style="background:#ffc93c"></i>개운 반영</span><span><i style="background:#ff8fb3"></i>신수 진화·개운 100 목표선</span></div>
    <table class="fc-table"><thead><tr><th>해</th><th>세운</th><th>기본</th><th>개운 반영</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="muted" style="font-size:0.76rem;margin-bottom:0">기본 흐름은 대운·세운을 명리학 규칙(용신·기신·일지와의 합충)으로 계산한 값입니다. 개운 반영 값은 매일의 꾸준한 실천을 응원하기 위한 게임 요소로, 오행 충전이 쌓일수록 해마다 조금씩 더 올라가도록 설계했습니다.</p>
  </div>`;
}

// ---------- 계절 축제 ----------

function festivalCardHTML() {
  const fs = festivalStatus(state.fortune.date);
  if (fs.active) {
    const f = fs.active;
    return `<div class="card fest on"><div class="fest-ic">${f.icon}</div><div><b>🏮 ${f.name} 축제 진행 중!</b><p>${f.desc}</p><small>축제 기간 무료 뽑기 +1 · ${ELEMENT_HANJA[f.element]} 기운 충전 보너스</small></div></div>`;
  }
  if (!fs.next || seasonNow().active || seasonNow().next?.key === fs.next.key) return '';
  return `<div class="card fest"><div class="fest-ic">${fs.next.icon}</div><div><b>다음 축제: ${fs.next.name} · D-${fs.daysToNext}</b><p>${fs.next.desc}</p><small>${fs.next.date.month}월 ${fs.next.date.day}일 전후 무료 뽑기 +1</small></div></div>`;
}

// ---------- 계절 한정 패키지 ----------

const EFFECT_LABEL = { snow: '눈 내림', petal: '꽃잎 흩날림', leaf: '낙엽 흩날림', star: '은하수 별빛', firefly: '반딧불', moon: '보름달빛', lantern: '청사초롱' };
const md = (d) => `${d.month}/${d.day}`;

function loadSeason() {
  return { ...emptySeason(), ...load(SEASON_KEY, {}) };
}

function seasonNow() {
  return seasonStatus(state.fortune.date);
}

function seasonTitle() {
  return activeTitle(loadSeason(), seasonsAround(state.fortune.date.year));
}

/** 퀘스트 완료 → 진행 중 시즌 무료 트랙 기록. 토스트 메시지 목록 반환 */
function seasonTick(questKeys) {
  const ss = seasonNow().active;
  if (!ss || !questKeys.length) return [];
  let st = loadSeason();
  const got = [];
  for (const k of questKeys) {
    const r = recordSeason(st, ss.id, k, state.fortune.dateKey);
    st = r.state; got.push(...r.unlocked);
    if (!SHOW_SEASON_ITEMS && r.unlocked.some((t) => t.reward === 'item')) delete st.owned[ss.id].item;
  }
  save(SEASON_KEY, st);
  if (questKeys.some((k) => SEASON_MISSIONS.some((m) => m.key === k))) setTimeout(refreshSeasonCard, 0);
  return got.filter((t) => !(!SHOW_SEASON_ITEMS && t.reward === 'item')).map((t) => t.reward === 'item' ? `🏮 ${itemName(ss)} 무료 획득! 캐릭터 탭에서 장착해 보세요` : t.reward === 'title' ? `🏮 한정 칭호 「${titleName(ss)}」 획득!` : `🏮 한정 스티커 「${ss.sticker}」 획득!`);
}

function refreshSeasonCard() {
  const old = $('[data-panel="today"] .card.season');
  if (!old) return;
  const tmp = document.createElement('div'); tmp.innerHTML = seasonCardHTML();
  if (tmp.firstElementChild) old.replaceWith(tmp.firstElementChild);
}

/** mode: 'set'(소품+효과) · 'item'(소품만) · 'none' */
function seasonPreviewSVG(key, width, mode) {
  const info = characterInfo(state.saju, state.profile);
  const { charms, emote, stage } = heroOptions();
  const season = mode === 'none' ? null : { key, effect: mode === 'set' };
  return renderCharacterSVG(info, { stage, charms, emote, mood: 'excited', width, backdrop: true, animate: true, season });
}

function seasonCardHTML() {
  if (!state.saju) return '';
  const { active: ss, next } = seasonNow();
  if (!ss) {
    if (!next) return '';
    return `<div class="card season soon" style="--sc:${next.color}"><div class="season-head"><span class="season-ic">${next.icon}</span><div><b>다음 한정 패키지: ${next.year} ${next.name} · ${next.theme}</b><small>${md(next.start)}~${md(next.end)} · D-${next.daysToStart}</small></div></div><p class="muted" style="margin:6px 0 0;font-size:0.84rem">시즌이 열리면 미션만 해도 「${next.item}」${withEul(next.item).slice(-1)} 무료로 받을 수 있어요.</p></div>`;
  }
  const st = loadSeason();
  const owned = st.owned[ss.id] || {};
  const prog = missionProgress(st.progress[ss.id]);
  const doneN = prog.filter((m) => m.done).length;
  const tiers = FREE_TIERS.map((t) => {
    const got = !!owned[t.reward];
    const what = t.reward === 'sticker' ? ss.sticker : t.reward === 'title' ? ss.title : ss.item;
    return `<li class="${got ? 'got' : ''}"><i>${got ? '✓' : `${t.need}`}</i><span><b>${t.label}</b><small>${t.reward === 'item' ? itemThumb(ss.key) : ''}${esc(what)}</small></span></li>`;
  }).join('');
  const missions = prog.map((m) => `<li class="${m.done ? 'done' : ''}"><span>${m.icon} ${m.label}</span><div class="track"><div class="fill" style="width:${(m.n / m.goal) * 100}%"></div></div><b>${m.n}/${m.goal}일</b></li>`).join('');
  const trying = state.seasonTry;
  const mode = trying || owned.set ? 'set' : owned.item ? 'item' : 'none';
  return `<div class="card season" style="--sc:${ss.color}">
    <div class="season-head"><span class="season-ic">${itemThumb(ss.key, 'season-ic-img') || ss.icon}</span><div><b>${ss.year} ${ss.name} 한정 · ${ss.theme} 패키지</b><small>${md(ss.start)}~${md(ss.end)} · ${ss.toFest > 0 ? `축제까지 D-${ss.toFest}` : ss.toFest === 0 ? '오늘이 축제!' : '축제 여운 기간'} · 판매 종료까지 ${ss.daysLeft}일</small></div></div>
    <div class="season-body">
      <div class="season-preview">${seasonPreviewSVG(ss.key, 150, mode)}
        <button class="ghost" type="button" data-season="try">${trying ? '원래대로' : '👘 입어 보기'}</button></div>
      <div class="season-free">
        <h4>🎁 무료 트랙 <small>미션 ${doneN}/4</small></h4>
        <ul class="season-missions">${missions}</ul>
        <ul class="season-tiers">${tiers}</ul>
      </div>
    </div>
    <!-- v0.59: 꾸미기 세트 판매 없앰(결제는 소원 부적·태우기 부적만) -->
    <p class="muted" style="font-size:0.74rem;margin:6px 0 0">꾸미기 전용이라 운세·오행 수치는 변하지 않아요. 무료 트랙 미션 4개를 모두 하면 ${withEul(ss.item)} 무료로 받아요. 모든 아이템에 「${ss.year} ${ss.name}」이 새겨지고, 시즌이 끝나면 같은 디자인은 다시 판매하지 않아요.</p>
  </div>`;
}

function openSeasonShop() {
  const ss = seasonNow().active; if (!ss) return;
  const el = document.createElement('div');
  el.className = 'evo-modal';
  el.innerHTML = `<div class="evo-box shop season-modal" style="--sc:${ss.color}">
    <h3 style="margin-top:0">${ss.icon} ${ss.year} ${ss.name} · ${ss.theme} 꾸미기 세트</h3>
    <div class="season-modal-art">${seasonPreviewSVG(ss.key, 220, 'set')}</div>
    <ul class="season-contents">
      <li>👘 <b>${esc(itemName(ss))}</b> — 바로 장착</li>
      <li>🏞️ 계절 장면 — ${SCENE_NAME[ss.key]}</li>
      <li>✨ 계절 배경 효과 — ${EFFECT_LABEL[ss.effect]} (켜고 끌 수 있어요)</li>
      <li>🏅 금빛 칭호 — ${esc(titleName(ss, true))}</li>
      <li>🏷️ 한정 스티커 — ${esc(ss.sticker)}</li>
    </ul>
    <p class="muted" style="font-size:0.76rem">운세·오행 충전·뽑기 확률에는 영향이 없는 꾸미기 전용 상품입니다. 판매 기간 ${md(ss.start)}~${md(ss.end)} (남은 ${ss.daysLeft}일). ※ 프로토타입이라 실제 결제는 일어나지 않습니다.</p>
    <button class="primary" type="button" data-sbuy="ok" style="width:100%">${PACK_PRICE.toLocaleString()}원 구매하기</button>
    <button class="ghost" type="button" data-sbuy="close" style="width:100%;margin-top:6px">닫기</button></div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sbuy]');
    if (!b && e.target !== el) return;
    if (b?.dataset.sbuy === 'ok') {
      const today = dateToJdn(state.fortune.date.year, state.fortune.date.month, state.fortune.date.day);
      const r = buyPack(loadSeason(), ss, today);
      if (r.ok) { save(SEASON_KEY, r.state); state.seasonTry = false; toast(`${ss.icon} ${ss.theme} 꾸미기 세트를 받았어요! 캐릭터가 ${withEul(ss.item)} 장착했어요 (프로토타입: 결제 없음)`); }
      else toast(r.reason);
    }
    el.remove();
    refreshSeasonCard();
    if (!$('[data-panel="hero"]').classList.contains('hidden')) renderHero(false);
  });
}

function seasonWardrobeHTML() {
  const st = loadSeason();
  const items = ownedItems(st);
  const ss = seasonNow().active;
  const titles = Object.entries(st.owned).filter(([, o]) => o.title).map(([id, o]) => ({ id, gold: !!o.set, label: `${id.split('-')[1]} ${SEASON_PACKS[id.split('-')[0]].title}` }));
  if (!items.length && !titles.length) {
    return ss ? `<div class="card"><h3>🏮 한정 꾸미기 <span class="tag">${ss.year} ${ss.name}</span></h3><p class="muted" style="margin:0">홈의 ${ss.name} 패키지 무료 미션을 해내면 「${ss.item}」${withEul(ss.item).slice(-1)} 받아 여기서 장착할 수 있어요.</p></div>` : '';
  }
  const curSet = st.equipped && st.owned[st.equipped]?.set;
  return `<div class="card wardrobe">
    <h3>🏮 한정 꾸미기 <span class="tag">${items.length}개 보유</span></h3>
    ${items.length ? `<div class="chips">${items.map((it) => `<button type="button" class="chip ${st.equipped === it.id ? 'on' : ''}" data-wear="${it.id}" aria-pressed="${st.equipped === it.id}">${it.year} ${esc(it.item)}${it.set ? ' ✨' : ''}</button>`).join('')}</div>` : ''}
    ${curSet ? `<label class="row" style="gap:6px;margin-top:8px;font-size:0.86rem"><input type="checkbox" id="season-fx" ${st.effect !== false ? 'checked' : ''}> 계절 배경 효과 보기</label>` : ''}
    ${titles.length ? `<p class="muted" style="margin:10px 0 4px;font-size:0.8rem">칭호</p><div class="chips">${titles.map((t) => `<button type="button" class="chip ${st.title === t.id ? 'on' : ''}" data-stitle="${t.id}">${t.gold ? '✨ ' : ''}${esc(t.label)}</button>`).join('')}</div>` : ''}
    <p class="muted" style="font-size:0.74rem;margin:8px 0 0">한정 꾸미기는 능력치에 영향이 없어요. 장착한 소품은 스토리 카드에도 함께 나와요.</p>
  </div>`;
}

function bindSeasonWardrobe(panel) {
  $$('[data-wear]', panel).forEach((b) => b.addEventListener('click', () => {
    const st = loadSeason();
    const on = st.equipped === b.dataset.wear;
    save(SEASON_KEY, { ...st, equipped: on ? null : b.dataset.wear });
    toast(on ? '한정 소품을 벗었어요' : '한정 소품을 장착했어요!');
    renderHero(false);
  }));
  $$('[data-stitle]', panel).forEach((b) => b.addEventListener('click', () => {
    const st = loadSeason();
    save(SEASON_KEY, { ...st, title: st.title === b.dataset.stitle ? null : b.dataset.stitle });
    renderHero(false);
  }));
  const fx = $('#season-fx', panel);
  if (fx) fx.addEventListener('change', () => { save(SEASON_KEY, { ...loadSeason(), effect: fx.checked }); renderHero(false); });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-season]');
  if (!b) return;
  if (b.dataset.season === 'try') { state.seasonTry = !state.seasonTry; refreshSeasonCard(); }
  if (b.dataset.season === 'buy') openSeasonShop();
});

// ---------- AI 수호신 대화 ----------

function chatContext() {
  const s = state.saju; const info = characterInfo(s, state.profile);
  const stage = heroOptions().stage;
  const dw = state.profile.gender ? computeDaewoon(s, state.profile.gender) : null;
  const d = dw ? daewoonAt(dw, state.fortune.date.year - s.input.year, state.fortune.date) : null;
  const j = loadJourney();
  return {
    pers: personalityOf(zIdx()), zodiacName: info.zodiac.name, stage, stageName: stageName(stage, info.female),
    userName: state.profile.name || '주인', dayMaster: `${STEMS[s.dayMaster]}(${ELEMENT_KO[STEM_ELEMENT[s.dayMaster]]})`,
    yongsin: s.yongsin, weakest: s.weakest, strength: s.strength, fortune: state.fortune,
    concern: info.concern.label, journeyStep: journeyStep(info.concern.key, Math.min(j.done, JOURNEY_DAYS - 1), s.yongsin).title,
    daewoon: d ? `${pillarLabelFull(d)} (${d.startAge}~${d.endAge}세)` : null, luckIndex: luckNow().index,
    memory: memoryLines(loadMemory(), state.fortune.dateKey),
    // B5 수호신이 아는 성장 상태(부적·개운·쪽지)
    growth: (() => {
      const kp = kaiunNow(); const ky = kaiunFor(kp, 'year'); const km = kaiunFor(kp, 'month');
      const { eq, unlock } = heroOptions(); const charms = eq.charms.slice(0, unlock.charmSlots).filter(Boolean);
      const st = load(NOTE_KEY, {}); const wk = weekStamps(st, timelineData().week);
      const best = Object.entries(km.fields).reduce((a, b) => (b[1] > a[1] ? b : a));
      return { charms: charms.map((r) => labelForRec(r)), year: ky.total, month: km.total, bestField: best[1] ? best[0] : null, bestPlus: best[1], stamps: wk, noteToday: !!st[state.fortune.dateKey]?.done, person: personNow().headline };
    })(),
  };
}

function loadMemory() {
  return { ...emptyMemory(), ...load(MEM_KEY, {}) };
}

/** 대화 한 번이 끝난 뒤: 기억 추출·합치기, 필요하면 지난 대화 요약 */
async function rememberTurn(text, history, fuMark) {
  const today = state.fortune.dateKey;
  let mem = loadMemory();
  if (fuMark) mem = markAsked(mem, fuMark);
  if (mem.on === false || isCrisis(text)) { save(MEM_KEY, mem); return; }
  mem = mergeMemory(mem, extractMemories(text, today), today);
  mem.pending = (mem.pending || 0) + 2;
  save(MEM_KEY, mem);
  if (!needsSummary(mem)) return;
  const turns = history.slice(-mem.pending);
  let summary = null;
  try {
    const sample = await getSample();
    if (sample) summary = (await sample(summaryMessages(mem.summary, turns), { modelTier: 'quick', cache: false })).text;
  } catch { summary = null; }
  if (!summary || !summary.trim()) summary = offlineSummary(mem, turns, today);
  save(MEM_KEY, applySummary(loadMemory(), summary.trim()));
  if (!$('[data-panel="chat"]').classList.contains('hidden')) renderChat();
}

function memoryCard() {
  const mem = loadMemory();
  const today = state.fortune.dateKey;
  const icon = { event: '📅', like: '💖', person: '👥', topic: '💭' };
  const items = mem.items || [];
  const list = mem.on === false
    ? '<p class="muted">기억 끄기 상태예요. 수호신이 새로운 이야기를 기억하지 않아요.</p>'
    : !items.length && !mem.summary
      ? '<p class="muted">아직 기억한 이야기가 없어요. "내일 면접 있어"처럼 말해 주면 다음에 먼저 안부를 물어요.</p>'
      : `${mem.summary ? `<div class="mem-sum">📝 ${esc(mem.summary)}</div>` : ''}<ul class="mem-list">${items.map((x) => `<li><span>${icon[x.kind]} ${esc(describeMemory(x, today))}${x.count > 1 ? ` <small>×${x.count}</small>` : ''}</span><button type="button" class="mem-x" data-forget="${esc(x.id)}" aria-label="이 기억 지우기">✕</button></li>`).join('')}</ul>`;
  return `
    <div class="card memory">
      <h3>🧠 수호신의 기억 <span class="tag">${items.length}/${MEMORY_LIMIT}</span></h3>
      ${list}
      <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
        <button class="ghost" type="button" id="btn-mem-toggle">${mem.on === false ? '기억 켜기' : '기억 끄기'}</button>
        <button class="ghost" type="button" id="btn-mem-clear">모두 잊기</button>
      </div>
      <p class="muted" style="font-size:0.74rem;margin:8px 0 0">기억은 이 기기에만 저장돼요. 전화번호·생년월일·주소처럼 민감한 내용은 기억하지 않고, 대화 ${SUMMARY_EVERY}마디마다 짧게 요약해요. 친구와 공유되지 않아요.</p>
    </div>`;
}

function loadChat() {
  const c = load(CHAT_KEY, null) || { date: null, used: 0, history: [] };
  if (c.date !== state.fortune.dateKey) return { ...c, date: state.fortune.dateKey, used: 0 };
  return c;
}

async function getSample() {
  if (state.sample !== undefined) return state.sample;
  try { state.sample = window.claude?.use ? await window.claude.use('sample') : null; } catch { state.sample = null; }
  return state.sample;
}

function renderChat() {
  const panel = $('[data-panel="chat"]');
  if (!panel || !state.saju) return;
  const info = characterInfo(state.saju, state.profile);
  const stage = heroOptions().stage;
  const c = loadChat();
  const sub = isSubscribed(loadGacha(), state.fortune.dateKey);
  const left = sub ? '무제한' : `${Math.max(0, FREE_CHATS - c.used)}/${FREE_CHATS}`;
  const face = faceSVG(info, stage, 'smile', 40);
  const baseHist = c.history.length ? c.history : [{ role: 'guardian', text: `${speak(zIdx(), 'greet', { index: 1, stage })} 무엇이든 물어봐. ${info.concern.label} 고민도 좋고, 오늘 운세도 좋아!` }];
  const fu = followUp(loadMemory(), state.fortune.dateKey);
  const hist = fu ? [...baseHist, { role: 'guardian', text: `💭 ${fu.text}`, recall: true }] : baseHist;
  panel.innerHTML = `
    <div class="card chat">
      <h3>💬 수호신과 대화 <span class="tag">${state.sample ? 'AI 수호신' : '수호신'} · 오늘 ${left}</span></h3>
      <div class="chat-log" id="chat-log">${hist.map((m) => m.role === 'user' ? `<div class="msg me"><p>${esc(m.text)}</p></div>` : `<div class="msg bot"><div class="av">${face}</div><p>${esc(m.text)}</p></div>`).join('')}</div>
      <div class="chips quick">${QUICK_ASKS.map((q) => `<button class="chip" type="button" data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <form id="chat-form" class="chat-form"><input name="q" type="text" maxlength="200" placeholder="${info.zodiac.name} 수호신에게 물어보기…" autocomplete="off"><button class="primary" type="submit">보내기</button></form>
      <p class="muted" style="font-size:0.74rem;margin:8px 0 0">무료 하루 ${FREE_CHATS}회${SELL_SUBSCRIPTION ? ' · 👑 수호 구독 무제한' : ''}. 수호신의 답은 재미와 마음가짐을 위한 것이며, 의료·법률·투자 결정은 전문가와 상의하세요. 힘든 마음이 들면 ☎ 109 (24시간)</p>
      <button class="ghost" type="button" id="btn-chat-clear" style="margin-top:6px">대화 지우기</button>
    </div>
    ${memoryCard()}`;
  const log = $('#chat-log', panel); log.scrollTop = log.scrollHeight;
  $('#chat-form', panel).addEventListener('submit', (e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) sendChat(q); });
  $$('[data-ask]', panel).forEach((b) => b.addEventListener('click', () => sendChat(b.dataset.ask)));
  $('#btn-chat-clear', panel).addEventListener('click', () => { save(CHAT_KEY, { ...loadChat(), history: [] }); renderChat(); });
  $$('[data-forget]', panel).forEach((b) => b.addEventListener('click', () => { save(MEM_KEY, forget(loadMemory(), b.dataset.forget)); renderChat(); toast('그 기억은 지웠어요'); }));
  $('#btn-mem-toggle', panel).addEventListener('click', () => { const m = loadMemory(); save(MEM_KEY, { ...m, on: m.on === false }); renderChat(); toast(m.on === false ? '수호신이 다시 이야기를 기억해요' : '이제 새 이야기를 기억하지 않아요'); });
  $('#btn-mem-clear', panel).addEventListener('click', () => { if (confirm('수호신의 기억을 모두 지울까요?')) { save(MEM_KEY, forgetAll(loadMemory())); renderChat(); toast('모든 기억을 지웠어요'); } });
}

async function sendChat(text) {
  if (state.chatBusy) return;
  const c = loadChat();
  const sub = isSubscribed(loadGacha(), state.fortune.dateKey);
  if (!sub && c.used >= FREE_CHATS && !isCrisis(text)) { if (SELL_SUBSCRIPTION) { toast('오늘 무료 대화를 모두 썼어요. 내일 또 만나거나 수호 구독으로 무제한 대화할 수 있어요'); openShop(); } else toast('오늘 대화는 여기까지예요. 내일 또 이야기해요'); return; }
  const ctx = chatContext();
  const mem = loadMemory();
  const fu = followUp(mem, state.fortune.dateKey);
  if (fu) ctx.followUp = fu.text; else ctx.recall = recallFor(mem, text, state.fortune.dateKey);
  const history = [...c.history, { role: 'user', text }];
  save(CHAT_KEY, { ...c, history });
  renderChat();
  const log = $('#chat-log');
  const face = faceSVG(characterInfo(state.saju, state.profile), ctx.stage, 'smile', 40);
  const bubble = document.createElement('div');
  bubble.className = 'msg bot'; bubble.innerHTML = `<div class="av">${face}</div><p class="typing">${ctx.zodiacName} 수호신이 생각하는 중…</p>`;
  log.appendChild(bubble); log.scrollTop = log.scrollHeight;
  const p = bubble.querySelector('p');
  let answer;
  state.chatBusy = true;
  try {
    if (isCrisis(text)) answer = crisisReply(ctx.userName);
    else {
      const sample = await getSample();
      if (sample) {
        const msgs = buildMessages(buildInstructions(ctx), c.history, text);
        const res = await sample(msgs, { modelTier: 'quick', cache: false, onText: ({ text: t }) => { p.classList.remove('typing'); p.textContent = t; log.scrollTop = log.scrollHeight; } });
        answer = res.text;
      } else {
        await new Promise((r) => setTimeout(r, 600));
        answer = offlineReply(ctx, text);
      }
    }
  } catch (err) {
    answer = err?.code === 'rate_limited' ? '잠깐 숨 좀 고를게! 조금 뒤에 다시 물어봐 줘.' : offlineReply(ctx, text);
  }
  state.chatBusy = false;
  const c2 = loadChat();
  const fullHistory = [...history, { role: 'guardian', text: answer }];
  save(CHAT_KEY, { ...c2, used: c2.used + (isCrisis(text) ? 0 : 1), history: fullHistory.slice(-30) });
  rememberTurn(text, fullHistory, fu?.mark);
  renderChat();
  grow((g) => complete(g, state.fortune.dateKey, 'chat', qBonus('chat')));
}

// ---------- 단톡 궁합방 · 응원 · 부적 선물 ----------

function teamMembers() {
  const me = { name: state.profile.name || '나', saju: state.saju, info: characterInfo(state.saju, state.profile), me: true, stage: heroOptions().stage };
  const fr = load(FRIENDS_KEY, []).slice(0, 7).map((x) => { const fs = friendSaju(x); return fs.error ? null : { name: x.name, saju: fs, info: characterInfo(fs, { gender: x.gender, concern: 'people' }), stage: x.card?.stage || 2 }; }).filter(Boolean);
  return [me, ...fr];
}

/** 실시간 방 멤버(공개 카드) → 궁합 지도 멤버 */
function liveMembers() {
  const list = state.rt?.members || [];
  const mine = list.find((m) => m.isMe);
  const others = list.filter((m) => !m.isMe && m.card.code !== myCode()).slice(0, 7);
  const me = { name: state.profile.name || '나', saju: state.saju, info: characterInfo(state.saju, state.profile), me: true, stage: heroOptions().stage, peer: mine?.peer };
  return [me, ...others.map((m) => { const sj = cardToSaju(m.card); return { name: m.card.name, saju: sj, info: characterInfo(sj, { gender: m.card.gender, concern: 'people' }), stage: m.card.stage, code: m.card.code, peer: m.peer, live: true }; })];
}

function teamRoom(mem = teamMembers(), min = 3) {
  if (mem.length < min) return null;
  const pairs = [];
  for (let i = 0; i < mem.length; i++) for (let j = i + 1; j < mem.length; j++) pairs.push({ i, j, score: computeCompat(mem[i].saju, mem[j].saju, state.fortune.date).score });
  pairs.sort((a, b) => b.score - a.score);
  const todayEl = state.fortune.todayElement;
  const lucky = mem.map((m, i) => ({ i, v: (m.saju.yongsin === todayEl ? 30 : 0) + (m.saju.weakest === todayEl ? 15 : 0) + Math.round(seededRandom(`${m.name}|${state.fortune.dateKey}`) * 20) })).sort((a, b) => b.v - a.v)[0];
  const sum = [0, 0, 0, 0, 0]; mem.forEach((m) => m.saju.elements.forEach((v, e) => { sum[e] += v; }));
  const teamWeak = sum.indexOf(Math.min(...sum));
  return { mem, pairs, best: pairs[0], worst: pairs[pairs.length - 1], lucky: lucky.i, teamWeak, sum };
}

function teamSVG(t) {
  const n = t.mem.length; const cx = 200; const cy = 190; const R = 130;
  const pos = t.mem.map((_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; });
  const lines = t.pairs.map((p) => {
    const [x1, y1] = pos[p.i]; const [x2, y2] = pos[p.j];
    if (p.score >= 75) return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff4d8d" stroke-width="3" opacity="0.85"/>`;
    if (p.score < 48) return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#00e5ff" stroke-width="2" stroke-dasharray="6 6" opacity="0.8"/>`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/>`;
  }).join('');
  const nodes = t.mem.map((m, i) => {
    const [x, y] = pos[i];
    const { defs, body } = characterMarkup(m.info, { stage: m.stage, mood: i === t.lucky ? 'excited' : 'smile', aura: false });
    return `<g transform="translate(${x - 36} ${y - 40})"><svg viewBox="40 56 240 240" width="72" height="72"><defs>${defs}</defs>${body}</svg></g>
      ${i === t.lucky ? `<text x="${x}" y="${y - 44}" font-size="18" text-anchor="middle">👑</text>` : ''}
      <text x="${x}" y="${y + 46}" font-size="12" font-weight="800" fill="#fff" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">${esc(m.name)}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><rect width="400" height="400" rx="24" fill="#120c2a"/>
    <text x="200" y="28" font-size="15" font-weight="900" fill="#ffc93c" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">12지신 강림 · 단톡 궁합방</text>
    ${lines}${nodes}
    <text x="200" y="388" font-size="10" fill="#9a94c4" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">분홍 실선: 찰떡 · 파란 점선: 티격태격 · 👑 오늘의 행운 멤버</text></svg>`;
}

function teamCardHTML() {
  const rt = state.rt || {};
  const inRoom = !!rt.room;
  const live = inRoom ? liveMembers() : null;
  const t = inRoom ? teamRoom(live, 2) : teamRoom();
  const status = rt.roomCap === false ? '로컬 체험' : inRoom ? `🟢 실시간 ${live.length}명` : '대기';
  const roomBox = inRoom
    ? `<div class="rt-room"><span>방 코드 <b class="code">${esc(rt.room.name)}</b> · 접속 ${live.length}명</span>
        <div class="actions"><button class="ghost" type="button" id="btn-room-invite">초대 문구 복사</button><button class="ghost" type="button" id="btn-room-leave">나가기</button></div></div>`
    : `<form class="rt-join" id="room-form" autocomplete="off">
        <input name="code" type="text" maxlength="8" placeholder="방 코드 6자리" aria-label="방 코드">
        <button class="primary" type="submit">입장</button>
        <button class="ghost" type="button" id="btn-room-new">새 방 만들기</button>
      </form>`;
  const liveList = inRoom ? `<div class="rt-members">${live.map((m, i) => `<div class="rt-mem${m.me ? ' me' : ''}">
      <span class="nm">${m.me ? '⭐ ' : ''}${esc(m.name)}</span><span class="muted">${esc(m.info.zodiac.name)}띠 · ${esc(stageName(m.stage || 1, m.info.female))}</span>
      ${m.me ? '<span class="tag">나</span>' : `<button class="chip" type="button" data-live-cheer="${i}" ${rt.roomCheered?.[m.code] ? 'disabled' : ''}>${rt.roomCheered?.[m.code] ? '응원 완료' : '📣 응원'}</button>`}
    </div>`).join('')}</div>` : '';
  if (t) state.team = t;
  const mapPart = t ? (() => {
    const nm = (k) => t.mem[k].name;
    return `<div class="team-map">${teamSVG(t)}</div>
    <ul class="reasons">
      <li><b>👑 오늘의 행운 멤버</b> ${esc(nm(t.lucky))} — 오늘 점심 메뉴는 ${esc(josa(nm(t.lucky), '이/가'))} 정해!</li>
      <li><b>💗 찰떡 듀오</b> ${esc(nm(t.best.i))} × ${esc(nm(t.best.j))} <em>${t.best.score}점</em></li>
      ${t.pairs.length > 1 ? `<li><b>⚡ 티격태격 듀오</b> ${esc(nm(t.worst.i))} × ${esc(nm(t.worst.j))} <em>${t.worst.score}점</em></li>` : ''}
      <li><b>☯ 팀에 부족한 기운</b> ${ELEMENT_HANJA[t.teamWeak]} ${ELEMENT_KO[t.teamWeak]} → 팀 부적으로 채워요</li>
    </ul>
    <div class="actions" style="margin-top:10px">
      <button class="primary" type="button" id="btn-team-png">궁합 지도 이미지 저장</button>
      ${inRoom ? '' : '<button class="ghost" type="button" id="btn-team-invite">단톡방 초대 문구 복사</button>'}
      <button class="ghost" type="button" id="btn-team-charm">팀 부적 받기</button>
    </div>`;
  })() : `<p class="muted" style="margin:8px 0 0">${inRoom ? '친구가 같은 방 코드로 들어오면 궁합 지도가 실시간으로 그려져요. 초대 문구를 단톡방에 붙여 넣어 보세요!' : '방 코드로 친구들과 실시간 입장하거나, 친구를 2명 이상 추가하면 단톡 궁합 지도가 만들어져요.'}</p>`;
  return `<div class="card team">
    <h3>👥 단톡 궁합방 <span class="tag">${status}</span></h3>
    ${rt.roomCap === false ? '<p class="muted" style="font-size:0.78rem;margin:0 0 8px">이 화면에서는 실시간 연결을 쓸 수 없어 추가한 친구들로 궁합 지도를 보여 드려요.</p>' : roomBox}
    ${inRoom ? `<label class="rt-msg">응원 메시지 <select id="cheer-msg">${CHEER_MESSAGES.map((m) => `<option value="${m.key}" ${state.cheerMsg === m.key ? 'selected' : ''}>${esc(m.text)}</option>`).join('')}</select></label>` : ''}
    ${liveList}
    ${mapPart}
    <p class="muted" style="font-size:0.74rem;margin:6px 0 0">방에는 이름·띠·오행 비율·캐릭터 단계만 공유돼요. 생년월일과 사주 원본은 이 기기에만 남습니다.</p>
  </div>`;
}

// ---------- 실시간 연결 · 응원 우편함 ----------

function loadRT() { return { code: null, claimed: [], used: { date: null, n: 0 }, inbox: [], sent: {}, ...(load(RT_KEY, null) || {}) }; }
function myCode() {
  const rt = loadRT();
  if (!rt.code) { rt.code = makeCode(); save(RT_KEY, rt); }
  return rt.code;
}
function myCard() { return publicCard(state.saju, state.profile, heroOptions().stage, myCode()); }
function appUrl() { return location.href.split('?')[0].split('#')[0]; }
async function copyText(msg, ok) { try { await navigator.clipboard.writeText(msg); toast(ok); } catch { toast(msg); } }

async function initRealtime() {
  if (!state.saju) return;
  state.rt = state.rt || {};
  myCode();
  // URL ?room=xxxxxx 로 들어오면 바로 입장
  const q = normalizeCode(new URLSearchParams(location.search).get('room'));
  if (q && !state.rt.room) enterRoom(q);
  if (state.rt.mailboxTried) return;
  state.rt.mailboxTried = true;
  const mb = await openMailbox();
  state.rt.mailbox = mb;
  if (!mb) { renderCompat(); return; }
  try { await mb.register(myCard()); state.rt.registered = true; } catch { state.rt.registered = false; }
  state.rt.unlisten?.();
  try {
    state.rt.unlisten = mb.listen(myCode(), (list) => receiveCheers(list.map((c) => ({ ...c, name: c.fromName }))), () => { state.rt.mailboxError = true; });
  } catch { state.rt.mailboxError = true; }
  renderCompat();
}

/** 받은 응원 → 하루 5번까지 부족한 기운 충전 */
function receiveCheers(list) {
  const rt = loadRT();
  const dk = state.fortune.dateKey;
  if (rt.used.date !== dk) rt.used = { date: dk, n: 0 };
  const fresh = pendingCheers(list, rt.claimed, dk, rt.used.n);
  // 한도를 넘은 오늘 응원도 우편함에는 보여 줌
  const extra = list.filter((c) => c.date === dk && !rt.claimed.includes(c.id) && !fresh.includes(c));
  if (!fresh.length && !extra.length) return;
  fresh.forEach((c, i) => {
    rt.claimed.push(c.id); rt.used.n += 1;
    rt.inbox.unshift({ id: c.id, name: c.name, msg: c.msg, date: dk, charged: true });
    setTimeout(() => charge(state.saju.weakest, CHEER_CHARGE, `cheer-in-${c.id}`, `📣 ${c.name}의 응원 "${c.msg}"`), 400 + i * 2600);
  });
  extra.forEach((c) => { rt.claimed.push(c.id); rt.inbox.unshift({ id: c.id, name: c.name, msg: c.msg, date: dk, charged: false }); });
  rt.claimed = rt.claimed.slice(-300); rt.inbox = rt.inbox.slice(0, 20);
  save(RT_KEY, rt);
  if (fresh.length) grow((g) => complete(g, dk, 'social', qBonus('social')));
  renderCompat();
}

async function enterRoom(code) {
  state.rt = state.rt || {};
  if (state.rt.room) { if (state.rt.room.name === code) return; state.rt.room.leave(); state.rt.room = null; }
  toast('단톡 궁합방에 연결하는 중…');
  const room = await joinTeamRoom(code, myCard(), {
    onMembers: (list) => {
      const before = (state.rt.members || []).length;
      state.rt.members = list;
      if (list.length > before && before) toast(`👋 새 친구가 궁합방에 들어왔어요 (${list.length}명)`);
      const typing = document.activeElement?.matches?.('[data-panel="compat"] input, [data-panel="compat"] select');
      if (state.lastTab === 'compat' && !typing) renderCompat();
    },
    onCheer: ({ from, msg }) => receiveCheers([{ id: from.code ? cheerId(myCode(), from.code, state.fortune.dateKey) : `room-${from.name}-${state.fortune.dateKey}`, name: from.name, msg, date: state.fortune.dateKey, at: Date.now() }]),
  });
  if (!room) { state.rt.roomCap = false; toast('이 화면에서는 실시간 방을 열 수 없어요. 추가한 친구들로 궁합 지도를 보여 드릴게요'); renderCompat(); return; }
  state.rt.roomCap = true;
  state.rt.room = room;
  state.rt.roomCheered = {};
  toast(`🟢 방 ${code}에 입장했어요. 초대 문구를 단톡방에 공유해 보세요!`);
  grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')));
  renderCompat();
}

function leaveRoom() {
  state.rt?.room?.leave();
  if (state.rt) { state.rt.room = null; state.rt.members = []; }
  renderCompat();
}

function liveCheer(i) {
  const m = liveMembers()[i];
  if (!m || m.me || !state.rt?.room) return;
  state.rt.roomCheered = state.rt.roomCheered || {};
  if (state.rt.roomCheered[m.code]) return;
  state.rt.roomCheered[m.code] = true;
  const key = state.cheerMsg || CHEER_MESSAGES[0].key;
  state.rt.room.cheer(m.code, key);
  // 방 밖에 있어도 받도록 우편함에도 남김
  state.rt.mailbox?.send(m.code, myCard(), key, state.fortune.dateKey).catch(() => {});
  grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')), `📣 ${m.name}에게 "${cheerText(key)}" 응원이 실시간으로 도착했어요!`);
  setTimeout(() => charge(state.saju.yongsin, 1, 'cheer-out', '💞 베푼 응원의 기운'), 2300);
  renderCompat();
}

function mailboxHTML() {
  const rt = loadRT(); const st = state.rt || {};
  const dk = state.fortune.dateKey;
  const used = rt.used.date === dk ? rt.used.n : 0;
  const online = st.mailbox && st.registered;
  const inbox = rt.inbox.slice(0, 5);
  return `<div class="card mailbox">
    <h3>📮 응원 우편함 <span class="tag">${online ? '🟢 실제 전달' : st.mailboxTried ? '로컬 체험' : '연결 중…'}</span></h3>
    <div class="rt-code">내 수호신 코드 <b class="code">${esc(myCode())}</b> <button class="ghost" type="button" id="btn-code-copy">코드 공유</button></div>
    <form class="rt-join" id="code-friend-form" autocomplete="off">
      <input name="code" type="text" maxlength="8" placeholder="친구의 수호신 코드" aria-label="친구 수호신 코드">
      <button class="primary" type="submit">코드로 친구 추가</button>
    </form>
    <p class="muted" style="font-size:0.78rem;margin:6px 0">받은 응원 오늘 <b>${used}/${CHEER_DAILY_LIMIT}</b> · 응원 1번마다 부족한 기운 ${ELEMENT_HANJA[state.saju.weakest]} ${ELEMENT_KO[state.saju.weakest]} +${CHEER_CHARGE} 충전</p>
    ${inbox.length ? `<ul class="inbox">${inbox.map((c) => `<li><b>${esc(c.name)}</b> ${esc(c.msg)} <span class="muted">${c.date === dk ? (c.charged ? '충전 완료' : '오늘 한도 초과') : esc(c.date)}</span></li>`).join('')}</ul>` : '<p class="muted" style="margin:0;font-size:0.82rem">아직 받은 응원이 없어요. 코드를 친구에게 보내 서로 응원을 주고받아 보세요!</p>'}
    ${online ? '' : '<p class="muted" style="font-size:0.72rem;margin:6px 0 0">실제 전달은 로그인된 미리보기·정식 앱에서 작동해요. 지금은 응원을 보내면 답례 응원을 바로 체험할 수 있어요.</p>'}
  </div>`;
}

async function addFriendByCode(raw) {
  const code = normalizeCode(raw);
  if (!code) { toast('수호신 코드는 6자리예요 (예: k3m9qa)'); return; }
  if (code === myCode()) { toast('내 코드예요. 친구의 코드를 넣어 주세요'); return; }
  const mb = state.rt?.mailbox;
  if (!mb) { toast('지금은 코드 조회를 쓸 수 없어요. 생일로 친구를 추가해 주세요'); return; }
  let card = null;
  try { card = await mb.lookup(code); } catch { /* 아래에서 안내 */ }
  if (!card) { toast('그 코드의 수호신을 찾지 못했어요. 친구가 앱을 한 번 열었는지 확인해 주세요'); return; }
  const list = load(FRIENDS_KEY, []).filter((f) => f.code !== code);
  list.unshift({ name: card.name, gender: card.gender, code, card });
  save(FRIENDS_KEY, list.slice(0, 12));
  state.compatIdx = 0;
  toast(`💞 ${card.name}의 ${ZODIAC[card.branch].name} 수호신과 친구가 되었어요!`);
  renderCompat();
  grow((g) => complete(g, state.fortune.dateKey, 'compat', qBonus('compat')));
  setTimeout(() => { processDexRewards(); renderCompat(); }, 50);
}

function friendSocialHTML(fr, idx, { noCheer = false } = {}) {
  const soc = load(SOC_KEY, { stickers: 0, cheers: {}, gifts: {} });
  const k = `${state.fortune.dateKey}|${fr.name}`;
  const cheered = soc.cheers?.[k]; const gifted = soc.gifts?.[k];
  return `<div class="react">
    <div class="dlg-title">${noCheer ? '🎁 선물 · 📣 응원 메시지' : '📣 응원 · 🎁 선물'}</div>
    <div class="actions">
      ${noCheer ? '' : `<button class="${cheered ? 'ghost' : 'primary'}" type="button" data-cheer="${idx}" ${cheered ? 'disabled' : ''}>${cheered ? '오늘 응원 완료' : `📣 ${esc(fr.name)} 응원하기`}</button>`}
      <button class="ghost" type="button" data-gift="${idx}" ${gifted ? 'disabled' : ''}>${gifted ? '오늘 선물 완료' : '🎁 부적 선물하기'}</button>
    </div>
    ${fr.code && state.rt?.mailbox ? `<label class="rt-msg">응원 메시지 <select id="cheer-msg">${CHEER_MESSAGES.map((m) => `<option value="${m.key}" ${state.cheerMsg === m.key ? 'selected' : ''}>${esc(m.text)}</option>`).join('')}</select></label>
    <p class="muted" style="font-size:0.74rem;margin:6px 0 0">🟢 ${esc(fr.name)}의 우편함으로 <b>실제로 전달</b>돼요. 친구가 응원을 보내 주면 내 부족한 기운이 충전됩니다.</p>`
    : `<p class="muted" style="font-size:0.74rem;margin:6px 0 0">응원을 보내면 친구의 답례 응원이 돌아와 <b>내 부족한 기운이 충전</b>돼요. ${fr.code ? '(지금은 연결이 없어 답례를 바로 체험)' : '(생일로 추가한 친구는 체험 모드 · 📮 수호신 코드로 추가하면 실제 전달)'}</p>`}
  </div>`;
}

function doCheer(idx) {
  const fr = load(FRIENDS_KEY, [])[idx]; if (!fr) return;
  const soc = load(SOC_KEY, { stickers: 0, cheers: {}, gifts: {} }); soc.cheers = soc.cheers || {};
  const k = `${state.fortune.dateKey}|${fr.name}`; if (soc.cheers[k]) return;
  soc.cheers[k] = true; soc.cheerCount = (soc.cheerCount || 0) + 1; save(SOC_KEY, soc);
  const fs = friendSaju(fr);
  const mb = state.rt?.mailbox;
  if (fr.code && mb) {
    const key = state.cheerMsg || CHEER_MESSAGES[0].key;
    mb.send(fr.code, myCard(), key, state.fortune.dateKey)
      .then(() => {
        grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')), `📮 ${fr.name}의 우편함에 "${cheerText(key)}" 응원이 도착했어요!`);
        setTimeout(() => charge(state.saju.yongsin, 1, 'cheer-out', '💞 베푼 응원의 기운'), 2300);
      })
      .catch(() => {
        const s2 = load(SOC_KEY, { stickers: 0, cheers: {}, gifts: {} }); delete s2.cheers[k]; save(SOC_KEY, s2);
        toast('응원 전달에 실패했어요. 잠시 뒤 다시 보내 주세요'); renderCompat();
      });
    renderCompat();
    return;
  }
  grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')), `📣 ${fr.name}에게 응원을 보냈어요!`);
  setTimeout(() => charge(state.saju.weakest, 3, `cheer-${fr.name}`, `💞 ${fr.name}의 ${josa(ZODIAC[fs.pillars.year.branch].name, '이/가')} 답례 응원`), 2300);
  renderCompat();
}

function giftCardSVG(t, fr) {
  const c = characterInfo(state.saju, state.profile).concern;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520" width="360" height="520"><rect width="360" height="520" rx="26" fill="#120c2a"/>
    <rect x="10" y="10" width="340" height="500" rx="20" fill="none" stroke="${RARITY_COLOR[t.rarity.key]}" stroke-width="3"/>
    <text x="180" y="46" font-size="16" font-weight="900" fill="#ffc93c" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">🎁 12지신 강림 · 부적 선물</text>
    <g transform="translate(105 64) scale(0.5)">${renderTalismanSVG(t).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>
    <text x="180" y="360" font-size="18" font-weight="900" fill="#fff" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">To. ${esc(fr.name)}</text>
    <text x="180" y="392" font-size="14" fill="#cfcaf2" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">${esc(t.rarity.label)} ${esc(t.type.label)}부 · ${esc(t.type.meaning)}</text>
    <text x="180" y="430" font-size="15" fill="#ffe39a" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">"네 앞길에 좋은 기운만 가득하길!"</text>
    <text x="180" y="470" font-size="13" fill="#9a94c4" text-anchor="middle" font-family="'Noto Sans KR', sans-serif">From. ${esc(state.profile.name || '친구')}</text></svg>`;
}

function doGift(idx) {
  const fr = load(FRIENDS_KEY, [])[idx]; if (!fr) return;
  const list = load(COLLECTION_KEY, []).slice(0, 6);
  if (!list.length) { toast('선물할 부적이 없어요. 운명 뽑기로 먼저 부적을 모아 보세요!'); return; }
  const el = document.createElement('div');
  el.className = 'evo-modal';
  el.innerHTML = `<div class="evo-box"><h3 style="margin-top:0">🎁 ${esc(fr.name)}에게 줄 부적 고르기</h3>
    <div class="equip-list">${list.map((r, i) => `<button type="button" data-pick="${i}">${renderTalismanSVG(charmFromRecord(r))}</button>`).join('')}</div>
    <p class="muted" style="font-size:0.75rem">하루 1번 무료 선물 · 친구 고민에 맞춘 부적 선물은 준비 중</p>
    <button class="ghost" type="button" data-pick="x" style="width:100%">닫기</button></div>`;
  document.body.appendChild(el);
  el.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.pick === 'x') { el.remove(); return; }
    const t = charmFromRecord(list[Number(b.dataset.pick)]);
    const soc = load(SOC_KEY, { stickers: 0, cheers: {}, gifts: {} }); soc.gifts = soc.gifts || {};
    soc.gifts[`${state.fortune.dateKey}|${fr.name}`] = true; soc.giftCount = (soc.giftCount || 0) + 1; save(SOC_KEY, soc);
    el.remove();
    const card = giftCardSVG(t, fr);
    const m = document.createElement('div'); m.className = 'evo-modal';
    m.innerHTML = `<div class="evo-box"><div class="gift-card">${card}</div><div class="actions" style="justify-content:center"><button class="primary" type="button" data-g="png">선물 카드 저장</button><button class="ghost" type="button" data-g="copy">선물 문구 복사</button><button class="ghost" type="button" data-g="close">닫기</button></div></div>`;
    document.body.appendChild(m);
    m.querySelector('[data-g=png]').addEventListener('click', () => downloadSVGAsPNG(card, `gift-${fr.name}.png`, 2));
    m.querySelector('[data-g=copy]').addEventListener('click', async () => { const msg = `🎁 ${fr.name}에게 ${t.rarity.label} ${t.type.label}부(${t.type.hanja})를 선물했어! "${t.type.meaning}" ✦ 12지신 강림 ${location.href.split('?')[0].split('#')[0]}`; try { await navigator.clipboard.writeText(msg); toast('선물 문구를 복사했어요'); } catch { toast(msg); } });
    m.querySelector('[data-g=close]').addEventListener('click', () => { m.remove(); renderCompat(); });
    grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')), `🎁 ${fr.name}에게 부적을 선물했어요!`);
    setTimeout(() => charge(state.saju.yongsin, 2, 'gift', '🎁 베푼 기운'), 2300);
  }));
}

// ---------- 성장 가속 · 시련 통계 ----------

function boostNow() {
  const g = load(GROWTH_KEY, null);
  return growthBoost(g?.streak?.count || 0, load(FRIENDS_KEY, []).length);
}

function qBonus(key) {
  const q = QUESTS.find((x) => x.key === key);
  return q ? Math.round(q.exp * (boostNow().total - 1)) : 0;
}

function trialStats() {
  const g = load(GROWTH_KEY, null) || {};
  return {
    streakBest: g.streak?.best || 0,
    friends: load(FRIENDS_KEY, []).length,
    spots: load(FENG_KEY, { visits: 0 }).visits || 0,
    stickers: load(SOC_KEY, { stickers: 0 }).stickers || 0,
    journey: load(JOURNEY_KEY, { done: 0 }).done || 0,
    dex: state.saju ? currentDex().count : 1,
  };
}

// ---------- 고민 해결 여정 ----------

function loadJourney() {
  const j = load(JOURNEY_KEY, null);
  if (!j || j.concern !== state.profile.concern) return emptyJourney(state.profile.concern);
  return j;
}

function journeyCardHTML() {
  const j = loadJourney();
  const info = characterInfo(state.saju, state.profile);
  const c = info.concern;
  const doneToday = j.lastDate === state.fortune.dateKey;
  const n = Math.min(j.done - (doneToday ? 1 : 0), JOURNEY_DAYS - 1);
  const step = journeyStep(c.key, Math.max(0, doneToday ? j.done - 1 : j.done), state.saju.yongsin);
  const pct = Math.round((j.done / JOURNEY_DAYS) * 100);
  const chapters = JOURNEYS[c.key].chapters;
  if (j.done >= JOURNEY_DAYS) return `<div class="card journey"><h3>🏆 ${c.label} 고민 해결 여정 완주!</h3><p>30일 동안 함께 걸었어요. 수호신이 당신의 ${josa(c.label, '을/를')} 끝까지 응원합니다. '정보 수정'에서 새 고민을 고르면 새 여정이 시작돼요.</p></div>`;
  return `<div class="card journey">
    <h3>🧭 ${c.label} 고민 해결 여정 <span class="tag">${j.done} / ${JOURNEY_DAYS}일</span></h3>
    <div class="exp"><div class="exp-fill" style="width:${pct}%;background:linear-gradient(90deg,#8fd4b6,#f4a6bd)"></div><span>${chapters.map((ch, i) => (i === step.chapterIndex ? `▶ ${ch}` : ch)).join(' · ')}</span></div>
    <div class="j-step ${doneToday ? 'done' : ''}">
      <small class="muted">${step.chapter} · ${step.stepNo}걸음</small>
      <b>${step.title}</b>
      <p class="muted" style="margin:4px 0 0;font-size:0.84rem">💡 ${step.why}</p>
    </div>
    ${doneToday ? `<p class="muted" style="margin:8px 0 0;text-align:center">✅ 오늘 한 걸음 완료! ${josa(info.zodiac.name, '이/가')} 내일 다음 걸음을 준비해 둘게요.</p>` : '<button class="primary" type="button" id="btn-journey" style="width:100%;margin-top:10px">했어요! 한 걸음 완료 ✓</button>'}
  </div>`;
}

function doJourneyStep() {
  const res = completeStep(loadJourney(), state.fortune.dateKey);
  if (!res.advanced) return;
  save(JOURNEY_KEY, res.journey);
  const c = characterInfo(state.saju, state.profile).concern;
  const lead = res.finished ? `🏆 ${c.label} 여정 완주!` : res.chapterDone ? `📖 여정 ${res.journey.done / 10}장 완주!` : `🧭 ${c.label} 해결에 한 걸음 더`;
  grow((g) => complete(g, state.fortune.dateKey, 'journey', qBonus('journey')), lead);
  setTimeout(() => charge(state.saju.yongsin, 3, 'journey', '🧭 여정'), 2300);
  if (res.chapterDone) {
    const rarity = res.finished ? 'legend' : res.journey.done >= 20 ? 'epic' : 'rare';
    const t = createTalisman(state.saju, state.fortune, { type: c.talisman, theme: 'classic', element: state.saju.yongsin, rarity });
    const list = load(COLLECTION_KEY, []); list.unshift({ ...recordOf(t), label: `여정 보상 ${t.rarity.label} ${t.type.label}부` }); save(COLLECTION_KEY, trimCollection(list, 80));
  }
  renderToday();
}

function todoCardHTML() {
  const g = loadGacha();
  const j = loadJourney();
  const q = (load(GROWTH_KEY, null)?.quests || {})[state.fortune.dateKey] || {};
  const items = [
    { k: 'draw', icon: '🔮', label: '운명 뽑기로 부적 받기', done: g.freeUsed > 0 },
    { k: 'journey', icon: '🧭', label: '고민 해결 한 걸음', done: j.lastDate === state.fortune.dateKey },
    { k: 'friend', icon: '💞', label: '친구에게 스티커·궁합', done: !!(q.social || q.compat) },
    { k: 'feng', icon: '🗺️', label: '오늘의 기운 스팟 (선택)', done: !!q.spot },
  ];
  const doneN = items.slice(0, 3).filter((x) => x.done).length;
  return `<div class="card todo">
    <h3>✅ 오늘 할 일 <span class="tag">${doneN} / 3</span></h3>
    ${items.map((x) => `<button type="button" class="todo-item ${x.done ? 'done' : ''}" data-todo="${x.k}"><span>${x.done ? '✅' : x.icon} ${x.label}</span><b>${x.done ? '완료' : '하러 가기 →'}</b></button>`).join('')}
    ${doneN === 3 ? '<p class="muted" style="margin:8px 0 0;text-align:center">🎉 오늘의 할 일 끝! 수호신이 아주 기뻐해요.</p>' : ''}
  </div>`;
}

/** 첫 가입 직후: 나의 사주 한 장 요약 → 수호신 소환 (사주앱을 연 이유부터 먼저 해소) */
function showSajuCard() {
  const s = state.saju; const f = state.fortune; const L = f.layers;
  const prof = DAY_MASTER_PROFILE[s.dayMaster];
  const th = (p) => pillarTheme(s, p);
  const order = [['hour', '시'], ['day', '일'], ['month', '월'], ['year', '년']];
  const pillars = order.map(([k, cap]) => { const p = s.pillars[k]; return `<div class="sc-p"><small>${cap}</small>${p ? `<b>${STEMS[p.stem]}</b><b>${BRANCHES[p.branch]}</b>` : '<b>?</b><b>?</b>'}</div>`; }).join('');
  const els = s.elements.map((v, e) => `<i style="flex:${Math.max(v, 3)};background:${EL_COLORS[e]}" title="${ELEMENT_KO[e]} ${v}%"></i>`).join('');
  const el = document.createElement('div');
  el.className = 'evo-modal';
  el.innerHTML = `<div class="evo-box saju-card">
    <p class="muted" style="margin:0">${state.profile.name ? `${esc(state.profile.name)}님의` : '나의'} 사주 한 장 요약</p>
    <div class="sc-pillars">${pillars}</div>
    ${(() => { const ps = personNow(); return `<h3 style="margin:8px 0 4px">${esc(ps.headline)}</h3>${ps.lines.map((l) => `<p style="margin:0 0 6px;font-size:0.88rem;line-height:1.6">${esc(l)}</p>`).join('')}`; })()}
    <div class="sc-els">${els}</div>
    <p class="muted" style="font-size:0.76rem;margin:4px 0 10px">${s.elements.map((v, e) => `${ELEMENT_HANJA[e]}${v}`).join(' · ')} · 필요한 기운 ${ELEMENT_HANJA[s.yongsin]} ${ELEMENT_KO[s.yongsin]}</p>
    <ul class="sc-list">
      ${L.daewoon ? `<li><span>🏔️ 지금 대운</span><b>${L.daewoon.startAge}~${L.daewoon.endAge}세 · ${th(L.daewoon.pillar).theme}의 10년</b></li>` : ''}
      ${(() => { const nx = timelineData().next; return nx ? `<li><span>🎁 ${nx.sajuYear}년</span><b>${th(nx.year.pillar).god} · ${th(nx.year.pillar).theme} (${nx.year.score}점)</b></li>` : ''; })()}
      <li><span>📅 올해</span><b>${th(L.year.pillar).god} · ${th(L.year.pillar).theme} (${L.year.score}점)</b></li>
      <li><span>🌙 이달</span><b>${f.period.term}부터 · ${th(L.month.pillar).theme} (${L.month.score}점)</b></li>
      <li><span>☀️ 오늘</span><b>${f.info.title} (${f.scores.total}점)</b></li>
    </ul>
    <button class="primary" type="button" style="width:100%">🐉 이 사주를 지키는 수호신 만나기</button>
    <p class="muted" style="font-size:0.72rem;margin:8px 0 0">생년월일과 사주 원본은 이 기기에만 저장돼요.</p></div>`;
  document.body.appendChild(el);
  hit('saju');
  el.querySelector('button').addEventListener('click', () => { el.remove(); showSummon(); });
}

function showSummon() {
  const info = characterInfo(state.saju, state.profile);
  const c = info.concern;
  const svg = renderCharacterSVG(info, { stage: 1, width: 240, backdrop: true, animate: true, mood: 'excited' });
  const pers = personalityOf(zIdx());
  const el = document.createElement('div');
  el.className = 'evo-modal';
  el.innerHTML = `<div class="evo-box summon">
    <p class="muted" style="margin:0">12지신 강림</p>
    <div class="summon-stage">${svg}</div>
    <h3 style="margin:6px 0">${info.zodiac.name}띠 수호신 <span style="color:var(--gold)">${info.name}</span> 강림!</h3>
    ${speechBubble([speak(zIdx(), 'greet', { index: 0, stage: 1 }), `${state.profile.name || '주인'}의 ${c.label} 고민, 오늘부터 30일 동안 매일 한 걸음씩 같이 풀어 가자!`])}
    <div class="summon-plan">${JOURNEYS[c.key].chapters.map((ch, i) => `<div><b>${i + 1}장</b><span>${ch}</span><small>${i * 10 + 1}~${i * 10 + 10}일</small></div>`).join('')}</div>
    <p class="muted" style="font-size:0.82rem">매일 할 일은 ${PATH.length}가지예요<br>${PATH.map((s) => `<b>${s.icon} ${s.short}</b>`).join(' → ')}<br>손가락이 다음에 누를 곳을 알려 줘요.</p>
    <button class="primary" type="button" style="width:100%">시작하기 ✦</button></div>`;
  document.body.appendChild(el);
  hit('summon');
  el.querySelector('button').addEventListener('click', () => { el.remove(); selectTab('today'); });
}

// ---------- 🧪 전체 미리보기 갤러리 (테스트용) ----------
// 12지신 캐릭터(띠 12 × 진화 14단계 × 성별 × 오행), 부적(종류 6 × 등급 5 × 테마 2), 이모티콘(표정 8 × 스타일 × 등급), 한정 소품 11종을 한 화면에서 확인
function galState() {
  state.gal = state.gal || { img: true, set: true, tab: 'char', stage: 2, gender: state.profile.gender || 'female', el: STEM_ELEMENT[state.saju.dayMaster], theme: 'neon', style: 'neon', rarity: 'epic', zodiac: state.saju.pillars.year.branch };
  return state.gal;
}

/** 견본용 사주: 띠(연지)와 오행(일간)만 바꾼 복사본 */
function galSaju(branch, el) {
  const s = state.saju;
  return { ...s, dayMaster: el * 2, pillars: { ...s.pillars, year: { ...s.pillars.year, branch } } };
}

function renderGallery() {
  const panel = $('[data-panel="gallery"]');
  if (!panel || !state.saju) return;
  const g = galState(); const f = state.fortune;
  const chip = (group, val, label, on) => `<button type="button" class="chip" data-gal-${group}="${val}" aria-pressed="${on}">${label}</button>`;
  const profile = { gender: g.gender, concern: state.profile.concern };
  const tabs = [['char', '🐉 12지신'], ['charm', '📜 부적'], ['emote', '😊 이모티콘'], ['season', '🏮 한정소품']];
  const stageChips = `<div class="gal-row"><span>진화</span><div class="chips">${STAGES.map((st) => chip('stage', st.stage, `${st.stage}`, g.stage === st.stage)).join('')}</div></div>`;
  const elChips = `<div class="gal-row"><span>오행</span><div class="chips">${[0, 1, 2, 3, 4].map((e) => chip('el', e, `${ELEMENT_HANJA[e]} ${ELEMENT_KO[e]}`, g.el === e)).join('')}</div></div>`;
  const genderChips = `<div class="gal-row"><span>성별</span><div class="chips">${chip('gender', 'female', '여성', g.gender === 'female')}${chip('gender', 'male', '남성', g.gender === 'male')}</div></div>`;
  const zChips = `<div class="gal-row"><span>띠</span><div class="chips">${ZODIAC.map((z, b) => chip('zodiac', b, z.name, g.zodiac === b)).join('')}</div></div>`;
  let controls = ''; let grid = '';
  if (g.tab === 'char') {
    controls = `<div class="gal-row"><span>그림</span><div class="chips">${chip('img', 'on', '이미지 우선', g.img)}${chip('img', 'off', '코드 그림만', !g.img)}</div></div>${stageChips}${elChips}${genderChips}`;
    grid = ZODIAC.map((z, b) => {
      const info = characterInfo(galSaju(b, g.el), profile);
      return `<figure class="gal-item">${renderCharacterSVG(info, { stage: g.stage, width: 150, backdrop: true, mood: 'smile', noImage: !g.img })}<figcaption><b>${z.name}(${z.hanja})</b><small>${stageName(g.stage, info.female)} · ${info.name}</small></figcaption></figure>`;
    }).join('');
  } else if (g.tab === 'charm') {
    controls = `<div class="gal-row"><span>테마</span><div class="chips">${chip('theme', 'classic', '전통 주사', g.theme === 'classic')}${chip('theme', 'neon', '네온 2099', g.theme === 'neon')}</div></div>${elChips}`;
    grid = TALISMAN_TYPES.map((t) => RARITIES.map((r) => {
      const tl = createTalisman(state.saju, f, { type: t.key, rarity: r.key, theme: g.theme, element: g.el });
      return `<figure class="gal-item charm">${renderTalismanSVG(tl)}<figcaption><b style="color:${r.color}">${r.label}</b><small>${t.label}부 · ${r.key === 'common' ? '글자만' : EMBLEM_NAME[t.key]}${r.key === 'epic' ? '+팔괘' : r.key === 'legend' ? '+금빛 날개' : r.key === 'myth' ? '+12지신 고리' : ''}</small></figcaption></figure>`;
    }).join('')).join('');
  } else if (g.tab === 'emote') {
    controls = `<div class="gal-row"><span>스타일</span><div class="chips">${chip('style', 'neon', '네온', g.style === 'neon')}${chip('style', 'sticker', '스티커', g.style === 'sticker')}</div></div><div class="gal-row"><span>등급</span><div class="chips">${RARITIES.map((r) => chip('rarity', r.key, r.label, g.rarity === r.key)).join('')}</div></div>${zChips}${stageChips}`;
    grid = EMOTES.map((e) => `<figure class="gal-item">${renderEmoticonSVG(galSaju(g.zodiac, g.el), f, { mood: e.key, style: g.style, rarity: g.rarity, stage: g.stage, profile, caption: e.label })}<figcaption><b>${e.label}</b><small>${MOOD_PROP[e.key]}</small></figcaption></figure>`).join('');
  } else {
    controls = `<div class="gal-row"><span>구성</span><div class="chips">${chip('set', 'item', '무료 소품만', !g.set)}${chip('set', 'set', '꾸미기 세트(장면+효과)', g.set)}</div></div>${zChips}${stageChips}${genderChips}`;
    grid = Object.entries(SEASON_PACKS).map(([k, pk]) => {
      const info = characterInfo(galSaju(g.zodiac, g.el), profile);
      return `<figure class="gal-item">${renderCharacterSVG(info, { stage: g.stage, width: 150, backdrop: true, mood: 'excited', season: { key: k, effect: g.set } })}<figcaption><b>${itemThumb(k)}${pk.item}</b><small>${g.set ? `${SCENE_NAME[k]} · ` : ''}${pk.theme}</small></figcaption></figure>`;
    }).join('');
  }
  panel.innerHTML = `
    <div class="card gallery">
      <h3>🧪 전체 미리보기 <span class="tag">테스트용</span></h3>
      <p class="muted" style="margin:-4px 0 10px;font-size:0.82rem">보유 여부와 상관없이 모든 디자인을 확인하는 화면이에요. 여기서 고른 값은 내 캐릭터·저장 데이터에 영향을 주지 않아요. 주소 끝에 <code>?gallery=1</code>을 붙이면 바로 열려요.</p>
      <div class="gal-tabs">${tabs.map(([k, l]) => `<button type="button" data-gal-tab="${k}" aria-pressed="${g.tab === k}">${l}</button>`).join('')}</div>
      <div class="gal-controls">${controls}</div>
      <div class="gal-grid ${g.tab}">${grid}</div>
    </div>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-gal-img],[data-gal-set],[data-gal-tab],[data-gal-stage],[data-gal-el],[data-gal-gender],[data-gal-theme],[data-gal-style],[data-gal-rarity],[data-gal-zodiac]');
  if (!b) return;
  const g = galState(); const d = b.dataset;
  if (d.galImg) g.img = d.galImg === 'on';
  if (d.galSet) g.set = d.galSet === 'set';
  if (d.galTab) g.tab = d.galTab;
  if (d.galStage) g.stage = Number(d.galStage);
  if (d.galEl) g.el = Number(d.galEl);
  if (d.galGender) g.gender = d.galGender;
  if (d.galTheme) g.theme = d.galTheme;
  if (d.galStyle) g.style = d.galStyle;
  if (d.galRarity) g.rarity = d.galRarity;
  if (d.galZodiac) g.zodiac = Number(d.galZodiac);
  renderGallery();
});

// ---------- 풍수 기운 스팟 ----------

function fengState() { return { visited: {}, visits: 0, ...(load(FENG_KEY, null) || {}) }; }

function renderFeng() {
  const panel = $('[data-panel="feng"]');
  if (!panel || !state.saju) return;
  const center = state.geo?.center || DEMO_CENTER;
  const real = !!state.geo?.real;
  const f = state.fortune; const s = state.saju;
  const spots = dailySpots(center, { direction: f.luck.direction, yongsin: s.yongsin, weakest: s.weakest, seedKey: `${birthKeyOf()}|${f.dateKey}` });
  state.spots = spots;
  const fs = fengState();
  const maxD = 2600;
  const pt = (sp) => { const r = Math.min(1, sp.distance / maxD) * 120; const a = (sp.bearing - 90) * Math.PI / 180; return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r]; };
  const radar = `<svg viewBox="0 0 300 300" class="radar-map">
    <circle cx="150" cy="150" r="140" fill="#fffaf8" stroke="rgba(236,127,160,0.35)"/>
    ${[40, 80, 120].map((r) => `<circle cx="150" cy="150" r="${r}" fill="none" stroke="rgba(236,127,160,0.25)" stroke-dasharray="3 5"/>`).join('')}
    <line x1="150" y1="10" x2="150" y2="290" stroke="rgba(150,90,120,0.12)"/><line x1="10" y1="150" x2="290" y2="150" stroke="rgba(150,90,120,0.12)"/>
    ${['북', '동', '남', '서'].map((d, i) => { const a = (i * 90 - 90) * Math.PI / 180; return `<text x="${150 + Math.cos(a) * 128}" y="${154 + Math.sin(a) * 128}" font-size="12" fill="${f.luck.direction.startsWith(d) ? '#d0843a' : '#9b8590'}" text-anchor="middle" font-weight="800">${d}</text>`; }).join('')}
    <circle cx="150" cy="150" r="7" fill="#ec7fa0"><animate attributeName="r" values="6;10;6" dur="1.6s" repeatCount="indefinite"/></circle>
    ${spots.map((sp) => { const [x, y] = pt(sp); return `<g><circle cx="${x}" cy="${y}" r="16" fill="${EL_COLORS[sp.element]}" opacity="${fs.visited[sp.id] ? 0.25 : 0.85}"/><text x="${x}" y="${y + 6}" font-size="16" text-anchor="middle">${fs.visited[sp.id] ? '✅' : sp.icon}</text></g>`; }).join('')}
  </svg>`;
  panel.innerHTML = `
    <div class="card">
      <h3>🗺️ 오늘의 풍수 기운 스팟 <span class="tag">행운 방향 ${f.luck.direction}</span></h3>
      <p class="muted" style="margin-top:0;font-size:0.85rem">오늘은 <b style="color:var(--gold)">${f.luck.direction}</b>이 길하고, 나에게 필요한 기운은 <b class="el-${s.yongsin}">${ELEMENT_HANJA[s.yongsin]} ${ELEMENT_KO[s.yongsin]}</b>${tailJosa(ELEMENT_KO[s.yongsin], '이에요/예요')}. 그 방향의 ${ELEMENT_KO[s.yongsin]} 기운 장소로 가면 <b>보물 상자</b>가 기다려요. 멀수록 좋은 보물!</p>
      <div class="feng-wrap">${radar}
        <div class="feng-loc"><small class="muted">${real ? '📍 내 위치 기준' : `📍 ${DEMO_CENTER.label}`}</small>
          <button class="ghost" type="button" id="btn-geo">${real ? '위치 새로고침' : '내 위치로 찾기'}</button>
          <small class="muted" style="font-size:0.72rem">위치는 이 기기에서만 계산하고 저장·전송하지 않아요.</small></div>
      </div>
    </div>
    <div class="card">
      ${spots.map((sp, i) => `<div class="spot ${fs.visited[sp.id] ? 'done' : ''}">
        <div class="spot-ic" style="background:${EL_COLORS[sp.element]}22;border-color:${EL_COLORS[sp.element]}">${sp.icon}</div>
        <div style="flex:1"><b>${sp.label}</b> <small class="el-${sp.element}">${ELEMENT_HANJA[sp.element]} 기운</small><br><small class="muted">${bearingName(sp.bearing)}쪽 약 ${sp.distance >= 1000 ? `${(sp.distance / 1000).toFixed(1)}km` : `${sp.distance}m`} · 보물 ${['★', '★★', '★★★'][sp.tier]}</small></div>
        ${fs.visited[sp.id] ? '<b class="muted">획득</b>' : `<div class="spot-btns"><a class="ghost" href="https://map.kakao.com/link/to/${encodeURIComponent(sp.label)},${sp.lat.toFixed(6)},${sp.lng.toFixed(6)}" target="_blank" rel="noopener">길찾기</a><button class="primary" type="button" data-arrive="${i}">도착 확인</button></div>`}
      </div>`).join('')}
      ${real ? '' : '<p class="muted" style="font-size:0.75rem;margin:8px 0 0">지금은 체험용 기준 위치예요. "도착 확인"을 누르면 체험용으로 도착 처리됩니다. 실제 앱에서는 150m 안에 들어가야 열려요.</p>'}
    </div>
    <div class="card">
      <h3>🤝 제휴 기운 스팟 <span class="tag">예시</span></h3>
      <p class="muted" style="margin-top:0;font-size:0.82rem">정식 서비스에서는 기운에 맞는 실제 카페·식당·전망대·찻집과 제휴해, 방문 인증 시 한정 부적과 할인 쿠폰을 드려요.</p>
      ${PARTNER_SAMPLES.map((p) => `<div class="spot partner"><div class="spot-ic" style="background:${EL_COLORS[p.element]}22;border-color:${EL_COLORS[p.element]}">${p.icon}</div><div style="flex:1"><b>${p.name}</b><br><small class="muted">${p.perk}</small></div>${p.element === s.yongsin ? '<em class="you">내 용신</em>' : ''}</div>`).join('')}
    </div>`;
  $('#btn-geo', panel).addEventListener('click', () => {
    if (!navigator.geolocation) { toast('이 환경에서는 위치를 쓸 수 없어 체험용 위치로 보여 드려요'); return; }
    navigator.geolocation.getCurrentPosition((pos) => { state.geo = { center: { lat: pos.coords.latitude, lng: pos.coords.longitude }, real: true }; renderFeng(); toast('내 위치 기준으로 기운 스팟을 찾았어요'); },
      () => toast('위치 권한을 받지 못해 체험용 위치로 보여 드려요'), { enableHighAccuracy: true, timeout: 8000 });
  });
  $$('[data-arrive]', panel).forEach((b) => b.addEventListener('click', () => {
    const sp = state.spots[Number(b.dataset.arrive)];
    if (!state.geo?.real) { openTreasure(sp); return; }
    navigator.geolocation.getCurrentPosition((pos) => {
      const d = distanceM({ lat: pos.coords.latitude, lng: pos.coords.longitude }, sp);
      if (d <= ARRIVE_RADIUS) openTreasure(sp); else toast(`아직 ${Math.round(d)}m 남았어요. ${bearingName(sp.bearing)}쪽으로 조금만 더!`);
    }, () => toast('위치를 확인하지 못했어요'), { enableHighAccuracy: true, timeout: 8000 });
  }));
}

function openTreasure(sp) {
  const fs = fengState();
  if (fs.visited[sp.id]) return;
  fs.visited[sp.id] = true; fs.visits = (fs.visits || 0) + 1;
  const keys = Object.keys(fs.visited); if (keys.length > 60) delete fs.visited[keys[0]];
  save(FENG_KEY, fs);
  const rarity = treasureRarity(Math.random(), sp.tier);
  const types = ['luck', 'wealth', 'protect', 'love', 'exam', 'health'];
  const t = createTalisman(state.saju, state.fortune, { type: types[sp.element % types.length], theme: 'classic', element: sp.element, rarity, reroll: Math.random() });
  const list = load(COLLECTION_KEY, []); list.unshift({ ...recordOf(t), label: `풍수 보물 ${t.rarity.label} ${t.type.label}부` }); save(COLLECTION_KEY, trimCollection(list, 80));
  const st = STICKERS[Math.floor(Math.random() * STICKERS.length)];
  const own = load(STICKER_KEY, {}); own[st.key] = (own[st.key] || 0) + 1; save(STICKER_KEY, own);
  showReveal(t, { sticker: st, emote: { key: todayEmote(state.fortune), rarity: 'rare' }, best: rarityRank(rarity) > rarityRank(st.rarity) ? rarity : st.rarity, pityHit: false }, () => {
    grow((g) => complete(g, state.fortune.dateKey, 'spot', qBonus('spot')), `🗺️ ${sp.label}의 보물 획득!`);
    setTimeout(() => charge(sp.element, CHARGE_BY_RARITY[rarity] * 1.5, `spot-${sp.id}`, '🗺️ 풍수 기운'), 2300);
    renderFeng(); renderToday(); renderCharm(false);
  });
}

// ---------- 운명 뽑기 (가챠) ----------

function loadGacha() { return todayGacha({ ...emptyGacha(), ...(load(GACHA_KEY, null) || {}) }, state.fortune.dateKey); }

function birthKeyOf() { const i = state.saju.input; return `${i.year}-${i.month}-${i.day}`; }

/** 모은 이모티콘: {key: 최고 등급} (예전 배열 형식도 호환) */
function emoteOwnMap() {
  const raw = load(EMO_OWN_KEY, {});
  const m = Array.isArray(raw) ? Object.fromEntries(raw.map((k) => [k, 'common'])) : { ...raw };
  const t = todayEmote(state.fortune);
  if (!m[t]) m[t] = 'common';
  return m;
}
function ownedEmotes() { return new Set(Object.keys(emoteOwnMap())); }
function emoteRarity(key) { return emoteOwnMap()[key] || 'common'; }

const RARITY_LABEL = { common: '일반', rare: '희귀', epic: '영웅', legend: '전설', myth: '신화' };
const RARITY_COLOR = { common: '#9aa3b2', rare: '#4fc3ff', epic: '#c77dff', legend: '#ffc93c', myth: '#ff4d8d' };

function freeBonus() {
  const streak = load(GROWTH_KEY, null)?.streak?.count || 0;
  const streakBonus = streak > 0 && streak % 7 === 0 ? 1 : 0;
  const fest = festivalStatus(state.fortune.date).active ? 1 : 0;
  return { total: streakBonus + fest, streakBonus, fest, streak };
}

function dailyCardHTML() {
  const g = loadGacha();
  const fb = freeBonus();
  const left = drawsLeft(g, state.fortune.dateKey, fb.total);
  const sub = isSubscribed(g, state.fortune.dateKey);
  const ab = abilitiesAt(heroOptions().stage);
  const toPity = PITY - (g.pity || 0);
  const lastPack = g.history[0];
  return `<div class="card daily gacha">
    <h3>🔮 운명 뽑기 <span class="tag">부적 · 스티커 · 이모티콘</span></h3>
    <div class="gacha-stage">
      <div class="capsule ${left.free + left.extra ? 'ready' : ''}"><span>✦</span></div>
      <div>
        <p style="margin:0;font-weight:800">한 번 뽑으면 <b style="color:var(--gold)">부적 + 스티커 + 이모티콘</b> 3종!</p>
        <p class="muted" style="margin:4px 0 0;font-size:0.82rem">무료 <b>${left.free}</b>/${left.freeAllowed}${fb.streakBonus ? ' (🔥 7일 연속 보너스 +1)' : ''}${fb.fest ? ' (🏮 축제 보너스 +1)' : ''} · 추가 <b>${left.extra}</b>/${left.extraAllowed || EXTRA_PER_DAY}${sub ? ' · 👑 수호 구독 중' : g.extraBought ? ' · 오늘 추가권 사용 중' : ''}</p>
        <p class="muted" style="margin:2px 0 0;font-size:0.78rem">⭐ 전설 확정까지 <b>${toPity}</b>회 (천장 ${PITY}회)${ab.rareFree ? ' · ☀️ 천광신의 축복: 무료 뽑기 희귀 이상 확정' : ''}</p>
      </div>
    </div>
    ${left.free ? '<button class="primary" type="button" id="btn-daily" style="width:100%;margin-top:10px">✦ 오늘의 무료 뽑기 ✦</button>'
      : left.extra ? `<button class="primary" type="button" id="btn-daily" style="width:100%;margin-top:10px">✦ 추가 뽑기 (${left.extra}회 남음) ✦</button>`
        : `<button class="ghost" type="button" id="btn-buy" style="width:100%;margin-top:10px">${sub || g.extraBought ? '오늘의 뽑기를 모두 썼어요 · 내일 다시 만나요' : '➕ 추가 뽑기 3회 받기'}</button>`}
    ${lastPack ? `<div class="last-pack muted">최근: ${lastPack.items.map((x) => `<span style="color:${RARITY_COLOR[x.r]}">${RARITY_LABEL[x.r]} ${x.n}</span>`).join(' · ')}</div>` : ''}
    <details class="advanced" style="margin-top:10px"><summary>확률 정보 (공개)</summary>
      <table class="fc-table"><thead><tr><th>등급</th><th>부적</th><th>이모티콘</th><th>오행 충전(무료/추가)</th></tr></thead><tbody>
      ${RATES.map((r) => `<tr><td style="color:${RARITY_COLOR[r.key]}">${r.label}</td><td>${r.rate}%</td><td>${r.rate}%</td><td>${CHARGE_BY_RARITY[r.key]} / ${Math.round(CHARGE_BY_RARITY[r.key] / 2)}</td></tr>`).join('')}
      </tbody></table>
      <p class="muted" style="font-size:0.75rem;margin:6px 0 0">스티커: 일반 58% · 희귀 27% · 영웅 11% · 전설 3.5% · 신화 0.5%. 부적은 전설 이상이 ${PITY}회 연속 나오지 않으면 ${PITY}번째에 전설(10% 확률로 신화) 확정. 추가 뽑기에서 나온 부적은 공정성을 위해 오행 충전량이 절반입니다.</p>
    </details>
  </div>`;
}

function doDraw() {
  let g = loadGacha();
  const left = drawsLeft(g, state.fortune.dateKey, freeBonus().total);
  if (!left.free && !left.extra) { if (SELL_SUBSCRIPTION) openShop(); else toast('오늘 뽑기는 모두 썼어요. 내일 다시 만나요'); return; }
  const isFree = left.free > 0;
  const s = state.saju;
  const c = CONCERNS.find((x) => x.key === state.profile.concern) || CONCERNS[2];
  const ab = abilitiesAt(heroOptions().stage);
  const pack = drawPack(Math.random, {
    pity: g.pity, minRare: isFree && ab.rareFree,
    emoteKeys: EMOTES.map((e) => e.key),
    types: [c.talisman, c.talisman, 'luck', 'protect', 'wealth', 'love', 'exam', 'health'],
    elements: [s.yongsin, s.yongsin, s.weakest, 0, 1, 2, 3, 4],
  });
  const charm = createTalisman(s, state.fortune, { ...pack.charm, reroll: Math.random() });
  g = { ...g, pity: pack.pity, freeUsed: g.freeUsed + (isFree ? 1 : 0), extraUsed: g.extraUsed + (isFree ? 0 : 1) };
  g.history = [{ date: state.fortune.dateKey, items: [{ r: charm.rarity.key, n: `${charm.type.label}부` }, { r: pack.sticker.rarity, n: pack.sticker.text }, { r: pack.emote.rarity, n: EMOTES.find((e) => e.key === pack.emote.key).label }] }, ...g.history].slice(0, 20);
  save(GACHA_KEY, g);

  const list = load(COLLECTION_KEY, []);
  list.unshift({ ...recordOf(charm), label: `${charm.rarity.label} ${charm.type.label}부` });
  save(COLLECTION_KEY, trimCollection(list, 80));
  const st = load(STICKER_KEY, {}); st[pack.sticker.key] = (st[pack.sticker.key] || 0) + 1; save(STICKER_KEY, st);
  const em = emoteOwnMap();
  if (!em[pack.emote.key] || rarityRank(pack.emote.rarity) > rarityRank(em[pack.emote.key])) em[pack.emote.key] = pack.emote.rarity;
  save(EMO_OWN_KEY, em);

  showReveal(charm, pack, () => {
    const amt = CHARGE_BY_RARITY[charm.rarity.key] * (isFree ? 1 : 0.5);
    charge(charm.element, amt, isFree ? 'daily' : `extra-${g.extraUsed}`, isFree ? '🔮 무료 뽑기' : '🔮 추가 뽑기');
    renderToday(); renderCharm(false); renderEmoji(); renderSaju(); renderReport();
  });
}

function showReveal(charm, pack, done) {
  const best = pack.best;
  const el = document.createElement('div');
  el.className = `reveal-modal r-${best}`; jingle(['legend', 'mythic', 'hero'].includes(best) ? 'rare' : 'charm');
  const emo = renderEmoticonSVG(state.saju, state.fortune, { stage: heroOptions().stage, profile: state.profile, mood: pack.emote.key, style: 'neon', tag: '', rarity: pack.emote.rarity, caption: EMOTES.find((e) => e.key === pack.emote.key).label });
  const card = (inner, r, label, i) => `<div class="rv-card" style="--d:${0.15 + i * 0.25}s;--c:${RARITY_COLOR[r]}"><div class="rv-inner">${inner}</div><b style="color:${RARITY_COLOR[r]}">${RARITY_LABEL[r]}</b><small>${label}</small></div>`;
  el.innerHTML = `<div class="rv-box">
    <div class="rv-capsule"><span>✦</span></div>
    <div class="rv-cards">
      ${card(renderTalismanSVG(charm), charm.rarity.key, `${charm.type.label}부`, 0)}
      ${card(renderStickerSVG(pack.sticker, 110), pack.sticker.rarity, `스티커 「${pack.sticker.text}」`, 1)}
      ${card(emo, pack.emote.rarity, '이모티콘', 2)}
    </div>
    ${rarityRank(best) >= 3 ? `<div class="rv-banner">${best === 'myth' ? '✨ 신화 강림! ✨' : '🌟 전설 등장! 🌟'}${pack.pityHit ? ' (천장 확정)' : ''}</div>` : ''}
    <button class="primary" type="button">받기</button></div>`;
  document.body.appendChild(el);
  el.querySelector('button').addEventListener('click', () => { el.remove(); done(); });
}

function openShop() {
  if (!SELL_SUBSCRIPTION) { toast('오늘 뽑기는 모두 썼어요. 내일 다시 만나요'); return; } // v0.59: 결제는 소원 부적·태우기 부적만
  const g = loadGacha();
  const sub = isSubscribed(g, state.fortune.dateKey);
  const el = document.createElement('div');
  el.className = 'evo-modal';
  el.innerHTML = `<div class="evo-box shop">
    <h3 style="margin-top:0">➕ 추가 뽑기</h3>
    <div class="shop-item"><div><b>추가 뽑기 3회권</b><small>오늘 하루 추가 뽑기 ${EXTRA_PER_DAY}회</small></div><button class="primary" type="button" data-buy="extra" ${g.extraBought || sub ? 'disabled' : ''}>${PRICES.extra.toLocaleString()}원</button></div>
    <div class="shop-item sub"><div><b>👑 12지신 수호 구독</b><small>매일 추가 뽑기 ${EXTRA_PER_DAY}회 · 월별 운세 리포트 상세</small></div><button class="primary" type="button" data-buy="sub" ${sub ? 'disabled' : ''}>${sub ? '구독 중' : `월 ${PRICES.subscription.toLocaleString()}원`}</button></div>
    ${sub ? '<button class="ghost" type="button" data-buy="cancel" style="width:100%">구독 해지 (프로토타입)</button>' : ''}
    <p class="muted" style="font-size:0.75rem">※ 프로토타입이라 실제 결제는 일어나지 않습니다. 정식 버전에서는 앱스토어 결제로 처리합니다. 추가 뽑기 부적의 오행 충전은 50%로, 꾸준히 매일 오는 무료 사용자와의 공정성을 지킵니다.</p>
    <button class="ghost" type="button" data-buy="close" style="width:100%">닫기</button></div>`;
  document.body.appendChild(el);
  el.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.buy;
    const cur = loadGacha();
    if (k === 'extra') { save(GACHA_KEY, { ...cur, extraBought: true }); toast('추가 뽑기 3회권을 받았어요 (프로토타입: 결제 없음)'); }
    if (k === 'sub') {
      const d = new Date(Date.UTC(state.fortune.date.year, state.fortune.date.month - 1, state.fortune.date.day + 30));
      save(GACHA_KEY, { ...cur, subUntil: `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}` });
      toast('👑 수호 구독 시작! 매일 추가 뽑기 3회 (프로토타입: 결제 없음)');
    }
    if (k === 'cancel') { save(GACHA_KEY, { ...cur, subUntil: null }); toast('구독을 해지했어요'); }
    el.remove();
    renderToday(); renderReport();
  }));
}

function claimDaily() { doDraw(); }

// ---------- 올해 운세 월별 리포트 ----------

const MONTH_GOD_MOD = {
  비견: [-4, 0, 4, 4], 겁재: [-10, -2, 0, 2], 식신: [4, 4, 2, 8], 상관: [2, 6, -6, -2], 편재: [12, 6, 0, -2],
  정재: [10, 2, 4, 2], 편관: [-2, 0, -6, -6], 정관: [2, 4, 10, 2], 편인: [-2, -2, 4, -2], 정인: [0, 2, 8, 4],
};
const MONTH_CATS = ['재물', '애정', '직장·학업', '건강'];

function monthlyReport() {
  const s = state.saju; const y = state.fortune.date.year;
  const { index } = luckNow();
  const stage = heroOptions().stage;
  const ab = abilitiesAt(stage);
  const yp = yearPillar(y);
  const abAvg = Math.round((ab.cat.total + ab.cat.wealth + ab.cat.love + ab.cat.career + ab.cat.health) / 5);
  // 정통 기본값은 오늘 운세와 같은 층 엔진(period.js)에서: 이달 = 월운 60% + 올해(세운 70% + 대운 30%) 40%
  const midYear = layersAt(s, { year: y, month: 7, day: 1 }, state.profile.gender);
  const yScore = midYear.year.score;
  const months = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    const L = layersAt(s, { year: y, month: m, day: 15 }, state.profile.gender);
    const mp = L.month.pillar;
    const per = monthPeriod({ year: y, month: m, day: 15 });
    const base = L.month.score;
    const habit = (index / 100) * 12 * (1 + i * 0.03);
    const improved = Math.min(99, Math.round(base + habit + abAvg + (stage >= 5 ? 6 : 0)));
    const god = tenGod(s.dayMaster, mp.stem);
    const cats = MONTH_GOD_MOD[god].map((v) => Math.max(10, Math.min(99, base + v))); // 분야별도 정통값 기준
    const el = STEM_ELEMENT[mp.stem];
    const mission = el === s.yongsin ? `용신 ${ELEMENT_HANJA[el]}의 달! 이달엔 ${ELEMENT_KO[el]} 기운 부적을 장착해 흐름을 타세요.`
      : el === s.gisin ? `${ELEMENT_HANJA[el]} 기운이 강한 달입니다. 용신 ${ELEMENT_HANJA[s.yongsin]} 부적으로 균형을 잡으세요.`
        : `이달의 개운 포인트는 ${ELEMENT_HANJA[s.weakest]} ${ELEMENT_KO[s.weakest]} 기운 채우기입니다.`;
    return { m, pillar: mp, base, improved, god, theme: pillarTheme(s, mp).theme, cats, mission, start: per.start, end: per.end, term: per.term, why: explainParts(L.month.parts) };
  });
  const sorted = [...months].sort((a, b) => b.base - a.base);
  return { year: y, yp, yScore, yLayer: midYear.year, dwLayer: midYear.daewoon, months, best: sorted.slice(0, 3), caution: sorted.slice(-2), avgBase: Math.round(months.reduce((a, b) => a + b.base, 0) / 12), avgImp: Math.round(months.reduce((a, b) => a + b.improved, 0) / 12), index };
}

function monthChartSVG(r, cur) {
  const W = 340; const H = 160; const L = 24; const B = 26; const T = 14;
  const bw = (W - L - 6) / 12;
  const y = (v) => T + ((95 - Math.max(25, v)) / 70) * (H - T - B);
  return `<svg viewBox="0 0 ${W} ${H}" class="fc-chart">
    ${[30, 50, 70, 90].map((v) => `<line x1="${L}" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,0.07)"/><text x="${L - 4}" y="${y(v) + 3}" font-size="8.5" fill="#9a94c4" text-anchor="end">${v}</text>`).join('')}
    ${r.months.map((mo, i) => {
      const x = L + i * bw + 3; const now = mo.m === cur; const past = mo.m < cur;
      return `<rect x="${x}" y="${y(mo.base)}" width="${bw - 6}" height="${H - B - y(mo.base)}" rx="3" fill="rgba(154,148,196,${past ? 0.25 : 0.45})"/>
        <rect x="${x}" y="${y(mo.improved)}" width="${bw - 6}" height="${Math.max(0, y(mo.base) - y(mo.improved))}" rx="3" fill="${now ? '#ff8fb3' : '#ffc93c'}" opacity="${past ? 0.5 : 0.95}"/>
        <text x="${x + (bw - 6) / 2}" y="${y(mo.improved) - 3}" font-size="8.5" fill="#fff" text-anchor="middle">${mo.base}</text>
        <text x="${x + (bw - 6) / 2}" y="${H - 10}" font-size="9" fill="${now ? '#ff8fb3' : '#cfcaf2'}" text-anchor="middle" font-weight="${now ? 800 : 400}">${mo.m}월</text>`;
    }).join('')}
  </svg>`;
}

function renderReport() {
  const panel = $('[data-panel="report"]');
  if (!panel || !state.saju) return;
  const r = monthlyReport();
  // 지금 진행 중인 달 = 절기월 (예: 11/2는 아직 입동 전이라 10월·한로월)
  const cur = state.fortune.period?.solarMonth || state.fortune.date.month;
  const sub = isSubscribed(loadGacha(), state.fortune.dateKey);
  const sel = state.reportMonth || cur;
  const mo = r.months[sel - 1];
  const free = sel === cur || sel === cur + 1 || sub || !SELL_SUBSCRIPTION;
  const th = pillarTheme(state.saju, r.yp);
  panel.innerHTML = `
    <div class="card">
      <h3>📅 ${r.year}년 운세 리포트 <span class="tag">${pillarLabelFull(r.yp)}년</span></h3>
      <div class="report-head">
        <div class="luck-ring" style="--p:${r.yScore}"><b>${r.yScore}</b><span>올해 운(정통)</span></div>
        <div>
          <p style="margin:0"><b>올해의 테마: ${th.god} · ${th.theme}</b></p>
          <p class="muted" style="margin:4px 0 0;font-size:0.84rem">올해 = 세운 ${r.yLayer.base}${r.dwLayer ? ` × 70% + 대운 ${r.dwLayer.score} × 30%` : ''} · 달 평균 <b>${r.avgBase}</b></p>
          <p class="muted" style="margin:2px 0 0;font-size:0.8rem">🎮 개운 반영(게임) 평균 <b style="color:var(--gold)">${r.avgImp}</b> · 오행 충전도 ${r.index}</p>
          <p style="margin:6px 0 0;font-size:0.85rem">🌟 좋은 달: ${r.best.map((b) => `<b>${b.m}월</b>`).join(' · ')} &nbsp; ⚠️ 조심할 달: ${r.caution.map((b) => `${b.m}월`).join(' · ')}</p>
        </div>
      </div>
      ${monthChartSVG(r, cur)}
      <div class="fc-legend"><span><i style="background:#9a94c4"></i>정통 기본 (숫자)</span><span><i style="background:#ffc93c"></i>개운으로 더해진 몫(게임)</span><span><i style="background:#ff8fb3"></i>이번 달</span></div>
    </div>
    <div class="card">
      <div class="month-grid">${r.months.map((x) => `<button type="button" class="mcell ${x.m === sel ? 'sel' : ''} ${x.m === cur ? 'now' : ''} ${x.m < cur ? 'past' : ''}" data-month="${x.m}" style="--h:${x.base}"><b>${x.m}월</b><span>${x.base}</span><small>${STEMS[x.pillar.stem]}${BRANCHES[x.pillar.branch]} · ${x.start.month}/${x.start.day}~</small></button>`).join('')}</div>
    </div>
    <div class="card">
      <h3>${sel}월 상세 <span class="tag">${pillarLabelFull(mo.pillar)}월 · ${mo.god}</span></h3>
      <p class="muted" style="margin:-4px 0 6px;font-size:0.82rem">📆 ${mo.term} ${mo.start.month}/${mo.start.day} ~ ${mo.end.month}/${mo.end.day} (월운은 절입일부터 바뀌어요)</p>
      <p style="margin-top:0">${mo.theme}의 기운이 흐르는 달입니다. 정통 <b>${mo.base}</b>${mo.improved > mo.base ? ` · 🎮 개운 반영 <b style="color:var(--gold)">${mo.improved}</b>` : ''}${mo.m < cur ? ' (지난 달)' : mo.m === cur ? ' · 지금 진행 중' : ''}</p>
      <p class="why-calc" style="margin:0 0 8px">근거: ${mo.why}</p>
      ${free ? `<div class="bars">${mo.cats.map((v, i) => `<div class="bar"><span>${MONTH_CATS[i]}</span><div class="track"><div class="fill" style="width:${v}%;background:${scoreColor(v)};color:${scoreColor(v)}"></div></div><span class="num">${v}</span></div>`).join('')}</div>
        <p class="concern-card" style="margin:10px 0 0">🧧 이달의 개운 미션: ${mo.mission}</p>`
      : `<div class="locked-detail"><p>👑 분야별 점수와 이달의 개운 미션은 <b>이번 달·다음 달</b>은 무료, 나머지 달은 수호 구독에서 볼 수 있어요.</p><button class="primary" type="button" id="btn-report-sub">수호 구독 알아보기</button></div>`}
    </div>`;
  $$('[data-month]', panel).forEach((b) => b.addEventListener('click', () => { state.reportMonth = Number(b.dataset.month); renderReport(); }));
  $('#btn-report-sub', panel)?.addEventListener('click', openShop);
}

// ---------- 승천 능력 ----------

/** 단계 능력이 반영된 오늘 운세 점수 */
function applyAbilities(fortune) {
  const ab = abilitiesAt(loadGrowth().evolved);
  // 정통 점수(scores)는 그대로 두고, 게임용 점수(gameScores)에만 능력 보너스를 더한다
  const gameScores = { ...fortune.scores };
  Object.entries(ab.cat).forEach(([k, v]) => { if (v && gameScores[k] !== undefined) gameScores[k] = Math.min(98, gameScores[k] + v); });
  return { ...fortune, gameScores, abilityBonus: ab.cat };
}

/** 진화 가능한 최고 단계 (레벨 + 오행 충전도 + 누적 기운) */
function evolvableStage(gs) {
  const { index, luck } = luckNow();
  let best = gs.stage;
  for (let st = gs.stage + 1; st <= gs.reachedStage; st++) {
    if (index >= (STAGE_LUCK_GATE[st] || 0) && (luck.lifetime || 0) >= (STAGE_LIFETIME_GATE[st] || 0) && trialProgress(st, trialStats()).ok) best = st; else break;
  }
  return best;
}

function abilityCardHTML(info) {
  const stage = heroOptions().stage;
  const ab = abilitiesAt(stage);
  const nx = nextAscension(Math.max(stage, 5));
  const { index, luck } = luckNow();
  const ladder = ASCENSION.map((a) => `<div class="asc ${a.stage <= stage ? 'on' : ''}" style="--c:${a.color}" title="${a.ability}"><b>${a.name.split('(')[0]}</b><small>${a.tier}</small></div>`).join('');
  return `<div class="card">
    <h3>🐉 승천의 길 <span class="tag">${stage >= 6 ? `${stageName(stage, info.female)}` : '신수 이후'}</span></h3>
    <div class="asc-row">${ladder}</div>
    ${ab.list.length ? `<ul class="abilities">${ab.list.map((a) => `<li style="--c:${a.color}"><b>${a.name} · ${a.ability}</b><span>${a.desc}</span></li>`).join('')}</ul>`
      : '<p class="muted" style="margin:8px 0 0;font-size:0.85rem">지신의 신수(5단계)가 된 뒤, 오방 신수 → 상위 신 → 궁극신으로 승천하며 특별 능력이 쌓입니다.</p>'}
    ${nx ? `<p class="concern-card" style="margin:10px 0 0">다음 승천 <b style="color:${nx.color}">${nx.name}</b> · ${nx.ability}<br><small class="muted">조건: Lv.${nx.level} · 오행 충전도 ${STAGE_LUCK_GATE[nx.stage]} (지금 ${index}) · 누적 기운 ${STAGE_LIFETIME_GATE[nx.stage]} (지금 ${luck.lifetime || 0})</small></p>
      ${(() => { const tp = trialProgress(nx.stage, trialStats()); return `<div class="trial"><b>⚔️ ${tp.title}</b>${tp.items.map((x) => `<div class="${x.ok ? 'ok' : ''}">${x.ok ? '✅' : '⬜'} ${x.label} <small>(${Math.min(x.have, x.need)}/${x.need})</small></div>`).join('')}<small class="muted">성장 단계는 레벨로 오르지만, 오방 신수와 상위 신은 꾸준함·인연·발걸음으로 시련을 넘어야 승천합니다.</small></div>`; })()}` : '<p class="concern-card" style="margin:10px 0 0">🌌 궁극신에 도달했습니다. 모든 능력이 깨어났어요.</p>'}
  </div>`;
}

// ---------- 성장·진화 ----------

function loadGrowth() {
  return { ...emptyGrowth(), ...(load(GROWTH_KEY, null) || {}) };
}

/** 성장 상태를 바꾸고, 생긴 일(레벨업·진화 가능·스트릭 등)을 알려 준다 */
function grow(fn, lead = '') {
  const prev = loadGrowth();
  const res = fn(prev);
  save(GROWTH_KEY, res.growth);
  const msgs = [];
  if (state.fortune) {
    const dk = state.fortune.dateKey;
    const fresh = Object.keys(res.growth.quests?.[dk] || {}).filter((k) => !prev.quests?.[dk]?.[k]);
    msgs.push(...seasonTick(fresh));
  }
  for (const e of res.events || []) {
    if (e.type === 'level-up') msgs.push(`레벨 업! Lv.${e.level} 🎉`);
    if (e.type === 'streak-lost') msgs.push(`연속 출석 ${e.count}일이 끊겼어요. 오늘부터 다시 시작!`);
    if (e.type === 'freeze-used') msgs.push('스트릭 보호 부적이 연속 출석을 지켜 줬어요 🛡️');
    if (e.type === 'streak-reward') msgs.push(`연속 ${e.reward.days}일 보상 도착! 캐릭터 탭에서 받기`);
  }
  if (res.gained) msgs.unshift(`+${res.gained} EXP`);
  if (lead) msgs.unshift(lead);
  if (msgs.length) toast(msgs.join(' · '));
  if (state.saju && !$('[data-panel="hero"]').classList.contains('hidden')) renderHero(false);
  return res;
}

function personalityCard() {
  const pers = personalityOf(zIdx());
  return `<div class="pers">
    <div><b>${pers.type}</b></div>
    <div class="perks" style="margin-top:4px">${pers.traits.map((t) => `<em>#${t}</em>`).join('')}</div>
    <p style="margin:6px 0 0;font-size:0.88rem">${pers.intro}</p>
    <p class="muted" style="margin:4px 0 0;font-size:0.8rem">말투: ${pers.voice} · 자기 호칭: "${pers.me}"${heroOptions().stage === 1 ? ' · 아기 단계라 말 앞에 🍼가 붙어요' : heroOptions().stage >= 5 ? ' · 신수가 되어 말에 위엄(✦)이 생겼어요' : ''}</p>
  </div>`;
}

function growthCard(info, gs) {
  const pct = Math.round((gs.into / gs.need) * 100);
  const thumbs = STAGES.map((st) => {
    const locked = st.stage > gs.stage;
    const svg = renderCharacterSVG(info, { stage: st.stage, width: 120, aura: false, mood: 'smile' });
    return `<figure class="evo ${locked ? 'locked' : ''} ${st.stage === gs.stage ? 'now' : ''}">${svg}<figcaption>${locked ? `Lv.${st.level}` : stageName(st.stage, info.female)}</figcaption></figure>`;
  }).join('<span class="evo-arrow">›</span>');
  const quests = gs.quests.map((q) => `<li class="${q.done ? 'done' : ''}"><span>${q.icon} ${q.label}</span><b>${q.done ? '완료' : `+${q.exp}`}</b></li>`).join('');
  const rewards = gs.pendingRewards.map((r) => `<button class="primary" type="button" data-claim="${r.days}">🎁 연속 ${r.days}일 보상 받기 · ${r.label}</button>`).join('');
  return `<div class="card growth">
    <div class="growth-head">
      <div>
        <div class="muted" style="font-size:0.8rem">${stageName(gs.stage, info.female)} · 진화 ${gs.stage}단계 · 진화는 기운 카드를 뽑은 날 수로</div>
        <div class="lv">Lv.${gs.level}</div>
      </div>
      <div class="streak" title="연속 출석">🔥 <b>${gs.streak.count}</b>일 연속${gs.freeze ? ` · 🛡️${gs.freeze}` : ''}</div>
    </div>
    <div class="exp"><div class="exp-fill" style="width:${pct}%"></div><span>${gs.into} / ${gs.need} EXP</span></div>
    ${(() => { const go = growthOf(foodPoints(), gs.stage); return `<p class="muted" style="margin:8px 0 0;font-size:0.85rem">${go.next ? `다음 진화 <b>${stageName(go.next, info.female)}</b>까지 밥 <b>${go.left}</b>점 더(세 그릇씩이면 약 ${daysLeft(go.left)}일) — ${STAGES[go.next - 1].desc}` : '최종 진화 완료! 전설의 신수가 되었습니다.'}</p>`; })()}
    ${gs.next ? `<div class="perks"><span class="muted">다음 진화 보상</span>${STAGE_UNLOCKS[gs.next.stage - 1].perks.map((x) => `<em>🎁 ${x}</em>`).join('')}</div>` : ''}
    ${rewards ? `<div class="actions" style="margin-top:10px">${rewards}</div>` : ''}
    <div class="evo-road">${thumbs}</div>
    ${(() => { const b = boostNow(); return `<div class="boost">⚡ 성장 가속 <b>+${Math.round((b.total - 1) * 100)}%</b> <small>🔥 연속 출석 +${Math.round(b.streak * 100)}% · 💞 친구 ${load(FRIENDS_KEY, []).length}명 +${Math.round(b.friends * 100)}%</small><small class="muted">매일 접속과 친구가 성장의 지름길! (각각 최대 +30%)</small></div>`; })()}
    <h4 style="margin:14px 0 6px">오늘의 퀘스트 <span class="muted" style="font-weight:400;font-size:0.8rem">(${gs.todayExp} / ${QUESTS.reduce((a, q) => a + q.exp, 0)} EXP)</span></h4>
    <ul class="quests">${quests}</ul>
    <p class="muted" style="font-size:0.78rem;margin:8px 0 0">${gs.nextReward ? `🔥 ${gs.nextReward.days}일 연속 출석하면: ${gs.nextReward.label}` : '모든 연속 출석 보상을 받았습니다!'} · 🎁 7일마다(7·14·21일…) 무료 뽑기 +1</p>
    <details class="advanced" style="margin-top:10px"><summary>프로토타입 체험 도구</summary>
      <p class="muted" style="font-size:0.8rem;margin:0">실서비스에서는 매일 퀘스트로만 경험치를 얻습니다. 진화 단계를 빨리 보려면 눌러 보세요.</p>
      <button class="ghost" type="button" id="btn-exp-test">경험치 +60 (체험용)</button>
      <button class="ghost" type="button" id="btn-charge-test">오행 충전 +15 (체험용)</button>
    </details>
  </div>`;
}

function bindGrowth(panel, info) {
  $('#btn-evolve', panel)?.addEventListener('click', () => {
    const g = loadGrowth();
    const before = g.evolved;
    const to = evolvableStage(summary(g, state.fortune.dateKey));
    if (to <= before) return;
    save(GROWTH_KEY, { ...g, evolved: to });
    state.fortune = applyAbilities(computeFortune(state.saju, undefined, { gender: state.profile.gender }));
    showEvolution(info, before, to);
  });
  $$('[data-claim]', panel).forEach((b) => b.addEventListener('click', () => {
    const res = claimStreakReward(loadGrowth(), Number(b.dataset.claim));
    save(GROWTH_KEY, res.growth);
    if (res.reward) {
      const c = CONCERNS.find((x) => x.key === state.profile.concern) || CONCERNS[2];
      const list = load(COLLECTION_KEY, []);
      const t = createTalisman(state.saju, state.fortune, { type: c.talisman, theme: 'neon', element: state.saju.weakest, rarity: res.reward.rarity });
      list.unshift(recordOf(t));
      save(COLLECTION_KEY, trimCollection(list, 60));
      toast(`🎁 ${t.rarity.label} ${t.type.label}부를 도감에 넣었습니다${res.reward.freeze ? ' + 스트릭 보호 부적 1개' : ''}`);
      setTimeout(() => charge(t.element, CHARGE_BY_RARITY[t.rarity.key], 'reward', '🎁 연속 출석 보상'), 2200);
    }
    renderHero(false);
  }));
  $('#btn-exp-test', panel)?.addEventListener('click', () => grow((g) => addExp(g, 60)));
  $('#btn-charge-test', panel)?.addEventListener('click', () => { [0, 1, 2, 3, 4].forEach((e) => { const r = addCharge(loadLuck(), state.saju, { element: e, amount: 15, source: 'test', dateKey: state.fortune.dateKey }); save(LUCK_KEY, r.luck); }); toast(`오행 충전 +15 (체험용) · 오행 충전도 ${luckNow().index}`); renderHero(false); renderSaju(); });
}

function showEvolution(info, from, to) {
  const { charms, emote, season } = heroOptions();
  const before = renderCharacterSVG(info, { stage: from, width: 260, mood: 'wow', backdrop: true });
  const after = renderCharacterSVG(info, { stage: to, width: 260, mood: 'excited', charms, emote, season, backdrop: true, animate: true });
  const el = document.createElement('div');
  el.className = 'evo-modal'; jingle('evolve');
  el.innerHTML = `<div class="evo-box">
    <p class="muted" style="margin:0">EVOLUTION</p>
    <div class="evo-stage"><div class="evo-before">${before}</div><div class="evo-after">${after}</div><div class="evo-flash"></div></div>
    <h3>${info.zodiac.name}띠 지신이 <span style="color:var(--gold)">${stageName(to, info.female)}</span>${/[가-힣]/.test(stageName(to, info.female).slice(-1)) && (stageName(to, info.female).slice(-1).charCodeAt(0) - 0xac00) % 28 !== 0 && (stageName(to, info.female).slice(-1).charCodeAt(0) - 0xac00) % 28 !== 8 ? '으로' : '로'} 진화했어요!</h3>
    <p class="muted">${STAGES[to - 1].desc}</p>
    ${speechBubble([speak(zIdx(), 'evolve', { stage: to })])}
    <div class="perks" style="justify-content:center">${STAGE_UNLOCKS[to - 1].perks.map((x) => `<em>✨ ${x}</em>`).join('')}</div>
    ${(() => { // B4 진화로 오른 개운
      const { eq, unlock } = heroOptions(); const eqd = eq.charms.slice(0, unlock.charmSlots).filter(Boolean);
      const op = { pair: pairType(eqd), five: fiveDone(load(COLLECTION_KEY, [])), charge: luckNow().index };
      const pa = kaiunPower(eqd, from, state.saju.yongsin, op); const pb = kaiunPower(eqd, to, state.saju.yongsin, op);
      const a = kaiunFor(pa, 'year').total; const b = kaiunFor(pb, 'year').total;
      if (b > a) return `<p class="eq-pair">🧧 이번 진화로 올해 개운 +${a} → <b>+${b}</b> 상승! <small class="muted">(게임 요소)</small></p>`;
      // 올해 전체가 같으면 이달 분야 중 가장 많이 오른 곳을 보여 줌
      const ma = kaiunFor(pa, 'month').fields; const mb = kaiunFor(pb, 'month').fields;
      const FK = { wealth: '재물', love: '애정', career: '직장·학업', health: '건강', social: '대인' };
      const up = Object.keys(mb).map((k) => [k, mb[k] - ma[k]]).reduce((x, y) => (y[1] > x[1] ? y : x));
      return up[1] > 0
        ? `<p class="eq-pair">🧧 이번 진화로 이달 ${FK[up[0]]} 개운 +${ma[up[0]]} → <b>+${mb[up[0]]}</b> 상승! 올해 개운 +${b}에도 기운이 쌓이고 있어요. <small class="muted">(게임 요소)</small></p>`
        : `<p class="eq-pair">🧧 이번 진화로 지신의 기운이 한 칸 더 쌓였어요. 다음 진화 때 올해 개운이 오를 거예요. <small class="muted">(게임 요소)</small></p>`;
    })()}
    <div class="actions" style="justify-content:center"><button class="primary" type="button" data-evo="ok">확인</button><button class="ghost" type="button" data-evo="share">📸 진화 공유 카드</button></div></div>`;
  document.body.appendChild(el);
  const evoOk = () => { el.remove(); renderHero(true); renderEmoji(); renderToday(); };
  el.querySelector('[data-evo=ok]').addEventListener('click', evoOk);
  el.addEventListener('click', (ev) => { if (ev.target === el) evoOk(); }); // v0.66.1 창 바깥을 눌러도 닫힘(버튼이 안 보여도 빠져나올 수 있게)
  el.querySelector('[data-evo=share]').addEventListener('click', () => { el.remove(); renderHero(false); state.storyTemplate = 'evolve'; selectTab('story'); });
}

// ---------- 친구 궁합 ----------

function friendSaju(fr) {
  if (fr.card) { const c = cleanCard(fr.card); return c ? cardToSaju(c) : { error: '친구 카드 정보가 올바르지 않아요' }; }
  const solar = fr.calendar === 'lunar' ? lunarToSolar(fr.year, fr.month, fr.day, false) : { year: fr.year, month: fr.month, day: fr.day };
  if (solar.error) return { error: solar.error };
  return computeSaju({ ...solar, timeKnown: false });
}

function renderCompat() {
  const panel = $('[data-panel="compat"]');
  const friends = load(FRIENDS_KEY, []);
  const sel = state.compatIdx ?? (friends.length ? 0 : null);
  const opt = (n, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `<option value="${a + i}">${a + i}${n}</option>`).join('');
  { const tt = loadTteok() || {}; if (!tt.compatSeeded) save(TTEOK_KEY, { ...grandfatherCompat(tt, friends.filter((x) => !x.card).map(friendKey)), compatSeeded: true }); } // 예전에 본 친구는 무료
  const cbal = loadTteok()?.balance || 0; const clock = cbal < COMPAT_COST;
  panel.innerHTML = `
    <div class="card">
      <h3>💞 친구 궁합 <span class="tag">COMPATIBILITY</span></h3>
      <p class="muted" style="margin-top:0">친구의 생일만 넣으면 친구의 12지신 캐릭터가 만들어지고, 띠·타고난 기운·오행 보완으로 궁합을 봐 드려요. 친구 정보는 이 기기에만 저장됩니다.</p>
      ${clock ? `<div class="cp-lock"><p>🔒 새 친구 궁합은 ${TTEOK} 복떡 ${COMPAT_COST}개가 모이면 적을 수 있어요 · 지금 <b>${cbal}</b>개</p><button type="button" class="ghost" data-go-habits>✅ 습관 체크하러 가기</button></div>` : `<p class="muted cp-cost">💞 새 친구 한 명당 ${TTEOK} 복떡 ${COMPAT_COST}개 · 한 번 본 친구는 다시 무료 · 가진 복떡 ${cbal}개</p>`}
      <form id="friend-form" class="friend-form" autocomplete="off"><fieldset class="cp-fs" ${clock ? 'disabled' : ''}>
        <input name="fname" type="text" maxlength="10" placeholder="친구 이름" required>
        <div class="seg"><label><input type="radio" name="fgender" value="female" checked><span>여성</span></label><label><input type="radio" name="fgender" value="male"><span>남성</span></label></div>
        <div class="seg"><label><input type="radio" name="fcal" value="solar" checked><span>양력</span></label><label><input type="radio" name="fcal" value="lunar"><span>음력</span></label></div>
        <div class="ymd">
          <input name="fyear" type="number" min="1900" max="2100" placeholder="년도" required>
          <select name="fmonth">${opt('월', 1, 12)}</select>
          <select name="fday">${opt('일', 1, 31)}</select>
        </div>
        <button class="primary" type="submit">궁합 보기 ✦ <small>(${TTEOK} ${COMPAT_COST}개)</small></button>
      </fieldset></form>
      ${friends.length ? `<div class="chips" style="margin-top:12px">${friends.map((fr, i) => `<button class="chip" type="button" data-friend="${i}" aria-pressed="${i === sel}">${esc(fr.name)}</button>`).join('')}</div>` : ''}
    </div>
    <div id="compat-result">${sel !== null && friends[sel] ? compatResultHTML(friends[sel], sel) : '<div class="card"><p class="muted" style="margin:0">친구를 추가하면 두 캐릭터가 함께 나오는 궁합 카드가 만들어집니다.</p></div>'}</div>
    <div class="fold-list cp-folds">
      ${(() => { const h = dexHTML(); return h ? foldHTML('dex', '📖', '12띠 수집 도감', '궁합 본 친구 띠를 모아요', h) : ''; })()}
      ${sel !== null && friends[sel] && !friendSaju(friends[sel]).error ? foldHTML('cpmore', '🎁', '친구와 더 하기', '선물 · 스티커 · 인연 부적 · 저장 · 삭제', compatMoreHTML(friends[sel], sel)) : ''}
    </div>`;

  const form = $('#friend-form', panel);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fr = { name: form.fname.value.trim() || '친구', gender: form.fgender.value, calendar: form.fcal.value, year: Number(form.fyear.value), month: Number(form.fmonth.value), day: Number(form.fday.value) };
    if (!validYear(fr.year)) { toast('1900~2100년 사이로 입력해 주세요'); return; }
    const fs = friendSaju(fr);
    if (fs.error) { toast(fs.error); return; }
    const u = useCompat(loadTteok(), friendKey(fr));
    if (!u.ok) { toast(`새 친구 궁합은 ${TTEOK} 복떡 ${COMPAT_COST}개가 필요해요 (${u.need}개 부족)`); goHabits(); return; }
    save(TTEOK_KEY, u.store); if (!u.free) toast(`${TTEOK} 복떡 ${COMPAT_COST}개로 ${fr.name} 님과의 궁합을 열었어요`);
    const list = load(FRIENDS_KEY, []);
    list.unshift(fr);
    save(FRIENDS_KEY, list.slice(0, 12));
    state.compatIdx = 0;
    renderCompat();
    grow((g) => complete(g, state.fortune.dateKey, 'compat', qBonus('compat')));
    setTimeout(() => { processDexRewards(); renderCompat(); }, 50);
  });
  $$('[data-friend]', panel).forEach((b) => b.addEventListener('click', () => { state.compatIdx = Number(b.dataset.friend); renderCompat(); }));
  $('#btn-friend-del', panel)?.addEventListener('click', () => {
    const list = load(FRIENDS_KEY, []);
    list.splice(sel, 1); save(FRIENDS_KEY, list); state.compatIdx = list.length ? 0 : null; renderCompat();
  });
  $('#btn-compat-charm', panel)?.addEventListener('click', () => {
    const c = state.compat;
    const rarity = c.compat.score >= 88 ? 'legend' : c.compat.score >= 75 ? 'epic' : c.compat.score >= 62 ? 'rare' : 'common';
    const t = createTalisman(state.saju, state.fortune, { type: c.friendInfo.female !== state.profile.gender ? 'love' : 'luck', theme: 'neon', element: c.friendSaju.weakest, rarity });
    const list = load(COLLECTION_KEY, []);
    list.unshift({ ...recordOf(t), label: `${c.friendName}와의 ${t.rarity.label} 인연부` });
    save(COLLECTION_KEY, trimCollection(list, 60));
    toast(`💞 ${c.friendName}와의 ${t.rarity.label} 인연부를 도감에 넣었어요. 캐릭터 탭에서 장착하세요!`);
    setTimeout(() => charge(t.element, CHARGE_BY_RARITY[t.rarity.key], `bond-${c.friendName}`, '💞 인연부'), 2200);
    renderCharm(false);
  });
  $('#btn-compat-png', panel)?.addEventListener('click', () => downloadSVGAsPNG(state.compat.svg, `compat-${state.compat.friendName}.png`, 3));
  $$('[data-cheer]', panel).forEach((b) => b.addEventListener('click', () => doCheer(Number(b.dataset.cheer))));
  $$('[data-gift]', panel).forEach((b) => b.addEventListener('click', () => doGift(Number(b.dataset.gift))));
  $('#btn-code-copy', panel)?.addEventListener('click', () => copyText(`🐾 내 12지신 수호신 코드: ${myCode()} — 코드로 친구 추가하고 서로 응원 보내자! ✦ 12지신 강림 ${appUrl()}`, '수호신 코드를 복사했어요. 친구에게 보내 보세요!'));
  $('#code-friend-form', panel)?.addEventListener('submit', (e) => { e.preventDefault(); addFriendByCode(e.target.code.value); });
  $('#room-form', panel)?.addEventListener('submit', (e) => { e.preventDefault(); const c = normalizeCode(e.target.code.value); if (!c) { toast('방 코드는 6자리예요'); return; } enterRoom(c); });
  $('#btn-room-new', panel)?.addEventListener('click', () => enterRoom(makeCode()));
  $('#btn-room-leave', panel)?.addEventListener('click', leaveRoom);
  $('#btn-room-invite', panel)?.addEventListener('click', () => copyText(`👥 12지신 강림 단톡 궁합방 열었어! 방 코드 ${state.rt.room.name} — 들어오면 우리 궁합 지도가 실시간으로 그려져 ✦ ${appUrl()}?room=${state.rt.room.name}`, '초대 문구를 복사했어요. 단톡방에 붙여 넣어 보세요!'));
  $$('#cheer-msg', panel).forEach((sel) => sel.addEventListener('change', () => { state.cheerMsg = sel.value; }));
  $$('[data-live-cheer]', panel).forEach((b) => b.addEventListener('click', () => liveCheer(Number(b.dataset.liveCheer))));
  $('#btn-team-png', panel)?.addEventListener('click', () => downloadSVGAsPNG(teamSVG(state.team), 'team-compat.png', 2));
  $('#btn-team-invite', panel)?.addEventListener('click', async () => { const msg = `👥 우리 단톡방 궁합 지도 나왔다! 오늘의 행운 멤버는 ${state.team.mem[state.team.lucky].name} 👑 너도 띠 넣고 들어와 ✦ 12지신 강림 ${location.href.split('?')[0].split('#')[0]}`; try { await navigator.clipboard.writeText(msg); toast('초대 문구를 복사했어요. 단톡방에 붙여 넣어 보세요!'); } catch { toast(msg); } });
  $('#btn-team-charm', panel)?.addEventListener('click', () => {
    const t = createTalisman(state.saju, state.fortune, { type: 'luck', theme: 'neon', element: state.team.teamWeak, rarity: 'rare', reroll: 'team' });
    const added = charge(state.team.teamWeak, 4, 'team', '👥 팀 부적');
    if (!added) { toast('팀 부적은 하루에 한 번 받을 수 있어요'); return; }
    const list = load(COLLECTION_KEY, []); list.unshift({ ...recordOf(t), label: `팀 ${t.rarity.label} 행운부` }); save(COLLECTION_KEY, trimCollection(list, 80));
  });
  $$('[data-react]', panel).forEach((b) => b.addEventListener('click', () => {
    const list = load(FRIENDS_KEY, []);
    const fr = list[Number(b.dataset.fidx)];
    if (!fr) return;
    fr.reactions = [...(fr.reactions || []), { key: b.dataset.react, date: state.fortune.dateKey, n: (fr.reactions || []).length + 1 }].slice(-6);
    save(FRIENDS_KEY, list);
    renderCompat();
    const soc = load(SOC_KEY, { stickers: 0 }); soc.stickers += 1; save(SOC_KEY, soc);
    grow((g) => complete(g, state.fortune.dateKey, 'social', qBonus('social')), `${STICKERS.find((x) => x.key === b.dataset.react).text} 스티커를 보냈어요! 💞 인연의 기운 +`);
    setTimeout(() => charge(state.saju.yongsin, 2, 'social', '💞 인연의 기운'), 2300);
  }));
  $$('[data-find]', panel).forEach((b) => b.addEventListener('click', async () => {
    const z = ZODIAC[Number(b.dataset.find)];
    const msg = `🐾 ${z.name}띠 친구 구해요! 12지신 강림에서 우리 띠 궁합 보자 ✦ ${location.href.split('?')[0].split('#')[0]}`;
    try { await navigator.clipboard.writeText(msg); toast(`${z.name}띠 친구 찾는 메시지를 복사했어요. 단톡방에 붙여 넣어 보세요!`); } catch { toast(msg); }
  }));
  $$('[data-ms]', panel).forEach((b) => b.addEventListener('click', () => {
    const res = claimMilestone(loadDex(), currentDex(), Number(b.dataset.ms));
    if (!res.reward) return;
    save(DEX_KEY, res.dex);
    const c = CONCERNS.find((x) => x.key === state.profile.concern) || CONCERNS[2];
    const t = createTalisman(state.saju, state.fortune, { type: 'love', theme: res.reward.rarity === 'myth' ? 'neon' : 'classic', element: state.saju.weakest, rarity: res.reward.rarity });
    const list = load(COLLECTION_KEY, []);
    list.unshift({ ...recordOf(t), label: `도감 보상 ${t.rarity.label} 인연부` });
    setTimeout(() => charge(t.element, CHARGE_BY_RARITY[t.rarity.key], 'reward', '📖 도감 보상'), 2200);
    save(COLLECTION_KEY, trimCollection(list, 60));
    toast(`📖 칭호 "${res.reward.title}" 획득! ${t.rarity.label} 인연부를 도감에 넣었어요`);
    renderCompat(); renderCharm(false);
  }));
}

/** 캐릭터 얼굴만 잘라 낸 작은 SVG */
function faceSVG(info, stage, mood = 'smile', size = 64) {
  const { defs, body } = characterMarkup(info, { stage, mood, aura: false });
  const vb = { 1: '66 134 188 188', 2: '56 100 208 208', 3: '50 80 220 220' }[stage] || '40 56 240 240';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${size}" height="${size}"><defs>${defs}</defs>${body}</svg>`;
}

function dialogueHTML(aInfo, bInfo, dlg, aStage) {
  const [a, b] = dlg.lines;
  return `<div class="dialogue">
    <div class="dlg-title">${dlg.kind === 'proverb' ? `📜 속담 전설 「${dlg.proverb.text}」 <small class="muted">${dlg.proverb.meaning}</small>` : dlg.special ? '⭐ 전설의 조합 전용 대화' : `${dlg.relation.label} 관계의 대화`}</div>
    <div class="dlg-row"><div class="dlg-face">${faceSVG(aInfo, aStage, 'smile')}<span>${aInfo.zodiac.name}</span></div>${speechBubble([a.text], 'left')}</div>
    <div class="dlg-row right">${speechBubble([b.text], 'right')}<div class="dlg-face">${faceSVG(bInfo, 2, 'smile')}<span>${bInfo.zodiac.name}</span></div></div>
  </div>`;
}

function loadDex() { return { ...emptyDex(), ...(load(DEX_KEY, null) || {}) }; }

function currentDex() {
  const friends = load(FRIENDS_KEY, []).map((fr) => {
    const fs = friendSaju(fr);
    return fs.error ? null : { name: fr.name, branch: fs.pillars.year.branch };
  }).filter(Boolean);
  return computeDex(state.saju.pillars.year.branch, friends, loadDex());
}

/** 새로 발견한 띠·전설의 조합 보상 처리 (각 1회) */
function processDexRewards() {
  const r = currentDex();
  if (!r.expGain) return;
  save(DEX_KEY, recordDiscoveries(loadDex(), r));
  const names = r.newSeen.map((b) => ZODIAC[b].name).join('·');
  const lead = [names ? `🐾 새 띠 발견: ${names}띠!` : '', r.newLegends.length ? `⭐ 전설의 조합 ${r.newLegends.length}개 발견!` : ''].filter(Boolean).join(' ');
  grow((g) => addExp(g, r.expGain), lead);
}

function dexHTML() {
  const r = currentDex();
  const me = state.saju.pillars.year.branch;
  const stage = heroOptions().stage;
  const myInfo = characterInfo(state.saju, state.profile);
  const pct = Math.round((r.count / r.total) * 100);
  const cards = r.entries.map((e) => {
    const z = ZODIAC[e.branch];
    const fake = { pillars: { year: { branch: e.branch } }, dayMaster: (e.branch * 3) % 10 };
    const info = e.isMe ? myInfo : characterInfo(fake, { gender: e.branch % 2 ? 'female' : 'male', concern: 'people' });
    const face = faceSVG(info, e.isMe ? stage : 2, 'smile', 56);
    const tone = { samhap: '#ec6f9a', yukhap: '#e0a43a', same: '#4fae82', normal: '#9b8590', wonjin: '#a77bd8', chung: '#5d9ad8' }[e.relation.type];
    const badge = e.isMe ? '<em class="me">나</em>' : `<em style="color:${tone};border-color:${tone}">${e.relation.label}</em>`;
    if (!e.unlocked) {
      return `<div class="dex-card locked">
        <div class="dex-face">${face}</div>
        <b>${z.name}띠</b>${badge}
        ${e.legend ? `<span class="legend-hint">${pairLine(me, e.branch).kind === 'proverb' ? '📜 속담 전설' : '⭐ 전설의 조합'}</span>` : ''}
        <button class="ghost dex-find" type="button" data-find="${e.branch}">🔍 ${z.name}띠 친구 찾기</button>
      </div>`;
    }
    const line = e.isMe ? null : pairLine(me, e.branch, { stage });
    const back = e.isMe ? null : pairLine(e.branch, me, {});
    return `<details class="dex-card ${e.legendFound ? 'legend' : ''} ${e.isMe ? 'mine' : ''}">
      <summary><div class="dex-face">${face}</div><b>${z.name}띠</b>${badge}${e.legendFound ? `<span class="legend-hint on">${pairLine(me, e.branch).kind === 'proverb' ? '📜 속담' : '⭐ 전설'}</span>` : ''}
        <small>${e.isMe ? '내 수호 캐릭터' : e.friends.slice(0, 2).join(', ') + (e.friends.length > 2 ? ` 외 ${e.friends.length - 2}명` : '')}</small></summary>
      ${e.isMe ? `<p>${esc(personalityOf(me).intro)}</p>` : `${line.kind === 'proverb' ? `<p class="proverb">📜 「${line.proverb.text}」 — ${line.proverb.meaning}</p>` : ''}<p><b>${myInfo.zodiac.name}:</b> ${esc(line.text)}</p><p><b>${z.name}:</b> ${esc(back.text)}</p>`}
    </details>`;
  }).join('');
  const milestones = r.milestones.map((m) => `<div class="ms ${m.claimed ? 'done' : m.reached ? 'ready' : ''}">
      <b>${m.count}띠</b><span>${m.title}</span><small>${m.reward}</small>
      ${m.reached && !m.claimed ? `<button class="primary" type="button" data-ms="${m.count}">받기</button>` : m.claimed ? '<i>✓</i>' : '<i>🔒</i>'}</div>`).join('');
  return `<div class="card dex">
    <h3>📖 12띠 수집 도감 <span class="tag">${r.count} / 12</span></h3>
    <div class="exp"><div class="exp-fill" style="width:${pct}%;background:linear-gradient(90deg,#f4a6bd,#c9b6ec,#a9cdee)"></div><span>${r.count} / 12 띠 · 전설의 조합 ${r.legendsFound} / ${r.legendsTotal}</span></div>
    <div class="rel-badges">${r.relations.map((x) => `<span class="${x.found ? 'on' : ''}" style="--c:${x.color}">${x.found ? '●' : '○'} ${x.label}</span>`).join('')}</div>
    <p class="muted" style="font-size:0.82rem;margin:8px 0">친구를 추가하면 그 친구의 띠 칸이 열립니다. 새 띠 +20 EXP, 전설의 조합 +30 EXP!${r.nextMilestone ? ` 다음 보상까지 <b>${r.nextMilestone.count - r.count}띠</b> 남았어요.` : ' 12띠를 모두 모았습니다!'}</p>
    <div class="ms-row">${milestones}</div>
    <div class="dex-grid">${cards}</div>
  </div>`;
}

function stickerReactHTML(fr, idx) {
  const own = load(STICKER_KEY, {});
  const mine = STICKERS.filter((x) => own[x.key]);
  const last = (fr.reactions || []).slice(-1)[0];
  const lastSt = last && STICKERS.find((x) => x.key === last.key);
  return `<div class="react">
    <div class="dlg-title">🏷️ 스티커로 말 걸기</div>
    ${lastSt ? `<div class="dlg-row right"><div class="sent">${renderStickerSVG(lastSt, 72)}</div></div><div class="dlg-row">${speechBubble([`${esc(fr.name)}의 ${ZODIAC[friendSaju(fr).pillars.year.branch].name}: ${speak(friendSaju(fr).pillars.year.branch, 'tap', { seed: (last.n || 0) / 7 % 1 })}`], 'left')}</div>` : ''}
    ${mine.length ? `<div class="react-row">${mine.map((st) => `<button type="button" data-react="${st.key}" data-fidx="${idx}">${renderStickerSVG(st, 54)}</button>`).join('')}</div>` : '<p class="muted" style="margin:4px 0 0;font-size:0.82rem">운명 뽑기에서 스티커를 모으면 친구에게 보낼 수 있어요.</p>'}
  </div>`;
}

function compatResultHTML(fr, idx) {
  const fs = friendSaju(fr);
  if (fs.error) return `<div class="card"><p class="muted">${fs.error}</p></div>`;
  const myInfo = characterInfo(state.saju, state.profile);
  const friendInfo = characterInfo(fs, { gender: fr.gender, concern: 'people' });
  const c = computeCompat(state.saju, fs, state.fortune.date);
  const abC = abilitiesAt(heroOptions().stage).compat;
  if (abC) c.score = Math.min(99, c.score + abC);
  const { charms, stage } = heroOptions();
  const myName = state.profile.name || '나';
  const svg = renderCompatSVG(myInfo, friendInfo, c, { myName, friendName: fr.name, myStage: stage, myCharms: charms });
  const dialogue = pairDialogue(state.saju.pillars.year.branch, fs.pillars.year.branch, { stageA: stage, stageB: 2 });
  state.compat = { myInfo, friendInfo, compat: c, svg, myName, friendName: fr.name, friendSaju: fs, myStage: stage, myCharms: charms, dialogue, fr };
  // v0.80 쉬운 설명: 등급·점수 막대·근거 목록 대신 한 문단 + 조심할 점(근거는 문단 안에 쉬운 말로)
  const story = compatStory(c, { me: state.profile.name || '', friend: fr.name, meAnimal: myInfo.zodiac.name, friendAnimal: friendInfo.zodiac.name });
  // v0.87(사용자): 띠 대화 삭제 · 그림 작게 · 조심할 점 → 자세히 보기(글자 크게) → 스토리 공유·응원하기(글자 작게) → (밖) 12띠 도감 → 친구와 더 하기
  const soc = load(SOC_KEY, { stickers: 0, cheers: {}, gifts: {} }); const cheered = soc.cheers?.[`${state.fortune.dateKey}|${fr.name}`];
  return `<div class="card cp-result">
    <div class="compat-stage cp-small">${svg}</div>
    <h3 style="margin:10px 0 4px;color:${c.grade.color}">${c.grade.label} · ${c.score}점</h3>
    <div class="ts-why cp-story cp-saga">${story.paras.map((x) => `<p>${esc(x)}</p>`).join('')}</div>
    <div class="cp-offer">${compatOfferHTML(fr)}</div>
    <div class="cp-acts">
      <button class="primary" type="button" data-story="compat">📸 궁합 카드 스토리 공유</button>
      <button class="${cheered ? 'ghost' : 'primary'}" type="button" data-cheer="${idx}" ${cheered ? 'disabled' : ''}>${cheered ? '📣 오늘 응원 완료' : `📣 ${esc(fr.name)} 응원하기`}</button>
    </div>
  </div>`;
}
/** v0.87 궁합 아래 접힌 창 「친구와 더 하기」: 선물·응원 메시지·스티커·인연 부적·PNG·삭제 */
function compatMoreHTML(fr, idx) {
  return `${friendSocialHTML(fr, idx, { noCheer: true })}
    ${stickerReactHTML(fr, idx)}
    <div class="actions" style="margin-top:12px">
      <button class="ghost" type="button" id="btn-compat-charm">💞 인연 부적 받기</button>
      <button class="ghost" type="button" id="btn-compat-png">PNG 저장</button>
      <button class="ghost" type="button" id="btn-friend-del">친구 삭제</button>
    </div>
    <p class="muted" style="font-size:0.78rem;margin-bottom:0">친구 캐릭터는 생일만으로 만든 임시 캐릭터입니다. 친구가 직접 가입하면 성별·고민·진화가 반영된 진짜 캐릭터로 바뀌어요.</p>`;
}

// ---------- 행운 이모티콘 ----------

function renderEmoji() {
  const s = state.saju; const f = state.fortune; const p = state.profile;
  const info = characterInfo(s, p);
  const style = state.emojiStyle;
  const main = renderEmoticonSVG(s, f, { stage: heroOptions().stage, profile: p, style });
  const set = EMOTES.map((m) => ({ m, svg: renderEmoticonSVG(s, f, { stage: heroOptions().stage, profile: p, mood: m.key, style, tag: '', rarity: emoteRarity(m.key) }) }));

  $('[data-panel="emoji"]').innerHTML = `
    <div class="card">
      <h3>오늘의 행운 이모티콘 <span class="tag">${f.dateKey}</span></h3>
      <div class="emoji-main">
        <div class="stage" id="emoji-stage">${main}</div>
        <div>
          <p style="margin-top:0"><b class="el-${info.element}">${info.title}</b></p>
          <p class="muted">내 수호 캐릭터로 만든 스티커입니다. 표정은 오늘 총운(${f.scores.total}점), 배지는 오늘 가장 좋은 운세(${CATEGORIES.find((c) => c.key === f.best).label})로 매일 바뀝니다.</p>
          <div class="actions">
            <button class="chip" type="button" id="btn-emoji-style" aria-pressed="${style === 'neon'}">${style === 'neon' ? '네온 배경' : '투명 스티커'}</button>
            <button class="primary" type="button" id="btn-emoji-png">PNG 저장</button>
            <button class="ghost" type="button" data-story="hero">스토리 공유 ↗</button>
          </div>
        </div>
      </div>
    </div>
    <div class="card">
      <h3>이모티콘 도감 <span class="tag">${EMOTES.filter((e) => ownedEmotes().has(e.key)).length} / 8</span></h3>
      <div class="emoji-set">${set.map(({ m, svg }, i) => ownedEmotes().has(m.key) ? `<figure data-set="${i}">${svg}<figcaption><span style="color:${RARITY_COLOR[emoteRarity(m.key)]}">${RARITY_LABEL[emoteRarity(m.key)]}</span> ${m.label}</figcaption></figure>` : `<figure class="locked"><div class="emo-lock big">🔒</div><figcaption>${m.label}</figcaption></figure>`).join('')}</div>
      <p class="muted" style="margin-bottom:0">운명 뽑기에서 모입니다. 같은 표정을 더 높은 등급으로 뽑으면 등급이 올라가요. 누르면 저장되고, 캐릭터에 장착할 수 있어요.</p>
    </div>
    ${stickerBookHTML()}`;

  $('#btn-emoji-style').addEventListener('click', () => { state.emojiStyle = style === 'neon' ? 'sticker' : 'neon'; renderEmoji(); });
  $('#btn-emoji-png').addEventListener('click', () => downloadSVGAsPNG(main, `lucky-emoji-${f.dateKey}.png`, 3));
  $$('[data-set]').forEach((fig) => fig.addEventListener('click', () => {
    const { m, svg } = set[Number(fig.dataset.set)];
    downloadSVGAsPNG(svg, `emoji-${m.key}.png`, 3);
  }));
}

function stickerBookHTML() {
  const own = load(STICKER_KEY, {});
  const count = STICKERS.filter((x) => own[x.key]).length;
  return `<div class="card">
    <h3>🏷️ 스티커북 <span class="tag">${count} / ${STICKERS.length}</span></h3>
    <div class="sticker-grid">${STICKERS.map((st) => `<figure class="${own[st.key] ? '' : 'locked'}">${renderStickerSVG(st, 76, !own[st.key])}${own[st.key] > 1 ? `<span class="cnt">×${own[st.key]}</span>` : ''}</figure>`).join('')}</div>
    <p class="muted" style="margin-bottom:0;font-size:0.82rem">스티커는 궁합 탭에서 친구 캐릭터에게 보낼 수 있어요. 테두리 색: 희귀 파랑 · 영웅 보라 · 전설 금색 · 신화 빨강</p>
  </div>`;
}

// ---------- 인스타 스토리 공유 ----------

function storyButton(template, label) {
  return `<button class="primary share-row" type="button" data-story="${template}" style="width:100%">📸 ${label}</button>`;
}

function shareUrl() {
  const path = location.pathname.replace(/index\.html$/, '');
  return `${location.host}${path}`.replace(/\/$/, '');
}

async function renderStory() {
  const panel = $('[data-panel="story"]');
  const tpl = state.storyTemplate;
  panel.innerHTML = `
    <div class="card">
      <h3>인스타 스토리 공유 카드 <span class="tag">1080 × 1920</span></h3>
      <div class="chips">${STORY_TEMPLATES.map((t) => `<button class="chip" type="button" data-tpl="${t.key}" aria-pressed="${t.key === tpl}">${t.label}</button>`).join('')}</div>
    </div>
    <div class="card">
      <div class="story-wrap">
        <div class="story-preview" id="story-preview"><span class="loading">카드 만드는 중…</span></div>
        <div>
          <div class="actions">
            <button class="primary" type="button" id="btn-story-share">📸 스토리에 공유하기</button>
            <button class="ghost" type="button" id="btn-story-save">이미지 저장</button>
            <button class="ghost" type="button" id="btn-story-link">링크 복사</button>
          </div>
          <ol class="howto">
            <li><b>휴대폰</b>: "스토리에 공유하기" → 공유 목록에서 <b>Instagram</b> → <b>스토리</b>를 고르면 바로 올라갑니다.</li>
            <li>공유 목록에 Instagram이 없으면 "이미지 저장" 후, 인스타그램 앱 → 스토리 → 갤러리에서 방금 저장한 이미지를 고르세요.</li>
            <li>"링크 복사"를 눌러 두고, 스토리 편집 화면의 <b>링크 스티커</b>에 붙여 넣으면 친구가 바로 들어올 수 있습니다.</li>
            <li>카드의 위·아래 여백은 인스타 프로필·답장창에 가려지지 않도록 비워 두었습니다.</li>
          </ol>
          ${window.self !== window.top ? '<p class="preview-note">지금은 미리보기 화면이라 공유·저장 버튼이 막혀 있을 수 있습니다. 왼쪽 카드 이미지를 <b>길게 눌러(PC는 오른쪽 클릭) 저장</b>한 뒤 인스타그램 스토리에서 불러오세요.</p>' : ''}
          <p class="muted" style="font-size:0.8rem">부적 카드는 "부적 공방"에서 지금 고른 부적(종류·디자인·등급)이 그대로 들어갑니다.</p>
        </div>
      </div>
    </div>`;

  $$('[data-tpl]', panel).forEach((b) => b.addEventListener('click', () => { state.storyTemplate = b.dataset.tpl; renderStory(); }));
  $('#btn-story-share').addEventListener('click', () => doShare(false));
  $('#btn-story-save').addEventListener('click', () => doShare(true));
  $('#btn-story-link').addEventListener('click', async () => {
    const url = location.href.split('?')[0].split('#')[0];
    try { await navigator.clipboard.writeText(url); toast('링크를 복사했습니다'); } catch { toast(url); }
  });

  if (tpl === 'compat' && !state.compat) {
    $('#story-preview').innerHTML = '<span class="loading">궁합 탭에서 친구를 먼저 추가해 주세요</span>';
    return;
  }
  const canvas = await renderStoryCanvas({
    saju: state.saju,
    fortune: state.fortune,
    talisman: state.charm.current || currentCharm(),
    profile: state.profile,
    template: tpl,
    url: shareUrl(),
    hero: { info: characterInfo(state.saju, state.profile), ...heroOptions(), stageName: stageName(heroOptions().stage, characterInfo(state.saju, state.profile).female), year: state.fortune.date.year, quote: say('tier', { tier: state.fortune.tier, vars: { score: state.fortune.scores.total } }) },
    compat: state.compat,
  });
  if (state.storyTemplate !== tpl) return; // 그사이 다른 템플릿을 고른 경우
  state.storyCanvas = canvas;
  const img = new Image();
  img.alt = '스토리 카드 미리보기';
  img.src = canvas.toDataURL('image/png');
  $('#story-preview').replaceChildren(img);
}

async function doShare(downloadOnly) {
  const canvas = state.storyCanvas;
  if (!canvas) { toast('카드를 만드는 중입니다. 잠시 후 다시 눌러 주세요'); return; }
  const filename = `unmyeong-story-${state.storyTemplate}-${state.fortune.dateKey}.png`;
  if (downloadOnly) {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png'); a.download = filename; a.click();
    toast('이미지를 저장했습니다. 인스타그램 스토리에서 불러오세요');
    grow((g) => complete(g, state.fortune.dateKey, 'share', qBonus('share')));
    return;
  }
  const result = await shareStory(canvas, {
    title: '12지신 강림',
    text: `오늘 내 운세는? ${state.fortune.info.title} ✦`,
    filename,
  });
  if (result === 'downloaded') toast('이 기기는 바로 공유를 지원하지 않아 이미지로 저장했습니다');
  if (result !== 'cancelled') grow((g) => complete(g, state.fortune.dateKey, 'share', qBonus('share')));
}

// 다른 탭의 "스토리 공유" 버튼
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-story]');
  if (!btn) return;
  state.storyTemplate = btn.dataset.story;
  selectTab('story');
});

// 다른 탭으로 이동하는 버튼
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-go-tab]');
  if (!btn) return;
  selectTab(btn.dataset.goTab);
});

// ---------- 시작 ----------

$$('.tabs button').forEach((b) => b.addEventListener('click', () => selectTab(b.dataset.tab)));
initForm();

// ================= v0.57 소원 부적 · 지신 데일리 코디 · 걱정 태우기 =================
// 원칙: 결제로 운을 올리지 않음, 정통 점수는 그대로, 바뀌는 건 경험과 기록뿐.
function politeNow() { return isRooster(); }

// ---------- ① 소원 부적 ----------
function wishFormHTML() {
  const today = state.fortune.dateKey; const d = state.wishDraft || {};
  return `<div class="wish-form">
    <p class="wish-h">🌠 <b>소원 한 줄</b> <small>(선택 · 적으면 소원 부적으로 저장돼요)</small></p>
    <input type="text" id="wish-text" maxlength="${WISH_MAX}" autocomplete="off" placeholder="예: 자격증 합격" value="${esc(d.text || '')}">
    <div class="chips wish-recs"><small class="muted">추천 문구</small>${WISH_RECS.map((x) => `<button type="button" class="chip" data-wish-rec="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    <label class="wish-date">이루고 싶은 날 <input type="date" id="wish-date" min="${wishInputOf(today)}" value="${esc(d.date || wishInputOf(shiftDay(today, WISH_DAYS_DEFAULT)))}"></label>
    <small class="muted">그날이 오면 지신이 먼저 「소원, 이루어졌나요?」 하고 물어봐요. 소원 부적은 바치거나 태우지 않고 지켜 둬요. 소원 부적은 ${TTEOK} 복떡 ${CHARM_TTEOK}개로 한 장 만들어요. 100일 동안 매일 빌어 주는 🏮 100일 등불(복떡 ${LANTERN_TTEOK}개)도 있어요.</small>
  </div>`;
}
function bindWishForm(panel) {
  const t = $('#wish-text', panel); const d = $('#wish-date', panel);
  const keep = () => { state.wishDraft = { text: t.value, date: d.value }; };
  t?.addEventListener('input', keep); d?.addEventListener('change', keep);
  $$('[data-wish-rec]', panel).forEach((b) => b.addEventListener('click', () => { t.value = b.dataset.wishRec; keep(); }));
}
/** v0.64 결제 창(인장 찍는 순간): (v0.75부터 복떡만) 소원 부적 복떡 50개 · 100일 등불 복떡 100개 · 걱정 태우기는 무료라 결제 없음
 *  v0.60: 받는 것 4줄 + 부적 미리보기(preview = paidCharmSVG 데이터) */
/** v0.65 토스페이먼츠 결제창 SDK(처음 결제할 때만 불러옴) */
let tossLoading = null;
function loadToss() {
  if (window.TossPayments) return Promise.resolve(window.TossPayments);
  tossLoading ||= new Promise((ok, no) => {
    const sc = document.createElement('script'); sc.src = PAY.sdk; sc.async = true;
    sc.onload = () => (window.TossPayments ? ok(window.TossPayments) : no(new Error('sdk')));
    sc.onerror = () => { tossLoading = null; no(new Error('sdk')); };
    document.head.appendChild(sc);
  });
  return tossLoading;
}
/** 결제창으로 이동 — 이어서 열 것(rec)을 기기에 「기다리는 주문」으로 두고 다녀온다(이름·생년월일은 결제 회사로 보내지 않음) */
async function goTossPay(kind, rec, easyPay = null) {
  const order = makeOrder(kind, rec); if (!order) throw new Error('order');
  save(PENDING_KEY, order);
  if (storeBlocked) { save(PENDING_KEY, null); throw new Error('store'); }
  const Toss = await loadToss();
  // v0.71 구매자 번호 = 기기마다 한 번 만든 무작위 값(개인정보 없음, 토스 결제창(구버전) 규칙 22자 이상)
  let customerKey = load(CUSTOMER_KEY, null);
  if (!validCustomerKey(customerKey)) { customerKey = makeCustomerKey(); save(CUSTOMER_KEY, customerKey); }
  const payment = Toss(PAY.tossClientKey).payment({ customerKey });
  await payment.requestPayment(tossRequest(order, location.origin, location.pathname + cleanSearch(location.search), easyPay));
}
/** 결제 승인 함수 호출 */
async function confirmOnServer(p) {
  const res = await fetch(PAY.confirmUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentKey: p.paymentKey, orderId: p.orderId, amount: p.amount }) });
  let body = {}; try { body = await res.json(); } catch { /* 빈 응답 */ }
  return body;
}
/** 결제가 끝난 부적을 도감에 저장 — v0.75부터 복떡으로 만든 부적·등불만(의식 끝에서 부름) */
function commitPaidCharm(r) {
  const today = state.fortune.dateKey;
  const listNow = load(COLLECTION_KEY, []); listNow.unshift(r); save(COLLECTION_KEY, trimCollection(listNow, 60));
  renderHero(false); renderToday();
  const lead = isLantern(r) ? `🏮 100일 등불을 켰어요. 「${r.wish}」, 오늘부터 홈에서 매일 함께 빌어요`
    : `🌠 ${wishMadeLine(r.wish, wishDueLabel(r.dueKey, today), politeNow())}`;
  grow((g) => complete(g, today, 'charm', qBonus('charm')), lead);
}
/** v0.75·v0.76 보고서 결제가 승인된 뒤: 구매 기록(열람 6개월) → 읽기 화면. p.rec.key = 'life' 또는 'year:2027' */
function commitPaidReport(p) {
  const kind = p.kind || 'life'; const key = p.rec?.key || reportKey(kind); const R = PAID_REPORT[kind] || PAID_REPORT.life;
  save(SHOP_KEY, shopGrant(loadShop(), key, { paid: p.amount, via: p.paymentKey ? 'toss' : 'trial', days: VIEW_DAYS, orderId: p.orderId || '' }).store);
  document.querySelectorAll('.pay-modal').forEach((x) => x.remove());
  const until = ymd(viewUntil(loadShop(), key));
  if (!state.saju) { toast(`결제가 끝났어요. 생년월일을 넣으면 ${R.toast}를 바로 볼 수 있어요(${until}까지)`, 9000); return; }
  if (state.fortune) { if (kind === 'life') { renderSaju(); selectTab('saju'); } else { renderToday(); selectTab('today'); } }
  toast(`📖 ${R.toast}가 열렸어요. ${until}까지 볼 수 있어요`, 6000);
  openReader(kind);
}
/** 결제창에서 돌아왔을 때(또는 승인 확인이 끊겼다가 다시 열었을 때): 승인 → 구매 기록 → 읽기 화면 */
async function resumePay() {
  const ret = parseReturn(location.search);
  if (ret) history.replaceState(null, '', location.pathname + cleanSearch(location.search) + location.hash);
  let p = load(PENDING_KEY, null);
  if (p && !PAY_PRODUCTS[p.kind]) { save(PENDING_KEY, null); p = null; } // v0.75 판매를 멈춘 예전 주문(부적·등불)
  // 결제를 마치지 않았을 때(취소·실패·뒤로 가기): 결제 창을 다시 열고 그 안에 안내
  const backToPay = (line) => { save(PENDING_KEY, null); openReportPay(p.kind, line); toast(line, 6000); };
  if (ret?.status === 'fail') {
    if (pendingAlive(p) && !p.paymentKey) backToPay(failLine(ret.code)); else toast(failLine(ret.code), 6000);
    return;
  }
  if (ret?.status === 'success') {
    const c = checkReturn(ret, p);
    if (!c.ok) { toast(`${c.message || '결제 정보를 확인하지 못했어요.'} 승인되지 않은 결제는 자동으로 취소되어 돈이 나가지 않아요`, 7000); return; }
    p = { ...p, paymentKey: ret.paymentKey }; save(PENDING_KEY, p);
  }
  if (!pendingAlive(p)) { if (p) save(PENDING_KEY, null); return; }
  if (!p.paymentKey) { backToPay(ABANDON_LINE); return; } // 결제창에서 뒤로 가기로 돌아온 경우(토스가 failUrl로 보내지 않음)
  toast('결제를 확인하고 있어요…', 4000);
  let body;
  try { body = await confirmOnServer(p); } catch { toast('결제 확인이 잠시 끊겼어요. 이 화면을 다시 열면 이어서 확인해요', 7000); return; }
  if (!body.ok && !alreadyDone(body.code)) {
    if (body.code === 'PG_UNREACHABLE' || body.code === 'NO_SECRET') { toast(`${body.message} 이 화면을 다시 열면 이어서 확인해요`, 7000); return; }
    save(PENDING_KEY, null);
    toast(`결제가 승인되지 않았어요(${body.message || '확인 실패'}${body.code ? ` · 오류 코드 ${body.code}` : ''}). 돈은 나가지 않았어요`, 10000);
    return;
  }
  const log = load(CHARMPAY_KEY, []); log.unshift(payLogEntry(p, body)); save(CHARMPAY_KEY, log.slice(0, 50));
  save(PENDING_KEY, null);
  commitPaidReport(p);
}
/** v0.75·v0.76 보고서 결제 창(정통사주 life · 신년운세 year) — 상품 안내 페이지의 「결제창 보기」(?buy=life|year)로도 바로 열림(생년월일 없이도 결제창까지 확인 가능) */
function openReportPay(kind = 'life', notice = '') {
  if (IN_APP || !PAID_REPORT[kind]) return;
  document.querySelectorAll('.pay-modal').forEach((x) => x.remove());
  const P = PAY_PRODUCTS[kind]; const R = PAID_REPORT[kind]; const mode = payMode(); const real = mode !== 'trial';
  const Y = kind === 'year' ? bookletYearNow() : null; const key = reportKey(kind);
  const rep = state.saju && state.fortune ? (kind === 'year' ? premiumYearOf(bookletData()) : lifeReportNow()) : null;
  const title = kind === 'year' ? `${Y}년 운세 자세히 보기` : P.name;
  const ezList = real ? easyPayOrder(navigator.userAgent, navigator.maxTouchPoints || 0, PAY.easyPays) : [];
  const ezHTML = ezList.length ? `<p class="cp-ez-h">간편하게 결제하기 · ${won(P.price)}</p>
    <div class="cp-ez">${ezList.map((c) => `<button type="button" class="cp-ez-b" data-lp="pay" data-ez="${c}">${EASY_PAYS[c].label}</button>`).join('')}</div>` : '';
  const box = document.createElement('div'); box.className = 'evo-modal pay-modal';
  box.innerHTML = `<div class="evo-box hanji hj-pay" role="dialog" aria-label="${esc(title)} 결제">
    <p class="hj-eyebrow">${R.icon} ${esc(title)}</p>
    <h3>${R.head}${rep ? ` ${kChars(rep.chars)}` : ''}</h3>
    ${notice ? `<p class="lp-notice">${esc(notice)}</p>` : ''}
    <p class="hj-desc">${kind === 'year' ? `조심할 일이 생기는 이유와 알아채는 신호, 넘는 법과 좋은 운으로 바꾸는 행동 · 도움이 되는 사람과 띠 · 나에게 맞는 일과 사업 분야 · 열두 달 이야기 · 분야별 전략` : esc(PRODUCTS.life.desc)}</p>
    ${rep ? lifeTocHTML(rep) : '<p class="hj-note">결제한 뒤 생년월일을 넣으면 내 사주로 만든 보고서가 열려요.</p>'}
    <p class="hj-price"><b>${won(P.price)}</b> <small>결제일부터 ${VIEW_DAYS / 30}개월(${VIEW_DAYS}일) 열람 · 한 번 결제(자동 결제 아님)</small></p>
    <ul class="hj-promise"><li>요약 풀이와 오늘의 운세·신년운세·타로·궁합은 결제와 상관없이 무료예요</li><li>운세 점수는 결제해도 바뀌지 않아요</li><li>풀이는 오락용 읽을거리예요. 의료·법률·투자 판단의 근거가 아니에요</li></ul>
    ${ezHTML}<button type="button" class="hj-buy${real ? ' cp-card' : ''}" data-lp="pay">${real ? `💳 카드로 결제하고 열기 · ${won(P.price)}` : '체험판으로 열기 (결제 없음)'}</button>
    ${real ? `<p class="hj-note cp-legal">${mode === 'test' ? '<b>시험 결제 중이에요(실제 돈은 나가지 않아요).</b> ' : ''}결제하면 바로 열리는 디지털 보고서예요. <b>열어 본 뒤에는 단순 변심 환불이 어려워요</b>(오류·중복 결제는 전액 환불). 보고서는 <b>이 기기의 이 브라우저에서</b> 결제일부터 ${VIEW_DAYS}일 동안 볼 수 있어요. 결제하면 <a href="legal/terms.html" target="_blank" rel="noopener">이용약관</a>·<a href="legal/refund.html" target="_blank" rel="noopener">환불 규정</a>에 동의한 것으로 봐요.</p>` : '<p class="hj-note">지금은 체험판이라 실제 결제 없이 열려요.</p>'}
    <button type="button" class="ghost" data-lp="close" style="width:100%">닫기</button>
  </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lp]');
    if (e.target === box || b?.dataset.lp === 'close') { box.remove(); return; }
    if (!b || b.disabled) return;
    if (!real) { const log = load(CHARMPAY_KEY, []); log.unshift({ kind, price: P.price, at: Date.now(), via: 'trial' }); save(CHARMPAY_KEY, log.slice(0, 50)); commitPaidReport({ kind, amount: P.price, rec: { key } }); return; }
    const ez = b.dataset.ez || null; const label = b.textContent;
    box.querySelectorAll('[data-lp="pay"]').forEach((x) => { x.disabled = true; });
    b.textContent = ez ? `${EASY_PAYS[ez].label} 여는 중…` : '결제창을 여는 중…';
    goTossPay(kind, { key }, ez).catch((err) => {
      save(PENDING_KEY, null);
      box.querySelectorAll('[data-lp="pay"]').forEach((x) => { x.disabled = false; }); b.textContent = label;
      toast(err?.message === 'store' ? '이 화면은 기록 저장이 꺼져 있어 결제할 수 없어요. 일반 창에서 열어 주세요' : `${failLine(err?.code)}${err?.code && !/CANCEL/.test(err.code) ? ` (오류 코드 ${err.code}${err?.message ? ` · ${err.message}` : ''})` : ''}`, 9000);
    });
  });
}
/** v0.75 부적·등불 완성 창(토스 심사 「부적 상품 입점 불가」 → 돈 결제 없앰, 사용자 결정 2026-11-18):
 *  소원 부적 = 복떡 50개 · 100일 등불 = 복떡 100개. 복떡은 습관 체크·코디로 모으는 무료 재화(돈으로 팔지 않음) */
function openCharmPay(kind, onOk, onCancel = () => {}, preview = null) {
  document.querySelectorAll('.pay-modal').forEach((x) => x.remove());
  const lantern = kind === 'lantern'; const cost = charmTteokCost(kind);
  const bal = loadTteok()?.balance || 0; const can = bal >= cost;
  const nm = lantern ? '🏮 100일 소원 등불' : '🌠 소원 부적';
  const box = document.createElement('div'); box.className = 'evo-modal pay-modal';
  box.innerHTML = `<div class="evo-box hanji hj-pay" role="dialog" aria-label="${nm}">
    <p class="hj-eyebrow">${nm}</p>
    <h3>${lantern ? '심지에 불을 붙이면 100일 등불이 연못에 떠요' : '인장을 찍으면 소원 부적이 완성돼요'}</h3>
    <div class="cp-top">${lantern ? `<span class="cp-preview lt-cp" style="--lt-bg:url('${LT_ART('bg')}')"><img src="${LT_ART('stage1')}" alt=""></span>` : preview ? `<span class="cp-preview">${paidCharmSVG(preview)}</span>` : ''}
      <ul class="cp-gets">${(PAY_GETS[lantern ? 'lantern' : 'wish'] || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <p class="hj-desc">${lantern ? '소원 리본을 묶고 100일 길까지 보셨어요. 복떡을 올리면 심지에 불이 붙고, 등불을 연못에 띄워요.' : '먹을 갈고 이름까지 정성껏 쓰셨어요. 복떡을 올리면 인장이 찍히고, 지신이 기운을 불어넣어요.'}</p>
    <p class="hj-price"><b>${TTEOK} 복떡 ${cost}개</b> <small>${lantern ? '100일 동안' : '한 장'} · 돈은 들지 않아요</small></p>
    <button type="button" class="hj-buy navy" data-cp="tteok" ${can ? '' : 'disabled'}>${TTEOK} 복떡 ${cost}개로 ${lantern ? '불 붙이기' : '인장 찍기'}</button>
    <p class="hj-note">${can ? `가진 복떡 ${bal}개 · ${cost}개를 쓰면 바로 만들어져요` : `복떡 ${cost}개가 모이면 만들 수 있어요 · 지금 ${bal}개 · 습관 체크와 코디로 모아요`}</p>
    <button type="button" class="ghost" data-cp="close" style="width:100%">${lantern ? '아직 안 붙일래요' : '아직 안 찍을래요'}</button>
  </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cp]');
    if (e.target === box || b?.dataset.cp === 'close') { box.remove(); onCancel(); return; }
    if (b?.dataset.cp !== 'tteok' || b.disabled) return;
    const r = useCharmTteok(loadTteok(), kind); if (!r.ok) return;
    save(TTEOK_KEY, r.store); toast(`${TTEOK} 복떡 ${cost}개로 만들었어요`);
    box.remove(); onOk();
  });
}
/** 도감에 저장할 기록(소원이 있으면 소원 부적) — 위기 낱말이면 저장하지 않고 안내만, 날짜가 지났으면 null */
function withWish(rec) {
  const text = cleanWish(state.wishDraft?.text);
  if (!text) return { rec };
  if (isCrisis(text)) { showCare(); return { stop: true }; }
  const today = state.fortune.dateKey;
  const due = dueFromInput(state.wishDraft?.date, today);
  if (!due) { toast('날짜는 오늘이나 그 뒤로 골라 주세요'); return { stop: true }; }
  state.wishDraft = null;
  return { rec: { ...attachWish(rec, text, due, today), paid: 'gold', by: (state.profile.name || '').slice(0, 8), seal: zIdx() }, wish: text, due };
}
function showCare() {
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box care-box"><h3 style="margin:0 0 8px">💗 마음이 많이 무거운가요?</h3>
    ${BURN_CARE.map((l) => `<p>${esc(l)}</p>`).join('')}
    <p class="muted" style="font-size:0.84rem">가까운 사람에게 「나 지금 힘들어」 한마디만 보내도 좋아요.</p>
    <div class="yday-btns" style="grid-template-columns:1fr 1fr"><a class="primary care-call" href="tel:109">☎ 109 전화하기</a><button type="button" class="ghost" data-close-reward>닫기</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target.closest('[data-close-reward]') || e.target === box) box.remove(); });
}
// ---------- v0.60 유료 부적: 세상에 하나뿐인 부적 · 직접 만드는 의식 · 배경화면 · 기다리는 동안 ----------
function paidDataOf(r) {
  return { kind: 'wish', text: r.wish, name: r.by ?? '', madeKey: r.madeKey || r.dateKey, dueKey: r.dueKey, branch: r.seal ?? zIdx(), done: r.result === 'done', doneKey: r.doneKey, forWho: r.forWho || '', lantern: isLantern(r) };
}
function burnDataOf(worry) { return { kind: 'burn', text: worry, name: (state.profile.name || '').slice(0, 8), madeKey: state.fortune.dateKey, branch: zIdx() }; }
// ---------- v0.62 세상에 하나뿐인 부적 만들기 창(사용자 「눌렀을 때 기본 부적이 보여 왜 유료인지 모르겠다」)
// · 처음 보이는 것 = 내 이름·내 지신 인장이 찍힌 일러스트 부적 카드, 적는 대로 붓글씨가 바뀜
// · 들어오는 곳: 지신 탭 진열장 · 오늘 카드의 한 줄 제안(점수대·명절) · 타로 결과 · 소원 벽 · 걱정 정원
// · 걱정 글은 저장하지 않음(입력 칸과 미리보기에만 있다가 태우러 가면 지움)
function makerData(kind, text, dueInput, opt = {}) {
  const today = state.fortune.dateKey;
  if (kind === 'burn') return burnDataOf(text || MAKER_SAMPLE.burn);
  const base = { kind: 'wish', text: text || MAKER_SAMPLE.wish, name: (state.profile.name || '').slice(0, 8), madeKey: today, branch: zIdx() };
  if (opt.lantern) return { ...base, dueKey: lanternDue(today), lantern: true, forWho: opt.forWho || '' };
  return { ...base, dueKey: dueFromInput(dueInput, today) || shiftDay(today, WISH_DAYS_DEFAULT) };
}
/** 지신 탭 진열장: 두 부적을 실제 모습 그대로 나란히 */
function charmShowcaseHTML() {
  if (IN_APP) return '';
  return `<section class="cm-show" aria-label="세상에 하나뿐인 부적">
    <p class="cm-show-h">✨ 세상에 하나뿐인 부적 <small>${esc(state.profile.name ? `${state.profile.name} 님 이름` : '내 이름')} · ${esc(myZodiac().name)} 지신 인장 · 붓글씨</small></p>
    <div class="cm-show-row">
      <button type="button" class="cm-card wish" data-cm-open="wish"><span class="cm-thumb">${paidCharmSVG(makerData('wish', ''))}</span><b>🌠 소원 부적</b><small>금박 부적에 담아 두면 그날 지신이 먼저 물어봐요</small><i class="cm-price">${TTEOK} ${CHARM_TTEOK}개</i></button>
      <button type="button" class="cm-card lantern" data-cm-open="wish" data-cm-tier="lantern"><span class="cm-thumb lt-thumb" style="--lt-bg:url('${LT_ART('bg')}')"><img src="${LT_ART('stage3')}" alt=""><i class="cm-lt-badge">🏮 100일</i></span><b>🏮 100일 등불</b><small>날마다 밝아지고 연꽃이 피는 등불, 100일 동안 지신과 함께 빌어요</small><i class="cm-price">${TTEOK} ${LANTERN_TTEOK}개</i></button>
    </div>
  </section>`;
}
/** 오늘 카드·타로 결과의 한 줄 제안(하루에 한 번 닫을 수 있음) */
function charmNudgeHTML(where = 'today', topic = '') {
  const f = state.fortune; if ((load(CMNUDGE_KEY, {}).hide || '') === f.dateKey) return '';
  let kind; let line; let preset = '';
  if (where === 'tarot') {
    preset = TAROT_WISH[topic] || ''; kind = 'wish';
    line = preset ? `카드가 비춰 준 이 마음, 「${preset}」처럼 소원 한 줄로 금박 부적에 담아 둘까요?` : '오늘 카드가 건넨 말을 소원 한 줄로 금박 부적에 담아 둘까요?';
  } else {
    const sp = specialOf(f.date); const tier = tierOf(fiveScores(f).total);
    const waiting = wishWaiting(load(COLLECTION_KEY, [])).length;
    if (sp?.kind === 'holiday') { kind = 'wish'; line = `${sp.name}에 비는 소원은 오래 기억돼요. 소원 한 줄을 금박 부적에 담아 두세요.`; }
    else if (tier <= 1) { kind = 'burn'; line = '마음에 걸리는 일이 있다면 붉은 한지에 적어 태워 보내요. 다 탄 자리에 작은 씨앗이 남아요.'; }
    else if (!waiting) { kind = 'wish'; line = '흐름이 좋은 날이에요. 이번 달 소원 하나를 금박 부적에 담아 두면, 그날 지신이 먼저 물어봐요.'; }
    else return '';
  }
  if (IN_APP && kind !== 'burn') return '';
  return `<div class="cm-nudge ${kind}">
    <button type="button" class="cm-nudge-thumb" data-cm-open="${kind}" data-cm-preset="${esc(preset)}" aria-label="부적 미리 보기">${paidCharmSVG(makerData(kind, preset))}</button>
    <div class="cm-nudge-t"><p>${esc(line)}</p><button type="button" class="linkish" data-cm-open="${kind}" data-cm-preset="${esc(preset)}">${kind === 'wish' ? '🌠 내 소원 부적 미리 보기' : '🔥 걱정 태우러 가기 (무료)'} →</button></div>
    <button type="button" class="cm-nudge-x" data-cm-hide aria-label="오늘은 그만 보기">✕</button>
  </div>`;
}
const MAKER_GETS = {
  wish: ['🖌️ 내 소원 붓글씨', '🔴 지신 인장 꾹', '📱 배경화면', '🌠 그날 지신이 물어봐요'],
  lantern: ['🏮 홈 연못에 100일 등불', '🪷 매일 연꽃잎 하나', '💌 편지 봉투 3통', '👪 가족 소원도 OK'],
  burn: ['🖌️ 걱정 붓글씨', '🔥 손끝으로 태우기', '🌱 재가 씨앗으로', '🔒 글은 저장 안 함'],
};
// v0.64: 소원 = 990원 소원 부적 / 2,900원 100일 등불(고르기), 결제는 의식 마지막 인장 찍을 때. 걱정 태우기 = 무료 하루 한 번
function openCharmMaker(kind, preset = '', tier = 'wish') {
  if (IN_APP && kind !== 'burn') return;
  document.querySelectorAll('.cm-modal').forEach((x) => x.remove());
  const today = state.fortune.dateKey; const wish = kind === 'wish';
  const bal = loadTteok()?.balance || 0;
  const col = load(COLLECTION_KEY, []); const list = wish ? [] : burnableCharms(col, loadEquip().charms);
  const burnOk = wish || canBurnToday(load(BURNDAY_KEY, {}), today);
  let t = wish ? (tier === 'lantern' ? 'lantern' : 'wish') : 'burn';
  state.burnPick = -1;
  const box = document.createElement('div'); box.className = 'evo-modal cm-modal';
  box.innerHTML = `<div class="evo-box cm-box ${kind}" role="dialog" aria-label="${wish ? '소원 부적 만들기' : '걱정 태우기'}">
    <button type="button" class="cm-x" data-cm="close" aria-label="닫기">✕</button>
    <p class="cm-eyebrow">✨ 세상에 하나뿐인 부적</p>
    <h3>${!wish ? '걱정을 붉은 부적에 적어 태워요' : t === 'lantern' ? '100일 소원 등불을 켜요' : '내 소원을 금박 부적에 담아요'}</h3>
    <div class="cm-preview" id="cm-preview"></div>
    <p class="cm-live">✍️ 아래에 적는 대로 부적에 붓글씨로 쓰여요</p>
    <label class="cm-field"><span>${wish ? '🌠 소원 한 줄' : '🔥 걱정 한 줄'}</span>
      <input type="text" id="cm-text" maxlength="${wish ? WISH_MAX : WORRY_MAX}" autocomplete="off" spellcheck="false" placeholder="${wish ? '예: 자격증 시험 합격' : '예: 다음 주 발표가 걱정돼요'}" value="${esc(wish ? preset : '')}"></label>
    <div class="chips cm-recs">${(wish ? WISH_RECS : BURN_RECS).map((x) => `<button type="button" class="chip" data-cm-rec="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    ${wish ? `<label class="cm-field cm-date"><span>📅 이루고 싶은 날</span><input type="date" id="cm-date" min="${wishInputOf(today)}" value="${esc(wishInputOf(shiftDay(today, WISH_DAYS_DEFAULT)))}"></label>
      <label class="cm-field cm-for"><span>👪 누구를 위한 소원인가요? <small>(비워 두면 나를 위한 소원)</small></span><input type="text" id="cm-for" maxlength="${FOR_MAX}" autocomplete="off" placeholder="예: 엄마, 우리 딸"></label>
      <p class="cm-lt-note">🏮 등불은 오늘부터 100일 동안(${esc(wishDueLabel(lanternDue(today), today))}까지) 홈에서 켜져 있어요</p>`
      : `<details class="cm-burnpick"><summary>🧧 함께 태울 부적 고르기 <small>(선택 · 태운 부적의 기운은 지신에게 가요)</small></summary>
          <div class="burn-pick">${list.slice(0, 12).map(({ r, i }) => `<button type="button" data-burn-pick="${i}" title="${esc(labelForRec(r))}">${renderTalismanSVG(charmFromRecord(r))}<small>+${offerValue(r, fillOf(load(CHARMGROW_KEY, {}), r))}</small></button>`).join('')}
          <button type="button" class="paper on" data-burn-pick="-1"><span>📄</span><small>안 태움</small></button></div></details>`}
    <ul class="cm-gets"></ul>
    <div class="cm-foot">
      <button type="button" class="hj-buy cm-go" data-cm="go"></button>
      <p class="hj-note cm-note"></p>
    </div>
  </div>`;
  document.body.appendChild(box); document.body.classList.add('cm-open');
  box.querySelector('.cm-box').scrollTop = 0;
  const input = box.querySelector('#cm-text'); const date = box.querySelector('#cm-date'); const forIn = box.querySelector('#cm-for'); const pv = box.querySelector('#cm-preview');
  const textNow = () => (wish ? cleanWish(input.value) : cleanWorry(input.value));
  let raf = 0;
  const forNow = () => (forIn ? forIn.value.trim().slice(0, FOR_MAX) : '');
  const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
    pv.classList.toggle('lt-pv', t === 'lantern');
    pv.innerHTML = t === 'lantern' ? ltSceneHTML({ wish: textNow() || MAKER_SAMPLE.wish, forWho: forNow(), tied: true, lit: true, small: true })
      : paidCharmSVG(makerData(kind, textNow(), date?.value, { forWho: forNow() }));
  }); };
  const setTier = (nt) => {
    t = nt;
    box.querySelectorAll('[data-cm-tier]').forEach((b) => { const on = b.dataset.cmTier === t; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    if (wish) { box.querySelector('.cm-date').hidden = t === 'lantern'; box.querySelector('.cm-for').hidden = t !== 'lantern'; box.querySelector('.cm-lt-note').hidden = t !== 'lantern'; box.querySelector('.cm-live').textContent = t === 'lantern' ? '✍️ 아래에 적는 대로 등불에 묶을 리본에 쓰여요' : '✍️ 아래에 적는 대로 부적에 붓글씨로 쓰여요'; }
    box.querySelector('.cm-gets').innerHTML = MAKER_GETS[t].map((x) => `<li>${esc(x)}</li>`).join('');
    const go = box.querySelector('.cm-go');
    go.innerHTML = t === 'lantern' ? `🏮 연못에 등불 띄우러 가기 <small>${TTEOK} ${LANTERN_TTEOK}개</small>`
      : t === 'wish' ? `✨ 소원 부적 만들기 시작 <small>${TTEOK} ${CHARM_TTEOK}개</small>`
      : burnOk ? '🔥 태우러 가기 <small>무료</small>' : '🌙 오늘은 이미 태웠어요';
    go.disabled = !burnOk;
    box.querySelector('.cm-note').textContent = t === 'lantern' ? `리본 묶기·100일 미리 보기를 해 보고, 마지막에 심지에 불을 붙일 때 ${TTEOK} 복떡 ${LANTERN_TTEOK}개를 올려요(지금 ${bal}개) · 돈은 들지 않아요`
      : t === 'wish' ? `먹 갈기·이름 쓰기를 해 보고, 마지막에 인장을 찍을 때 ${TTEOK} 복떡 ${CHARM_TTEOK}개를 올려요(지금 ${bal}개) · 돈은 들지 않아요`
      : burnOk ? '걱정 태우기는 무료예요 · 하루 한 번 · 적은 글은 어디에도 저장하지 않아요' : '걱정 태우기는 하루 한 번이에요. 내일 다시 와 주세요. 마음이 많이 무거우면 ☎ 109(24시간)에 이야기해 주세요.';
    redraw();
  };
  input.addEventListener('input', redraw); date?.addEventListener('change', redraw); forIn?.addEventListener('input', redraw);
  // 창을 닫거나 다음 창으로 넘어갈 때 모두 이 함수로(뒤 화면 스크롤 잠금 풀기)
  const drop = () => { box.remove(); if (!document.querySelector('.cm-modal')) document.body.classList.remove('cm-open'); };
  const close = () => { input.value = ''; drop(); };
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('[data-cm="close"]')) { close(); return; }
    const tb = e.target.closest('[data-cm-tier]'); if (tb) { setTier(tb.dataset.cmTier); return; }
    const rec = e.target.closest('[data-cm-rec]'); if (rec) { input.value = rec.dataset.cmRec; redraw(); pv.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' }); return; }
    if (!e.target.closest('[data-cm="go"]')) return;
    if (wish) {
      const text = cleanWish(input.value);
      if (!text) { toast('소원 한 줄을 먼저 적어 주세요'); input.focus(); return; }
      const forWho = t === 'lantern' ? forIn.value : '';
      if (isCrisis(text) || isCrisis(forWho)) { close(); showCare(); return; }
      const base = { type: 'luck', theme: 'classic', element: state.saju.yongsin, rarity: 'legend', dateKey: today, todayElement: state.fortune.todayElement, label: '소원 부적' };
      const by = (state.profile.name || '').slice(0, 8); const seal = zIdx();
      let r;
      if (t === 'lantern') r = makeLantern(base, { wish: text, forWho, by, seal, today });
      else {
        const due = dueFromInput(date.value, today);
        if (!due) { toast('날짜는 오늘이나 그 뒤로 골라 주세요'); return; }
        r = { ...attachWish(base, text, due, today), paid: 'gold', by, seal };
      }
      const tierNow = t;
      const commit = () => {
        const listNow = load(COLLECTION_KEY, []); listNow.unshift(r); save(COLLECTION_KEY, trimCollection(listNow, 60));
        renderHero(false); renderToday();
        const lead = tierNow === 'lantern'
          ? `🏮 100일 등불을 켰어요. 「${text}」, 오늘부터 홈에서 매일 함께 빌어요`
          : `🌠 ${wishMadeLine(text, wishDueLabel(r.dueKey, today), politeNow())}`;
        grow((g) => complete(g, state.fortune.dateKey, 'charm', qBonus('charm')), lead);
      };
      drop();
      if (tierNow === 'lantern') openLanternRitual(r, commit, { onBack: () => openCharmMaker('wish', text, tierNow) });
      else openWishRitual(r, commit, { onBack: () => openCharmMaker('wish', text, tierNow) });
    } else {
      if (!burnOk) { toast('걱정 태우기는 하루 한 번이에요. 내일 다시 와 주세요'); return; }
      const worry = cleanWorry(input.value);
      if (!worry) { toast('걱정 한 줄을 먼저 적어 주세요'); input.focus(); return; }
      const listNow = burnableCharms(load(COLLECTION_KEY, []), loadEquip().charms);
      const idx = listNow.some((x) => x.i === state.burnPick) ? state.burnPick : -1;
      close(); // 입력 칸에도 남기지 않음
      openBurn(worry, idx); // v0.64 무료
    }
  });
  setTier(t);
  // 폰에서는 열자마자 자판이 올라와 부적이 가려지므로 컴퓨터에서만 바로 입력 칸으로
  if (!matchMedia('(pointer: coarse)').matches) setTimeout(() => input.focus({ preventScroll: true }), 60);
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-cm-open]'); if (o) { openCharmMaker(o.dataset.cmOpen, o.dataset.cmPreset || '', o.dataset.cmTier || 'wish'); return; }
  if (e.target.closest('[data-cm-hide]')) { save(CMNUDGE_KEY, { hide: state.fortune.dateKey }); $$('.cm-nudge').forEach((x) => x.remove()); toast('오늘은 부적 제안을 그만 보여 드릴게요'); }
});
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** 종이 그림이 있으면 data URL로(SVG를 그림으로 그릴 때 바깥 주소는 안 불러와짐) */
async function paperDataURL(kind) {
  const src = paperImage(kind); if (!src) return null;
  try { const b = await (await fetch(src)).blob(); return await new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }); } catch { return null; }
}
/** D: 9:16 고화질 배경화면 — 폰은 공유 창(사진에 저장), 그 밖은 내려받기 */
async function saveWallpaper(d, filename) {
  try {
    toast('📱 배경화면을 만들고 있어요…', 1500);
    const cv = await drawWallpaper(document.createElement('canvas'), d, { paperSrc: await paperDataURL(d.kind) });
    const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
    const file = typeof File === 'function' ? new File([blob], filename, { type: 'image/png' }) : null;
    if (file && navigator.canShare?.({ files: [file] }) && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ files: [file], title: d.kind === 'burn' ? '나쁜 기운 태우기 부적' : '소원 부적' }); return; } catch (e) { if (e?.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('📱 배경화면 그림을 저장했어요');
  } catch { toast('그림을 만들지 못했어요. 한 번 더 눌러 주세요'); }
}
const wallName = (d) => `wish-charm-${String(d.madeKey || '').replace(/-/g, '')}${d.done ? '-done' : ''}.png`;
/** B: 소원 부적 만들기 의식 — 먹 갈기 → 이름 따라 쓰기 → 도장(진동) → 지신이 기운 불어넣기. 어디서 닫아도 부적은 완성(저장)됨 */
function openWishRitual(rec, onDone, opt = {}) {
  document.querySelectorAll('.ritual-modal').forEach((x) => x.remove());
  const d = paidDataOf(rec); const polite = politeNow(); const reduce = reducedMotion();
  const lantern = isLantern(rec); let paid = !!opt.paid;
  const box = document.createElement('div'); box.className = 'evo-modal ritual-modal';
  box.innerHTML = `<div class="evo-box hanji rt-box" role="dialog" aria-label="${lantern ? '100일 소원 등불 만들기' : '소원 부적 만들기'}">
    <ol class="rt-steps">${RITUAL_STEPS.map((x, i) => `<li data-rt-i="${i}"><span>${x.icon}</span><small>${x.title}</small></li>`).join('')}</ol>
    <p class="rt-tip" aria-live="polite"></p>
    <div class="rt-body"></div>
    <div class="rt-foot"><button type="button" class="ghost" data-rt-quit>그만두기</button><button type="button" class="ghost" data-rt-skip>바로 인장 찍기</button></div>
  </div>`;
  document.body.appendChild(box);
  const body = box.querySelector('.rt-body'); const tip = box.querySelector('.rt-tip');
  let finished = false; let timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(fn, reduce ? Math.min(ms, 150) : ms)); };
  // 결제(인장) 전에는 아무것도 저장하지 않음 — 그만두면 만들기 창으로(적은 글 그대로)
  const end = () => { if (finished) return; finished = true; timers.forEach(clearTimeout); box.remove(); if (paid) onDone(); };
  const quit = () => { if (finished) return; finished = true; timers.forEach(clearTimeout); box.remove(); toast('인장을 찍기 전이라 아무것도 저장되지 않았어요'); opt.onBack?.(); };
  let step = 0;
  const show = (i) => {
    box.querySelectorAll('.rt-steps li').forEach((li) => { const k = Number(li.dataset.rtI); li.classList.toggle('on', k === i); li.classList.toggle('done', k < i); });
    tip.textContent = RITUAL_STEPS[i].tip; step = i;
    const skip = box.querySelector('[data-rt-skip]'); if (skip) skip.hidden = !paid && i >= 2;
    [ink, trace, seal, blow][i]();
  };
  function ink() {
    body.innerHTML = `<div class="rt-ink"><div class="rt-stone" role="button" tabindex="0" aria-label="벼루 문지르기"><span class="rt-well"></span><span class="rt-stick"></span></div>
      <div class="rt-bar" aria-hidden="true"><i></i></div><small class="muted">문지르기 어렵다면 벼루를 여러 번 눌러도 돼요</small></div>`;
    const stone = body.querySelector('.rt-stone'); const stick = body.querySelector('.rt-stick'); const well = body.querySelector('.rt-well'); const bar = body.querySelector('.rt-bar i');
    let dist = 0; let last = null; let moved = false;
    const add = (n) => {
      dist += n; const k = inkShare(dist); well.style.opacity = String(0.15 + k * 0.85); bar.style.width = `${Math.round(k * 100)}%`;
      if (k >= 1 && !moved) { moved = true; tip.textContent = '먹물이 진하게 갈렸어요'; later(() => show(1), 450); }
    };
    stone.addEventListener('pointerdown', (e) => { e.preventDefault(); last = [e.clientX, e.clientY]; stone.setPointerCapture?.(e.pointerId); });
    stone.addEventListener('pointermove', (e) => {
      if (!last) return; const b = stone.getBoundingClientRect();
      stick.style.left = `${Math.max(10, Math.min(90, ((e.clientX - b.left) / b.width) * 100))}%`; stick.style.top = `${Math.max(10, Math.min(90, ((e.clientY - b.top) / b.height) * 100))}%`;
      add(Math.hypot(e.clientX - last[0], e.clientY - last[1])); last = [e.clientX, e.clientY];
    });
    const up = () => { last = null; };
    stone.addEventListener('pointerup', up); stone.addEventListener('pointercancel', up);
    stone.addEventListener('click', () => add(INK_NEED / 7));
    stone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); add(INK_NEED / 7); } });
  }
  function trace() {
    const word = traceText(d.name);
    body.innerHTML = `<div class="rt-trace"><canvas width="300" height="160" aria-label="「${esc(word)}」 따라 쓰기"></canvas>
      <button type="button" class="primary" data-rt-next disabled>다 썼어요</button></div>`;
    const cv = body.querySelector('canvas'); const ctx = cv.getContext('2d'); const btn = body.querySelector('[data-rt-next]');
    const guide = () => {
      ctx.clearRect(0, 0, 300, 160); ctx.fillStyle = 'rgba(43, 36, 32, 0.16)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `${word.length > 3 ? 74 : 92}px ${BRUSH_FONT}`; ctx.fillText(word, 150, 86);
    };
    guide(); document.fonts?.load?.(`80px ${BRUSH_FONT}`).then(() => { if (!dist) guide(); }).catch(() => {});
    let dist = 0; let last = null; let auto = 0;
    const pos = (e) => { const b = cv.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 300, ((e.clientY - b.top) / b.height) * 160]; };
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); clearTimeout(auto); last = pos(e); cv.setPointerCapture?.(e.pointerId); });
    cv.addEventListener('pointermove', (e) => {
      if (!last) return; const p = pos(e);
      ctx.strokeStyle = '#2b2420'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
      dist += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p;
      if (dist >= TRACE_NEED) btn.disabled = false;
    });
    const up = () => { last = null; if (dist >= TRACE_NEED * 1.6) { clearTimeout(auto); auto = setTimeout(() => !finished && body.contains(btn) && show(2), 900); timers.push(auto); } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    btn.addEventListener('click', () => { clearTimeout(auto); show(2); });
  }
  function seal() {
    const [a, b] = sealCharsOf(d.branch);
    body.innerHTML = `<div class="rt-seal"><span class="rt-charm">${paidCharmSVG({ ...d, seal: false })}</span>
      <button type="button" class="rt-sealbtn" aria-label="인장 꾹 눌러 찍기"><b>${a}</b><b>${b}</b></button><small class="muted">꾹 누르고 있다가 떼요</small></div>`;
    const btn = body.querySelector('.rt-sealbtn'); let t0 = 0; let done = false; let asking = false;
    const stamp = () => {
      if (done || asking) return;
      if (!paid) { // 복떡을 올리는 순간 = 인장 찍는 순간(v0.75 돈 결제 없음)
        asking = true; btn.classList.remove('holding');
        openCharmPay(lantern ? 'lantern' : 'wish', () => { asking = false; paid = true; stamp(); },
          () => { asking = false; tip.textContent = '인장은 복떡을 올린 뒤에 찍혀요. 마음이 정해지면 다시 꾹 눌러 주세요'; }, d);
        return;
      }
      done = true;
      const skip = box.querySelector('[data-rt-skip]'); if (skip) { skip.hidden = false; skip.textContent = '건너뛰고 완성하기'; }
      const quitB = box.querySelector('[data-rt-quit]'); if (quitB) quitB.hidden = true;
      try { navigator.vibrate?.(STAMP_BUZZ); } catch { /* 진동이 없는 기기 */ }
      sfx('stamp');
      body.querySelector('.rt-charm').innerHTML = paidCharmSVG(d); body.querySelector('.rt-charm').classList.add('stamped');
      btn.classList.add('pressed'); tip.textContent = '쾅! 인장이 찍혔어요';
      later(() => show(3), 1000);
    };
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); t0 = Date.now(); btn.classList.add('holding'); timers.push(setTimeout(() => { if (t0) stamp(); }, SEAL_HOLD)); });
    const up = () => { btn.classList.remove('holding'); if (!done && t0 && Date.now() - t0 < SEAL_HOLD) tip.textContent = '조금 더 꾹 눌러 주세요'; t0 = 0; };
    btn.addEventListener('pointerup', up); btn.addEventListener('pointerleave', up);
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stamp(); } });
    if (paid) { tip.textContent = '결제가 끝났어요. 인장을 찍을게요'; later(stamp, 700); } // v0.65 결제창에서 돌아온 경우
  }
  function blow() {
    box.querySelector('.rt-foot').hidden = true;
    const info = characterInfo(state.saju, state.profile); info.stage = heroOptions().stage;
    const line = lantern
      ? (polite ? `등불에 첫 불을 붙였어요. 「${d.text}」, 오늘부터 100일 동안 매일 빌어 드릴게요.` : `등불에 첫 불을 붙였어. 「${d.text}」, 오늘부터 100일 동안 매일 빌어 줄게.`)
      : ritualLine('blow', polite, d.text, wishDueLabel(d.dueKey, state.fortune.dateKey));
    body.innerHTML = `<div class="rt-blow"><span class="rt-jisin">${renderCharacterSVG(info, { mood: 'love', stage: info.stage, width: 110 })}</span>
      <span class="rt-charm glow">${paidCharmSVG(d)}</span></div>
      <p class="rt-line" data-casual>💬 ${esc(line)}</p>
      <p class="bk-after hj"${showBackup() ? '' : ' hidden'}>📦 이 부적은 이 폰에만 저장돼요. 완성한 뒤 「지금 백업하기」를 눌러 두면 폰을 바꿔도 이어져요.</p>
      <div class="rt-done"><button type="button" class="ghost" data-rt-wall>📱 배경화면 저장</button><button type="button" class="primary" data-rt-end>완성!</button></div>`;
    tip.textContent = lantern ? '🏮 100일 소원 등불이 켜졌어요 · 내일부터 홈에서 매일 만나요' : '🌠 세상에 하나뿐인 소원 부적이 완성됐어요';
    body.querySelector('[data-rt-wall]').addEventListener('click', () => saveWallpaper(d, wallName(d)));
    body.querySelector('[data-rt-end]').addEventListener('click', end);
  }
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-rt-quit]')) { quit(); return; }
    if (e.target.closest('[data-rt-skip]')) { if (paid) end(); else if (step < 2) show(2); }
  });
  if (paid) { const q = box.querySelector('[data-rt-quit]'); if (q) q.hidden = true; }
  show(opt.startAt || 0);
  if (opt.notice) tip.textContent = opt.notice; // v0.71.1 결제를 마치지 않고 돌아온 안내
}
/** v0.64 홈: 100일 소원 등불 — D-day, 오늘의 기도 한 줄, 10칸 밝기, 편지, 함께 빌기 */
/** v0.64.9 100일 등불 그림(docs/prompts/lantern-100.md): 1~33일 stage1 · 34~66일 stage2 · 67~99일 stage3 · 100일 완주 kept */
function LT_ART(k) { return `assets/lantern/${k}.webp`; }
function ltStageArt(day) { return day >= LANTERN_DAYS ? 'kept' : day >= 67 ? 'stage3' : day >= 34 ? 'stage2' : 'stage1'; }
/** v0.69 연못 장면: 달밤 바탕 + 등불(+ 소원 리본) — 만들기 창 미리보기와 연등 의식이 같이 씀 */
function ltSceneHTML({ wish = '', forWho = '', tied = false, lit = false, small = false, art = 'stage1' } = {}) {
  return `<div class="lt-scene${small ? ' small' : ''}${tied ? ' tied' : ''}${lit ? ' lit' : ''}" style="--lt-bg:url('${LT_ART('bg')}')">
    <span class="lt-sc-ring" aria-hidden="true"></span>
    <span class="lt-sc-lamp"><i class="lt-sc-glow" aria-hidden="true"></i><img src="${LT_ART(art)}" alt="${lit ? '불 켜진 등불' : '아직 불이 꺼진 등불'}">
      <span class="lt-sc-ribbon"><b>${esc(wish)}</b>${forWho ? `<small>${esc(forLabel(forWho))}</small>` : ''}</span></span>
  </div>`;
}
/** 편지 봉투 3통: sealed(🔒 n일째 열려요) · arrived(💌 열어 보기) · read(📭 다시 읽기) */
function ltEnvelopesHTML(states, i = -1) {
  const today = state.fortune.dateKey;
  return `<ol class="lt-envs">${states.map((x) => {
    const label = x.state === 'sealed' ? `🔒 ${x.day}일째` : x.state === 'arrived' ? '💌 열어 보기' : '📭 다시 읽기';
    const inner = `<span class="lt-env-ic" aria-hidden="true">✉</span><b>${x.n}번째 편지</b><small>${esc(label)}</small>${x.state === 'sealed' ? `<small class="lt-env-d">${esc(wishDueLabel(x.dateKey, today))}</small>` : ''}`;
    return `<li class="lt-env ${x.state}">${i >= 0 && x.state !== 'sealed' ? `<button type="button" data-lt-letter="${i}" data-n="${x.n}">${inner}</button>` : `<span>${inner}</span>`}</li>`;
  }).join('')}</ol>`;
}
/** v0.69 100일 등불 = 「연등 띄우기」 의식(부적의 먹·붓·인장과 다른 길)
 *  달밤 연못 → 소원 리본 묶기 → 100일 미리 보기 → 심지 쓸어 올려 불 붙이기(= 결제) → 연못에 띄우기 → 편지 봉투 3통
 *  결제(불 붙이기) 전에는 아무것도 저장하지 않음. 지어낸 인원 숫자(가짜 사회적 증거)는 쓰지 않음 */
function openLanternRitual(rec, onDone, opt = {}) {
  document.querySelectorAll('.ritual-modal').forEach((x) => x.remove());
  const polite = politeNow(); const reduce = reducedMotion(); const today = state.fortune.dateKey;
  let paid = !!opt.paid;
  const box = document.createElement('div'); box.className = 'evo-modal ritual-modal lt-ritual';
  box.innerHTML = `<div class="evo-box lt-rt-box" role="dialog" aria-label="100일 소원 등불 띄우기">
    <ol class="rt-steps lt-steps">${LANTERN_STEPS.map((x, i) => `<li data-rt-i="${i}"><span>${x.icon}</span><small>${x.title}</small></li>`).join('')}</ol>
    <p class="rt-tip lt-tip" aria-live="polite"></p>
    <div class="lt-rt-scene">${ltSceneHTML({ wish: rec.wish, forWho: rec.forWho })}</div>
    <div class="lt-rt-body"></div>
    <div class="rt-foot"><button type="button" class="ghost" data-rt-quit>그만두기</button><button type="button" class="ghost" data-rt-skip>바로 불 붙이러 가기</button></div>
  </div>`;
  document.body.appendChild(box);
  const scene = box.querySelector('.lt-scene'); const lamp = box.querySelector('.lt-sc-lamp');
  const body = box.querySelector('.lt-rt-body'); const tip = box.querySelector('.lt-tip');
  let finished = false; const timers = []; let step = 0;
  const later = (fn, ms) => { timers.push(setTimeout(() => { if (!finished) fn(); }, reduce ? Math.min(ms, 150) : ms)); };
  const end = () => { if (finished) return; finished = true; timers.forEach(clearTimeout); box.remove(); if (paid) onDone(); };
  const quit = () => { if (finished) return; finished = true; timers.forEach(clearTimeout); box.remove(); toast('불을 붙이기 전이라 아무것도 저장되지 않았어요'); opt.onBack?.(); };
  /** 손가락으로 끌기: 위로(up) 또는 아무 방향(any) — 누르기만 해도 조금씩 차오름(접근성) */
  const dragGauge = (el, need, dir, onProgress, onDone) => {
    let start = null; let got = 0; let done = false;
    const add = (n) => { if (done) return; got = Math.max(0, got + n); onProgress(Math.min(1, got / need)); if (got >= need) { done = true; onDone(); } };
    el.addEventListener('pointerdown', (e) => { if (done) return; e.preventDefault(); start = [e.clientX, e.clientY]; el.setPointerCapture?.(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (!start) return; const dx = e.clientX - start[0]; const dy = e.clientY - start[1];
      add(dir === 'up' ? -dy : Math.hypot(dx, dy)); start = [e.clientX, e.clientY];
    });
    const up = () => { start = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', () => add(need / 3));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); add(need / 3); } });
    return { reset: () => { got = 0; done = false; start = null; onProgress(0); } };
  };
  const show = (i) => {
    box.querySelectorAll('.lt-steps li').forEach((li) => { const k = Number(li.dataset.rtI); li.classList.toggle('on', k === i); li.classList.toggle('done', k < i); });
    tip.textContent = LANTERN_STEPS[i].tip; step = i;
    const skip = box.querySelector('[data-rt-skip]'); if (skip) { skip.hidden = paid ? i < 4 : i >= 3; skip.textContent = paid ? '건너뛰고 완성하기' : '바로 불 붙이러 가기'; }
    scene.classList.toggle('compact', i === 2);
    [pond, ribbon, preview, light, float][i]();
  };
  function pond() {
    body.innerHTML = '<button type="button" class="primary lt-rt-go" data-ltr="near">🏮 등불 앞으로 가기</button>';
    const go = () => { if (step !== 0) return; scene.classList.add('near'); sfx('pop'); later(() => show(1), 650); };
    body.querySelector('[data-ltr="near"]').addEventListener('click', go);
    lamp.setAttribute('role', 'button'); lamp.tabIndex = 0; lamp.setAttribute('aria-label', '등불 앞으로 가기');
    lamp.onclick = go; lamp.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  }
  function ribbon() {
    lamp.onclick = null; lamp.onkeydown = null; lamp.removeAttribute('role'); lamp.removeAttribute('tabindex'); lamp.removeAttribute('aria-label');
    scene.classList.add('near');
    body.innerHTML = `<div class="lt-rb-wrap"><div class="lt-rb" role="button" tabindex="0" aria-label="소원 리본을 위로 끌어 올려 등불에 묶기">
        <b>${esc(rec.wish)}</b>${rec.forWho ? `<small>${esc(forLabel(rec.forWho))}</small>` : ''}<small>— ${esc(rec.by || myZodiac().name)}</small></div>
      <small class="muted">↑ 위로 끌어 올리거나 리본을 세 번 눌러요</small></div>`;
    const rb = body.querySelector('.lt-rb');
    dragGauge(rb, RIBBON_NEED, 'up', (k) => { rb.style.transform = `translateY(${-k * 36}px)`; rb.style.opacity = String(1 - k * 0.35); }, () => {
      scene.classList.add('tied'); sfx('sparkle'); rb.classList.add('gone');
      tip.textContent = polite ? '리본이 등불에 꼭 묶였어요' : '리본이 등불에 꼭 묶였어'; later(() => show(2), 800);
    });
  }
  function preview() {
    scene.classList.add('tied'); scene.classList.remove('near');
    const plan = lanternPlan(rec.madeKey || today);
    body.innerHTML = `<ol class="lt-plan">${plan.map((x) => `<li class="${x.kind}">
        <span class="lt-plan-ic">${x.kind === 'stage' ? `<img src="${LT_ART(x.art)}" alt="" loading="lazy">` : '<i aria-hidden="true">✉</i>'}</span>
        <span class="lt-plan-t"><b>${x.day}일째 · ${esc(x.title)}</b><small>${esc(wishDueLabel(x.dateKey, today))} · ${esc(x.note)}</small></span></li>`).join('')}</ol>
      <p class="lt-plan-note">🪷 매일 함께 빌면 연꽃잎이 하나씩 · 10장이면 연꽃 한 송이</p>
      <button type="button" class="primary lt-rt-go" data-ltr="light">🔥 이제 불 붙이러 가기</button>`;
    body.querySelector('[data-ltr="light"]').addEventListener('click', () => show(3));
  }
  function light() {
    scene.classList.add('tied'); scene.classList.remove('near');
    body.innerHTML = `<div class="lt-wick-wrap"><div class="lt-wick" role="button" tabindex="0" aria-label="심지를 쓸어 올려 불 붙이기"><i class="lt-wick-fill"></i><span class="lt-wick-tip" aria-hidden="true">🔥</span></div>
      <small class="muted">↑ 아래에서 위로 쓸어 올리거나 세 번 눌러요</small></div>`;
    const wick = body.querySelector('.lt-wick'); const fill = body.querySelector('.lt-wick-fill');
    let asking = false; let lit = false; let gauge = null;
    const ignite = () => {
      if (lit) return; lit = true;
      scene.classList.add('lit'); fill.style.height = '100%'; wick.classList.add('done');
      sfx('fire'); jingle('lantern');
      const q = box.querySelector('[data-rt-quit]'); if (q) q.hidden = true;
      tip.textContent = polite ? '불이 붙었어요. 100일 동안 꺼지지 않게 지켜 드릴게요' : '불이 붙었어. 100일 동안 꺼지지 않게 지켜 줄게';
      later(() => show(4), 1300);
    };
    const tryLight = () => {
      if (paid) { ignite(); return; }
      if (asking) return; asking = true; // 불 붙이는 순간 = 복떡 올리는 순간(v0.75 돈 결제 없음)
      openCharmPay('lantern', () => { asking = false; paid = true; ignite(); }, () => {
        asking = false; gauge?.reset();
        tip.textContent = '불은 복떡을 올린 뒤에 붙어요. 마음이 정해지면 심지를 다시 쓸어 올려 주세요';
      });
    };
    gauge = dragGauge(wick, WICK_NEED, 'up', (k) => { fill.style.height = `${Math.round(k * 100)}%`; }, tryLight);
    if (paid) { tip.textContent = polite ? '결제가 끝났어요. 심지에 불을 붙일게요' : '결제가 끝났어. 심지에 불을 붙일게'; later(ignite, 700); } // 결제창에서 돌아온 경우
  }
  function float() {
    scene.classList.add('tied', 'lit'); scene.classList.remove('near', 'compact');
    body.innerHTML = '<button type="button" class="primary lt-rt-go" data-ltr="float">🪷 연못에 띄우기</button><small class="muted">등불을 손가락으로 밀어도 돼요</small>';
    lamp.classList.add('pushable');
    let floated = false;
    const go = () => {
      if (floated) return; floated = true; lamp.classList.remove('pushable');
      scene.classList.add('floated'); sfx('sparkle');
      tip.textContent = polite ? '등불이 연못에 살며시 떴어요' : '등불이 연못에 살며시 떴어';
      later(finale, 1500);
    };
    body.querySelector('[data-ltr="float"]').addEventListener('click', go);
    dragGauge(lamp, FLOAT_NEED, 'any', () => {}, go);
  }
  function finale() {
    box.querySelector('.rt-foot').hidden = true;
    const info = characterInfo(state.saju, state.profile); info.stage = heroOptions().stage;
    const envs = letterStates({ ...rec, letters: [] }, rec.madeKey || today);
    body.innerHTML = `<div class="lt-fin"><span class="rt-jisin">${renderCharacterSVG(info, { mood: 'love', stage: info.stage, width: 90 })}</span>
        <p class="rt-line" data-casual>💬 ${esc(floatLine(rec, polite))}</p></div>
      <p class="lt-env-h">💌 봉투에 넣어 둔 편지 세 통</p>${ltEnvelopesHTML(envs)}
      <p class="bk-after"${showBackup() ? '' : ' hidden'}>📦 이 등불은 이 폰에만 저장돼요. 완성한 뒤 「지금 백업하기」를 눌러 두면 폰을 바꿔도 이어져요.</p>
      <button type="button" class="primary lt-rt-go" data-rt-end>완성! 홈에서 매일 만나요</button>`;
    tip.textContent = '🏮 100일 소원 등불이 켜졌어요 · 내일부터 홈 연못에서 매일 만나요';
    body.querySelector('[data-rt-end]').addEventListener('click', end);
  }
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-rt-quit]')) { quit(); return; }
    if (e.target.closest('[data-rt-skip]')) { if (paid) { if (step >= 4) end(); else show(4); } else if (step < 3) { scene.classList.add('tied'); show(3); } }
  });
  if (paid) { const q = box.querySelector('[data-rt-quit]'); if (q) q.hidden = true; }
  show(opt.startAt || 0);
  if (opt.notice) tip.textContent = opt.notice; // v0.71.1 결제를 마치지 않고 돌아온 안내
}
/** 매일 함께 빌기 = 연꽃잎 하나 · 10장이면 연꽃 한 송이(지어낸 숫자 없이 내 기록만) */
function ltLotusHTML(r, fresh = false) {
  const { blooms, petals } = lotusOf(r.prayed);
  const leaves = Array.from({ length: PETALS_PER_LOTUS }, (_, k) => `<i class="${k < petals ? 'on' : ''}${fresh && k === petals - 1 ? ' new' : ''}" style="--k:${k}"></i>`).join('');
  return `<div class="lt-lotus" role="img" aria-label="연꽃잎 ${petals}장 · 핀 연꽃 ${blooms}송이">
    <span class="lt-petals">${leaves}</span>
    <small>🪷 함께 빌 때마다 꽃잎 하나 · ${petals}/${PETALS_PER_LOTUS}${blooms ? ` · 핀 연꽃 ${blooms}송이` : ''}</small></div>`;
}
function lanternHTML() {
  const today = state.fortune.dateKey; const polite = politeNow();
  const list = activeLanterns(load(COLLECTION_KEY, [])).filter(({ r }) => lanternDay(r, today) < LANTERN_DAYS); // 100일째는 wishDueHTML이 물어봄
  return list.slice(0, 2).map(({ r, i }) => {
    const day = lanternDay(r, today); const st = lanternStage(day); const letter = letterDue(r, today); const prayed = prayedToday(r, today);
    return `<div class="card lantern-card" data-casual style="--lt:${(0.3 + st * 0.07).toFixed(2)};--lt-bg:url('${LT_ART('bg')}')">
      <div class="lt-row"><span class="lt-lamp" aria-hidden="true"><i class="lt-glow"></i><img src="${LT_ART(ltStageArt(day))}" alt=""></span>
        <div class="lt-t"><p class="lt-tag">🏮 100일 소원 등불 · <b>${day}일째</b> · D-${LANTERN_DAYS - day}</p>
        <p class="lt-wish">「${esc(r.wish)}」${r.forWho ? ` <small>${esc(forLabel(r.forWho))}</small>` : ''}</p>
        <p class="lt-line">💬 ${esc(lanternLine(r, day, polite))}</p></div></div>
      <div class="lt-bar" role="img" aria-label="등불 밝기 10칸 중 ${st}칸">${Array.from({ length: 10 }, (_, k) => `<i class="${k < st ? 'on' : ''}"></i>`).join('')}</div>
      <small class="muted lt-meta">10일마다 한 칸씩 밝아져요</small>
      ${ltLotusHTML(r, state.ltPetalNew === i && prayed)}
      ${ltEnvelopesHTML(letterStates(r, today), i)}
      <div class="lt-btns">
        ${letter ? `<button type="button" class="primary" data-lt-letter="${i}" data-n="${letter}">💌 지신의 편지가 왔어요 (${letter}/3)</button>` : ''}
        <button type="button" class="${letter ? 'ghost' : 'primary'}" data-lt-pray="${i}" ${prayed ? 'disabled' : ''}>${prayed ? '🪷 오늘 꽃잎을 띄웠어요' : '🙏 오늘도 함께 빌기 · 꽃잎 하나'}</button>
        <button type="button" class="linkish" data-wish-done="${i}">✨ 벌써 이루어졌어요</button>
      </div></div>`;
  }).join('');
}
document.addEventListener('click', (e) => {
  if (!state.fortune) return; // 가입 전 화면에서는 등불 버튼이 없음(예전에는 클릭마다 오류)
  const today = state.fortune.dateKey;
  const pr = e.target.closest('[data-lt-pray]');
  if (pr) {
    const i = Number(pr.dataset.ltPray); const col = lanternPray(load(COLLECTION_KEY, []), i, today); save(COLLECTION_KEY, col); sfx('bell');
    state.ltPetalNew = i; // 방금 띄운 꽃잎만 살짝 떠오르게
    toast(`🪷 ${petalLine(col[i]?.prayed || 0, politeNow())}`); renderToday(); return;
  }
  const lt = e.target.closest('[data-lt-letter]');
  if (lt) {
    const i = Number(lt.dataset.ltLetter); const n = Number(lt.dataset.n); const col = load(COLLECTION_KEY, []); const r = col[i]; if (!r) return;
    save(COLLECTION_KEY, readLetter(col, i, n)); renderToday();
    const box = document.createElement('div'); box.className = 'evo-modal';
    box.innerHTML = `<div class="evo-box hanji lt-letter"><p class="hj-eyebrow">💌 지신의 편지 ${n}/3 · ${n * 25}일째</p>
      ${lanternLetter(r, n, politeNow()).map((s) => `<p data-casual>${esc(s)}</p>`).join('')}
      <p class="lt-sign">— ${esc(myZodiac().name)} 지신</p>
      <button type="button" class="hj-buy" data-close-reward>고마워</button></div>`;
    document.body.appendChild(box);
    box.addEventListener('click', (ev) => { if (ev.target.closest('[data-close-reward]') || ev.target === box) box.remove(); });
    return;
  }
  const kp = e.target.closest('[data-lt-keep]');
  if (kp) {
    const i = Number(kp.dataset.ltKeep); const col = keepLantern(load(COLLECTION_KEY, []), i, today); save(COLLECTION_KEY, col); jingle('wish');
    renderToday(); renderHero(false);
    const box = document.createElement('div'); box.className = 'evo-modal';
    box.innerHTML = `<div class="evo-box wish-pop"><img class="lt-kept-big" src="${LT_ART('kept')}" alt="100일 완주 등불"><div class="wish-shine">${wishCharmHTML(col[i], true)}</div>
      <h3 style="margin:8px 0 4px">🏮 100일 완주 · 「${esc(col[i].wish)}」</h3>
      <p data-casual>${esc(keptLine(politeNow()))}</p>
      <div class="yday-btns"><button type="button" class="primary" data-close-reward>고마워요</button></div></div>`;
    document.body.appendChild(box);
    box.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-go-wall]')) { box.remove(); selectTab('hero'); setTimeout(() => revealAndScroll('#fold-wish'), 50); return; }
      if (ev.target.closest('[data-close-reward]') || ev.target === box) box.remove();
    });
  }
});
/** C: 기다리는 동안 한 번 — 「소원 부적 빛이 조금 진해졌어」 */
function wishMidHTML() {
  const today = state.fortune.dateKey; const m = midWish(load(COLLECTION_KEY, []), today); if (!m) return '';
  return `<div class="card wish-due wish-mid" data-casual>
    <div class="wd-row">${wishCharmHTML({ ...m.r, mid: true }, false)}
      <div><p class="wd-tag">🌠 소원 부적 · ${esc(wishDueLabel(m.r.dueKey, today))}까지 기다리는 중</p>
      <p class="wd-ask">${esc(ritualLine('mid', politeNow(), m.r.wish))}</p></div></div>
    <div class="wd-btns"><button type="button" class="primary" data-wish-mid="${m.i}">고마워</button></div>
  </div>`;
}
/** C: 걱정을 태운 지 7일 — 「요즘 마음은 좀 가벼워졌어?」(걱정 내용은 저장하지 않아 다시 보이지 않음) */
function seedAskHTML() {
  const today = state.fortune.dateKey; const st = load(SEEDS_KEY, { list: [] }); const i = seedToAsk(st, today); if (i < 0) return '';
  return `<div class="card wish-due seed-ask" data-casual>
    <div class="wd-row"><span class="seed-pot" aria-hidden="true">🌱</span>
      <div><p class="wd-tag">🔥 ${esc(wishDueLabel(st.list[i].at, today))}에 걱정을 태운 자리</p>
      <p class="wd-ask">${esc(ritualLine('seedAsk', politeNow()))}</p></div></div>
    <div class="wd-btns"><button type="button" class="primary" data-seed-ans="light" data-i="${i}">가벼워졌어요</button><button type="button" class="ghost" data-seed-ans="heavy" data-i="${i}">아직 조금 무거워요</button></div>
  </div>`;
}
function seedGardenHTML() {
  const today = state.fortune.dateKey; const list = load(SEEDS_KEY, { list: [] }).list || []; if (!list.length) return '';
  const st = list.map((x) => seedStage(x, today));
  return `<p class="seed-garden"><b>🪴 걱정 씨앗 정원</b> <span aria-label="씨앗 ${list.length}개">${st.map((x) => `<i title="${x.label}">${x.icon}</i>`).join('')}</span>
    <small>걱정을 태운 자리에 남은 씨앗이에요. 7일 뒤 새싹이 나요.</small></p>`;
}
document.addEventListener('click', (e) => {
  const png = e.target.closest('[data-wish-png]');
  if (png) { const r = load(COLLECTION_KEY, [])[Number(png.dataset.wishPng)]; if (r?.paid) { const d = paidDataOf(r); saveWallpaper(d, wallName(d)); } return; }
  const mid = e.target.closest('[data-wish-mid]');
  if (mid) { save(COLLECTION_KEY, wishMarkMid(load(COLLECTION_KEY, []), Number(mid.dataset.wishMid))); renderToday(); renderHero(false); return; }
  const sa = e.target.closest('[data-seed-ans]'); if (!sa) return;
  const today = state.fortune.dateKey; const ans = sa.dataset.seedAns;
  save(SEEDS_KEY, answerSeed(load(SEEDS_KEY, { list: [] }), Number(sa.dataset.i), ans, today));
  const line = ritualLine(ans === 'light' ? 'light' : 'heavy', politeNow());
  state.heroLine = line; renderToday();
  if (ans === 'light') { toast(`🌷 ${line}`); return; }
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box"><p style="font-size:2rem;margin:0">🌱</p><p data-casual>💬 ${esc(line)}</p>
    <p class="muted" style="font-size:0.82rem">마음이 많이 힘들면 혼자 견디지 말고 ☎ 109(24시간)에 이야기해 주세요.</p>
    <button type="button" class="primary" data-close-reward style="width:100%">고마워</button></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (ev) => { if (ev.target.closest('[data-close-reward]') || ev.target === box) box.remove(); });
});
function wishCharmHTML(r, gold) {
  if (r.paid) return `<span class="wish-charm paid${gold ? ' done' : ''}${r.mid && !r.result ? ' glow' : ''}">${paidCharmSVG(paidDataOf(r))}</span>`; // v0.60 금박 한지
  return `<span class="wish-charm${gold ? ' gold' : ''}">${renderTalismanSVG(charmFromRecord(r))}</span>`;
}
/** 홈: 소원 날이 된 부적이 있으면 맨 위에 한 장 */
function wishDueHTML() {
  const due = dueWish(load(COLLECTION_KEY, []), state.fortune.dateKey); if (!due) return '';
  const r = due.r;
  return `<div class="card wish-due" data-casual>
    <div class="wd-row">${wishCharmHTML(r, false)}
      <div><p class="wd-tag">🌠 소원 날 · ${esc(wishDueLabel(r.dueKey, state.fortune.dateKey))}</p>
      <p class="wd-ask">${esc(isLantern(r) ? lanternAsk(r, politeNow()) : wishAskLine(r, politeNow()))}</p>
      <small class="muted">${esc(wishDueLabel(r.madeKey || r.dateKey, state.fortune.dateKey))}에 ${esc(labelForRec(r))}에 적은 소원${r.waited ? ` · 함께 기다린 지 ${r.waited}번째` : ''}</small></div></div>
    <div class="wd-btns"><button type="button" class="primary" data-wish-done="${due.i}">✨ 이루어졌어요</button>
      ${isLantern(r) ? `<button type="button" class="ghost" data-lt-keep="${due.i}">🏮 100일 완주로 걸어 둘래요</button>` : ''}
      <button type="button" class="ghost" data-wish-later="${due.i}" data-days="${WISH_LATER[0]}">일주일 더 기다릴래요</button>
      <button type="button" class="ghost" data-wish-later="${due.i}" data-days="${WISH_LATER[1]}">한 달 더 기다릴래요</button></div>
  </div>`;
}
function wishWallHTML() {
  const col = load(COLLECTION_KEY, []); const today = state.fortune.dateKey;
  const wall = wishWall(col); const wait = wishWaiting(col);
  const pngBtn = (r) => (r.paid ? `<button type="button" class="ghost wish-png" data-wish-png="${col.indexOf(r)}">📱 배경화면</button>` : '');
  return `${wall.length ? `<div class="wish-wall">${wall.map((r) => `<figure class="wish-frame">${wishCharmHTML(r, true)}${r.result === 'kept' ? `<img class="lt-kept-mini" src="${LT_ART('kept')}" alt="100일 완주 등불">` : ''}<figcaption><b>${esc(r.wish)}</b><small>${esc(wishDueLabel(r.doneKey, today))} ${r.result === 'kept' ? '🏮 100일 완주' : '이룸'}</small>${pngBtn(r)}</figcaption></figure>`).join('')}</div>`
    : '<p class="muted" style="margin:0 0 8px">아직 걸린 액자가 없어요. 소원을 적은 부적이 이루어지면 금빛 액자로 여기에 걸려요.</p>'}
    ${wait.length ? `<p class="wish-wait-h">⏳ 함께 기다리는 소원 ${wait.length}개</p><ul class="wish-wait">${wait.map((r) => `<li>${wishCharmHTML(r, false)}<span><b>${esc(r.wish)}</b><small>${esc(wishDueLabel(r.dueKey, today))}에 물어볼게요${r.mid ? ' · 빛이 진해졌어요' : ''}</small>${pngBtn(r)}</span></li>`).join('')}</ul>` : ''}
    <button type="button" class="ghost ki-go" data-wish-make data-web-only>🌠 소원 부적 만들러 가기</button>`;
}
document.addEventListener('click', (e) => {
  const mk = e.target.closest('[data-wish-make]');
  if (mk) { openCharmMaker('wish'); return; }
  const done = e.target.closest('[data-wish-done]'); const later = e.target.closest('[data-wish-later]');
  if (!done && !later) return;
  const today = state.fortune.dateKey; const col = load(COLLECTION_KEY, []);
  const i = Number((done || later).dataset.wishDone ?? (done || later).dataset.wishLater); const r = col[i];
  if (!r?.wish) return;
  if (later) {
    const days = Number(later.dataset.days) || WISH_LATER[0];
    const next = wishPostpone(col, i, today, days); save(COLLECTION_KEY, next);
    toast(`⏳ ${wishLaterLine(r, wishDueLabel(next[i].dueKey, today), politeNow())}`);
    renderToday(); renderHero(false); return;
  }
  const doneCol = wishFulfill(col, i, today); save(COLLECTION_KEY, doneCol); jingle('wish');
  renderToday(); renderHero(false);
  const dr = doneCol[i];
  const box = document.createElement('div'); box.className = 'evo-modal';
  box.innerHTML = `<div class="evo-box wish-pop"><div class="wish-shine">${wishCharmHTML(dr, true)}</div>
    <h3 style="margin:8px 0 4px">🌟 소원 성취 · 「${esc(r.wish)}」</h3>
    <p data-casual>${esc(wishDoneLine(r, politeNow()))}</p>
    ${dr.paid ? `<button type="button" class="ghost" data-wish-png="${i}" style="width:100%;margin-bottom:8px">📱 소원 성취 카드 저장</button>` : ''}
    <div class="yday-btns"><button type="button" class="primary" data-close-reward>고마워요</button></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-go-wall]')) { box.remove(); selectTab('hero'); setTimeout(() => revealAndScroll('#fold-wish'), 50); return; }
    if (ev.target.closest('[data-close-reward]') || ev.target === box) box.remove();
  });
});

// ---------- ② 지신 데일리 코디 ----------
function loadCoordi() { return { ...emptyCoordi(), ...load(COORDI_KEY, {}) }; }
function seasonHandItem() {
  if (!SHOW_SEASON_ITEMS) return null;
  const st = loadSeason(); const owned = ownedItems(st); if (!owned.length) return null;
  const eq = owned.find((x) => x.id === st.equipped) || owned[0];
  return { id: COORDI_SEASON, icon: '🏮', name: eq.item || '계절 소품', key: eq.key };
}
function coordiNow() {
  const f = state.fortune; const st = loadCoordi(); const saved = st.days[f.dateKey];
  const outfit = saved?.outfit || {}; // v0.59: 추천 코디 없음
  const res = coordiHearts(outfit, f.luck.element, f.todayElement, { season: !!seasonHandItem() });
  return { st, saved, outfit, res };
}
function heartsHTML(n) { return `<span class="cd-hearts" aria-label="코디 별 ${n}개">${'★'.repeat(n)}<i>${'☆'.repeat(5 - n)}</i></span>`; }
function coordiIcon(id) { return id === COORDI_SEASON ? seasonHandItem()?.icon || '' : coordiItemOf(id)?.icon || ''; }
/** 소품 고르기 칸 아이콘: 그림이 있으면 그림(v0.58), 없으면 이모지 */
function coordiChip(it) { const im = coordiImage(it.id); return im ? `<img class="cd-thumb" src="${im.src}" alt="">` : it.icon; }
/** 지신 그림 위에 소품 얹기 — 그림이 있는 소품은 character.js가 몸에 직접 입히고(opts.coordi), 그림이 없는 소품만 이모지로 얹음 */
function coordiWrap(html, outfit) {
  if (!outfit) return html;
  const icon = (id) => (coordiImage(id) ? '' : coordiIcon(id));
  return `<div class="cd-wrap">${html}${COORDI_SLOTS.map((s) => (icon(outfit[s.key]) ? `<span class="cd-on cd-${s.key}">${icon(outfit[s.key])}</span>` : '')).join('')}</div>`;
}
function coordiHTML() {
  const f = state.fortune; const { st, saved, outfit, res } = coordiNow();
  const lucky = f.luck.element; const info = characterInfo(state.saju, state.profile); info.stage = heroOptions().stage;
  const svg = renderCharacterSVG(info, { mood: COORDI_MOOD[res.hearts - 1], stage: info.stage, width: 170, backdrop: true, coordi: outfit });
  const sh = seasonHandItem(); const streak = coordiStreakOf(st, f.dateKey); const lk = coordiLocked(st, f.dateKey);
  const left = coordiTries(st, f.dateKey); const done = coordiDone(st, f.dateKey); const ready = coordiCanFinish(st, f.dateKey);
  const reward = STAR_REWARD[res.hearts] || 0;
  const row = (s) => {
    const items = [...COORDI_WARDROBE[s.key], ...(s.key === 'hand' && sh ? [sh] : [])];
    const tag = done ? ' ✓' : `<small class="cd-tries">${left[s.key]}번 남음</small>`;
    return `<div class="cd-row${!done && !outfit[s.key] ? ' empty' : ''}" data-cd-row="${s.key}"><span class="cd-slot">${s.label}${tag}</span><div class="cd-chips">
      ${items.map((it) => `<button type="button" class="cd-item${outfit[s.key] === it.id ? ' on' : ''}" data-cd-slot="${s.key}" data-cd-id="${it.id}" ${lk[s.key] ? 'disabled' : ''} title="${esc(it.name)}"><span>${coordiChip(it)}</span><small>${esc(it.name)}</small></button>`).join('')}</div></div>`;
  };
  const emptyN = COORDI_SLOTS.filter((s) => !outfit[s.key]).length;
  const foot = done
    ? `오늘 코디 완성! ${saved?.paid && reward ? `${TTEOK} 복떡 +${reward}을 받았어요` : '내일 다시 입혀 보세요'}`
    : emptyN ? `👆 아직 안 입힌 부위 <b>${emptyN}</b>곳 · 소품을 눌러 입혀 보세요`
    : `별이 마음에 들면 완성하기를 누르세요. 아니면 부위마다 남은 기회로 바꿔 입어 볼 수 있어요`;
  return `<div class="coordi">
    <ol class="cd-steps"><li class="${emptyN < 3 || done ? 'ok' : 'now'}">① 소품 입히기</li><li class="${done ? 'ok' : !emptyN ? 'now' : ''}">② 별 보고 바꿔 보기</li><li class="${done ? 'ok' : ''}">③ 완성하고 ${TTEOK} 받기</li></ol>
    <p class="cd-guide">머리·목·손에 소품을 하나씩 입혀요. 오늘 기운과 잘 어울리면 별(★)이 늘어나요. 부위마다 <b>하루 ${PICKS_PER_SLOT}번</b>까지 바꿔 입을 수 있어요. 완성하면 별 1~2개 ${TTEOK}1 · 3개 ${TTEOK}2 · 4~5개 ${TTEOK}3.</p>
    <div class="cd-stage">${coordiWrap(svg, outfit)}
      <div class="cd-score"><small>오늘의 코디 별</small>${heartsHTML(res.hearts)}<b>${esc(res.title)}</b>
        <p class="cd-say" data-casual>💬 ${esc(coordiLine(res.hearts, politeNow()))}</p></div></div>
    ${COORDI_SLOTS.map(row).join('')}
    <p class="cd-left">${foot}</p>
    ${done ? '' : `<button type="button" class="primary cd-finish" data-cd-finish ${ready ? '' : 'disabled'}>✅ 이 코디로 완성하기 <small>${ready ? (reward ? `(지금 별 ${res.hearts}개 → ${TTEOK} +${reward})` : `(지금 별 ${res.hearts}개)`) : '(세 부위를 모두 입히면 눌러요)'}</small></button>`}
    <p class="cd-streak">🗓️ 연속 코디 <b>${streak}일</b> · ${COORDI_NEED}일 연속이면 🎀 꾸미기 조각 1개 <span class="pc-dots">${Array.from({ length: COORDI_NEED }, (_, i) => `<i class="${i < streak % COORDI_NEED || (streak && streak % COORDI_NEED === 0) ? 'on' : ''}"></i>`).join('')}</span></p>
    <p class="muted cd-note">코디 별은 꾸미기 놀이예요. 오늘 운세 점수와는 상관없어요.</p>
  </div>`;
}
function refreshCoordi() { const el = $('#fold-coordi .fold-body'); if (el) el.innerHTML = coordiHTML(); const sm = $('[data-hero-pane="coordi"] small'); if (sm) sm.textContent = coordiSub(); }
/** 코디 완성 처리(완성 버튼 또는 기회를 다 쓴 때): 별 수만큼 떡 · 7일 연속 조각 */
function settleCoordi(next) {
  const f = state.fortune;
  const c = coordiClaim(next, f.dateKey); next = c.store;
  const sr = coordiStars(next, f.dateKey); next = sr.store; save(COORDI_KEY, next);
  if (sr.gained) { save(TTEOK_KEY, tteokGift(loadTteok(), `코디 별 ${sr.stars}개`, sr.gained).store); sfx('coin'); toast(`👗 코디 완성 · 별 ${sr.stars}개! ${TTEOK} 복떡 +${sr.gained}`); }
  else if (sr.done) toast(`👗 코디 완성 · 별 ${sr.stars}개`);
  if (SHOW_SEASON_ITEMS && c.piece) {
    const tt = { ...emptyTteok(), ...(loadTteok() || {}) }; tt.pieces = (tt.pieces || 0) + 1; save(TTEOK_KEY, tt);
    toast(`🎀 ${c.streak}일 연속 코디! 꾸미기 조각 1개를 받았어요`);
    if (tt.pieces >= PIECES_PER_ITEM) setTimeout(grantSeasonItem, 300);
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-cd-finish]')) {
    const r = coordiFinish(loadCoordi(), state.fortune.dateKey);
    if (!r.ok) { toast('머리·목·손 세 부위를 모두 입혀 주세요'); return; }
    settleCoordi(r.store); renderHero(false); refreshCoordi(); return;
  }
  const it = e.target.closest('[data-cd-slot]'); if (!it) return;
  const f = state.fortune; const st = loadCoordi(); const slot = it.dataset.cdSlot;
  const r = coordiPick(st, f.dateKey, slot, it.dataset.cdId, f.luck.element, f.todayElement, { season: !!seasonHandItem() });
  const label = COORDI_SLOTS.find((x) => x.key === slot)?.label || '';
  if (r.locked) { toast(coordiDone(st, f.dateKey) ? '오늘 코디는 완성했어요. 내일 다시 입혀 보세요' : `${label}는 오늘 기회를 다 썼어요`); return; }
  if (r.same) { toast(`이미 입고 있어요 · 다른 소품을 눌러 바꿔 볼 수 있어요 (남은 기회 ${r.left}번)`); return; }
  state.heroLine = coordiLine(r.res.hearts, politeNow());
  if (r.done) settleCoordi(r.store);
  else {
    save(COORDI_KEY, r.store);
    const empty = COORDI_SLOTS.filter((x) => !r.store.days[f.dateKey].outfit?.[x.key]);
    toast(empty.length ? `👗 ${label} 입혔어요 · 다음은 ${empty[0].label}` : `👗 별 ${r.res.hearts}개 · 마음에 들면 「완성하기」, 아니면 바꿔 보세요${r.left ? '' : ` (${label} 기회 끝)`}`);
  }
  renderHero(false); refreshCoordi();
});

/** v0.89 오늘의 코디 = 누르면 세 부위 자동 장착 + 바로 복떡(하루 2번까지, 가장 좋은 별 기준) */
function rollCoordi() {
  const f = state.fortune;
  const r = coordiRoll(loadCoordi(), f.dateKey, f.luck.element, f.todayElement, { season: !!seasonHandItem() });
  if (!r.ok) { toast('오늘 코디 기회 2번을 다 썼어요. 내일 다시 입혀 보세요'); return; }
  const c = coordiClaim(r.store, f.dateKey); save(COORDI_KEY, c.store);
  if (r.gained) { save(TTEOK_KEY, tteokGift(loadTteok(), `코디 별 ${r.best}개`, r.gained).store); sfx('coin'); }
  const items = COORDI_SLOTS.map((x) => coordiItemOf(r.store.days[f.dateKey].outfit[x.key])?.name).filter(Boolean).join(' · ');
  const reward = r.gained ? `${TTEOK} 복떡 +${r.gained}` : `${TTEOK} 복떡은 더 좋은 별일 때만 더 받아요`;
  toast(`👗 ${items} · 별 ${r.res.hearts}개! ${reward}${r.left ? ` · 한 번 더 할 수 있어요` : ''}`);
  if (SHOW_SEASON_ITEMS && c.piece) {
    const tt = { ...emptyTteok(), ...(loadTteok() || {}) }; tt.pieces = (tt.pieces || 0) + 1; save(TTEOK_KEY, tt);
    toast(`🎀 ${c.streak}일 연속 코디! 꾸미기 조각 1개를 받았어요`);
    if (tt.pieces >= PIECES_PER_ITEM) setTimeout(grantSeasonItem, 300);
  }
  state.heroLine = coordiLine(r.res.hearts, politeNow());
  renderHero(false); $('#hero-stage')?.classList.add('jump');
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-coordi-roll]')) rollCoordi(); });

// ---------- ③ 걱정 태우기 ----------
function burnHTML() {
  return `<div class="burn-intro">
    ${seedGardenHTML()}
    <p class="muted" style="margin:0 0 8px">옛날에는 소원과 걱정을 종이에 적어 태워 하늘로 보냈어요(소지). 걱정 한 줄을 붉은 한지 부적에 적어 손끝으로 태워 보세요. <b>적은 걱정은 어디에도 저장하지 않아요.</b></p>
    <button type="button" class="cm-card burn burn-solo" data-cm-open="burn"><span class="cm-thumb">${paidCharmSVG(makerData('burn', ''))}</span><b>🔥 걱정 태우기</b><small>걱정을 적어 태우면, 그 자리에 작은 씨앗이 남아요</small><i class="cm-price free">무료 · 하루 한 번</i></button>
  </div>`;
}
document.addEventListener('click', (e) => {
  const br = e.target.closest('[data-burn-rec]'); if (br) { const ta = $('#burn-text'); if (ta) ta.value = br.dataset.burnRec; return; }
  const p = e.target.closest('[data-burn-pick]');
  if (p) { state.burnPick = Number(p.dataset.burnPick); $$('[data-burn-pick]').forEach((b) => b.classList.toggle('on', b === p)); return; }
  if (!e.target.closest('[data-burn-go]')) return;
  const ta = $('#burn-text'); const worry = cleanWorry(ta?.value);
  if (!worry) { toast('걱정 한 줄을 먼저 적어 주세요'); ta?.focus(); return; }
  if (ta) ta.value = ''; // 화면 칸에도 남기지 않음
  const col = load(COLLECTION_KEY, []); const list = burnableCharms(col, loadEquip().charms);
  const idx = list.some((x) => x.i === state.burnPick) ? state.burnPick : (state.burnPick === -1 ? -1 : list[0]?.i ?? -1);
  if (!canBurnToday(load(BURNDAY_KEY, {}), state.fortune.dateKey)) { toast('걱정 태우기는 하루 한 번이에요. 내일 다시 와 주세요'); return; }
  openBurn(worry, idx); // v0.64 무료 · 하루 한 번
});
/** 태우기 창: 종이(부적 + 걱정 글) 위에 캔버스, 손가락이 닿은 곳부터 불이 번짐 */
function openBurn(worry, idx) {
  const col = load(COLLECTION_KEY, []); const r = idx >= 0 ? col[idx] : null;
  const care = burnNeedsCare(worry); const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('div'); box.className = 'evo-modal burn-modal';
  box.innerHTML = `<div class="evo-box burn-box">
    <h3 style="margin:0 0 4px">🔥 걱정 태우기</h3>
    <p class="muted burn-tip">종이를 손가락으로 눌러 불을 붙이세요. 여러 군데 눌러도 돼요.</p>
    ${care ? `<div class="burn-care">${BURN_CARE.map((l) => `<p>${esc(l)}</p>`).join('')}</div>` : ''}
    <div class="burn-stage" role="img" aria-label="태울 종이">
      <div class="burn-paper"><span class="bp-red"></span>${r ? `<span class="bp-charm">${renderTalismanSVG(charmFromRecord(r))}</span>` : ''}</div>
      <canvas class="burn-fire" width="300" height="480"></canvas>
      <div class="burn-seed" hidden aria-hidden="true"><span>🌱</span></div>
    </div>
    <div class="burn-end" hidden><p class="burn-take" data-casual></p><p class="burn-seedline" data-casual></p><p class="burn-exp"></p></div>
    <div class="yday-btns" style="grid-template-columns:1fr 1fr"><button type="button" class="ghost" data-burn-close>그만두기</button><button type="button" class="primary" data-burn-all>🔥 한 번에 태우기</button></div>
  </div>`;
  document.body.appendChild(box);
  const red = box.querySelector('.bp-red');
  red.innerHTML = paidCharmSVG(burnDataOf(worry)); // v0.60 붉은 한지 + 붓글씨 걱정 — 글은 이 창 안에만, 다 타면 지움
  const cv = box.querySelector('.burn-fire'); const ctx = cv.getContext('2d');
  const CELL = 7; const g = makeGrid(Math.ceil(cv.width / CELL), Math.ceil(cv.height / CELL));
  const ashes = []; let raf = 0; let done = false; let lit = false; let frame = 0;
  const finish = () => {
    if (done) return; done = true; cancelAnimationFrame(raf);
    g.cell.fill(2); draw();
    red.innerHTML = paidCharmSVG(burnDataOf('')); worry = '';
    // 남은 재가 위로 날아가며 사라지고(약 1.5초) → v0.60 지신이 재를 모아 작은 씨앗으로
    let k = 0; const drift = () => { for (const a of ashes) { a.x += a.vx; a.y += a.vy; a.life--; } for (let i = ashes.length - 1; i >= 0; i--) if (ashes[i].life <= 0) ashes.splice(i, 1); draw(); if (++k < 90 && ashes.length && box.isConnected) raf = requestAnimationFrame(drift); else gather(); };
    raf = requestAnimationFrame(drift);
    save(SEEDS_KEY, plantSeed(load(SEEDS_KEY, { list: [] }), state.fortune.dateKey, r ? r.element : state.saju.yongsin)); // 날짜·기운만
    save(BURNDAY_KEY, markBurned(load(BURNDAY_KEY, {}), state.fortune.dateKey)); // 날짜만(하루 한 번)
    const res = burnResult(load(COLLECTION_KEY, []), idx, r ? fillOf(load(CHARMGROW_KEY, {}), r) : 0);
    const line = burnTakeLine(Date.now(), politeNow());
    if (res.charm) save(COLLECTION_KEY, res.collection);
    box.querySelector('.burn-tip').hidden = true;
    box.querySelector('.burn-end').hidden = false;
    box.querySelector('.burn-take').textContent = `💬 ${line}`;
    box.querySelector('.burn-seedline').textContent = '';
    box.querySelector('.burn-exp').textContent = res.exp ? `🧧 ${labelForRec(res.charm)}의 기운이 지신에게 갔어요 · 성장 +${res.exp}` : '걱정은 재가 되어 날아갔어요.';
    const btns = box.querySelector('.yday-btns'); btns.style.gridTemplateColumns = '1fr';
    btns.innerHTML = '<button type="button" class="primary" data-burn-close>고마워요</button>' + (IN_APP ? '' : '<button type="button" class="ghost" data-burn-wish>🌠 이 씨앗을 소원으로 키워 볼까?</button>');
    if (res.exp) grow((gr) => addExp(gr, res.exp), `🔥 ${line} (+${res.exp})`);
    state.burnPick = undefined; state.heroLine = line;
    renderHero(false);
  };
  let gathered = false;
  function gather() { // 재가 가운데로 모여 씨앗 → 새싹
    if (gathered || !box.isConnected) return; gathered = true;
    const cx = cv.width / 2; const cy = cv.height * 0.46; const dots = [];
    if (!reduce) for (let i = 0; i < 70; i++) dots.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, s: 2 + Math.random() * 3 });
    let f = 0; const N = 48;
    const step = () => {
      draw(); const t = Math.min(1, f / N); const e = 1 - (1 - t) ** 3;
      for (const p of dots) { ctx.fillStyle = Math.random() < 0.3 ? '#ffd27a' : '#f3d27a'; ctx.fillRect(p.x + (cx - p.x) * e, p.y + (cy - p.y) * e, p.s, p.s); }
      if (++f <= N && dots.length && box.isConnected) { raf = requestAnimationFrame(step); return; }
      draw(); box.querySelector('.burn-seed').hidden = false;
      box.querySelector('.burn-seedline').textContent = `🌱 ${ritualLine('seed', politeNow())}`;
    };
    raf = requestAnimationFrame(step);
  }
  function draw() {
    const { w, cell, age } = g; ctx.clearRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < cell.length; i++) {
      if (!cell[i]) continue;
      const x = (i % w) * CELL; const y = ((i / w) | 0) * CELL;
      if (cell[i] === 2) { ctx.fillStyle = '#2b2420'; ctx.fillRect(x, y, CELL, CELL); continue; }
      const t = age[i] / 5; ctx.fillStyle = t < 0.4 ? '#ffd166' : t < 0.75 ? '#ff8c42' : '#c2410c';
      ctx.fillRect(x, y, CELL, CELL);
    }
    for (const a of ashes) { ctx.globalAlpha = Math.max(0, a.life / 60); ctx.fillStyle = a.hot ? '#ffb070' : '#9a8f86'; ctx.fillRect(a.x, a.y, a.s, a.s); }
    ctx.globalAlpha = 1;
  }
  const tick = () => {
    frame++;
    if (frame % 3 === 0) { // 불길은 세 화면마다 한 걸음(약 3~4초에 다 탐), 재는 매 화면 움직임
      const ash = stepFire(g);
      for (const i of ash) if (Math.random() < 0.18) ashes.push({ x: (i % g.w) * CELL, y: ((i / g.w) | 0) * CELL, s: 2 + Math.random() * 3, vx: (Math.random() - 0.5) * 0.8, vy: -0.6 - Math.random() * 1.2, life: 40 + Math.random() * 30, hot: Math.random() < 0.3 });
    }
    for (const a of ashes) { a.x += a.vx; a.y += a.vy; a.vx += (Math.random() - 0.5) * 0.15; a.life--; }
    for (let i = ashes.length - 1; i >= 0; i--) if (ashes[i].life <= 0) ashes.splice(i, 1);
    if (!isBurning(g) && burntShare(g) < BURN_DONE) rekindle(g);
    draw();
    if (burntShare(g) >= BURN_DONE) { cancelAnimationFrame(raf); finish(); return; }
    raf = requestAnimationFrame(tick);
  };
  const light = (ev) => {
    if (done) return;
    const b = cv.getBoundingClientRect();
    const x = ((ev.clientX - b.left) / b.width) * g.w; const y = ((ev.clientY - b.top) / b.height) * g.h;
    if (reduce) { box.querySelector('.burn-stage').classList.add('fade'); setTimeout(finish, 700); return; }
    ignite(g, x, y, 1);
    if (!lit) { lit = true; sfx('fire'); box.querySelector('.burn-tip').textContent = '불이 번지고 있어요…'; raf = requestAnimationFrame(tick); }
  };
  cv.addEventListener('pointerdown', (ev) => { ev.preventDefault(); light(ev); });
  cv.addEventListener('pointermove', (ev) => { if (ev.buttons) light(ev); });
  box.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-burn-close]')) { cancelAnimationFrame(raf); box.remove(); worry = ''; return; }
    if (ev.target.closest('[data-burn-wish]')) { cancelAnimationFrame(raf); box.remove(); worry = ''; openCharmMaker('wish', '', 'lantern'); return; }
    if (ev.target.closest('[data-burn-all]') && !done) {
      if (reduce) { box.querySelector('.burn-stage').classList.add('fade'); setTimeout(finish, 700); return; }
      for (let x = 0; x < g.w; x += 3) ignite(g, x, g.h - 1, 1);
      if (!lit) { lit = true; raf = requestAnimationFrame(tick); }
    }
  });
}
function coordiSub() {
  const st = loadCoordi(); const d = st.days[state.fortune.dateKey]; const left = coordiRollsLeft(st, state.fortune.dateKey);
  if (!d?.rolls) return `눌러서 자동 코디 · 하루 ${COORDI_ROLLS}번 · ${TTEOK} 복떡`;
  return left ? `${'★'.repeat(d.best || d.hearts)} · 한 번 더 (${left}번 남음)` : `✓ 오늘 완성 ${'★'.repeat(d.best || d.hearts)}`;
}
function wishSub() {
  const col = load(COLLECTION_KEY, []); const a = wishWall(col).length; const b = wishWaiting(col).length;
  return a || b ? `이룬 소원 ${a}개 · 기다리는 소원 ${b}개` : '소원을 적은 부적이 이루어지면 금빛 액자로';
}

// ---------- v0.74 구글 플레이 앱(Capacitor) 껍데기 ----------
// 안드로이드 뒤로 가기: 열린 창(팝업·읽기 화면)부터 닫고 → 하위 화면이면 오늘 탭으로 → 홈이면 두 번 눌러 앱 닫기
function setupAppShell() {
  const App = window.Capacitor?.Plugins?.App; if (!App) return;
  let lastBack = 0;
  App.addListener('backButton', () => {
    const top = [...document.querySelectorAll('.evo-modal, .reveal-modal, .hj-reader, .cm-modal, .pay-modal, .tteok-modal')].pop();
    if (top) { top.remove(); return; }
    const cur = state.lastTab || 'today';
    if (cur === 'tarot' && state.tarot && ['spread', 'pick'].includes(state.tarot.step)) { tarotStepBack(state.tarot, state.tarot.step === 'pick' ? 'spread' : 'topic'); renderTarot(); return; }
    if (cur !== 'today') { selectTab(TAB_PARENT[cur] || 'today'); window.scrollTo(0, 0); return; }
    if (Date.now() - lastBack < 1800) { App.exitApp(); return; }
    lastBack = Date.now(); toast('한 번 더 누르면 앱이 닫혀요', 1800);
  });
}


// ---------- v0.77 오늘의 길잡이: 하루 순서 4가지 · 다음 할 일 버튼 · 지금 누를 곳 손가락 ----------
function pathState() {
  const dk = state.fortune.dateKey; const hs = load(DHABIT_KEY, {}); const set = habitsSet(hs);
  const row = set ? checksOn(hs, checkTarget(hs, dk)) : [];
  return {
    cookie: cookieOpened(load(COOKIE_KEY, {}), dk),
    habitSet: set, habitLeft: set ? (hs.list || []).filter((_, i) => !row[i]).length : 2,
    tarot: tarotUsed(loadTteok(), dk) > 0,
    coordi: coordiDone(loadCoordi(), dk),
  };
}
function pathCardHTML() {
  const st = pathState(); const P = dailyPath(st);
  if (P.all) return `<div class="card path-card all" id="path-card"><p class="pc-h">🎉 오늘 할 일 4가지 끝! <small>지신이 배불러요 · 내일 또 만나요</small></p></div>`;
  const off = load(COACH_KEY, {})?.off;
  return `<div class="card path-card" id="path-card">
    <p class="pc-h">🧭 오늘 이 순서대로 해 보세요 <b>${P.doneN}/4</b></p>
    <ol class="pc-steps">${P.steps.map((x, i) => `<li class="${x.done ? 'ok' : x === P.next ? 'now' : ''}"><button type="button" data-path-go="${x.key}"><span>${x.done ? '✓' : x.icon}</span><small>${i + 1}. ${x.done ? '완료' : x.short}</small></button></li>`).join('')}</ol>
    <button type="button" class="primary pc-go" data-path-go="${P.next.key}">👉 ${P.next.icon} ${pathNextLabel(P.next, st)} <small>${P.next.why}</small></button>
    <p class="pc-note">👆 손가락이 가리키는 곳을 누르면 차례대로 이어져요 · <button type="button" class="linkish" data-coach-toggle>${off ? '손가락 안내 켜기' : '손가락 안내 끄기'}</button></p>
  </div>`;
}
/** 단계로 데려가기: 탭을 열고 그 자리를 펼쳐 화면 가운데로 */
function goPath(key) {
  const step = dailyPath(pathState()).steps.find((x) => x.key === key); if (!step) return;
  if (state.lastTab !== step.tab) selectTab(step.tab);
  setTimeout(() => {
    if (key === 'cookie') $('#fc-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (key === 'habit') { const d = $('#dh-card'); if (d) { d.open = true; state.miniOpen = { ...(state.miniOpen || {}), habit: true }; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
    if (key === 'coordi') $('.hero-row')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    markCoach();
  }, 260);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-path-go]'); if (!b) return;
  goPath(b.dataset.pathGo);
});
/** 지금 화면에서 눌러야 할 곳 하나 */
function coachTarget() {
  const tab = state.lastTab || 'today'; const panel = $(`[data-panel="${tab}"]`);
  if (!panel || panel.classList.contains('hidden') || !state.fortune) return null;
  if (document.querySelector('.evo-modal, .reveal-modal, .hj-reader, .cm-modal, .pay-modal, .tteok-modal')) return null;
  const st = pathState();
  if (tab === 'today') {
    const fc = $('#fc-stage');
    if (fc && !st.cookie) return fc.dataset.step === 'idle' ? fc.querySelector('.fc-machine') : fc.dataset.step === 'ready' ? fc.querySelector('.fc-cookie') : null;
    const dh = $('#dh-card');
    if (dh && st.cookie && !(st.habitSet && !st.habitLeft)) {
      if (!dh.open) return dh.querySelector('summary');
      if (!st.habitSet || state.dhEdit) {
        const a = $('#dh-in-0')?.value.trim(); const c = $('#dh-in-1')?.value.trim();
        return a && c ? dh.querySelector('[data-dh-save]') : dh.querySelector('.dh-recs .chip');
      }
      return dh.querySelector('.dh-row:not([disabled])');
    }
    return null;
  }
  if (tab === 'tarot') {
    const T = state.tarot || {};
    if (T.step === 'topic' || !T.step) return st.tarot ? null : panel.querySelector('.tr-topic');
    if (T.step === 'spread') return panel.querySelector('.tr-topic[data-tarot-spread]:not(.short)');
    if (T.step === 'pick') return panel.querySelector('.tr-short .primary') || panel.querySelector('.tr-reveal') || panel.querySelector('.tc-back:not(.on)');
    return null;
  }
  if (tab === 'hero' && !st.coordi) {
    return $('[data-coordi-roll]:not([disabled])');
  }
  return null;
}
var coachRaf = 0;
function markCoach() {
  cancelAnimationFrame(coachRaf);
  coachRaf = requestAnimationFrame(() => {
    const off = load(COACH_KEY, {})?.off;
    const t = off || !state.fortune || $('#view-result')?.classList.contains('hidden') ? null : coachTarget();
    $$('.coach').forEach((x) => { if (x !== t) x.classList.toggle('coach', false); });
    if (t) t.classList.add('coach');
    paintPathPill();
  });
}
/** 다른 탭에 다음 할 일이 있으면 화면 아래 「다음」 버튼 */
function paintPathPill() {
  let pill = $('#path-pill');
  const ok = state.fortune && !$('#view-result')?.classList.contains('hidden') && !load(COACH_KEY, {})?.off;
  const P = ok ? dailyPath(pathState()) : null;
  const tab = state.lastTab || 'today';
  const show = P && P.next && P.next.tab !== tab && state.pillHidden !== state.fortune.dateKey + P.next.key
    && !document.querySelector('.evo-modal, .reveal-modal, .hj-reader, .cm-modal, .pay-modal, .tteok-modal');
  if (!show) { if (pill) pill.hidden = true; return; }
  const html = `<button type="button" class="pp-go" data-path-go="${P.next.key}">👉 다음: ${P.next.icon} ${pathNextLabel(P.next, pathState())}<small>${P.doneN}/4</small></button><button type="button" class="pp-x" data-pill-x aria-label="다음 할 일 버튼 닫기">✕</button>`;
  if (!pill) { pill = document.createElement('div'); pill.id = 'path-pill'; document.body.appendChild(pill); }
  if (pill.dataset.k !== html) { pill.innerHTML = html; pill.dataset.k = html; }
  pill.hidden = false;
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-pill-x]')) return;
  const P = dailyPath(pathState()); state.pillHidden = state.fortune.dateKey + P.next?.key; paintPathPill();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-coach-toggle]'); if (!b) return;
  const off = !load(COACH_KEY, {})?.off; save(COACH_KEY, { off }); toast(off ? '손가락 안내를 껐어요' : '손가락 안내를 켰어요');
  refreshPathCard(); markCoach();
});
document.addEventListener('input', (e) => { if (e.target.closest?.('#dh-card')) markCoach(); });
function refreshPathCard() {
  const c = $('#path-card'); if (!c || !state.fortune) return;
  const html = pathCardHTML(); if (c.dataset.k === html) return;
  c.outerHTML = html; const n = $('#path-card'); if (n) n.dataset.k = html;
}
// 화면이 다시 그려질 때마다(습관 체크·코디·타로 등) 길잡이를 새로 맞춤
const quietNode = (n) => n.nodeType !== 1 || n.classList.contains('toast') || n.id === 'path-pill' || n.id === 'path-card';
new MutationObserver((list) => {
  if (list.every((m) => m.target.closest?.('#path-pill, #path-card') || ([...m.addedNodes, ...m.removedNodes].every(quietNode)))) return;
  refreshPathCard(); markCoach();
}).observe(document.body, { childList: true, subtree: true });
