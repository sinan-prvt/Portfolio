import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { FEATURED, SIDE, AGENCY, SERVICES, TOOLS } from './data.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const clamp = gsap.utils.clamp;
const pad = n => String(n).padStart(2, '0');
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const ext = 'target="_blank" rel="noopener"';

/* ---------- render ---------- */
$('#strip').innerHTML = FEATURED.map((p, i) => `<button type="button" aria-label="Show ${p.name}"><img src="${p.img}" alt=""><span>${pad(i + 1)}A · ${p.name}</span><svg viewBox="0 0 200 130" preserveAspectRatio="none"><path pathLength="1" d="M30 22C80-4 190 2 194 58c4 60-90 72-140 62C-6 108-8 44 60 14 84 4 120 4 140 10"/></svg></button>`).join('');
$('#shots').innerHTML = FEATURED.map(p => `<img src="${p.img}" alt="${p.name} home page">`).join('') + '<span id="frameNo">Frame 01A</span>';
$('#details').innerHTML = FEATURED.map(p => `<article><div><h3>${p.name}</h3><p class="k">${p.kind}</p><div class="acts">${p.live ? `<a class="btn acc" href="${p.live}" ${ext}><span>Live site</span><i>${ARROW}</i></a>` : ''}<a class="btn" href="${p.code}" ${ext}><span>Source code</span><i>${ARROW}</i></a></div></div><div><p class="d">${p.desc}</p><p class="t">${p.tags.join(' · ')}</p></div></article>`).join('');
$('#serv').innerHTML = SERVICES.map((s, i) => `<li style="--c:${s.c}"><b>${pad(i + 1)}<i></i></b><div><h3>${s.name}</h3><p>${s.desc}</p><div class="chips">${s.items.map(t => `<span>${t}</span>`).join('')}</div></div></li>`).join('');
$('#pic').innerHTML = SERVICES.map((s, i) => `<div style="--c:${s.c}"><img src="${s.img}" alt="" loading="lazy"><span>${pad(i + 1)} / 04 · ${s.name}</span><em>${pad(i + 1)} · ${s.c}</em></div>`).join('');
const GROUP = { b: 'Backend', f: 'Frontend', d: 'DevOps' };
$('#kit').innerHTML = TOOLS.map(([n, g], i) => `<li class="${g}"><div class="tt"><span>${n}</span><small>${GROUP[g]} · ${pad(i + 1)}</small></div></li>`).join('');
$('#agencyList').innerHTML = AGENCY.map(g => `<h3 class="ag-t fu">${g.title}<small>${String(g.items.length).padStart(2, '0')}</small></h3><div class="ag-g n${g.items.length}">${g.items.map(p => `<a class="ag fu" href="${p.live}" ${ext}><span class="im"><img src="${p.img}" alt="${p.name} website" loading="lazy" width="1200" height="676"></span><small>${p.kind}</small><h4>${p.name}<i aria-hidden="true">↗</i></h4><p>${p.desc}</p></a>`).join('')}</div>`).join('');
$('#reelAll').textContent = String(SIDE.length).padStart(2, '0');
$('#film').innerHTML = `<div class="lead" aria-hidden="true"><b>${SIDE.length}</b><strong>The side reel</strong><small>${SIDE.length} frames</small></div>` + SIDE.map(p => `<article><a class="im" href="${p.live || p.code}" ${ext} aria-label="Open ${p.name}"><img src="${p.img}" alt="${p.name} screenshot"></a><div class="row"><h3>${p.name}</h3><div class="links">${p.live ? `<a href="${p.live}" ${ext}>Live site</a>` : ''}${p.code ? `<a href="${p.code}" ${ext}>Code</a>` : ''}</div></div><p>${p.desc}</p><p class="t">${p.stack.join(' · ')}</p></article>`).join('');

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = y => (lenis ? lenis.scrollTo(y, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) }) : window.scrollTo(0, y));

