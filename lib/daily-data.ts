// ================================================================
// DONNÉES QUOTIDIENNES — Verset, Zikr, Asma Allah
// ================================================================

export interface QuranVerse {
  surah: string;
  surahAr: string;
  arabic: string;
  french: string;
  reference: string;
}

export interface Dhikr {
  arabic: string;
  transliteration: string;
  french: string;
  repetition: string;
  virtue: string;
}

export interface AsmaAllah {
  number: number;
  arabic: string;
  transliteration: string;
  french: string;
}

// ── VERSETS DU CORAN (30 — rotation par jour du mois) ────────────

export const QURAN_VERSES: QuranVerse[] = [
  {
    surah: 'Al-Fatiha',
    surahAr: 'الفاتحة',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    french: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur de l\'univers.',
    reference: '1:1–2',
  },
  {
    surah: 'Al-Baqara',
    surahAr: 'البقرة',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    french: 'Allah ! Point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent.',
    reference: '2:255',
  },
  {
    surah: 'Al-Baqara',
    surahAr: 'البقرة',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
    french: 'Allah n\'impose à personne une charge supérieure à sa capacité. Chacun a ce qu\'il a acquis, et supporte ce qu\'il a mérité.',
    reference: '2:286',
  },
  {
    surah: 'Al-Imran',
    surahAr: 'آل عمران',
    arabic: 'شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ',
    french: 'Allah atteste qu\'il n\'y a point de divinité en dehors de Lui — ainsi que les anges et les détenteurs du savoir — et qu\'Il gère l\'univers avec équité.',
    reference: '3:18',
  },
  {
    surah: 'Al-Imran',
    surahAr: 'آل عمران',
    arabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ',
    french: 'Toute âme goûtera à la mort. Et vous ne recevrez votre plein salaire qu\'au Jour de la Résurrection.',
    reference: '3:185',
  },
  {
    surah: 'An-Nisa',
    surahAr: 'النساء',
    arabic: 'وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا',
    french: 'Adorez Allah et ne Lui associez rien. Et agissez avec bonté envers père et mère, les proches, les orphelins, les pauvres.',
    reference: '4:36',
  },
  {
    surah: 'Al-An\'am',
    surahAr: 'الأنعام',
    arabic: 'كَتَبَ رَبُّكُمْ عَلَىٰ نَفْسِهِ الرَّحْمَةَ',
    french: 'Votre Seigneur S\'est prescrit à Lui-même la miséricorde.',
    reference: '6:54',
  },
  {
    surah: 'Al-A\'raf',
    surahAr: 'الأعراف',
    arabic: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا',
    french: 'Allah possède les plus beaux noms. Invoquez-Le donc par ces noms.',
    reference: '7:180',
  },
  {
    surah: 'At-Tawba',
    surahAr: 'التوبة',
    arabic: 'قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ',
    french: 'Dis : "Rien ne nous atteindra en dehors de ce qu\'Allah a décrété pour nous. Il est notre Maître." Et c\'est en Allah que les croyants doivent mettre leur confiance.',
    reference: '9:51',
  },
  {
    surah: 'Ibrahim',
    surahAr: 'إبراهيم',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
    french: 'Si vous êtes reconnaissants, certes J\'augmenterai Mes bienfaits pour vous. Mais si vous êtes ingrats, Mon châtiment est vraiment sévère.',
    reference: '14:7',
  },
  {
    surah: 'An-Nahl',
    surahAr: 'النحل',
    arabic: 'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً',
    french: 'Quiconque, homme ou femme, fait une bonne œuvre tout en étant croyant, Nous lui ferons vivre une belle vie.',
    reference: '16:97',
  },
  {
    surah: 'Al-Isra',
    surahAr: 'الإسراء',
    arabic: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
    french: 'Ton Seigneur a décrété que vous n\'adoriez que Lui, et que vous soyez bienfaisants envers vos père et mère.',
    reference: '17:23',
  },
  {
    surah: 'Al-Kahf',
    surahAr: 'الكهف',
    arabic: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    french: 'Seigneur notre ! Accorde-nous de Ta part une miséricorde et prépare-nous à l\'orientation bonne dans notre affaire.',
    reference: '18:10',
  },
  {
    surah: 'Ta-Ha',
    surahAr: 'طه',
    arabic: 'إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي',
    french: 'C\'est Moi Allah, pas de divinité à part Moi. Adore-Moi donc et accomplis la prière pour Mon souvenir.',
    reference: '20:14',
  },
  {
    surah: 'Al-Anbiya',
    surahAr: 'الأنبياء',
    arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    french: 'Il n\'y a de dieu que Toi ! Gloire à Toi ! J\'ai vraiment été du nombre des injustes.',
    reference: '21:87',
  },
  {
    surah: 'Al-Mu\'minun',
    surahAr: 'المؤمنون',
    arabic: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ',
    french: 'Certes, ont réussi les croyants qui accomplissent leur prière avec humilité.',
    reference: '23:1–2',
  },
  {
    surah: 'An-Nur',
    surahAr: 'النور',
    arabic: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
    french: 'Allah est la lumière des cieux et de la terre.',
    reference: '24:35',
  },
  {
    surah: 'Al-Furqan',
    surahAr: 'الفرقان',
    arabic: 'وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا',
    french: 'Les serviteurs du Tout Miséricordieux sont ceux qui marchent humblement sur la terre et qui, lorsque les ignorants les interpellent, disent : "Paix".',
    reference: '25:63',
  },
  {
    surah: 'Al-Qasas',
    surahAr: 'القصص',
    arabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا',
    french: 'Recherche, dans ce qu\'Allah t\'a donné, la demeure dernière. Et n\'oublie pas ta part en cette vie.',
    reference: '28:77',
  },
  {
    surah: 'Ar-Rum',
    surahAr: 'الروم',
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا',
    french: 'Et parmi Ses signes, Il a créé pour vous, de vous-mêmes, des épouses afin que vous trouviez tranquillité auprès d\'elles.',
    reference: '30:21',
  },
  {
    surah: 'Luqman',
    surahAr: 'لقمان',
    arabic: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ',
    french: 'Ô mon fils ! Accomplis la prière, ordonne le convenable, interdis le blâmable et endure avec patience ce qui t\'arrive.',
    reference: '31:17',
  },
  {
    surah: 'Ya-Sin',
    surahAr: 'يس',
    arabic: 'إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ',
    french: 'Son commandement, quand Il veut une chose, est de dire : "Sois !" Et elle est aussitôt.',
    reference: '36:82',
  },
  {
    surah: 'Al-Zumar',
    surahAr: 'الزمر',
    arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
    french: 'Dis : "Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d\'Allah."',
    reference: '39:53',
  },
  {
    surah: 'Ghafir',
    surahAr: 'غافر',
    arabic: 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ',
    french: 'Et votre Seigneur a dit : "Invoquez-Moi, Je vous répondrai."',
    reference: '40:60',
  },
  {
    surah: 'Al-Hujurat',
    surahAr: 'الحجرات',
    arabic: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
    french: 'Ô hommes ! Nous vous avons créés d\'un mâle et d\'une femelle, et Nous avons fait de vous des nations et des tribus pour que vous vous connaissiez mutuellement.',
    reference: '49:13',
  },
  {
    surah: 'Al-Hadid',
    surahAr: 'الحديد',
    arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ',
    french: 'Il est avec vous où que vous soyez. Et Allah est Clairvoyant de ce que vous faites.',
    reference: '57:4',
  },
  {
    surah: 'Al-Hashr',
    surahAr: 'الحشر',
    arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ',
    french: 'C\'est Lui Allah, en dehors de qui il n\'y a pas de divinité : le Connaisseur de l\'invisible et du visible. Il est le Tout Miséricordieux, le Très Miséricordieux.',
    reference: '59:22',
  },
  {
    surah: 'Al-Insan',
    surahAr: 'الإنسان',
    arabic: 'وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا',
    french: 'Ils donnent la nourriture, par amour pour Lui, au pauvre, à l\'orphelin et au prisonnier.',
    reference: '76:8',
  },
  {
    surah: 'Al-A\'la',
    surahAr: 'الأعلى',
    arabic: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ ۝ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ',
    french: 'A réussi celui qui se purifie, et qui évoque le nom de son Seigneur et prie.',
    reference: '87:14–15',
  },
  {
    surah: 'Al-Ikhlas',
    surahAr: 'الإخلاص',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    french: 'Dis : "Lui, Allah est Unique. Allah, le Seul à être imploré pour ce que nous désirons. Il n\'a point engendré, et n\'a pas été engendré. Et nul n\'est égal à Lui."',
    reference: '112:1–4',
  },
];

