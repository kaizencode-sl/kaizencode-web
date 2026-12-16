// Academy proposals: scroll scenes, the signature object of each academy, live opening hours and the
// form that writes the WhatsApp or email message. Plain JS, no libraries.
const root = document.documentElement;
root.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ---------------------------------------------------------------- word fit */
function fit(el) {
  el.style.fontSize = '100px';
  const r = document.createRange(); r.selectNodeContents(el);
  const cs = getComputedStyle(el);
  const w = r.getBoundingClientRect().width, box = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  let size = (box / w) * 100 * 0.995;
  const max = parseFloat(el.dataset.fitMax);
  if (max) size = Math.min(size, (innerHeight * max) / 0.78);
  el.style.fontSize = Math.floor(size) + 'px';
}
const fits = [...document.querySelectorAll('[data-fit]')];
const fitAll = () => fits.forEach(fit);
document.fonts ? document.fonts.ready.then(fitAll) : fitAll();
fitAll();

/* ---------------------------------------------------------------- reveal on enter */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { threshold: .18 });
document.querySelectorAll('[data-in]').forEach(el => io.observe(el));
requestAnimationFrame(() => document.querySelectorAll('[data-in-now]').forEach(el => el.classList.add('is-in')));

/* ---------------------------------------------------------------- scroll scenes */
const scenes = [...document.querySelectorAll('[data-scene]')].map(el => ({ el, kind: el.dataset.scene, p: -1 }));
const progress = el => {
  const r = el.getBoundingClientRect();
  const run = r.height - innerHeight;
  return run <= 0 ? clamp(-r.top / innerHeight) : clamp(-r.top / run);
};

// manifesto: words light up one by one
document.querySelectorAll('[data-words]').forEach(box => {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.append(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('chip')) walk(n);
    });
  };
  walk(box);
  box._units = [...box.querySelectorAll('.w, .chip')];
});

// reading: scrambled words resolve with the scroll
const scramble = (word, seed) => {
  const letters = [...word];
  const core = letters.filter(c => /\p{L}/u.test(c));
  if (core.length < 3) return word;
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const mid = core.slice(1, -1);
  for (let i = mid.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [mid[i], mid[j]] = [mid[j], mid[i]]; }
  const mixed = [core[0], ...mid, core[core.length - 1]];
  let k = 0;
  return letters.map(c => (/\p{L}/u.test(c) ? mixed[k++] : c)).join('');
};
document.querySelectorAll('[data-reading]').forEach(box => {
  box._words = [...box.querySelectorAll('.rw')];
  box._words.forEach((w, i) => { w.dataset.real = w.textContent; w.textContent = scramble(w.textContent, i * 17 + 3); });
});

// year ring
const MONTHS = ['Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto'];

function paint(sc) {
  const p = progress(sc.el);
  if (Math.abs(p - sc.p) < .0005) return;
  sc.p = p;
  const el = sc.el;
  if (sc.kind === 'hero') {
    el.style.setProperty('--e', ease(clamp(p / .78)).toFixed(4));
  } else if (sc.kind === 'words') {
    const units = el.querySelector('[data-words]')._units;
    const lit = Math.round(clamp((p - .05) / .7) * units.length);
    units.forEach((u, i) => u.classList.toggle('on', i < lit));
  } else if (sc.kind === 'strip') {
    el.style.setProperty('--p', ease(clamp((p - .04) / .92)).toFixed(4));
  } else if (sc.kind === 'reading') {
    const box = el.querySelector('[data-reading]');
    const q = clamp((p - .06) / .76);
    el.style.setProperty('--p', q.toFixed(4));
    const n = Math.round(q * box._words.length);
    box._words.forEach((w, i) => {
      const ok = i < n;
      if (ok !== w.classList.contains('ok')) { w.classList.toggle('ok', ok); w.textContent = ok ? w.dataset.real : scramble(w.dataset.real, i * 17 + 3); }
    });
    const num = el.querySelector('[data-reading-num]');
    if (num) num.firstChild.nodeValue = String(Math.round(q * 100));
  } else if (sc.kind === 'year') {
    const pos = clamp((p - .04) / .9) * 11.999; // 0..12 months from September
    el.style.setProperty('--deg', (pos / 12 * 360).toFixed(2));
    const m = Math.floor(pos);
    const month = el.querySelector('[data-month]');
    if (month && month.textContent !== MONTHS[m]) month.textContent = MONTHS[m];
    el.querySelectorAll('.mlabel').forEach((l, i) => l.classList.toggle('on', i === m));
    let season = 'curso';
    el.querySelectorAll('[data-arc]').forEach(a => {
      const from = +a.dataset.from, to = +a.dataset.to;
      const inside = pos >= from && pos < to;
      if (inside && a.dataset.arc !== 'curso') season = a.dataset.arc;
    });
    if (pos >= 9.75) season = 'verano';
    el.querySelectorAll('[data-arc]').forEach(a => a.classList.toggle('on', a.dataset.arc === season));
    el.querySelectorAll('[data-season]').forEach(c => c.classList.toggle('on', c.dataset.season === season));
    el.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('on', b.dataset.jump === season));
  }
}
let ticking = false;
const frame = () => { ticking = false; scenes.forEach(paint); header(); };
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', () => { fitAll(); stripSize(); scenes.forEach(s => (s.p = -1)); frame(); });