/* ---------- menu + anchors ---------- */
const root = document.documentElement, burger = $('#burger'), mnav = $('#mnav');
function setMenu(open) {
  root.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mnav.inert = !open;
  if (lenis) lenis[open ? 'stop' : 'start']();
}
burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); burger.focus(); } });
// never leave the menu stuck open: wider screens have no close button, and Back can restore an open menu
matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
addEventListener('pagehide', () => setMenu(false));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href').slice(1), t = document.getElementById(id);
  if (!t) return;
  e.preventDefault();
  setMenu(false);
  goTo(id === 'top' ? 0 : t.getBoundingClientRect().top + scrollY);
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
  t.tabIndex = -1; t.style.outline = 'none'; t.focus({ preventScroll: true });
}));

/* ---------- nav state ---------- */
const nav = $('#nav'), hero = $('#hero');
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
  nav.classList.toggle('hide', s.direction === 1 && s.scroll() > 300 && !root.classList.contains('open'));
  nav.classList.toggle('solid', s.scroll() > innerHeight * 0.8);
} });
['about', 'work', 'services', 'resume', 'contact'].forEach(id => ScrollTrigger.create({
  trigger: `#${id}`, start: 'top 45%', end: 'bottom 45%',
  onToggle: s => $(`.menu a[href="#${id}"]`).classList.toggle('on', s.isActive),
}));

/* ---------- buttons: rolling label, swapping arrow, slight magnet ---------- */
$$('.btn').forEach(b => {
  const s = $('span', b), ic = $('i', b);
  s.className = 'lb'; s.innerHTML = `<span>${s.textContent}</span><span aria-hidden="true">${s.textContent}</span>`;
  ic.innerHTML += ic.innerHTML;
  if (!fine || reduce) return;
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.12}px`); b.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.2}px`); });
  b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
});