// ── ADHKAR QUOTIDIENS (7 — rotation par jour de la semaine) ──────

export const DHIKR_LIST: Dhikr[] = [
  {
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'Subhāna Llāh',
    french: 'Gloire à Allah',
    repetition: '33×',
    virtue: 'Le Prophète ﷺ a dit : "Deux paroles légères sur la langue, lourdes sur la balance, chères au Miséricordieux : SubhanAllahi wa bihamdihi, SubhanAllahil-Azim."',
  },
  {
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Al-ḥamdu li-Llāh',
    french: 'Louange à Allah',
    repetition: '33×',
    virtue: 'Le Prophète ﷺ a dit : "La prière remplit la moitié [de la balance], et l\'Alhamdulillah la remplit entièrement."',
  },
  {
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allāhu Akbar',
    french: 'Allah est le Plus Grand',
    repetition: '34×',
    virtue: 'Fatima ؓ faisait ce tasbih chaque soir pour puiser la force dans la mémoire d\'Allah.',
  },
  {
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ ۝ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Lā ilāha illa Llāhu waḥdahu lā sharīka lah, lahu\'l-mulku wa lahu\'l-ḥamdu wa huwa \'alā kulli shay\'in qadīr',
    french: 'Il n\'y a de dieu qu\'Allah, Seul, sans associé. À Lui la souveraineté, à Lui la louange. Et Il est Omnipotent.',
    repetition: '100×',
    virtue: 'Équivaut à l\'affranchissement de dix esclaves, cent bonnes actions sont inscrites, cent mauvaises effacées. (Bukhari)',
  },
  {
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subḥāna Llāhi wa biḥamdih',
    french: 'Gloire à Allah et louange à Lui',
    repetition: '100×',
    virtue: 'Le Prophète ﷺ a dit : "Quiconque dit cela cent fois par jour, ses péchés seront remis, même s\'ils sont aussi nombreux que l\'écume de la mer." (Bukhari)',
  },
  {
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfiru Llāh',
    french: 'Je demande pardon à Allah',
    repetition: '100×',
    virtue: 'Le Prophète ﷺ demandait pardon plus de 70 fois par jour. Le repentir sincère efface les péchés et ouvre les portes de la miséricorde.',
  },
  {
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Lā ḥawla wa lā quwwata illā bi-Llāh',
    french: 'Il n\'y a de force ni de puissance qu\'en Allah',
    repetition: 'Fréquemment',
    virtue: 'Le Prophète ﷺ a dit : "C\'est un trésor parmi les trésors du Paradis." (Bukhari & Muslim)',
  },
];

