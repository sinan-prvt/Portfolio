// Turns src/data.js into HTML. Runs at build time (see vite.config.js), so the content is in the page
// itself and search engines and AI crawlers can read it without running JavaScript.
import { FEATURED, SIDE, AGENCY, SERVICES, TOOLS, STEPS, NOTES, FAQ, PROFILE } from './data.js';

export const html = {};
const pad = n => String(n).padStart(2, '0');
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const ext = 'target="_blank" rel="noopener"';
const GO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const btn = (href, label, cls = '') => `<a class="btn ${cls}" href="${href}" ${ext}><span>${label}</span><i>${ARROW}</i></a>`;
html.strip = FEATURED.map((p, i) => `<button type="button" aria-label="Show ${p.name}"><em>${pad(i + 1)}A</em><span class="fr" style="--c:${p.c}"><img decoding="async" loading="lazy" src="${p.img}" alt="" width="1350" height="612"></span><em>MS 400TX ${i + 1}</em><svg viewBox="0 0 200 130" preserveAspectRatio="none"><path pathLength="1" d="M30 22C80-4 190 2 194 58c4 60-90 72-140 62C-6 108-8 44 60 14 84 4 120 4 140 10"/></svg></button>`).join('');
html.shots = FEATURED.map(p => `<div class="shot" style="--c:${p.c}"><img decoding="async" loading="lazy" src="${p.img}" alt="${p.name}, ${p.kind}: home page screenshot" width="1350" height="612"></div>`).join('') + '<span id="frameNo">Frame 01A</span>';
html.ticks = FEATURED.map(() => '<i></i>').join('');
html.details = FEATURED.map(p => `<article><div><h3>${p.name}</h3><p class="k">${p.kind}</p></div><div><p class="d">${p.desc}</p><p class="t">${p.tags.join(' · ')}</p></div><div class="go"><span class="badge">${p.cat}</span><div class="acts">${p.live ? btn(p.live, 'Live site', 'acc') : ''}${p.code ? btn(p.code, 'Source code', p.live ? '' : 'acc') : ''}</div></div></article>`).join('');
html.serv = SERVICES.map((s, i) => `<li style="--c:${s.c}"><b>${pad(i + 1)}<i></i></b><h3><a href="${s.href}">${s.name}</a></h3><p>${s.desc}</p><div class="chips">${s.items.map(t => `<span>${t}</span>`).join('')}</div><a class="sq" href="${s.href}" aria-label="More about ${s.name}">${GO}</a></li>`).join('');
html.pic = SERVICES.map((s, i) => `<div style="--c:${s.c}"><img decoding="async" src="${s.img}" alt="" loading="lazy" width="1400" height="1120"><span><i></i>${pad(i + 1)} / ${pad(SERVICES.length)} · ${s.name}</span><em>${pad(i + 1)} · ${s.c}</em></div>`).join('');
html.steps = STEPS.map((s, i) => `<li><svg viewBox="0 0 24 20" aria-hidden="true"><path pathLength="1" d="M2 11c2 2 4 4 5.5 7C11 11 16 5 22 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>${pad(i + 1)}</span><h3>${s.name}</h3><div class="when"><span class="sr">${s.when}</span>${[...s.when].map((c, k) => `<i style="--i:${k}" aria-hidden="true">${c}</i>`).join('')}</div><p>${s.desc}</p></li>`).join('');
const GROUP = { b: ['Backend & AI', 'Backend'], f: ['Frontend', 'Frontend'], d: ['DevOps', 'DevOps'] };
let toolNo = 0;
html.kit = Object.entries(GROUP).map(([g, [title, label]]) => { const list = TOOLS.filter(t => t[1] === g); return `<div class="bench"><h3>${title}<small>${pad(list.length)}</small></h3><ul>${list.map(([n]) => `<li class="${g}"><div class="tt"><span>${n}</span><small>${label} · ${pad(++toolNo)}</small></div></li>`).join('')}</ul></div>`; }).join('');
const clips = AGENCY.flatMap((g, k) => g.items.map(p => ({ ...p, re: k ? 'In-house' : 'Client site' })));
html.filed = `${pad(clips.length)} / ${pad(clips.length)}`;
const clip = (p, i) => `<a class="clip${p.group ? ' wk' : ''}"${p.group ? ` data-group="${p.group}"` : ''} href="${p.live || p.code}" ${ext}><span class="tape"></span><span class="paper-cut"><span class="ch-top"><span>No. ${pad(i + 1)}</span><span>Re: ${p.re}</span></span><img decoding="async" src="${p.img}" alt="${p.name} website, ${p.kind}" loading="lazy" width="1200" height="676"><strong>${p.name}<i aria-hidden="true">↗</i></strong><span class="cp">${p.short || p.desc}</span><small>${p.kind}</small></span></a>`;
html.clips = clips.map(clip).join('');
html.reelAll = pad(SIDE.length);
const frames = SIDE.map((p, i) => `<article><p class="edge" aria-hidden="true">MS-16 ▸ ${pad(i + 1)}A</p><a class="im" href="${p.live || p.code}" ${ext} aria-label="Open ${p.name}"><img decoding="async" fetchpriority="low" src="${p.img}" alt="${p.name}, ${p.kind}: screenshot" width="1350" height="612"><span>Open</span></a><h3>${p.name}</h3><p class="k">${p.kind}</p><p class="d">${p.desc}</p><div class="row"><div class="st">${p.stack.map(t => `<span>${t}</span>`).join('')}</div><div class="links">${p.live ? `<a href="${p.live}" ${ext}>Live</a>` : ''}${p.code ? `<a href="${p.code}" ${ext}>Code</a>` : ''}</div></div><p class="edge r" aria-hidden="true">${pad(i + 1)}A ◂ MS-16</p></article>`).join('');
html.film = `<div class="lead" aria-hidden="true"><b>${SIDE.length}</b><strong>The side reel</strong><small>16 mm · ${SIDE.length} frames</small></div>` + frames + '<div class="tail" aria-hidden="true"><small>End of reel</small></div>';
const DOODLE = [
  '<svg class="dd" viewBox="0 0 60 34" aria-hidden="true"><path pathLength="1" d="M3 31C8 8 26 2 36 10c8 8-6 18-9 9C25 9 42 3 56 14m-9-5 10 6-5 9"/></svg>',
  '<svg class="dd ring" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M14 9C40-2 92 2 96 18S62 39 34 36 0 22 8 13 52 1 78 7"/></svg>',
  '<svg class="dd" viewBox="0 0 60 44" aria-hidden="true"><path pathLength="1" d="m28 6 5 11 12 1-9 8 3 12-11-6-10 6 2-12-9-8 12-1 5-11M46 10l5-6M50 16l7-2"/></svg>'];
