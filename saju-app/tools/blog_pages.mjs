// 사주 이야기(블로그) 글 쪽 만들기: `node tools/blog_pages.mjs` (v0.96, 2026-12-27 사용자 결정 「사이트에 글 칸 · 주 2~3편」)
// 원고 = tools/blog/이름.html (맨 위 주석에 title·desc·date·icon·script) → blog/이름.html · blog/index.html · sitemap.xml
import { writeFileSync, readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { josaProblems } from '../js/josa.js';
import { toneProblems } from '../js/habit.js';
import { BIZ } from '../js/site.js';
import { UNSE_CSS } from './unse_pages.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
export const BASE = BIZ.domain.replace(/\/$/, '');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ymd = (d) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일');

/** 원고 목록(새 글이 위) */
export function posts() {
  return readdirSync(join(here, 'blog')).filter((f) => f.endsWith('.html')).map((f) => {
    const raw = readFileSync(join(here, 'blog', f), 'utf8').replace(/\r\n/g, '\n');
    const m = /^<!--\n([\s\S]*?)\n-->\n([\s\S]*)$/.exec(raw);
    if (!m) throw new Error(`${f}: 맨 위 주석이 없어요`);
    const meta = Object.fromEntries(m[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
    return { slug: f.replace(/\.html$/, ''), icon: 'rat', ...meta, body: m[2].trim() };
  }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const BLOG_CSS = `${UNSE_CSS}.lead{font-size:1.08rem}.b-post h2{margin:28px 0 8px;font-size:1.3rem}.b-post p{margin:0 0 12px}.b-post li{margin-bottom:6px}
.b-date{color:var(--muted);font-size:.85rem;margin:0 0 12px}.b-title{font-size:1.7rem;margin:4px 0}
.t-wrap{overflow-x:auto;margin:0 0 14px}table{border-collapse:collapse;width:100%;background:#fff}th,td{border:1px solid var(--line);padding:9px 11px;text-align:left}th{background:#f3ecff;color:var(--ink)}
.b-list{display:grid;gap:10px}.b-item{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:20px;padding:12px;text-decoration:none;color:var(--text)}
.b-item img{width:64px;height:64px;object-fit:contain;flex:none}.b-item b{display:block;color:var(--ink)}.b-item small{color:var(--muted)}
.g-in{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.g-in label{display:grid;gap:4px;font-weight:700;color:var(--ink)}
.g-in input{font:inherit;padding:11px;min-height:48px;width:100%;border:1px solid var(--rose);border-radius:12px;background:#fff;color:var(--ink)}
.g-out{margin-top:14px;border-top:1px dashed var(--line);padding-top:12px}.g-pics{display:flex;justify-content:center;gap:24px}.g-pics figure{margin:0;text-align:center}.g-pics img{object-fit:contain}
.g-head{text-align:center;font-weight:700;font-size:1.2rem;color:var(--ink)}.g-box small{display:block;color:var(--muted);margin-top:10px}
`;

const head = ({ title, desc, path, icon, ld }) => `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${BASE}${path}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="12지신 강림">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${BASE}${path}">
  <meta property="og:image" content="${BASE}/assets/char/${icon}_s3.webp">
  <meta name="theme-color" content="#fff6f3">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Gowun+Dodum&family=Noto+Sans+KR:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/blog/blog.css">${ld ? `\n  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>`;
const foot = `<footer class="u-foot"><p>사주와 띠 이야기는 재미로 보는 읽을거리예요. 건강·법률·투자 판단은 전문가와 함께 하세요.</p><p><a href="/">12지신 강림</a> · <a href="/today/">오늘의 띠 운세</a> · <a href="/blog/">사주 이야기</a> · <a href="/unse/2027/">띠별 2027년 운세</a></p></footer>
</body>
</html>
`;
const item = (p) => `<a class="b-item" href="/blog/${p.slug}"><img src="/assets/char/${p.icon}_s3.webp" alt="" width="64" height="64" loading="lazy"><span><b>${esc(p.title)}</b><small>${ymd(p.date)}</small></span></a>`;

export function postHTML(p, all = posts()) {
  const path = `/blog/${p.slug}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, datePublished: p.date, dateModified: p.updated || p.date, mainEntityOfPage: BASE + path, author: { '@type': 'Organization', name: '12지신 강림', url: `${BASE}/` }, publisher: { '@type': 'Organization', name: '12지신 강림' } };
  const more = all.filter((x) => x.slug !== p.slug).slice(0, 3);
  return `${head({ title: `${p.title} | 12지신 강림`, desc: p.desc, path, icon: p.icon, ld })}
<main class="u-wrap">
  <p class="u-crumb"><a href="/">12지신 강림</a> › <a href="/blog/">사주 이야기</a></p>
  <article class="b-post">
  <h1 class="b-title">${esc(p.title)}</h1>
  <p class="b-date">${ymd(p.date)}${p.updated ? ` · ${ymd(p.updated)}에 고침` : ''}</p>
${p.body}
  </article>
  <section class="u-cta">
    <h2>내 여덟 글자도 궁금하다면</h2>
    <p>생년월일과 태어난 시각으로 사주와 2027년 운세, 두 사람 궁합까지 볼 수 있어요.</p>
    <a class="u-btn" href="/?utm_source=siteblog&amp;utm_medium=article&amp;utm_campaign=${p.slug.replace(/-/g, '_')}">12지신 강림에서 보기 →</a>
    <small>생년월일은 내 기기에만 저장돼요</small>
  </section>${more.length ? `\n  <h2 class="u-h2">다른 이야기</h2>\n  <div class="b-list">${more.map(item).join('')}</div>` : ''}
</main>
${foot.replace('</body>', p.script ? `<script type="module" src="/blog/${p.script}"></script>\n</body>` : '</body>')}`;
}

export function indexHTML(all = posts()) {
  return `${head({ title: '사주 이야기 – 띠 궁합·꿈·사주 쉽게 풀기 | 12지신 강림', desc: '띠 궁합, 꿈 풀이, 사주 기초를 쉬운 말로 풀고 바로 계산해 볼 수 있는 도구도 함께 드려요.', path: '/blog/', icon: 'rat' })}
<main class="u-wrap">
  <p class="u-crumb"><a href="/">12지신 강림</a> › 사주 이야기</p>
  <header class="u-hero solo"><div><h1>사주 이야기</h1><p>궁금했던 띠와 사주 이야기를 쉬운 말로 풀어요. 직접 넣어 보는 계산기도 있어요.</p></div></header>
  <div class="b-list">${all.map(item).join('\n  ')}</div>
  <h2 class="u-h2">띠별 2027년 운세</h2>
  <p><a href="/unse/2027/">열두 띠의 2027년 흐름 보러 가기 →</a></p>
</main>
${foot}`;
}

/** 원고 검사: 문제 목록 */
export function blogProblems(all = posts()) {
  const files = new Set(readdirSync(join(root, 'assets/char')));
  return all.flatMap((p) => {
    const text = p.body.replace(/<[^>]+>/g, ' ');
    const e = [...josaProblems(text), ...toneProblems(text)].map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) e.push('파일 이름은 영문 소문자·숫자·붙임표만');
    if (!p.title || p.title.length < 12 || p.title.length > 40) e.push('제목 12~40자');
    if (!p.desc || p.desc.length < 50 || p.desc.length > 130) e.push(`설명 50~130자(지금 ${(p.desc || '').length})`);
    if (!/^\d{4}-\d\d-\d\d$/.test(p.date || '')) e.push('날짜');
    if (!files.has(`${p.icon}_s3.webp`)) e.push(`그림 없음 ${p.icon}`);
    if ((p.body.match(/<h2/g) || []).length < 3) e.push('소제목 3개 이상');
    if (text.replace(/\s/g, '').length < 900) e.push(`글이 짧음(${text.replace(/\s/g, '').length}자)`);
    if (/<h1|<iframe|<script|\son\w+=/i.test(p.body)) e.push('쓰면 안 되는 태그');
    return e.map((x) => `${p.slug}: ${x}`);
  });
}

/** 사이트맵: 다른 도구가 넣은 줄은 두고 /blog/ 줄만 새로 씀 */
export function sitemapWith(xml, all = posts()) {
  const rest = xml.split('\n').filter((l) => !l.includes(`<loc>${BASE}/blog/`));
  const rows = [`  <url><loc>${BASE}/blog/</loc></url>`, ...all.map((p) => `  <url><loc>${BASE}/blog/${p.slug}</loc><lastmod>${p.updated || p.date}</lastmod></url>`)];
  rest.splice(rest.findIndex((l) => l.includes('</urlset>')), 0, ...rows);
  return rest.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const all = posts(); const bad = blogProblems(all);
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  mkdirSync(join(root, 'blog'), { recursive: true });
  writeFileSync(join(root, 'blog/blog.css'), BLOG_CSS);
  writeFileSync(join(root, 'blog/index.html'), indexHTML(all));
  for (const p of all) writeFileSync(join(root, 'blog', `${p.slug}.html`), postHTML(p, all));
  const sm = join(root, 'sitemap.xml');
  writeFileSync(sm, sitemapWith(readFileSync(sm, 'utf8').replace(/\r\n/g, '\n'), all));
  console.log(`blog: 목록 + 글 ${all.length}편, sitemap.xml 갱신`);
}