// ── LES 99 NOMS D'ALLAH (rotation par jour de l'année) ───────────

export const ASMA_ALLAH: AsmaAllah[] = [
  { number: 1,  arabic: 'الله',       transliteration: 'Allah',       french: 'Allah — Le Nom suprême' },
  { number: 2,  arabic: 'الرَّحْمَٰنُ',  transliteration: 'Ar-Rahmān',   french: 'Le Tout Miséricordieux' },
  { number: 3,  arabic: 'الرَّحِيمُ',   transliteration: 'Ar-Rahīm',    french: 'Le Très Miséricordieux' },
  { number: 4,  arabic: 'الْمَلِكُ',    transliteration: 'Al-Malik',    french: 'Le Roi, le Souverain' },
  { number: 5,  arabic: 'الْقُدُّوسُ',  transliteration: 'Al-Quddūs',   french: 'Le Saint, le Pur' },
  { number: 6,  arabic: 'السَّلَامُ',   transliteration: 'As-Salām',    french: 'La Paix, Source de Paix' },
  { number: 7,  arabic: 'الْمُؤْمِنُ',  transliteration: 'Al-Mu\'min',   french: 'Le Garant de la foi' },
  { number: 8,  arabic: 'الْمُهَيْمِنُ', transliteration: 'Al-Muhaymin', french: 'Le Gardien suprême' },
  { number: 9,  arabic: 'الْعَزِيزُ',   transliteration: 'Al-\'Azīz',   french: 'Le Puissant, l\'Inaccessible' },
  { number: 10, arabic: 'الْجَبَّارُ',  transliteration: 'Al-Jabbār',   french: 'Le Tout-Puissant, le Contraignant' },
  { number: 11, arabic: 'الْمُتَكَبِّرُ', transliteration: 'Al-Mutakabbir', french: 'Le Supérieur, le Majestueux' },
  { number: 12, arabic: 'الْخَالِقُ',   transliteration: 'Al-Khāliq',   french: 'Le Créateur' },
  { number: 13, arabic: 'الْبَارِئُ',   transliteration: 'Al-Bāri\'',   french: 'Le Producteur, l\'Évoluateur' },
  { number: 14, arabic: 'الْمُصَوِّرُ', transliteration: 'Al-Muṣawwir', french: 'Le Façonneur des formes' },
  { number: 15, arabic: 'الْغَفَّارُ',  transliteration: 'Al-Ghaffār',  french: 'Le Grand Pardonneur' },
  { number: 16, arabic: 'الْقَهَّارُ',  transliteration: 'Al-Qahhār',   french: 'Le Dominateur absolu' },
  { number: 17, arabic: 'الْوَهَّابُ',  transliteration: 'Al-Wahhāb',   french: 'Le Grand Donateur' },
  { number: 18, arabic: 'الرَّزَّاقُ',  transliteration: 'Ar-Razzāq',   french: 'Le Pourvoyeur, le Nourricier' },
  { number: 19, arabic: 'الْفَتَّاحُ',  transliteration: 'Al-Fattāḥ',   french: 'Le Juge, l\'Ouvreur des portes' },
  { number: 20, arabic: 'الْعَلِيمُ',   transliteration: 'Al-\'Alīm',   french: 'L\'Omniscient' },
  { number: 21, arabic: 'الْقَابِضُ',   transliteration: 'Al-Qābiḍ',    french: 'Le Restricteur' },
  { number: 22, arabic: 'الْبَاسِطُ',   transliteration: 'Al-Bāsiṭ',    french: 'L\'Expansif, le Généreux' },
  { number: 23, arabic: 'الْخَافِضُ',   transliteration: 'Al-Khāfiḍ',   french: 'Celui qui abaisse' },
  { number: 24, arabic: 'الرَّافِعُ',   transliteration: 'Ar-Rāfi\'',   french: 'Celui qui élève' },
  { number: 25, arabic: 'الْمُعِزُّ',   transliteration: 'Al-Mu\'izz',   french: 'Celui qui honore' },
  { number: 26, arabic: 'الْمُذِلُّ',   transliteration: 'Al-Mudhil',   french: 'Celui qui humilie l\'injuste' },
  { number: 27, arabic: 'السَّمِيعُ',   transliteration: 'As-Samī\'',   french: 'L\'Audient, Celui qui entend tout' },
  { number: 28, arabic: 'الْبَصِيرُ',   transliteration: 'Al-Baṣīr',    french: 'Le Clairvoyant, Celui qui voit tout' },
  { number: 29, arabic: 'الْحَكَمُ',    transliteration: 'Al-Ḥakam',    french: 'Le Juge suprême, l\'Arbitre' },
  { number: 30, arabic: 'الْعَدْلُ',    transliteration: 'Al-\'Adl',    french: 'Le Juste, l\'Équitable' },
  { number: 31, arabic: 'اللَّطِيفُ',   transliteration: 'Al-Laṭīf',    french: 'Le Subtil, le Bienveillant' },
  { number: 32, arabic: 'الْخَبِيرُ',   transliteration: 'Al-Khabīr',   french: 'L\'Informé, le Bien Connaisseur' },
  { number: 33, arabic: 'الْحَلِيمُ',   transliteration: 'Al-Ḥalīm',    french: 'Le Clément, le Doux' },
  { number: 34, arabic: 'الْعَظِيمُ',   transliteration: 'Al-\'Aẓīm',   french: 'Le Très Grand, le Magnifique' },
  { number: 35, arabic: 'الْغَفُورُ',   transliteration: 'Al-Ghafūr',   french: 'Le Très Pardonneur' },
  { number: 36, arabic: 'الشَّكُورُ',   transliteration: 'Ash-Shakūr',  french: 'L\'Appréciatif, le Reconnaissant' },
  { number: 37, arabic: 'الْعَلِيُّ',   transliteration: 'Al-\'Alī',    french: 'Le Très Haut, l\'Élevé' },
  { number: 38, arabic: 'الْكَبِيرُ',   transliteration: 'Al-Kabīr',    french: 'Le Grand, le Très Grand' },
  { number: 39, arabic: 'الْحَفِيظُ',   transliteration: 'Al-Ḥafīẓ',   french: 'Le Gardien, le Préservateur' },
  { number: 40, arabic: 'الْمُقِيتُ',   transliteration: 'Al-Muqīt',    french: 'Le Mainteneur, le Nourricier' },
  { number: 41, arabic: 'الْحَسِيبُ',   transliteration: 'Al-Ḥasīb',   french: 'Le Comptable, Suffisant' },
  { number: 42, arabic: 'الْجَلِيلُ',   transliteration: 'Al-Jalīl',    french: 'Le Majestueux, le Sublime' },
  { number: 43, arabic: 'الْكَرِيمُ',   transliteration: 'Al-Karīm',    french: 'Le Généreux, le Noble' },
  { number: 44, arabic: 'الرَّقِيبُ',   transliteration: 'Ar-Raqīb',    french: 'Le Surveillant attentif' },
  { number: 45, arabic: 'الْمُجِيبُ',   transliteration: 'Al-Mujīb',    french: 'Celui qui répond aux invocations' },
  { number: 46, arabic: 'الْوَاسِعُ',   transliteration: 'Al-Wāsi\'',   french: 'L\'Immense, le Vaste' },
  { number: 47, arabic: 'الْحَكِيمُ',   transliteration: 'Al-Ḥakīm',   french: 'Le Sage, le Très Sage' },
  { number: 48, arabic: 'الْوَدُودُ',   transliteration: 'Al-Wadūd',    french: 'L\'Aimant, le Plein d\'Amour' },
  { number: 49, arabic: 'الْمَجِيدُ',   transliteration: 'Al-Majīd',    french: 'Le Glorieux, le Magnifique' },
  { number: 50, arabic: 'الْبَاعِثُ',   transliteration: 'Al-Bā\'ith',  french: 'Celui qui ressuscite' },
  { number: 51, arabic: 'الشَّهِيدُ',   transliteration: 'Ash-Shahīd',  french: 'Le Témoin omniscient' },
  { number: 52, arabic: 'الْحَقُّ',     transliteration: 'Al-Ḥaqq',    french: 'La Vérité absolue' },
  { number: 53, arabic: 'الْوَكِيلُ',   transliteration: 'Al-Wakīl',    french: 'Le Garant, le Représentant' },
  { number: 54, arabic: 'الْقَوِيُّ',   transliteration: 'Al-Qawī',     french: 'Le Fort, le Tout-Puissant' },
  { number: 55, arabic: 'الْمَتِينُ',   transliteration: 'Al-Matīn',    french: 'Le Ferme, l\'Inébranlable' },
  { number: 56, arabic: 'الْوَلِيُّ',   transliteration: 'Al-Walī',     french: 'L\'Ami, le Proche Protecteur' },
  { number: 57, arabic: 'الْحَمِيدُ',   transliteration: 'Al-Ḥamīd',   french: 'Le Digne de louange' },
  { number: 58, arabic: 'الْمُحْصِي',   transliteration: 'Al-Muḥṣī',   french: 'Celui qui dénombre tout' },
  { number: 59, arabic: 'الْمُبْدِئُ',  transliteration: 'Al-Mubdi\'',  french: 'L\'Initiateur, le Créateur originel' },
  { number: 60, arabic: 'الْمُعِيدُ',   transliteration: 'Al-Mu\'īd',   french: 'Le Restaurateur, Celui qui recrée' },
  { number: 61, arabic: 'الْمُحْيِي',   transliteration: 'Al-Muḥyī',   french: 'Celui qui donne la vie' },
  { number: 62, arabic: 'الْمُمِيتُ',   transliteration: 'Al-Mumīt',    french: 'Celui qui donne la mort' },
  { number: 63, arabic: 'الْحَيُّ',     transliteration: 'Al-Ḥayy',    french: 'Le Vivant, Éternellement vivant' },
  { number: 64, arabic: 'الْقَيُّومُ',  transliteration: 'Al-Qayyūm',   french: 'Le Subsistant par Lui-même' },
  { number: 65, arabic: 'الْوَاجِدُ',   transliteration: 'Al-Wājid',    french: 'Le Riche, Celui qui trouve tout' },
  { number: 66, arabic: 'الْمَاجِدُ',   transliteration: 'Al-Mājid',    french: 'Le Noble, le Glorieux' },
  { number: 67, arabic: 'الْوَاحِدُ',   transliteration: 'Al-Wāḥid',   french: 'L\'Unique' },
  { number: 68, arabic: 'الْأَحَدُ',    transliteration: 'Al-Aḥad',    french: 'L\'Un, l\'Indivisible' },
  { number: 69, arabic: 'الصَّمَدُ',    transliteration: 'Aṣ-Ṣamad',   french: 'L\'Éternel, le Seul implord' },
  { number: 70, arabic: 'الْقَادِرُ',   transliteration: 'Al-Qādir',    french: 'Le Capable, l\'Omnipotent' },
  { number: 71, arabic: 'الْمُقْتَدِرُ', transliteration: 'Al-Muqtadir', french: 'Le Tout-Puissant, le Prédominant' },
  { number: 72, arabic: 'الْمُقَدِّمُ', transliteration: 'Al-Muqaddim', french: 'Celui qui met en avant' },
  { number: 73, arabic: 'الْمُؤَخِّرُ', transliteration: 'Al-Mu\'akhkhir', french: 'Celui qui remet en arrière' },
  { number: 74, arabic: 'الْأَوَّلُ',   transliteration: 'Al-Awwal',    french: 'Le Premier, sans commencement' },
  { number: 75, arabic: 'الْآخِرُ',     transliteration: 'Al-Ākhir',   french: 'Le Dernier, sans fin' },
  { number: 76, arabic: 'الظَّاهِرُ',   transliteration: 'Aẓ-Ẓāhir',   french: 'L\'Apparent, l\'Évident' },
  { number: 77, arabic: 'الْبَاطِنُ',   transliteration: 'Al-Bāṭin',   french: 'Le Caché, l\'Intérieur' },
  { number: 78, arabic: 'الْوَالِي',    transliteration: 'Al-Wālī',    french: 'Le Gouverneur, le Maître' },
  { number: 79, arabic: 'الْمُتَعَالِي', transliteration: 'Al-Muta\'ālī', french: 'L\'Exalté, le Très-Haut' },
  { number: 80, arabic: 'الْبَرُّ',     transliteration: 'Al-Barr',    french: 'La Source de bonté absolue' },
  { number: 81, arabic: 'التَّوَّابُ',  transliteration: 'At-Tawwāb',  french: 'Celui qui accepte le repentir' },
  { number: 82, arabic: 'الْمُنْتَقِمُ', transliteration: 'Al-Muntaqim', french: 'Celui qui venge les injustices' },
  { number: 83, arabic: 'الْعَفُوُّ',   transliteration: 'Al-\'Afuww',  french: 'Le Très Indulgent, le Pardonneur' },
  { number: 84, arabic: 'الرَّؤُوفُ',   transliteration: 'Ar-Ra\'ūf',   french: 'Le Très Compatissant' },
  { number: 85, arabic: 'مَالِكُ الْمُلْكِ', transliteration: 'Mālik al-Mulk', french: 'Propriétaire de toute souveraineté' },
  { number: 86, arabic: 'ذُو الْجَلَالِ وَالْإِكْرَامِ', transliteration: 'Dhū al-Jalāl wa-l-Ikrām', french: 'Seigneur de la Majesté et de la Générosité' },
  { number: 87, arabic: 'الْمُقْسِطُ',  transliteration: 'Al-Muqsiṭ',  french: 'L\'Équitable, le Juste' },
  { number: 88, arabic: 'الْجَامِعُ',   transliteration: 'Al-Jāmi\'',   french: 'Le Rassembleur' },
  { number: 89, arabic: 'الْغَنِيُّ',   transliteration: 'Al-Ghanī',   french: 'Le Riche, l\'Indépendant' },
  { number: 90, arabic: 'الْمُغْنِي',   transliteration: 'Al-Mughnī',  french: 'Celui qui enrichit' },
  { number: 91, arabic: 'الْمَانِعُ',   transliteration: 'Al-Māni\'',   french: 'Celui qui prévient, le Protecteur' },
  { number: 92, arabic: 'الضَّارُّ',    transliteration: 'Aḍ-Ḍārr',    french: 'Celui qui éprouve, le Créateur du mal apparent' },
  { number: 93, arabic: 'النَّافِعُ',   transliteration: 'An-Nāfi\'',   french: 'Celui qui bienfait, la Source du bien' },
  { number: 94, arabic: 'النُّورُ',     transliteration: 'An-Nūr',     french: 'La Lumière' },
  { number: 95, arabic: 'الْهَادِي',    transliteration: 'Al-Hādī',    french: 'Le Guide' },
  { number: 96, arabic: 'الْبَدِيعُ',   transliteration: 'Al-Badī\'',   french: 'Le Créateur incomparable' },
  { number: 97, arabic: 'الْبَاقِي',    transliteration: 'Al-Bāqī',    french: 'L\'Éternel, le Subsistant' },
  { number: 98, arabic: 'الْوَارِثُ',   transliteration: 'Al-Wārith',  french: 'L\'Héritier de toutes choses' },
  { number: 99, arabic: 'الرَّشِيدُ',   transliteration: 'Ar-Rashīd',  french: 'Le Guide vers le droit chemin' },
];

// ── HELPERS ───────────────────────────────────────────────────────

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  return Math.floor((date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDailyVerse(date?: Date): QuranVerse {
  const d = date ?? new Date();
  // rotate by day of month (1–31), zero-indexed
  return QURAN_VERSES[(d.getDate() - 1) % QURAN_VERSES.length];
}

export function getDailyDhikr(date?: Date): Dhikr {
  const d = date ?? new Date();
  return DHIKR_LIST[d.getDay()]; // 0 (dim) → 6 (sam)
}

export function getDailyAsma(date?: Date): AsmaAllah {
  const d = date ?? new Date();
  return ASMA_ALLAH[getDayOfYear(d) % ASMA_ALLAH.length];
}
