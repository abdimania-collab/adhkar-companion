window.onerror = function(msg, url, line) {
  document.getElementById('contentArea').innerHTML = '<div class="card">Error on line ' + line + ': ' + msg + '</div>';
};

const contentArea = document.getElementById('contentArea');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const themeBtn = document.getElementById('themeBtn');
const resetAllBtn = document.getElementById('resetAllBtn');

const api = 'https://' + 'api.alquran.cloud' + '/v1';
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

const DATA = {
  morning: new Array(
    { id: 'm1', t: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum...' },
    { id: 'm2', t: 3, title: 'Surah Al-Ikhlas (112)', surah: 112, tr: 'Qul Huwallahu Ahad. Allahus-Samad...' },
    { id: 'm3', t: 3, title: 'Surah Al-Falaq (113)', surah: 113, tr: 'Qul audhu birabbil-falaq...' },
    { id: 'm4', t: 3, title: 'Surah An-Nas (114)', surah: 114, tr: 'Qul audhu birabbin-nas...' },
    { id: 'm5', t: 1, title: 'Morning Remembrance', ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', tr: 'Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shayin Qadir.', en: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent.' },
    { id: 'm6', t: 3, title: 'Protection from Harm', ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', tr: 'Bismillahilladhi la yadurru maasmihi shayun fil-ardi wa la fis-samai wa Huwas-Samiul-Alim.', en: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.' },
    { id: 'm7', t: 100, title: 'Glorification & Praise', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'SubhanAllahi wa bihamdih.', en: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)' }
  ),
  evening: new Array(
    { id: 'e1', t: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum...' },
    { id: 'e2', t: 3, title: 'Surah Al-Ikhlas (112)', surah: 112, tr: 'Qul Huwallahu Ahad...' },
    { id: 'e3', t: 3, title: 'Surah Al-Falaq (113)', surah: 113, tr: 'Qul audhu birabbil-falaq...' },
    { id: 'e4', t: 3, title: 'Surah An-Nas (114)', surah: 114, tr: 'Qul audhu birabbin-nas...' },
    { id: 'e5', t: 1, title: 'Evening Remembrance', ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', tr: 'Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa Huwa ala kulli shayin Qadir.', en: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent.' },
    { id: 'e6', t: 3, title: 'Seeking Refuge', ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', tr: 'Audhu bikalimatillahit-tammati min sharri ma khalaq.', en: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.' },
    { id: 'e7', t: 100, title: 'Glorification & Praise', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'SubhanAllahi wa bihamdih.', en: 'Glory and praise be to Allah.' }
  ),
  salah: new Array(
    { id: 's1', t: 3, title: 'Seeking Forgiveness', ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullah.', en: 'I seek the forgiveness of Allah.' },
    { id: 's2', t: 1, title: 'Peace & Blessing', ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', tr: 'Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.', en: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.' },
    { id: 's3', t: 33, title: 'Tasbih', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah.', en: 'Glory be to Allah.' },
    { id: 's4', t: 33, title: 'Tahmid', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah.', en: 'All praise is for Allah.' },
    { id: 's5', t: 34, title: 'Takbir', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar.', en: 'Allah is the Greatest.' },
    { id: 's6', t: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum...' }
  ),
  sleep: new Array(
    { id: 'sl1', t: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum...' },
    { id: 'sl2', t: 1, title: 'Al-Baqarah (2:285)', ref: '2:285', tr: 'Amanar-Rasulu bima unzila ilayhi mir-Rabbihi...' },
    { id: 'sl3', t: 1, title: 'Al-Baqarah (2:286)', ref: '2:286', tr: 'La yukallifullahu nafsan illa wusaha...' },
    { id: 'sl4', t: 1, title: 'Before Sleeping', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', tr: 'BismikAllahumma amutu wa ahya.', en: 'In Your Name, O Allah, I die and I live.' },
    { id: 'sl5', t: 33, title: 'Bedtime Tasbih', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah.', en: 'Glory be to Allah (33 times).' },
    { id: 'sl6', t: 33, title: 'Bedtime Tahmid', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah.', en: 'All praise is for Allah (33 times).' },
    { id: 'sl7', t: 34, title: 'Bedtime Takbir', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar.', en: 'Allah is the Greatest (34 times).' }
  )
};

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
  progressFill.style.width = (items.length ? Math.round((done / items.length) * 100) : 0) + '%';
}

render();
