const contentArea = document.getElementById('contentArea');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const themeBtn = document.getElementById('themeBtn');
const resetAllBtn = document.getElementById('resetAllBtn');

const apiBase = ['https:/', 'api.alquran.cloud', 'v1'].join('/');
let currentTab = 'morning';
const todayKey = new Date().toISOString().slice(0, 10);
let state = JSON.parse(localStorage.getItem('adhkarState') || '{}');
if (state.date !== todayKey) { state = { date: todayKey, counts: {}, free: 0 }; save(); }
function save() { localStorage.setItem('adhkarState', JSON.stringify(state)); }
function vib(ms) { if (navigator.vibrate) navigator.vibrate(ms || 25); }

if (localStorage.getItem('adhkarTheme') === 'dark') { document.body.classList.add('dark'); themeBtn.textContent = '☀️ Light'; }
themeBtn.addEventListener('click', function() {
  const d = document.body.classList.toggle('dark');
  themeBtn.textContent = d ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('adhkarTheme', d ? 'dark' : 'light');
});

document.querySelectorAll('.tab').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentTab = btn.dataset.tab;
    render();
  });
});

const DATA = {
  morning: new Array(
    { id: 'm1', target: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm...' },
    { id: 'm2', target: 3, title: 'Surah Al-Ikhlāṣ (112)', surah: 112, tr: 'Qul Huwallāhu Aḥad. Allāhuṣ-Ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.' },
    { id: 'm3', target: 3, title: 'Surah Al-Falaq (113)', surah: 113, tr: 'Qul aʿūdhu birabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab...' },
    { id: 'm4', target: 3, title: 'Surah An-Nās (114)', surah: 114, tr: 'Qul aʿūdhu birabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās...' },
    { id: 'm5', target: 1, title: 'Morning Remembrance', ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', tr: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.', en: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent.' },
    { id: 'm6', target: 3, title: 'Protection from Harm', ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', tr: 'Bismillāhilladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi wa lā fis-samāʾi wa Huwas-Samīʿul-ʿAlīm.', en: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.' },
    { id: 'm7', target: 100, title: 'Glorification & Praise', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'SubḥānAllāhi wa biḥamdih.', en: 'Glory and praise be to Allah. (Whoever says this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)' }
  ),
  evening: new Array(
    { id: 'e1', target: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm...' },
    { id: 'e2', target: 3, title: 'Surah Al-Ikhlāṣ (112)', surah: 112, tr: 'Qul Huwallāhu Aḥad. Allāhuṣ-Ṣamad...' },
    { id: 'e3', target: 3, title: 'Surah Al-Falaq (113)', surah: 113, tr: 'Qul aʿūdhu birabbil-falaq...' },
    { id: 'e4', target: 3, title: 'Surah An-Nās (114)', surah: 114, tr: 'Qul aʿūdhu birabbin-nās...' },
    { id: 'e5', target: 1, title: 'Evening Remembrance', ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', tr: 'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah.', en: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner.' },
    { id: 'e6', target: 3, title: 'Seeking Refuge', ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', tr: 'Aʿūdhu bikalimātillāhit-tāmmāti min sharri mā khalaq.', en: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.' },
    { id: 'e7', target: 100, title: 'Glorification & Praise', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'SubḥānAllāhi wa biḥamdih.', en: 'Glory and praise be to Allah.' }
  ),
  salah: new Array(
    { id: 's1', target: 3, title: 'Seeking Forgiveness', ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullāh.', en: 'I seek the forgiveness of Allah.' },
    { id: 's2', target: 1, title: 'Peace & Blessing', ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', tr: 'Allāhumma Antas-Salām wa minkas-salām, tabārakta yā Dhal-Jalāli wal-Ikrām.', en: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.' },
    { id: 's3', target: 33, title: 'Tasbīḥ', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubḥānAllāh.', en: 'Glory be to Allah.' },
    { id: 's4', target: 33, title: 'Taḥmīd', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alḥamdulillāh.', en: 'All praise is for Allah.' },
    { id: 's5', target: 34, title: 'Takbīr', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allāhu Akbar.', en: 'Allah is the Greatest.' },
    { id: 's6', target: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm...' }
  ),
  sleep: new Array(
    { id: 'sl1', target: 1, title: 'Ayat al-Kursi (2:255)', ref: '2:255', tr: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm...' },
    { id: 'sl2', target: 1, title: 'Al-Baqarah (2:285)', ref: '2:285', tr: 'Āmanar-Rasūlu bimā unzila ilayhi mir-Rabbihī wal-muʾminūn...' },
    { id: 'sl3', target: 1, title: 'Al-Baqarah (2:286)', ref: '2:286', tr: 'Lā yukallifullāhu nafsan illā wusʿahā...' },
    { id: 'sl4', target: 1, title: 'Before Sleeping', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', tr: 'BismikAllāhumma amūtu wa aḥyā.', en: 'In Your Name, O Allah, I die and I live.' },
    { id: 'sl5', target: 33, title: 'Bedtime Tasbīḥ', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubḥānAllāh.', en: 'Glory be to Allah (33 times).' },
    { id: 'sl6', target: 33, title: 'Bedtime Taḥmīd', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alḥamdulillāh.', en: 'All praise is for Allah (33 times).' },
    { id: 'sl7', target: 34, title: 'Bedtime Takbīr', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allāhu Akbar.', en: 'Allah is the Greatest (34 times).' }
  )
};

resetAllBtn.addEventListener('click', function() {
  if (currentTab === 'tasbih') { state.free = 0; }
  else { (DATA[currentTab] || new Array()).forEach(function(x) { state.counts[x.id] = 0; }); }
  save(); vib(40); render();
});

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
}

async function fillQuranText(item, arEl, enEl) {
  try {
    if (item.ref) {
      const r = await fetch(apiBase + '/ayah/' + item.ref + '/editions/quran-uthmani,en.sahih');
      const d = await r.json();
      item.ar = d.data[0].text;
      item.en = d.data[1].text;
    } else if (item.surah) {
      const r = await fetch(apiBase + '/surah/' + item.surah + '/editions/quran-uthmani,en.sahih');
      const d = await r.json();
      item.ar = d.data[0].ayahs.map(function(a) { return a.text; }).join(' ۝ ');
      item.en = d.data[1].ayahs.map(function(a) { return a.text; }).join(' ');
    }
    arEl.textContent = item.ar;
    enEl.textContent = item.en;
  } catch (e) {
    enEl.textContent = 'Could not load full text offline.';
  }
}

function render() {
  contentArea.innerHTML = '';
  if (currentTab === 'tasbih') {
    progressWrap.style.display = 'none';
    const c = state.free || 0;
    const box = el('div', 'card tasbih');
    const cir = el('button', 'circle', String(c));
    cir.appendChild(el('span', '', 'TAP TO COUNT'));
    cir.addEventListener('click', function() { state.free = (state.free || 0) + 1; save(); vib(state.free % 33 === 0 ? 80 : 25); render(); });
    box.appendChild(el('div', 'badge', 'Cycle: ' + (c % 33) + ' / 33'));
    box.appendChild(cir);
    contentArea.appendChild(box);
    return;
  }
  progressWrap.style.display = 'block';
  const items = DATA[currentTab] || new Array();
  let doneCount = 0;
  items.forEach(function(item) {
    const cur = state.counts[item.id] || 0;
    const isDone = cur >= item.target;
    if (isDone) doneCount += 1;
    const card = el('div', 'card' + (isDone ? ' done' : ''));
    const top = el('div', 'ctop');
    top.appendChild(el('span', 'badge', item.title + ' • ' + item.target + 'x'));
    const rst = el('button', 'rst', '↺');
    rst.addEventListener('click', function(e) { e.stopPropagation(); state.counts[item.id] = 0; save(); render(); });
    top.appendChild(rst);
    const ar = el('div', 'ar', item.ar || 'Loading Arabic...');
    ar.setAttribute('dir', 'rtl');
    const tr = el('div', 'tr', item.tr);
    const en = el('div', 'en', item.en || 'Loading full English translation...');
    if (!item.ar || !item.en) fillQuranText(item, ar, en);
    const tap = el('button', 'tap', isDone ? '✔️ Completed (' + cur + '/' + item.target + ')' : 'Tap to Count: ' + cur + ' / ' + item.target);
    tap.addEventListener('click', function() {
      if (cur < item.target) { state.counts[item.id] = cur + 1; save(); vib(state.counts[item.id] === item.target ? 75 : 25); render(); }