/* ---------- text reveals ---------- */
$$('[data-split]').forEach(el => {
  let i = 0;
  const wrap = (text, tag) => text.split(/(\s+)/).map(w => (/^\s*$/.test(w) ? w : `<${tag} class="w" style="--i:${i++}">${w}</${tag}>`)).join('');
  el.innerHTML = [...el.childNodes].map(n => (n.nodeName === 'BR' ? '<br>' : n.nodeType === 3 ? wrap(n.textContent, 'span') : wrap(n.textContent, n.tagName.toLowerCase()))).join('');
});
$$('.tag, .body, .about .acts, .foot .mail, .contact-grid > div:first-child > p, .filters, .roll article, .roll .sub').forEach(el => el.classList.add('fu'));
$$('.facts li, .serv li').forEach((el, i) => { el.classList.add('rv'); if (i < 3) el.style.setProperty('--d', `${i * 0.09}s`); });
$$('.call li').forEach((el, i) => { el.classList.add('flap'); el.style.setProperty('--d', `${i * 0.12}s`); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
$$('[data-split], .fu, .rv, .air').forEach(el => io.observe(el));
// flaps start edge-on with no visible height, so watch their list instead
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { $$('.flap').forEach(el => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' }).observe($('.call'));

/* ---------- hero: move the light, tap for a new backdrop ---------- */
{
  const glow = $('#glow'), shadow = $('#shadow'), face = $('#face'), name = $('#name'), flash = $('#flash'), lamp = $('#lamp');
  const letters = $$('.ch b'), BACK = ['bone', 'tang', 'ink'];
  letters.forEach((b, i) => b.style.setProperty('--i', i));
  let W = 1, H = 1, pts = [], visible = true, touched = false, over = false;
  const aim = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, mouse = { x: 0, y: 0 }, dot = { x: 0, y: 0 };

  // size the name so its widest line fills the wall
  const fit = () => {
    const phone = innerWidth <= 600, box = hero.clientWidth - (phone ? 28 : Math.max(44, innerWidth * 0.05));
    name.style.setProperty('--fs', '100px');
    const words = $$('#name > span').map(s => s.offsetWidth), w = phone ? Math.max(...words) : words[0] + words[1] + 22;
    name.style.setProperty('--fs', `${(box / w) * 100}px`);
    const r = hero.getBoundingClientRect(); W = r.width; H = $('.who').offsetTop + $('.who').offsetHeight;
    pts = $$('.ch').map(c => { const q = c.getBoundingClientRect(); return { x: q.left - r.left + q.width / 2, y: q.top - r.top + q.height / 2 }; });
  };
  const paint = () => {
    glow.style.transform = `translate3d(${cur.x}px,${cur.y}px,0)`;
    const nx = cur.x / W - 0.5, ny = cur.y / H - 0.5;
    shadow.style.transform = `translate3d(${-nx * 120}px,${10 - ny * 36}px,0) scale(1.02)`;
    face.style.transform = `translate3d(${nx * 10}px,${ny * 5}px,0)`;
    const rad = Math.max(170, W * 0.24);
    letters.forEach((b, i) => { const dx = pts[i].x - cur.x, dy = (pts[i].y - cur.y) * 0.55; b.style.setProperty('--t', Math.exp(-(dx * dx + dy * dy) / (2 * rad * rad)).toFixed(3)); });
  };
  const loop = time => {
    if (!visible) return;
    if (!fine && !touched) { aim.x = W * (0.5 + 0.36 * Math.sin(time * 0.55)); aim.y = H * (0.3 + 0.1 * Math.cos(time * 0.8)); }
    const dx = aim.x - cur.x, dy = aim.y - cur.y;
    if (Math.abs(dx) + Math.abs(dy) > 0.3) { cur.x += dx * 0.085; cur.y += dy * 0.085; paint(); }
    if (over) { dot.x += (mouse.x - dot.x) * 0.35; dot.y += (mouse.y - dot.y) * 0.35; lamp.style.transform = `translate3d(${dot.x}px,${dot.y}px,0)`; }
  };
  const lightAt = e => { const r = hero.getBoundingClientRect(); aim.x = e.clientX - r.left; aim.y = e.clientY - r.top; };
  const setBack = set => {
    if (set === hero.dataset.bg) return;
    hero.dataset.bg = set;
    nav.classList.toggle('onink', set === 'ink'); nav.classList.toggle('ontang', set === 'tang');
    $$('.swatches button').forEach(o => o.setAttribute('aria-pressed', o.dataset.set === set));
    if (!reduce) { flash.getAnimations().forEach(a => a.cancel()); flash.animate([{ opacity: 0.75 }, { opacity: 0 }], { duration: 550, easing: 'ease-out' }); }
  };

  fit(); aim.x = cur.x = W * 0.72; aim.y = cur.y = H * 0.22; paint();
  document.fonts?.ready.then(() => { fit(); paint(); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fit(); paint(); }, 120); });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(hero);
  if (!fine) $('#hint').textContent = 'Drag the light · tap for a new backdrop';

  if (!reduce) {
    gsap.ticker.add(loop);
    hero.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { touched = true; lightAt(e); } });
    hero.addEventListener('pointermove', e => {
      lightAt(e);
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!over) { over = true; dot.x = mouse.x; dot.y = mouse.y; lamp.classList.add('show'); root.classList.add('litmode'); }
      lamp.classList.toggle('btnm', !!e.target.closest('a,button'));
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { over = false; lamp.classList.remove('show'); root.classList.remove('litmode'); });
  }
  hero.addEventListener('click', e => {
    const b = e.target.closest('.swatches button');
    if (b) { setBack(b.dataset.set); return; }
    if (e.target.closest('a,button,.swatches')) return;
    lightAt(e); setBack(BACK[(BACK.indexOf(hero.dataset.bg) + 1) % BACK.length]);
  });
  gsap.matchMedia().add('(min-width: 601px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      .to('#heroIn', { yPercent: 28 }, 0).to('#name', { yPercent: -45 }, 0);
  });
}