export const blogHtml = { notes: '<i class="margin"></i>' + NOTES.map((p, i) => `<a class="nt" href="${p.href}"><span class="ddl">${i % 3 === 1 ? '' : DOODLE[i % 3]}</span><time>${i % 3 === 1 ? DOODLE[1] : ''}${p.date}</time><span class="tx"><strong>${p.title}</strong><span>${p.desc}</span></span><span class="tg">${p.tag}</span><span class="mn">${p.min} min</span><span class="pin"><img decoding="async" src="${p.img}" alt="" loading="lazy" width="1440" height="900"></span><span class="sq">${GO}</span></a>`).join('') };
html.faqs = FAQ.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('');

// Results: counted from the project lists, so the numbers stay right when projects are added.
const live = [...FEATURED, ...SIDE, ...clips].filter(p => p.live).length;
html.res = [
  [FEATURED.length + SIDE.length, 'Projects shipped', 'From AI agents and online stores to wedding invitations.'],
  [live, 'Live sites you can open', 'My own projects, plus sites and products from my work at CreativHeads Agency.'],
  ['20%', 'Faster API responses', 'From query and PostgreSQL tuning during my time at Bridgeon.'],
].map(([n, title, note]) => `<li><b>${n}</b><h3>${title}</h3><p>${note}</p></li>`).join('');

// The /work/ page: every project as a clipping, the same as the agency section on the home page.
const all = [
  ...FEATURED.map(p => ({ ...p, group: 'selected', re: 'Selected' })),
  ...clips.map(p => ({ ...p, group: 'agency' })),
  ...SIDE.map(p => ({ ...p, group: 'builds', re: 'Side project' })),
];
export const workHtml = {
  filter: [['', 'All'], ['selected', 'Selected'], ['agency', 'CreativHeads Agency'], ['builds', 'Side projects']].map(([g, label]) => `<button type="button" data-group="${g}" aria-pressed="${!g}">${label}</button>`).join(''),
  projects: all.map(clip).join(''),
};

// The /about/ page.
const rows = list => list.map(([place, role, when]) => `<li><b>${place}</b><br>${role} <span>· ${when}</span></li>`).join('');
export const aboutHtml = {
  facts: PROFILE.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''),
  jobs: rows(PROFILE.jobs),
  study: rows(PROFILE.study),
  known: FEATURED.map(p => `<li><a href="${p.live || p.code}" ${ext}>${p.name}</a><br>${p.short}</li>`).join(''),
};
