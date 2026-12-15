const KURSI = {
  target: 1,
  title: 'Ayat al-Kursi (2:255)',
  ar: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  tr: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā taʾkhudhuhu sinatun wa lā nawm, lahu mā fis-samāwāti wa mā fil-arḍ, man dhalladhī yashfaʿu ʿindahu illā biʾidhnih, yaʿlamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bishayʾin min ʿilmihi illā bimā shāʾ, wasiʿa kursiyyuhus-samāwāti wal-arḍ, wa lā yaʾūduhu ḥifẓuhumā, wa Huwal-ʿAliyyul-ʿAẓīm.',
  en: 'Allah! There is no deity worthy of worship except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.'
};

const Q1 = {
  target: 3,
  title: 'Surah Al-Ikhlāṣ (112)',
  ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
  tr: 'Qul Huwallāhu Aḥad. Allāhuṣ-Ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.',
  en: 'Say, "He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent."'
};

const Q2 = {
  target: 3,
  title: 'Surah Al-Falaq (113)',
  ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
  tr: 'Qul aʿūdhu birabbil-falaq. Min sharri mā khalaq. Wa min sharri ghāsiqin idhā waqab. Wa min sharrin-naffāthāti fil-ʿuqad. Wa min sharri ḥāsidin idhā ḥasad.',
  en: 'Say, "I seek refuge in the Lord of daybreak from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies."'
};

const Q3 = {
  target: 3,
  title: 'Surah An-Nās (114)',
  ar: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
  tr: 'Qul aʿūdhu birabbin-nās. Malikin-nās. Ilāhin-nās. Min sharril-waswāsil-khannās. Alladhī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.',
  en: 'Say, "I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers [evil] into the breasts of mankind—from among the jinn and mankind."'
};

const DATA = {
  morning: new Array(
    Object.assign({ id: 'm1' }, KURSI),
    Object.assign({ id: 'm2' }, Q1),
    Object.assign({ id: 'm3' }, Q2),
    Object.assign({ id: 'm4' }, Q3),
    {
      id: 'm5',
      target: 1,
      title: 'Morning Remembrance',
      ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      tr: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      en: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent.'
    },
    {
      id: 'm6',
      target: 3,
      title: 'Protection from All Harm',
      ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      tr: 'Bismillāhilladhī lā yaḍurru maʿasmihi shayʾun fil-arḍi wa lā fis-samāʾi wa Huwas-Samīʿul-ʿAlīm.',
      en: 'In the Name of Allah with Whose Name nothing is harmed on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.'
    },
    {
      id: 'm7',
      target: 100,
      title: 'Glorification & Praise',
      ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      tr: 'SubḥānAllāhi wa biḥamdih.',
      en: 'Glory and praise be to Allah. (Whoever recites this 100 times in the morning and evening will have their sins forgiven even if they were like the foam of the sea.)'
    }
  ),
  evening: new Array(
    Object.assign({ id: 'e1' }, KURSI),
    Object.assign({ id: 'e2' }, Q1),
    Object.assign({ id: 'e3' }, Q2),
    Object.assign({ id: 'e4' }, Q3),
    {
      id: 'e5',
      target: 1,
      title: 'Evening Remembrance',
      ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      tr: 'Amsaynā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illAllāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa Huwa ʿalā kulli shayʾin Qadīr.',
      en: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent.'
    },
    {
      id: 'e6',
      target: 3,
      title: 'Seeking Refuge',
      ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      tr: 'Aʿūdhu bikalimātillāhit-tāmmāti min sharri mā khalaq.',
      en: 'I seek refuge in the perfect words of Allah from the evil of that which He has created.'
    },
    {
      id: 'e7',
      target: 100,
      title: 'Glorification & Praise',
      ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      tr: 'SubḥānAllāhi wa biḥamdih.',
      en: 'Glory and praise be to Allah.'
    }
  ),
  salah: new Array(
    { id: 's1', target: 3, title: 'Seeking Forgiveness', ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullāh.', en: 'I seek the forgiveness of Allah.' },
    { id: 's2', target: 1, title: 'Peace & Blessing', ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', tr: 'Allāhumma Antas-Salām wa minkas-salām, tabārakta yā Dhal-Jalāli wal-Ikrām.', en: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.' },
    { id: 's3', target: 33, title: 'Tasbīḥ', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubḥānAllāh.', en: 'Glory be to Allah.' },
    { id: 's4', target: 33, title: 'Taḥmīd', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alḥamdulillāh.', en: 'All praise is for Allah.' },
    { id: 's5', target: 34, title: 'Takbīr', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allāhu Akbar.', en: 'Allah is the Greatest.' },
    Object.assign({ id: 's6' }, KURSI)
  ),
  sleep: new Array(
    Object.assign({ id: 'sl1' }, KURSI),
    {
      id: 'sl2',
      target: 1,
      title: 'Al-Baqarah (2:285–286)',
      ar: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
      tr: 'Āmanar-Rasūlu bimā unzila ilayhi mir-Rabbihī wal-muʾminūn, kullun āmana billāhi wa malāʾikatihī wa kutubihī wa rusulih, lā nufarriqu bayna aḥadim-mir-rusulih, wa qālū samiʿnā wa aṭaʿnā ghufrānaka Rabbanā wa ilaykal-maṣīr. Lā yukallifullāhu nafsan illā wusʿahā, lahā mā kasabat wa ʿalayhā maktasabat, Rabbanā lā tuʾākhidhnā in nasīnā aw akhṭaʾnā, Rabbanā wa lā taḥmil ʿalaynā iṣran kamā ḥamaltahū ʿalalladhīna min qablinā, Rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih, waʿfu ʿannā waghfir lanā warḥamnā, Anta Mawlānā fanṣurnā ʿalal-qawmil-kāfirīn.',
      en: 'The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers, [saying], "We make no distinction between any of His messengers." And they say, "We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is the [final] destination." Allah does not charge a soul except [with that within] its capacity. It will have [the consequence of] what [good] it has gained, and it will bear [the consequence of] what [evil] it has earned. "Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people."'
    },
    { id: 'sl3', target: 1, title: 'Before Sleeping', ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', tr: 'BismikAllāhumma amūtu wa aḥyā.', en: 'In Your Name, O Allah, I die and I live.' },
    { id: 'sl4', target: 33, title: 'Bedtime Tasbīḥ', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubḥānAllāh.', en: 'Glory be to Allah (33 times).' },
    { id: 'sl5', target: 33, title: 'Bedtime Taḥmīd', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alḥamdulillāh.', en: 'All praise is for Allah (33 times).' },