/* ---------- about: photo develops ---------- */
const pct = $('#devPct');
gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#tray', start: 'top 85%', end: 'center 50%', scrub: true,
  onUpdate: s => { const n = Math.round(s.progress * 100); pct.textContent = n === 100 ? 'Fixed 100%' : `Developing ${n}%`; } } })
  .to('#dev', { opacity: 0 }, 0).to('#devBar', { scaleX: 1 }, 0);
if (!reduce) gsap.fromTo('#print', { rotation: 3 }, { rotation: -1, ease: 'none', scrollTrigger: { trigger: '#tray', start: 'top bottom', end: 'bottom top', scrub: true } });

/* ---------- work: contact sheet. Desktop scrubs it with the page, touch layouts swipe it. ---------- */
{
  const n = FEATURED.length, strip = $('#strip'), win = $('#sheetWin'), btns = $$('button', strip), shots = $$('#shots img'), arts = $$('#details article'), cnt = $('#cnt');
  let cur = -1, clean;
  const pick = (a, cx = '0%', cy = '50%') => {
    if (a === cur) return;
    const first = cur < 0;
    shots.forEach((im, k) => { im.classList.toggle('was', k === cur); im.classList.remove('go'); im.classList.toggle('on', k === a); });
    cur = a; cnt.textContent = pad(a + 1); $('#frameNo').textContent = `Frame ${pad(a + 1)}A`;
    [btns, arts].forEach(l => l.forEach((el, k) => el.classList.toggle('on', k === a)));
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === a));
    if (first || reduce) return;
    shots[a].style.setProperty('--cx', cx); shots[a].style.setProperty('--cy', cy);
    void shots[a].offsetWidth; shots[a].classList.add('go');
    cnt.classList.remove('go'); void cnt.offsetWidth; cnt.classList.add('go');
  };
  pick(0);
  gsap.matchMedia().add({ wide: '(min-width: 901px)', touch: '(max-width: 900px)' }, ctx => {
    if (ctx.conditions.wide) {
      let ys = [];
      const settle = v => { const i = Math.floor(v), t = clamp(0, 1, (v - i - 0.3) / 0.4); return i + t * t * (3 - 2 * t); };
      const measure = () => { const h = win.clientHeight; ys = btns.map(b => h / 2 - b.offsetTop - b.offsetHeight / 2); };
      const draw = p => { const v = Math.min(n - 1, settle(p * (n - 1))), i = Math.min(n - 2, Math.floor(v)); gsap.set(strip, { y: ys[i] + (ys[i + 1] - ys[i]) * (v - i) }); pick(Math.round(v)); };
      measure();
      const st = ScrollTrigger.create({ trigger: '#work', start: 'top top', end: 'bottom bottom', onRefresh: s => { measure(); draw(s.progress); }, onUpdate: s => draw(s.progress) });
      const go = btns.map((b, k) => { const f = () => goTo(st.start + (st.end - st.start) * (k / (n - 1))); b.addEventListener('click', f); return f; });
      clean = () => btns.forEach((b, k) => b.removeEventListener('click', go[k]));
    } else {
      const mid = b => b.offsetLeft + b.offsetWidth / 2 - win.clientWidth / 2;
      const onScroll = () => { let a = 0; btns.forEach((b, k) => { if (Math.abs(mid(b) - win.scrollLeft) < Math.abs(mid(btns[a]) - win.scrollLeft)) a = k; }); pick(a, '50%', '0%'); };
      win.addEventListener('scroll', onScroll, { passive: true });
      const go = btns.map(b => { const f = () => win.scrollTo({ left: mid(b), behavior: reduce ? 'auto' : 'smooth' }); b.addEventListener('click', f); return f; });
      clean = () => { win.removeEventListener('scroll', onScroll); btns.forEach((b, k) => b.removeEventListener('click', go[k])); };
    }
    return () => clean();
  });
}