// year: jump buttons scroll to a season
document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
  const sec = b.closest('[data-scene="year"]');
  const at = +b.dataset.at; // month position 0..12
  const run = sec.offsetHeight - innerHeight;
  const p = .04 + (at / 12) * .9;
  scrollTo({ top: sec.offsetTop + run * p, behavior: reduce ? 'auto' : 'smooth' });
}));

// strip: how far the track travels
function stripSize() {
  document.querySelectorAll('[data-scene="strip"]').forEach(s => {
    const t = s.querySelector('.strip__track');
    s.style.setProperty('--dist', Math.max(0, t.scrollWidth - innerWidth) + 'px');
  });
}
stripSize();
addEventListener('load', () => { stripSize(); fitAll(); frame(); });

/* ---------------------------------------------------------------- header */
const topBar = document.querySelector('.top');
let lastY = scrollY;
function header() {
  const y = scrollY;
  topBar.classList.toggle('is-scrolled', y > 40);
  topBar.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !topBar.classList.contains('menu-open'));
  if (y < lastY - 4 || y < 400) topBar.classList.remove('is-hidden');
  lastY = y;
  const bar = document.querySelector('.abar');
  if (bar) bar.classList.toggle('on', y > innerHeight * .9 && innerHeight + y < document.body.scrollHeight - 400);
}
const menu = document.querySelector('.top__menu');
menu && menu.addEventListener('click', () => {
  const open = topBar.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.top__links a').forEach(a => a.addEventListener('click', () => { topBar.classList.remove('menu-open'); menu && menu.setAttribute('aria-expanded', 'false'); }));

/* ---------------------------------------------------------------- courses: floating photo */
const float = document.querySelector('.cfloat');
if (float && matchMedia('(pointer: fine)').matches) {
  let x = 0, y = 0, fx = 0, fy = 0, raf = 0;
  const loop = () => { fx += (x - fx) * .16; fy += (y - fy) * .16; float.style.transform = `translate(${fx + 28}px, ${fy - 180}px)`; raf = requestAnimationFrame(loop); };
  document.querySelectorAll('.crow[data-img]').forEach(row => {
    row.addEventListener('mouseenter', () => {
      float.querySelectorAll('img').forEach(i => i.classList.toggle('on', i.dataset.k === row.dataset.img));
      float.classList.add('on'); if (!raf) loop();
    });
    row.addEventListener('mouseleave', () => float.classList.remove('on'));
    row.addEventListener('mousemove', ev => { x = ev.clientX; y = ev.clientY; });
  });
}
// a course row preselects its course in the form
document.querySelectorAll('.crow[data-course]').forEach(row => row.addEventListener('click', () => {
  const sel = document.querySelector('#f-course');
  if (sel) sel.value = row.dataset.course;
}));

/* ---------------------------------------------------------------- levels */
document.querySelectorAll('[data-levels]').forEach(box => {
  const steps = [...box.querySelectorAll('.step')];
  const out = box.querySelector('[data-level-out]');
  const show = s => {
    steps.forEach(x => { x.classList.toggle('on', x === s); x.setAttribute('aria-pressed', x === s); });
    out.querySelector('.big').textContent = s.dataset.level;
    out.querySelector('[data-exam]').textContent = s.dataset.exam;
    out.querySelector('[data-what]').textContent = s.dataset.what;
  };
  steps.forEach(s => { s.addEventListener('click', () => show(s)); s.addEventListener('mouseenter', () => matchMedia('(pointer: fine)').matches && show(s)); });
});

/* ---------------------------------------------------------------- app steps */
document.querySelectorAll('[data-app]').forEach(app => {
  const screens = [...app.querySelectorAll('[data-screen]')];
  const steps = [...app.querySelectorAll('[data-step]')];
  const set = k => {
    screens.forEach(s => s.classList.toggle('on', s.dataset.screen === k));
    steps.forEach(s => s.classList.toggle('on', s.dataset.step === k));
  };
  const watch = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && set(en.target.dataset.step)), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => watch.observe(s));
});

