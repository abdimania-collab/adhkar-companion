const SHARED = {
  ayatKursi: {
    target: 1,
    title: 'Ayat al-Kursi (2:255)',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    translit: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm, lahu mā fis-samāwāti wa mā fil-arḍ, man dhalladhī yashfaʿu ʿindahu illā bi-idhnih, yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bishayʾin min ʿilmihi illā bimā shāʾ, wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhu ḥifẓuhumā, wa Huwal-ʿAliyyul-ʿAẓīm.',
    translation: 'Allah! There is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursī extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.'
  },
  ikhlas: {
    target: 3,
    title: 'Surah Al-Ikhlāṣ (112)',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    translit: 'Qul Huwallāhu Aḥad. Allāhuṣ-Ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.',
    translation: 'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."'
  },
  falaq: {
    target: 3,
    title: 'Surah Al-Falaq (113)',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    translit: 'Qul aʿūdhu bi-Rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.',
    translation: 'Say, "I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies."'
  },
  nas: {
    target: 3,
    title: 'Surah An-Nās (114)',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    translit: 'Qul aʿūdhu bi-Rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.',
    translation: 'Say, "I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer—who whispers [evil] into the breasts of mankind—from among the jinn and mankind."'
  }
};

const ADHKAR_DATA = {
  morning: [
    { id: 'm1', ...SHARED.ayatKursi },
    { id: 'm2', ...SHARED.ikhlas },
    { id: 'm3', ...SHARED.falaq },
    { id: 'm4', ...SHARED.nas },
    {
      id: 'm5',
      target: 1,
      title: 'Morning Sovereignty & Praise',
      arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
      translit: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr. Rabbi asʾaluka khayra mā fī hādhal-yawmi wa khayra mā baʿdah, wa aʿūdhu bika min sharri mā fī hādhal-yawmi wa sharri mā baʿdah.',
      translation: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent. My Lord, I ask You for the good of this day and the good of what follows it, and I seek refuge in You from the evil of this day and the evil of what follows it.'
    },
    {
      id: 'm6',
      target: 3,
      title: 'Protection from All Harm',
      arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      translit: 'Bismillāhilladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi wa lā fis-samāʾi wa Huwas-Samīʿul-ʿAlīm.',
      translation: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.'
    },
    {
      id: 'm7',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
    }
  ],
  evening: [
    { id: 'e1', ...SHARED.ayatKursi },
    { id: 'e2', ...SHARED.ikhlas },
    { id: 'e3', ...SHARED.falaq },
    { id: 'e4', ...SHARED.nas },
    {
      id: 'e5',
      target: 1,
      title: 'Evening Sovereignty & Praise',
      arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا',
      translit: 'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr. Rabbi asʾaluka khayra mā fī hādhihil-laylati wa khayra mā baʿdahā, wa aʿūdhu bika min sharri mā fī hādhihil-laylati wa sharri mā baʿdahā.',
      translation: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent. My Lord, I ask You for the good of this night and the good of what follows it, and I seek refuge in You from the evil of this night and the evil of what follows it.'
    },
    {
      id: 'e6',
      target: 3,
      title: 'Seeking Refuge in Allah’s Words',
      arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      translit: 'Aʿūdhu bikalimātillāhit-tāmmāti min sharri mā khalaq.',
      translation: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.'
    },
    {
      id: 'e7',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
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
      translation: 'Glory be to Allah (far removed is He from any imperfection).'
    },
    {
      id: 's4',
      target: 33,
      title: 'Taḥmīd after Prayer',
      arabic: 'الْحَمْدُ لِلَّهِ',
      translit: 'Alḥamdulillāh.',
      translation: 'All praise and gratitude belong to Allah.'
    },
    {
      id: 's5',
      target: 34,
      title: 'Takbīr after Prayer',
      arabic: 'اللَّهُ أَكْبَرُ',
      translit: 'Allāhu Akbar.',
      translation: 'Allah is the Greatest.'
    },
    {
      id: 's6',
      target: 1,
      title: 'Completing the Hundred',
      arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      translit: 'Lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      translation: 'None has the right to be worshipped except Allah alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.'
    },
    { id: 's7', ...SHARED.ayatKursi }
  ],
  sleep: [
    { id: 'sl1', ...SHARED.ayatKursi },
    {
      id: 'sl2',
      target: 1,
      title: 'Last Two Verses of Al-Baqarah (2:285–286)',
const SHARED = {
  ayatKursi: {
    target: 1,
    title: 'Ayat al-Kursi (2:255)',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    translit: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm, lahu mā fis-samāwāti wa mā fil-arḍ, man dhalladhī yashfaʿu ʿindahu illā bi-idhnih, yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bishayʾin min ʿilmihi illā bimā shāʾ, wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhu ḥifẓuhumā, wa Huwal-ʿAliyyul-ʿAẓīm.',
    translation: 'Allah! There is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursī extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.'
  },
  ikhlas: {
    target: 3,
    title: 'Surah Al-Ikhlāṣ (112)',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    translit: 'Qul Huwallāhu Aḥad. Allāhuṣ-Ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.',
    translation: 'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."'
  },
  falaq: {
    target: 3,
    title: 'Surah Al-Falaq (113)',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    translit: 'Qul aʿūdhu bi-Rabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.',
    translation: 'Say, "I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies."'
  },
  nas: {
    target: 3,
    title: 'Surah An-Nās (114)',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    translit: 'Qul aʿūdhu bi-Rabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.',
    translation: 'Say, "I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer—who whispers [evil] into the breasts of mankind—from among the jinn and mankind."'
  }
};

const ADHKAR_DATA = {
  morning: [
    { id: 'm1', ...SHARED.ayatKursi },
    { id: 'm2', ...SHARED.ikhlas },
    { id: 'm3', ...SHARED.falaq },
    { id: 'm4', ...SHARED.nas },
    {
      id: 'm5',
      target: 1,
      title: 'Morning Sovereignty & Praise',
      arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
      translit: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr. Rabbi asʾaluka khayra mā fī hādhal-yawmi wa khayra mā baʿdah, wa aʿūdhu bika min sharri mā fī hādhal-yawmi wa sharri mā baʿdah.',
      translation: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent. My Lord, I ask You for the good of this day and the good of what follows it, and I seek refuge in You from the evil of this day and the evil of what follows it.'
    },
    {
      id: 'm6',
      target: 3,
      title: 'Protection from All Harm',
      arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      translit: 'Bismillāhilladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi wa lā fis-samāʾi wa Huwas-Samīʿul-ʿAlīm.',
      translation: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.'
    },
    {
      id: 'm7',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
    }
  ],
  evening: [
    { id: 'e1', ...SHARED.ayatKursi },
    { id: 'e2', ...SHARED.ikhlas },
    { id: 'e3', ...SHARED.falaq },
    { id: 'e4', ...SHARED.nas },
    {
      id: 'e5',
      target: 1,
      title: 'Evening Sovereignty & Praise',
      arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا',
      translit: 'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr. Rabbi asʾaluka khayra mā fī hādhihil-laylati wa khayra mā baʿdahā, wa aʿūdhu bika min sharri mā fī hādhihil-laylati wa sharri mā baʿdahā.',
      translation: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent. My Lord, I ask You for the good of this night and the good of what follows it, and I seek refuge in You from the evil of this night and the evil of what follows it.'
    },
    {
      id: 'e6',
      target: 3,
      title: 'Seeking Refuge in Allah’s Words',
      arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      translit: 'Aʿūdhu bikalimātillāhit-tāmmāti min sharri mā khalaq.',
      translation: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.'
    },
    {
      id: 'e7',
      target: 100,
      title: 'Glorification & Praise',
      arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translit: 'SubḥānAllāhi wa biḥamdih.',
      translation: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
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
      translation: 'Glory be to Allah (far removed is He from any imperfection).'
    },
    {
      id: 's4',
      target: 33,
      title: 'Taḥmīd after Prayer',
      arabic: 'الْحَمْدُ لِلَّهِ',
      translit: 'Alḥamdulillāh.',
      translation: 'All praise and gratitude belong to Allah.'
    },
    {
      id: 's5',
      target: 34,
      title: 'Takbīr after Prayer',
      arabic: 'اللَّهُ أَكْبَرُ',
      translit: 'Allāhu Akbar.',
      translation: 'Allah is the Greatest.'
    },
    {
      id: 's6',
      target: 1,
      title: 'Completing the Hundred',
      arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      translit: 'Lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      translation: 'None has the right to be worshipped except Allah alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.'
    },
    { id: 's7', ...SHARED.ayatKursi }
  ],
  sleep: [
    { id: 'sl1', ...SHARED.ayatKursi },
    {
      id: 'sl2',
      target: 1,
      title: 'Last Two Verses of Al-Baqarah (2:285–286)',