/* ---------- services: colour wipe, chips light up in turn ---------- */
{
  const pics = $$('#pic > div'), rows = $$('#serv li'); let cur = 0;
  pics[0].classList.add('on'); rows[0].classList.add('on');
  rows.forEach((li, i) => {
    const chips = $$('.chips span', li);
    ScrollTrigger.create({ trigger: li, start: 'top 62%', end: 'bottom 62%',
      onUpdate: s => { const k = s.isActive ? Math.min(chips.length - 1, Math.floor(s.progress * chips.length)) : -1; chips.forEach((c, x) => c.classList.toggle('hot', x === k)); },
      onToggle: s => {
        if (!s.isActive) { chips.forEach(c => c.classList.remove('hot')); return; }
        rows.forEach((r, k) => r.classList.toggle('on', k === i));
        if (i === cur) return;
        pics.forEach((p, k) => { p.classList.toggle('was', k === cur); p.classList.toggle('on', k === i); });
        cur = i;
      } });
  });
}

/* ---------- tools: throwable tags ---------- */
{
  const tags = $$('.tt').map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0, r: 0, held: false }));
  const live = new Set(); let last = 0;
  const step = now => {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016); last = now;
    live.forEach(t => {
      if (!t.held) {
        t.vx += (-70 * t.x - 7 * t.vx) * dt; t.vy += (-70 * t.y - 7 * t.vy) * dt;
        t.x += t.vx * dt; t.y += t.vy * dt;
      }
      t.r += (clamp(-24, 24, t.vx * 0.02) - t.r) * Math.min(1, dt * 10);
      if (!t.held && Math.abs(t.x) + Math.abs(t.y) + Math.abs(t.vx) + Math.abs(t.vy) + Math.abs(t.r) < 0.6) { t.x = t.y = t.vx = t.vy = t.r = 0; live.delete(t); }
      t.el.style.transform = live.has(t) ? `translate3d(${t.x}px,${t.y}px,0) rotate(${t.r}deg)` : '';
    });
    if (live.size) requestAnimationFrame(step);
  };
  const wake = t => { if (!live.size) { last = performance.now(); requestAnimationFrame(step); } live.add(t); };
  tags.forEach(t => {
    let px = 0, py = 0, pt = 0;
    t.el.addEventListener('pointerdown', e => { if (e.button) return; t.el.setPointerCapture(e.pointerId); t.held = true; t.vx = t.vy = 0; px = e.clientX; py = e.clientY; pt = e.timeStamp; t.el.classList.add('drag'); wake(t); });
    t.el.addEventListener('pointermove', e => {
      if (!t.held) return;
      const dx = e.clientX - px, dy = e.clientY - py, dt = Math.max(8, e.timeStamp - pt) / 1000;
      t.x += dx; t.y += dy; t.vx = t.vx * 0.6 + (dx / dt) * 0.4; t.vy = t.vy * 0.6 + (dy / dt) * 0.4;
      px = e.clientX; py = e.clientY; pt = e.timeStamp;
    });
    const drop = e => { if (!t.held) return; if (e.timeStamp - pt > 90) t.vx = t.vy = 0; t.held = false; t.el.classList.remove('drag'); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => t.el.addEventListener(n, drop));
  });
  // load-in: tags drop onto the bench
  if (!reduce) ScrollTrigger.create({ trigger: '#kit', start: 'top 85%', once: true, onEnter: () => tags.forEach((t, i) => { t.y = -60 - Math.random() * 90; t.vx = (Math.random() - 0.5) * 500; wake(t); t.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: i * 8, fill: 'backwards' }); }) });
  $$('#filters button').forEach(b => b.addEventListener('click', () => {
    $$('#filters button').forEach(o => o.setAttribute('aria-pressed', o === b));
    $$('#kit li').forEach(li => li.classList.toggle('off', !!b.dataset.g && !li.classList.contains(b.dataset.g)));
  }));
}