/* ---------------------------------------------------------------- live opening hours */
const DAYS = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 0 };
function madridNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = t => parts.find(x => x.type === t).value;
  return { day: DAYS[get('weekday').toLowerCase().slice(0, 3)], min: (+get('hour') % 24) * 60 + +get('minute') };
}
function openState(spec) {
  // spec: "mon-fri 16:00-20:00; mon-thu 10:00-13:00"
  const now = madridNow();
  const rules = spec.split(';').map(r => r.trim()).filter(Boolean).map(r => {
    const [days, time] = r.split(' ');
    const [a, b] = days.split('-').map(d => DAYS[d]);
    const list = []; for (let d = a; ; d = (d + 1) % 7) { list.push(d); if (d === (b ?? a)) break; }
    const [o, c] = time.split('-').map(t => { const [h, m] = t.split(':'); return +h * 60 + +m; });
    return { list, o, c };
  });
  const fmt = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const today = rules.filter(r => r.list.includes(now.day)).sort((x, y) => x.o - y.o);
  const open = today.find(r => now.min >= r.o && now.min < r.c);
  if (open) return { open: true, text: `Abierto ahora · hasta las ${fmt(open.c)}` };
  const later = today.find(r => now.min < r.o);
  if (later) return { open: false, text: `Cerrado · abre hoy a las ${fmt(later.o)}` };
  for (let k = 1; k <= 7; k++) {
    const d = (now.day + k) % 7;
    const first = rules.filter(r => r.list.includes(d)).sort((x, y) => x.o - y.o)[0];
    if (first) {
      const name = k === 1 ? 'mañana' : ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'][d];
      return { open: false, text: `Cerrado · abre ${name} a las ${fmt(first.o)}` };
    }
  }
  return null;
}
document.querySelectorAll('[data-hours]').forEach(el => {
  const st = openState(el.dataset.hours);
  if (!st) return;
  el.textContent = st.text;
  el.classList.toggle('is-open', st.open);
});

/* ---------------------------------------------------------------- form: write the message */
document.querySelectorAll('form[data-compose-form]').forEach(form => {
  const out = form.querySelector('[data-compose]');
  const v = n => (form.elements[n] && form.elements[n].value.trim()) || '';
  const ask = form.hasAttribute('data-singular') ? '¿Tienes plaza?' : '¿Tenéis plaza?';
  const write = () => {
    out.value = `Hola, soy ${v('nombre')}. Me interesa ${v('curso')} para ${v('alumno')}. ${ask}${v('nota') ? ' ' + v('nota') : ''}`;
  };
  form.addEventListener('input', write); form.addEventListener('change', write); write();
  form.addEventListener('submit', ev => {
    let bad = 0;
    form.querySelectorAll('[required]').forEach(f => {
      const err = form.querySelector('#' + f.getAttribute('aria-describedby'));
      const miss = !f.value.trim();
      if (err) err.hidden = !miss;
      f.setAttribute('aria-invalid', miss);
      if (miss && !bad++) f.focus();
    });
    if (bad) {
      ev.preventDefault();
    } else {
      write();
      if (form.action && form.action.includes('wa.me')) {
        ev.preventDefault();
        window.location.href = `${form.action}?text=${encodeURIComponent(out.value)}`;
      }
    }
  });
});

frame();
