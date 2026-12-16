const contentArea = document.getElementById('contentArea');
const progMeta = document.getElementById('progMeta');
const progText = document.getElementById('progText');
const progPct = document.getElementById('progPct');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const themeBtn = document.getElementById('themeBtn');
const resetAllBtn = document.getElementById('resetAllBtn');

const api = ['https:/', 'api.alquran.cloud', 'v1'].join('/');
const DATA = window.ADHKAR_FULL || {};
let tab = 'morning';
const day = new Date().toISOString().slice(0, 10);
let state = JSON.parse(localStorage.getItem('adhkarState') || '{}');
if (state.date !== day) { state = { date: day, counts: {}, free: 0 }; save(); }
function save() { localStorage.setItem('adhkarState', JSON.stringify(state)); }
function vib(ms) { if (navigator.vibrate) navigator.vibrate(ms || 25); }

if (localStorage.getItem('adhkarTheme') === 'dark') { document.body.classList.add('dark'); themeBtn.textContent = '☀️ Light'; }
themeBtn.onclick = function() {
  const d = document.body.classList.toggle('dark');
  themeBtn.textContent = d ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('adhkarTheme', d ? 'dark' : 'light');
};

document.querySelectorAll('.tab').forEach(function(b) {
  b.onclick = function() {
    document.querySelectorAll('.tab').forEach(function(x) { x.classList.remove('active'); });
    b.classList.add('active');
    tab = b.dataset.tab;
    render();
  };
});

resetAllBtn.onclick = function() {
  if (tab === 'tasbih') state.free = 0;
  else (DATA[tab] || new Array()).forEach(function(x) { state.counts[x.id] = 0; });
  save(); vib(40); render();
};

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
}

async function loadQuran(item, arEl, enEl) {
  try {
    const path = item.ref ? '/ayah/' + item.ref : '/surah/' + item.surah;
    const r = await fetch(api + path + '/editions/quran-uthmani,en.sahih');
    const d = await r.json();
    item.ar = item.ref ? d.data[0].text : d.data[0].ayahs.map(function(a) { return a.text; }).join(' ۝ ');
    item.en = item.ref ? d.data[1].text : d.data[1].ayahs.map(function(a) { return a.text; }).join(' ');
    arEl.textContent = item.ar;
    enEl.textContent = item.en;
  } catch (e) { enEl.textContent = 'Connect to internet to load full text.'; }
}

function render() {
  contentArea.innerHTML = '';
  if (tab === 'tasbih') {
    progressWrap.style.display = 'none';
    progMeta.style.display = 'none';
    const c = state.free || 0;
    const box = el('div', 'card tasbih');
    const cir = el('button', 'circle', String(c));
    cir.appendChild(el('span', '', 'TAP TO COUNT'));
    cir.onclick = function() { state.free = (state.free || 0) + 1; save(); vib(state.free % 33 === 0 ? 80 : 25); render(); };
    box.appendChild(el('div', 'badge', 'Cycle: ' + (c % 33) + ' / 33'));
    box.appendChild(cir);
    contentArea.appendChild(box);
    return;
  }
  progressWrap.style.display = 'block';
  progMeta.style.display = 'flex';
  const items = DATA[tab] || new Array();
  let done = 0;
  items.forEach(function(it) {
    const cur = state.counts[it.id] || 0;
    const ok = cur >= it.t;
    if (ok) done += 1;
    const card = el('div', 'card' + (ok ? ' done' : ''));
    const top = el('div', 'ctop');
    top.appendChild(el('span', 'badge', it.title + ' • ' + it.t + 'x'));
    const rst = el('button', 'rst', '↺');
    rst.onclick = function(e) { e.stopPropagation(); state.counts[it.id] = 0; save(); render(); };
    top.appendChild(rst);
    const ar = el('div', 'ar', it.ar || 'Loading...'); ar.setAttribute('dir', 'rtl');
    const tr = el('div', 'tr', it.tr);
    const en = el('div', 'en', it.en || 'Loading translation...');
    if (!it.ar || !it.en) loadQuran(it, ar, en);
    const tap = el('button', 'tap', ok ? '✔️ Completed (' + cur + '/' + it.t + ')' : 'Tap to Count: ' + cur + ' / ' + it.t);
    tap.onclick = function() { if (cur < it.t) { state.counts[it.id] = cur + 1; save(); vib(state.counts[it.id] === it.t ? 75 : 25); render(); } };
    card.appendChild(top); card.appendChild(ar); card.appendChild(tr); card.appendChild(en); card.appendChild(tap);
    contentArea.appendChild(card);
  });
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;
  progressFill.style.width = pct + '%';
  progText.textContent = done + ' of ' + items.length + ' completed';
  progPct.textContent = pct + '%';
}

render();