/* ---------- credits roll + film reel ---------- */
// Desktop: section height comes from the travel distance, so motion tracks the scroll 1:1. Touch: native scrolling.
{
  const sec = $('#resume'), roll = $('#roll'), win = $('#rollWin'), tc = $('#tc');
  const reel = $('#more'), film = $('#film'), fwin = $('#filmWin'), bar = $('#reelBar'), no = $('#reelNo'), cards = $$('article', film);
  const code = p => { const f = Math.round(p * 96 * 24); tc.textContent = `00:${pad(Math.floor(f / 1440))}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`; };
  const mark = (x, p) => { bar.style.transform = `scaleX(${p})`; let a = 0; cards.forEach((c, k) => { if (c.offsetLeft - x < innerWidth * 0.45) a = k; }); no.textContent = pad(p > 0.98 ? cards.length : a + 1); };
  gsap.matchMedia().add('(min-width: 901px)', () => {
    const from = () => win.clientHeight * 0.3, to = () => win.clientHeight * 0.5 - roll.offsetHeight;
    const dist = () => Math.max(0, film.offsetLeft * 2 + film.offsetWidth - root.clientWidth);
    const size = () => { sec.style.height = `${innerHeight + from() - to()}px`; reel.style.height = `${innerHeight + dist()}px`; };
    size();
    ScrollTrigger.addEventListener('refreshInit', size);
    gsap.fromTo(roll, { y: from }, { y: to, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, onUpdate: s => code(s.progress) } });
    const st = gsap.to(film, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: reel, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, onUpdate: s => mark(dist() * s.progress, s.progress) } }).scrollTrigger;
    // keyboard users: bring the focused frame into view
    const onFocus = e => { if (e.target.matches(':focus-visible')) { fwin.scrollLeft = 0; goTo(st.start + Math.min(dist(), Math.max(0, e.target.closest('article').offsetLeft - 40))); } };
    film.addEventListener('focusin', onFocus);
    return () => { ScrollTrigger.removeEventListener('refreshInit', size); film.removeEventListener('focusin', onFocus); sec.style.height = reel.style.height = ''; };
  });
  gsap.matchMedia().add('(max-width: 900px)', () => {
    ScrollTrigger.create({ trigger: roll, start: 'top 70%', end: 'bottom 70%', onUpdate: s => code(s.progress) });
    const onSwipe = () => mark(fwin.scrollLeft, clamp(0, 1, fwin.scrollLeft / Math.max(1, fwin.scrollWidth - fwin.clientWidth)));
    fwin.addEventListener('scroll', onSwipe, { passive: true }); onSwipe();
    return () => fwin.removeEventListener('scroll', onSwipe);
  });
}

/* ---------- footer clapperboard ---------- */
const take = $('#take'); let takes = 1;
ScrollTrigger.create({ trigger: '#clap', start: 'top 75%', onEnter: () => {
  if (reduce) return;
  gsap.timeline().to('#arm', { rotation: -26, duration: 0.35, ease: 'power2.out' }).to('#arm', { rotation: 0, duration: 0.13, ease: 'power3.in' }).to('#arm', { rotation: -13, duration: 0.9, delay: 0.5, ease: 'power3.out' });
  take.textContent = takes++;
} });
$('#date').textContent = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' }).format(new Date()).replaceAll('/', '.');

/* ---------- clock, copy, form ---------- */
const tick = () => { const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()); $$('[data-clock]').forEach(el => { el.textContent = t; }); };
tick(); setInterval(tick, 15000);

const EMAIL = 'mohamedsinan9400@gmail.com';
$('#copy').addEventListener('click', async () => {
  const b = $('#copy b');
  try { await navigator.clipboard.writeText(EMAIL); b.textContent = 'Copied'; } catch { b.textContent = 'Press Ctrl+C'; getSelection().selectAllChildren($('#copy span')); }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
});
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, v = n => f.elements[n].value.trim(), note = $('#note');
  if (!f.checkValidity()) { note.textContent = 'Add your name, a valid email and a message.'; f.querySelector(':invalid').focus(); return; }
  note.textContent = 'Opening your email app. If nothing opens, copy my email address instead.';
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${v('name')}`)}&body=${encodeURIComponent(`${v('message')}\n\n${v('name')} · ${v('email')}`)}`;
});

/* fonts and images change heights: re-measure once they are in */
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
