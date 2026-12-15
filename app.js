const ADHKAR_DATA = {
  morning: [
    {
      id: 'm1',
      target: 1,
      title: 'Ayat al-Kursi (2:255)',
      arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      translit: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm...',
      translation: 'Allah! There is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence...'
    },
    {
      id: 'm2',
      target: 3,
      title: 'Al-Ikhlāṣ, Al-Falaq & An-Nās',
      arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
      translit: 'Qul Huwallāhu Aḥad, Allāhuṣ-Ṣamad, lam yalid wa lam yūlad, wa lam yakun lahu kufuwan aḥad. (Recite each of the 3 Quls 3 times)',
      translation: 'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge..." (Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas 3 times each).'
    },
    {
      id: 'm3',
      target: 1,
      title: 'Morning Remembrance',
      arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      translit: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      translation: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner.'
    },
    {
      id: 'm4',
      target: 3,
      title: 'Protection from All Harm',
      arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      translit: 'Bismillāhilladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi wa lā fis-samāʾi wa Huwas-Samīʿul-ʿAlīm.',
      translation: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.'
    },
    {
      id: 'm5',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah. (Whoever says this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
    }
  ],
  evening: [
    {
      id: 'e1',
      target: 1,
      title: 'Ayat al-Kursi (2:255)',
      arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
      translit: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm...',
      translation: 'Allah! There is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence...'
    },
    {
      id: 'e2',
      target: 1,
      title: 'Evening Remembrance',
      arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      translit: 'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      translation: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah.'
    },
    {
      id: 'e3',
      target: 3,
      title: 'Seeking Refuge in Allah’s Words',
      arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      translit: 'Aʿūdhu bikalimātillāhit-tāmmāti min sharri mā khalaq.',
      translation: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.'
    },
    {
      id: 'e4',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah.'
    }
  ],
  salah: [
    {
      id: 's1',
      target: 3,
      title: 'Seeking Forgiveness',
      arabic: 'أَسْتَغْفِرُ اللَّهَ',
      translit: 'Astaghfirullāh.',
      translation: 'I seek the forgiveness of Allah.'
    },
    {
      id: 's2',
      target: 1,
      title: 'Peace & Blessing',
      arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      translit: 'Allāhumma Antas-Salām wa minkas-salām, tabārakta yā Dhal-Jalāli wal-Ikrām.',
      translation: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.'
    },
    {
      id: 's3',
      target: 33,
      title: 'Tasbīḥ after Prayer',
      arabic: 'سُبْحَانَ اللَّهِ',
      translit: 'SubḥānAllāh.',
      translation: 'Glory be to Allah.'
    },
    {
      id: 's4',
      target: 33,
      title: 'Taḥmīd after Prayer',
      arabic: 'الْحَمْدُ لِلَّهِ',
      translit: 'Alḥamdulillāh.',
      translation: 'All praise is for Allah.'
    },
    {
      id: 's5',
      target: 34,
      title: 'Takbīr after Prayer',
      arabic: 'اللَّهُ أَكْبَرُ',
      translit: 'Allāhu Akbar.',
      translation: 'Allah is the Greatest.'
    }
  ]
};

const contentArea = document.getElementById('contentArea');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const themeBtn = document.getElementById('themeBtn');
const resetAllBtn = document.getElementById('resetAllBtn');

let currentTab = 'morning';
const todayKey = new Date().toISOString().slice(0, 10);
let savedState = JSON.parse(localStorage.getItem('adhkarState') || '{}');

// Reset counts automatically on a new day
if (savedState.date !== todayKey) {
  savedState = { date: todayKey, counts: {}, freeTasbih: 0 };
  saveState();
}

function saveState() {
  localStorage.setItem('adhkarState', JSON.stringify(savedState));
}

function vibrate(ms = 25) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

// Theme toggle
if (localStorage.getItem('adhkarTheme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '☀️ Light';
}

themeBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('adhkarTheme', isDark ? 'dark' : 'light');
});

// Tab switching
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentTab = btn.dataset.tab;
    render();
  });
});

// Reset current tab
resetAllBtn.addEventListener('click', () => {
  if (currentTab === 'tasbih') {
    savedState.freeTasbih = 0;
  } else {
    ADHKAR_DATA[currentTab].forEach((item) => {
      savedState.counts[item.id] = 0;
    });
  }
  saveState();
  vibrate(40);
  render();
});

function render() {
  contentArea.innerHTML = '';

  if (currentTab === 'tasbih') {
    progressWrap.style.display = 'none';
    const count = savedState.freeTasbih || 0;
    const cycle = count % 33;
    contentArea.innerHTML = `
      <div class="dhikr-card free-tasbih">
        <div class="badge">Cycle: ${cycle} / 33</div>
        <button id="bigTapBtn" class="big-circle">
          ${count}
          <span>TAP TO COUNT</span>
        </button>
        <p class="translation">Tap the circle anywhere to count your dhikr with gentle haptic feedback.</p>
      </div>
    `;
    document.getElementById('bigTapBtn').addEventListener('click', () => {
      savedState.freeTasbih = (savedState.freeTasbih || 0) + 1;
      saveState();
      vibrate(savedState.freeTasbih % 33 === 0 ? 80 : 25);
      render();
    });
    return;
  }

  progressWrap.style.display = 'block';
  const items = ADHKAR_DATA[currentTab];
  let completedItems = 0;

  items.forEach((item) => {
    const current = savedState.counts[item.id] || 0;
    const isDone = current >= item.target;
    if (isDone) completedItems += 1;

    const card = document.createElement('div');
    card.className = `dhikr-card ${isDone ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="card-top">
        <span class="badge">${item.title} • ${item.target}x</span>
        <button class="reset-single" title="Reset count">↺</button>
      </div>
      <div class="arabic" dir="rtl">${item.arabic}</div>
      <div class="translit">${item.translit}</div>
      <div class="translation">${item.translation}</div>
      <button class="tap-area">
        ${isDone ? `✔️ Completed (${current}/${item.target})` : `Tap to Count: ${current} / ${item.target}`}
      </button>
    `;

    card.querySelector('.tap-area').addEventListener('click', () => {
      if (current < item.target) {
        savedState.counts[item.id] = current + 1;
        saveState();
        vibrate(savedState.counts[item.id] === item.target ? 75 : 25);
        render();
      }
    });

    card.querySelector('.reset-single').addEventListener('click', (e) => {
      e.stopPropagation();
      savedState.counts[item.id] = 0;
      saveState();
      render();
    });

    contentArea.appendChild(card);
  });

  const pct = Math.round((completedItems / items.length) * 100);
  progressFill.style.width = `${pct}%`;
}

render();
