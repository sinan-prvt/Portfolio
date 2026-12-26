// /work/, /blog/ and /about/ only need the menu, the buttons and the reveals. The projects are already in the page (src/render.js).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, nav = $('#nav'), burger = $('#burger'), mnav = $('#mnav');

/* menu */
function setMenu(open) {
  root.classList.toggle('open', open);
  root.style.overflow = open ? 'hidden' : '';
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mnav.inert = !open;
}
burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); burger.focus(); } });
matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
addEventListener('pagehide', () => setMenu(false));

/* nav hides on the way down, returns on the way up */
let last = scrollY;
const onScroll = () => {
  const y = scrollY;
  if (Math.abs(y - last) > 4) { nav.classList.toggle('hide', y > last && y > 60 && !root.classList.contains('open')); last = y; }
  nav.classList.toggle('solid', y > 60);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* rolling button labels, same markup as the home page */
$$('.btn').forEach(b => {
  const s = $('span', b), ic = $('i', b);
  s.className = 'lb'; s.innerHTML = `<span>${s.textContent}</span><span aria-hidden="true">${s.textContent}</span>`;
  ic.innerHTML += ic.innerHTML;
});

/* reveals */
$$('[data-split]').forEach(el => {
  let i = 0;
  const wrap = (text, tag) => text.split(/(\s+)/).map(w => (/^\s*$/.test(w) ? w : `<${tag} class="w" style="--i:${i++}">${w}</${tag}>`)).join('');
  el.innerHTML = [...el.childNodes].map(n => (n.nodeName === 'BR' ? '<br>' : wrap(n.textContent, n.nodeType === 3 ? 'span' : n.tagName.toLowerCase()))).join('');
});
$$('.clip').forEach((el, i) => { el.classList.add('drop'); el.style.setProperty('--d', `${(i % 3) * 0.09}s`); });
$$('.nt, .ab').forEach(el => el.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-split], .drop, .rv').forEach(el => io.observe(el));

/* filter */
const tabs = $$('#filter button');
tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(o => o.setAttribute('aria-pressed', o === t));
  $$('.wk').forEach(el => { el.hidden = !!t.dataset.group && el.dataset.group !== t.dataset.group; });
}));

/* footer clock */
const tick = () => { const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()); $$('[data-clock]').forEach(el => { el.textContent = t; }); };
tick(); setInterval(tick, 15000);
