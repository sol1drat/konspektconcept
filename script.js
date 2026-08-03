/* ============================================================
   KONSPEKT — MODERN EDITORIAL LIBRARY (v3)
   i18n (KA/EN) · responsive routing · theme · drill-downs
   ============================================================ */

(function () {
  'use strict';

  /* ---------- i18n strings ---------- */
  const I18N = {
    ka: {
      'nav.konspekt': 'კონსპექტი',
      'nav.exam': 'გამოცდა',
      'nav.upload': 'ატვირთვა',
      'nav.profile': 'პროფილი',
      'user.name': 'ჯუმბერი ტ.',
      'ob.desc': '20 წუთში გაქვს გაკვეთილი? ან ხვალ არის გამოცდა? მოემზადე წუთებში კონსპექტის საშუალებით',
      'ob.school': 'სკოლა',
      'ob.school.placeholder': 'აირჩიე სკოლა',
      'ob.other': 'არ ვიცი',
      'ob.grade': 'კლასი',
      'ob.confirm.title': 'დაადასტურე',
      'ob.confirm': 'დადასტურება',
      'ob.cancel': 'გაუქმება',
      'continue': 'გააგრძელე',
      'continue.title': 'ფიზიკა · თავი IV · გაკვეთილი 2',
      'continue.progress': '60% წაკითხული',
      'subjects': 'საგნები',
      'subjects.meta': '8 საგანი · 240+ გაკვეთილი',
      'read.time': 'წაკითხვა: 4 წთ',
      'source.ai': 'წყარო: AI-გენერირებული',
      'source.ai.short': 'AI-გენერირებული',
      'source.textbook': 'სახელმძღვანელო',
      'source.student': 'სტუდენტის',
      'summary.formulas': 'მთავარი ფორმულები',
      'formula.period': 'პერიოდი',
      'formula.freq': 'სიხშირე',
      'formula.omega': 'კუთხური სიხშირე',
      'summary.thesis': 'ძირითადი თეზისები',
      'thesis.1': 'პერიოდი არ არის დამოკიდებული ამპლიტუდაზე',
      'thesis.2': 'პერიოდი არ არის დამოკიდებული მასაზე',
      'thesis.3': 'გალილეომ პირველმა შენიშნა',
      'summary.example': 'რეალური მაგალითი',
      'example.text': 'თუ ქანქარას თოკის სიგრძე 1 მეტრია, პერიოდი იქნება T ≈ 2π√(1/9.8) ≈ 2.01 წამი. ეს ნიშნავს, რომ ქანქარა წუთში დაახლოებით 30 რხევას ასრულებს — სწორედ ეს გამოიყენება ძველი კედლის საათებში.',
      'flashcards': 'ფლეშბარათები',
      'fc.question': 'კითხვა',
      'fc.q1': 'ქანქარას პერიოდი რაზეა დამოკიდებული?',
      'fc.answer': 'პასუხი',
      'fc.a1': 'მხოლოდ თოკის სიგრძეზე (L) და თავისუფალი ვარდნის აჩქარებაზე (g). არ არის დამოკიდებული ამპლიტუდაზე ან მასაზე.',
      'fc.flip': '↻ შეაბრუნე',
      'fc.back': '↻ უკან',
      'prev': '← წინა',
      'next': 'შემდეგი →',
      'visualizer': 'ვიზუალიზაცია',
      'cta.exam': 'ამ მასალიდან გამოცდის შექმნა',
      'cta.save': 'შენახვა პროფილში',
      'choose.subject': 'არჩიე საგანი',
      'exam.count': '312 გამოცდა არქივში',
      'how.title': 'როგორ მუშაობს?',
      'how.body': 'კონსპექტი იყენებს წიგნებსა და სტუდენტების მიერ ატვირთულ გამოცდებს, აერთიანებს მათ და AI-ის საშუალებით ქმნის ახალ კონსპექტს ან ტესტს.',
      'choose.period': 'არჩიე პერიოდი',
      'mode.ai': 'გენერაცია',
      'mode.ai.sub': 'ახალი, პერსონალური გამოცდა',
      'mode.community': 'ატვირთული',
      'mode.community.sub': 'სტუდენტების მიერ შექმნილი',
      'stat.samples': 'ნიმუში',
      'stat.duration': 'ხანგრძლივობა',
      'stat.score': 'მაქს. ქულა',
      'cost': 'ღირებულება',
      'generate': 'გამოცდის გენერაცია',
      'generating': 'მიმდინარეობს შედგენა…',
      'community.exams': 'სტუდენტების მიერ შექმნილი',
      'new': 'ახალი',
      'generated.exam': 'გენერირებული გამოცდა',
      'questions': 'ამოცანა',
      'duration': 'დრო',
      'score': 'ქულა',
      'q1': 'მათემატიკური ქანქარას პერიოდი 1 მ სიგრძის თოკისთვის რამდენია? (g = 9.8 m/s²)',
      'q2': 'ახსენი რეზონანსის მოვლენა და მოიყვანე მაგალითი ყოველდღიური ცხოვრებიდან.',
      'q3': 'გამოთვალე სიხშირე, თუ პერიოდია 0.5 წამი.',
      'q4': 'შეადარე ჰარმონიული და არაჰარმონიული რხევები. მოიყვანე მაგალითები.',
      'start.test': 'ტესტის დაწყება',
      'download.pdf': 'PDF-ის ჩამოტვირთვა',
      'upload.exam': 'გამოცდა',
      'upload.summary': 'კონსპექტი',
      'subject': 'საგანი',
      'subj.physics': 'ფიზიკა',
      'subj.math': 'მათემატიკა',
      'subj.history': 'ისტორია',
      'subj.biology': 'ბიოლოგია',
      'subj.chemistry': 'ქიმია',
      'subj.georgian': 'ქართული ლიტ-რა',
      'period': 'პერიოდი',
      'period.w2026': 'ზამთარი 2026',
      'period.s2026': 'გაზაფხული 2026',
      'period.f2025': 'შემოდგომა 2025',
      'date': 'თარიღი',
      'dz.title': 'ჩააგდე ფაილი ან დააჭირე არჩევას',
      'reward': 'შენი ჯილდო',
      'reward.upload': 'გამოცდის ატვირთვა',
      'reward.first': 'პირველი ატვირთვის ბონუსი',
      'reward.total': 'სულ მიიღება',
      'submit': 'გაგზავნა',
      'credits': 'კრედიტი',
      'use.credits': 'ქულების გამოყენება',
      'stat.tests': 'გაკეთებული ტესტი',
      'stat.uploads': 'ატვირთული',
      'recent.activity': 'ბოლო აქტივობა',
      'act.exam': 'გამოცდა დასრულდა',
      'act.upload': 'ფაილი ატვირთულია',
      'act.read': 'კონსპექტი წაკითხული',
      'settings': 'პარამეტრები',
      'setting.school': 'სკოლა და კლასი',
      'setting.theme': 'თემა',
      'setting.lang': 'ენა',
      'setting.logout': 'გასვლა',
      'theme.light': 'ღია',
      'theme.dark': 'მუქი',
      'lang.ka': 'ქართული',
      'lang.en': 'ინგლისური',
      'topbar.konspekt': 'კონსპექტი',
      'topbar.exam': 'გამოცდა',
      'topbar.upload': 'ატვირთვა',
      'topbar.profile': 'პროფილი',
      'subj.physics.meta': '6 თავი · 24 გაკვეთილი',
      'subj.math.meta': '8 თავი · 32 გაკვეთილი',
      'subj.history.meta': '5 თავი · 20 გაკვეთილი',
      'subj.biology.meta': '7 თავი · 28 გაკვეთილი',
      'subj.chemistry.meta': '6 თავი · 22 გაკვეთილი',
      'subj.georgian.meta': '9 თავი · 36 გაკვეთილი',
      'subj.english.meta': '8 თავი · 32 გაკვეთილი',
      'subj.geography.meta': '5 თავი · 18 გაკვეთილი',
      'meta.chapters': 'თავი',
      'meta.lessons': 'გაკვეთილი',
      'meta.samples': 'ნიმუში არქივში',
      'meta.recent': 'ახლახან დაემატა',
      'src.ai': 'AI',
      'src.book': 'სახელმძღვ.',
      'src.student': 'სტუდენტი',
    },
    en: {
      'nav.konspekt': 'Summaries',
      'nav.exam': 'Exams',
      'nav.upload': 'Upload',
      'nav.profile': 'Profile',
      'user.name': 'Jumberi T.',
      'ob.desc': 'Quick prep for exams',
      'ob.school': 'School',
      'ob.school.placeholder': '— Choose a school —',
      'ob.other': 'Other',
      'ob.grade': 'Grade',
      'ob.confirm.title': 'Confirm',
      'ob.confirm': 'Confirm',
      'ob.cancel': 'Cancel',
      'continue': 'Continue',
      'continue.title': 'Physics · Ch. IV · Lesson 2',
      'continue.progress': '60% read',
      'subjects': 'Subjects',
      'subjects.meta': '8 subjects · 240+ lessons',
      'read.time': 'Read: 4 min',
      'source.ai': 'Source: AI-generated',
      'source.ai.short': 'AI-generated',
      'source.textbook': 'Textbook',
      'source.student': 'Student',
      'summary.formulas': 'Key formulas',
      'formula.period': 'Period',
      'formula.freq': 'Frequency',
      'formula.omega': 'Angular frequency',
      'summary.thesis': 'Main theses',
      'thesis.1': 'Period is independent of amplitude',
      'thesis.2': 'Period is independent of mass',
      'thesis.3': 'Galileo first observed',
      'summary.example': 'Real example',
      'example.text': 'If the pendulum string is 1 meter, the period is T ≈ 2π√(1/9.8) ≈ 2.01 seconds. This means the pendulum makes about 30 oscillations per minute — exactly what\'s used in old wall clocks.',
      'flashcards': 'Flashcards',
      'fc.question': 'Question',
      'fc.q1': 'What does the pendulum\'s period depend on?',
      'fc.answer': 'Answer',
      'fc.a1': 'Only on string length (L) and gravitational acceleration (g). It is independent of amplitude or mass.',
      'fc.flip': '↻ Flip',
      'fc.back': '↻ Back',
      'prev': '← Prev',
      'next': 'Next →',
      'visualizer': 'Visualizer',
      'cta.exam': 'Create exam from this material',
      'cta.save': 'Save to profile',
      'choose.subject': 'Pick a subject',
      'exam.count': '312 exams in archive',
      'how.title': 'How it works',
      'how.body': 'Konspekt uses exams uploaded by other students, combines them, and uses AI to generate a new sample.',
      'choose.period': 'Pick a period',
      'mode.ai': 'AI generation',
      'mode.ai.sub': 'New, personalized exam',
      'mode.community': 'Community',
      'mode.community.sub': 'Created by students',
      'stat.samples': 'Samples',
      'stat.duration': 'Duration',
      'stat.score': 'Max score',
      'cost': 'Cost',
      'generate': 'Generate exam',
      'generating': 'Generating…',
      'community.exams': 'Created by students',
      'new': 'New',
      'generated.exam': 'Generated exam',
      'questions': 'Questions',
      'duration': 'Time',
      'score': 'Score',
      'q1': 'What is the period of a mathematical pendulum with a 1 m string? (g = 9.8 m/s²)',
      'q2': 'Explain the phenomenon of resonance and give an example from everyday life.',
      'q3': 'Calculate the frequency if the period is 0.5 seconds.',
      'q4': 'Compare harmonic and non-harmonic oscillations. Give examples.',
      'start.test': 'Start test',
      'download.pdf': 'Download PDF',
      'upload.exam': 'Exam',
      'upload.summary': 'Summary',
      'subject': 'Subject',
      'subj.physics': 'Physics',
      'subj.math': 'Mathematics',
      'subj.history': 'History',
      'subj.biology': 'Biology',
      'subj.chemistry': 'Chemistry',
      'subj.georgian': 'Georgian Lit',
      'period': 'Period',
      'period.w2026': 'Winter 2026',
      'period.s2026': 'Spring 2026',
      'period.f2025': 'Fall 2025',
      'date': 'Date',
      'dz.title': 'Drop a file or click to choose',
      'reward': 'Your reward',
      'reward.upload': 'Exam upload',
      'reward.first': 'First upload bonus',
      'reward.total': 'Total',
      'submit': 'Submit',
      'credits': 'credits',
      'use.credits': 'Use credits',
      'stat.tests': 'Tests done',
      'stat.uploads': 'Uploads',
      'recent.activity': 'Recent activity',
      'act.exam': 'Exam completed',
      'act.upload': 'File uploaded',
      'act.read': 'Summary read',
      'settings': 'Settings',
      'setting.school': 'School and grade',
      'setting.theme': 'Theme',
      'setting.lang': 'Language',
      'setting.logout': 'Log out',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'lang.ka': 'Georgian',
      'lang.en': 'English',
      'topbar.konspekt': 'Summaries',
      'topbar.exam': 'Exams',
      'topbar.upload': 'Upload',
      'topbar.profile': 'Profile',
      'subj.physics.meta': '6 chapters · 24 lessons',
      'subj.math.meta': '8 chapters · 32 lessons',
      'subj.history.meta': '5 chapters · 20 lessons',
      'subj.biology.meta': '7 chapters · 28 lessons',
      'subj.chemistry.meta': '6 chapters · 22 lessons',
      'subj.georgian.meta': '9 chapters · 36 lessons',
      'subj.english.meta': '8 chapters · 32 lessons',
      'subj.geography.meta': '5 chapters · 18 lessons',
      'meta.chapters': 'chapters',
      'meta.lessons': 'lessons',
      'meta.samples': 'samples in archive',
      'meta.recent': 'recently added',
      'src.ai': 'AI',
      'src.book': 'Textbook',
      'src.student': 'Student',
    }
  };

  /* ---------- Data ---------- */
  const SUBJECTS = [
    { id: 'physics',   ka: 'ფიზიკა',              en: 'Physics',        metaKey: 'subj.physics.meta' },
    { id: 'math',      ka: 'მათემატიკა',          en: 'Mathematics',    metaKey: 'subj.math.meta' },
    { id: 'history',   ka: 'ისტორია',             en: 'History',        metaKey: 'subj.history.meta' },
    { id: 'biology',   ka: 'ბიოლოგია',            en: 'Biology',        metaKey: 'subj.biology.meta' },
    { id: 'chemistry', ka: 'ქიმია',               en: 'Chemistry',      metaKey: 'subj.chemistry.meta' },
    { id: 'georgian',  ka: 'ქართული ლიტ-რა',     en: 'Georgian Lit',   metaKey: 'subj.georgian.meta' },
    { id: 'english',   ka: 'ინგლისური ენა',      en: 'English',        metaKey: 'subj.english.meta' },
    { id: 'geography', ka: 'გეოგრაფია',           en: 'Geography',      metaKey: 'subj.geography.meta' },
  ];

  const CHAPTERS = {
    physics: [
      { id: 1, ka: 'კინემატიკა',             en: 'Kinematics',             lessons: 4, progress: '100%' },
      { id: 2, ka: 'დინამიკა',               en: 'Dynamics',               lessons: 5, progress: '100%' },
      { id: 3, ka: 'მომენტი და ენერგია',     en: 'Momentum and Energy',    lessons: 4, progress: '75%' },
      { id: 4, ka: 'მექანიკური რხევები',     en: 'Mechanical Oscillations', lessons: 4, progress: '60%' },
      { id: 5, ka: 'ტალღები',                en: 'Waves',                  lessons: 3, progress: '0%' },
      { id: 6, ka: 'თერმოდინამიკა',          en: 'Thermodynamics',         lessons: 4, progress: '0%' },
    ],
    math: [
      { id: 1, ka: 'ფუნქციები',              en: 'Functions',              lessons: 5, progress: '100%' },
      { id: 2, ka: 'ლიმიტი და უწყვეტობა',    en: 'Limits and Continuity',  lessons: 4, progress: '80%' },
      { id: 3, ka: 'წარმოებული',             en: 'Derivatives',            lessons: 5, progress: '40%' },
      { id: 4, ka: 'ინტეგრალი',              en: 'Integrals',              lessons: 6, progress: '20%' },
    ],
    history: [
      { id: 1, ka: 'ძვედი აღმოსავლეთი',      en: 'Ancient East',           lessons: 4, progress: '100%' },
      { id: 2, ka: 'ანტიკური საბერძნეთი',    en: 'Ancient Greece',         lessons: 5, progress: '60%' },
      { id: 3, ka: 'რომის იმპერია',           en: 'Roman Empire',           lessons: 4, progress: '0%' },
    ],
    biology: [
      { id: 1, ka: 'უჯრედი',                 en: 'The Cell',               lessons: 5, progress: '100%' },
      { id: 2, ka: 'გენეტიკა',               en: 'Genetics',               lessons: 6, progress: '50%' },
      { id: 3, ka: 'ევოლუცია',               en: 'Evolution',              lessons: 4, progress: '0%' },
    ],
    chemistry: [
      { id: 1, ka: 'ატომური სტრუქტურა',      en: 'Atomic Structure',       lessons: 4, progress: '100%' },
      { id: 2, ka: 'ქიმიური ბმები',          en: 'Chemical Bonds',         lessons: 5, progress: '70%' },
      { id: 3, ka: 'რეაქციები',              en: 'Reactions',              lessons: 6, progress: '0%' },
    ],
    georgian: [
      { id: 1, ka: 'ვეფხისტყაოსანი',         en: 'The Knight in the Panther\'s Skin', lessons: 6, progress: '100%' },
      { id: 2, ka: 'XIX საუკუნის პროზა',     en: '19th Century Prose',     lessons: 8, progress: '40%' },
      { id: 3, ka: 'XX საუკუნის პოეზია',     en: '20th Century Poetry',    lessons: 7, progress: '0%' },
    ],
    english: [
      { id: 1, ka: 'Tenses',                 en: 'Tenses',                 lessons: 6, progress: '100%' },
      { id: 2, ka: 'Conditionals',           en: 'Conditionals',           lessons: 4, progress: '60%' },
      { id: 3, ka: 'Reported Speech',        en: 'Reported Speech',        lessons: 5, progress: '0%' },
    ],
    geography: [
      { id: 1, ka: 'საქართველოს რელიეფი',    en: 'Georgia\'s Relief',      lessons: 4, progress: '100%' },
      { id: 2, ka: 'კლიმატი',                en: 'Climate',                lessons: 3, progress: '50%' },
      { id: 3, ka: 'ბუნებრივი რესურსები',    en: 'Natural Resources',      lessons: 5, progress: '0%' },
    ],
  };

  const LESSONS = {
    'physics-4': [
      { id: 1, ka: 'ჰარმონიული რხევები',     en: 'Harmonic oscillations',   sources: ['ai', 'book'] },
      { id: 2, ka: 'მათემატიკური ქანქარა',   en: 'Mathematical pendulum',   sources: ['ai', 'book', 'student'] },
      { id: 3, ka: 'რხევების ენერგია',       en: 'Oscillation energy',      sources: ['ai', 'book'] },
      { id: 4, ka: 'რეზონანსი',              en: 'Resonance',               sources: ['ai', 'student'] },
    ],
    'physics-1': [
      { id: 1, ka: 'მოძრაობის აღწერა',       en: 'Describing motion',       sources: ['ai', 'book'] },
      { id: 2, ka: 'სიჩქარე და აჩქარება',    en: 'Speed and acceleration',  sources: ['ai', 'book'] },
      { id: 3, ka: 'თანაბარად აჩქარებული',   en: 'Uniformly accelerated',   sources: ['ai', 'book'] },
      { id: 4, ka: 'თავისუფალი ვარდნა',      en: 'Free fall',               sources: ['ai', 'student'] },
    ],
  };

  const PERIODS = [
    { id: 'w2026',  ka: 'ზამთარი 2026',     en: 'Winter 2026',    exams: 12, recent: true },
    { id: 'f2025',  ka: 'შემოდგომა 2025',   en: 'Fall 2025',      exams: 18 },
    { id: 's2025',  ka: 'გაზაფხული 2025',   en: 'Spring 2025',    exams: 15 },
    { id: 'w2025',  ka: 'ზამთარი 2025',     en: 'Winter 2025',    exams: 9 },
    { id: 'f2024',  ka: 'შემოდგომა 2024',   en: 'Fall 2024',      exams: 14 },
  ];

  const COMMUNITY_EXAMS = [
    { author: 'დავითი',  en: 'Davit',  initials: 'დ', ka: 'ფიზიკა — სრული ნიმუში',          en: 'Physics — full sample',     rating: 4.9, downloads: 234 },
    { author: 'ანა',    en: 'Ana',    initials: 'ა', ka: 'მექანიკური რხევები',            en: 'Mechanical oscillations',   rating: 4.7, downloads: 156 },
    { author: 'ლუკა',   en: 'Luka',   initials: 'ლ', ka: 'თერმოდინამიკის ტესტი',          en: 'Thermodynamics test',       rating: 4.8, downloads: 198 },
    { author: 'მარიამი', en: 'Mariami', initials: 'მ', ka: 'ტალღები — მოკი გამოცდა',      en: 'Waves — mock exam',          rating: 4.6, downloads: 122 },
  ];

  /* ---------- State ---------- */
  const state = {
    theme: localStorage.getItem('konspekt-theme') || 'light',
    lang: localStorage.getItem('konspekt-lang') || 'ka',
    onboardingComplete: localStorage.getItem('konspekt-onboarded') === '1',
    currentScreen: 'konspekt-home',
    konspekt: { subject: null, chapter: null, lesson: null },
    exam: { subject: null, period: null, mode: 'generate' },
    fcIndex: 1,
    fcTotal: 6,
  };

  /* ---------- i18n helpers ---------- */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || (I18N.ka[key]) || key;
  }

  function applyLang(lang) {
    state.lang = lang;
    localStorage.setItem('konspekt-lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);

    // Update all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('<')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    // Update lang toggle button
    const ltCurrent = document.querySelector('.lt-current');
    const ltOther = document.querySelector('.lt-other');
    if (ltCurrent && ltOther) {
      ltCurrent.textContent = lang.toUpperCase();
      ltOther.textContent = lang === 'ka' ? 'EN' : 'KA';
    }

    // Update setting-lang value
    const settingLang = document.getElementById('setting-lang');
    if (settingLang) settingLang.textContent = t('lang.' + lang);

    // Update topbar title
    updateTopbarTitle();

    // Re-render dynamic content
    renderSubjects('konspekt-subjects', 'konspekt');
    renderSubjects('exam-subjects', 'exam');
    if (state.currentScreen === 'konspekt-chapters' && state.konspekt.subject) {
      const s = SUBJECTS.find(x => x.id === state.konspekt.subject);
      if (s) openKonspektChapters(s, false);
    }
    if (state.currentScreen === 'konspekt-lessons' && state.konspekt.subject) {
      const s = SUBJECTS.find(x => x.id === state.konspekt.subject);
      const cs = CHAPTERS[s.id] || [];
      const c = cs.find(x => x.id === state.konspekt.chapter);
      if (s && c) openKonspektLessons(s, c, false);
    }
    if (state.currentScreen === 'exam-periods' && state.exam.subject) {
      const s = SUBJECTS.find(x => x.id === state.exam.subject);
      if (s) openExamPeriods(s, false);
    }
    if (state.currentScreen === 'exam-list' && state.exam.subject && state.exam.period) {
      const s = SUBJECTS.find(x => x.id === state.exam.subject);
      const p = PERIODS.find(x => x.id === state.exam.period);
      if (s && p) openExamList(s, p, false);
    }
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    localStorage.setItem('konspekt-theme', theme);
    const settingTheme = document.getElementById('setting-theme');
    if (settingTheme) settingTheme.textContent = t('theme.' + theme);
  }

  /* ---------- DOM references (must exist before applyLang) ---------- */
  const onboarding = document.getElementById('onboarding');
  const app = document.getElementById('app');
  const headerBack = document.getElementById('header-back');
  const topbarTitle = document.getElementById('topbar-title');
  const screens = document.querySelectorAll('.screen');
  const navItems = document.querySelectorAll('.nav-item');

  /* ---------- Screen routing (declared before applyLang — avoids TDZ) ---- */
  const screenMeta = {
    'konspekt-home':     { tab: 'konspekt', back: null },
    'konspekt-chapters': { tab: 'konspekt', back: 'konspekt-home' },
    'konspekt-lessons':  { tab: 'konspekt', back: 'konspekt-chapters' },
    'konspekt-summary':  { tab: 'konspekt', back: 'konspekt-lessons' },
    'exam-home':         { tab: 'exam',     back: null },
    'exam-periods':      { tab: 'exam',     back: 'exam-home' },
    'exam-list':         { tab: 'exam',     back: 'exam-periods' },
    'upload':            { tab: 'upload',   back: null },
    'profile':           { tab: 'profile',  back: null },
  };

  function updateTopbarTitle() {
    if (!topbarTitle) return;
    const tab = screenMeta[state.currentScreen]?.tab;
    if (tab) topbarTitle.textContent = t('topbar.' + tab);
  }

  function gotoScreen(name) {
    screens.forEach(s => s.classList.toggle('is-active', s.dataset.screen === name));
    state.currentScreen = name;

    const meta = screenMeta[name] || {};
    navItems.forEach(n => n.classList.toggle('is-active', n.dataset.tab === meta.tab));

    if (meta.back) {
      headerBack.hidden = false;
      headerBack.dataset.target = meta.back;
    } else {
      headerBack.hidden = true;
    }

    updateTopbarTitle();
    const mainEl = document.querySelector('.main');
    if (mainEl) mainEl.scrollTop = 0;
  }

  /* ---------- Init (now safe — all deps are initialized above) ---------- */
  applyTheme(state.theme);
  applyLang(state.lang);

  if (state.onboardingComplete) {
    onboarding.classList.add('is-hidden');
    app.hidden = false;
  }

  /* ---------- Onboarding: 3-stage flow (school → grade → confirm) ---- */
  const obSchool = document.getElementById('ob-school');
  const obConfirm = document.getElementById('ob-confirm');
  const obmSchool = document.getElementById('obm-school');
  const obmGrade = document.getElementById('obm-grade');
  const obmCancel = document.getElementById('obm-cancel');
  const obmConfirmBtn = document.getElementById('obm-confirm');
  const obStages = document.querySelectorAll('.ob-stage');
  const obDots = document.querySelectorAll('.op-dot');

  // Onboarding state
  const obState = { school: '', schoolName: '', grade: '', gradeLabel: '' };

  function gotoObStage(n) {
    obStages.forEach(s => s.classList.toggle('is-active', s.dataset.stage === String(n)));
    obDots.forEach(d => d.classList.toggle('is-active', d.dataset.prog === String(n)));
  }

  // Stage 1 → 2: when user picks a school from the dropdown, auto-advance
  obSchool.addEventListener('change', () => {
    obState.school = obSchool.value;
    obState.schoolName = obSchool.options[obSchool.selectedIndex].text;
    if (obState.school) {
      gotoObStage(2);
    }
  });

  // Stage 2: grade selection — when user clicks a grade, show confirm modal
  document.querySelectorAll('.ob-grade').forEach(g => {
    g.addEventListener('click', () => {
      document.querySelectorAll('.ob-grade').forEach(x => x.classList.remove('is-on'));
      g.classList.add('is-on');
      obState.grade = g.dataset.grade;
      obState.gradeLabel = g.textContent;

      // Populate and show confirm modal
      obmSchool.textContent = obState.schoolName || '—';
      obmGrade.textContent = obState.gradeLabel || '—';
      obConfirm.hidden = false;
    });
  });

  // Confirm modal: cancel → back to grade selection (stay on stage 2, deselect grade)
  obmCancel.addEventListener('click', () => {
    obConfirm.hidden = true;
    document.querySelectorAll('.ob-grade').forEach(x => x.classList.remove('is-on'));
    obState.grade = '';
  });

  // Confirm modal: confirm → enter app
  obmConfirmBtn.addEventListener('click', () => {
    obConfirm.hidden = true;
    onboarding.classList.add('is-hidden');
    app.hidden = false;
    localStorage.setItem('konspekt-onboarded', '1');
  });

  /* ---------- Theme toggle ---------- */
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  const settingThemeBtn = document.getElementById('setting-theme-btn');
  if (settingThemeBtn) {
    settingThemeBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Language toggle ---------- */
  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLang(state.lang === 'ka' ? 'en' : 'ka');
  });

  const settingLangBtn = document.getElementById('setting-lang-btn');
  if (settingLangBtn) {
    settingLangBtn.addEventListener('click', () => {
      applyLang(state.lang === 'ka' ? 'en' : 'ka');
    });
  }

  /* ---------- Navigation wiring ---------- */
  headerBack.addEventListener('click', () => {
    const target = headerBack.dataset.target;
    if (target) gotoScreen(target);
  });

  navItems.forEach(n => {
    n.addEventListener('click', () => {
      const tab = n.dataset.tab;
      const targetScreen = {
        konspekt: 'konspekt-home',
        exam: 'exam-home',
        upload: 'upload',
        profile: 'profile',
      }[tab];
      gotoScreen(targetScreen);
    });
  });

  const sidebarAvatar = document.querySelector('.sidebar .header-avatar');
  if (sidebarAvatar) {
    sidebarAvatar.addEventListener('click', () => {
      gotoScreen('profile');
    });
  }

  /* ---------- Render subjects ---------- */
  function renderSubjects(containerId, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = SUBJECTS.map((s, i) => `
      <button class="subject-card" data-subject="${s.id}" data-type="${type}">
        <div class="sc-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="sc-name">${s[state.lang]}</div>
        <div class="sc-meta">${t(s.metaKey)}</div>
      </button>
    `).join('');

    container.querySelectorAll('.subject-card').forEach(card => {
      card.addEventListener('click', () => {
        const subjectId = card.dataset.subject;
        const subject = SUBJECTS.find(s => s.id === subjectId);
        if (type === 'konspekt') {
          state.konspekt.subject = subjectId;
          openKonspektChapters(subject);
        } else {
          state.exam.subject = subjectId;
          openExamPeriods(subject);
        }
      });
    });
  }

  function openKonspektChapters(subject, navigate = true) {
    document.getElementById('kc-title').textContent = subject[state.lang];
    const chapters = CHAPTERS[subject.id] || [];
    document.getElementById('kc-meta').textContent = `${chapters.length} ${t('meta.chapters')}`;

    const list = document.getElementById('chapter-list');
    list.innerHTML = chapters.map(c => `
      <button class="chapter-item" data-chapter="${c.id}">
        <span class="ci-num">${toRoman(c.id)}</span>
        <div class="ci-body">
          <div class="ci-title">${c[state.lang]}</div>
          <div class="ci-meta">${c.lessons} ${t('meta.lessons')} · <span class="ci-progress">${c.progress}</span></div>
        </div>
        <svg class="ci-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    `).join('');

    list.querySelectorAll('.chapter-item').forEach(item => {
      item.addEventListener('click', () => {
        const chapterId = parseInt(item.dataset.chapter, 10);
        const chapter = chapters.find(c => c.id === chapterId);
        state.konspekt.chapter = chapterId;
        openKonspektLessons(subject, chapter);
      });
    });

    if (navigate) gotoScreen('konspekt-chapters');
  }

  function openKonspektLessons(subject, chapter, navigate = true) {
    document.getElementById('kl-title').textContent = `${t('subj.' + subject.id) !== ('subj.' + subject.id) ? t('subj.' + subject.id) : subject[state.lang]} · ${toRoman(chapter.id)} — ${chapter[state.lang]}`;
    const lessons = LESSONS[`${subject.id}-${chapter.id}`] || LESSONS['physics-4'];
    document.getElementById('kl-meta').textContent = `${lessons.length} ${t('meta.lessons')}`;

    const list = document.getElementById('lesson-list');
    list.innerHTML = lessons.map(l => {
      const badges = l.sources.map(src => `<span class="li-badge ${src}">${t('src.' + src)}</span>`).join('');
      return `
        <button class="lesson-item" data-lesson="${l.id}">
          <span class="li-num">${String(l.id).padStart(2, '0')}</span>
          <div class="li-body">
            <div class="li-title">${l[state.lang]}</div>
            <div class="li-badges">${badges}</div>
          </div>
          <svg class="li-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      `;
    }).join('');

    list.querySelectorAll('.lesson-item').forEach(item => {
      item.addEventListener('click', () => {
        const lessonId = parseInt(item.dataset.lesson, 10);
        const lesson = lessons.find(l => l.id === lessonId);
        state.konspekt.lesson = lessonId;
        openKonspektSummary(subject, chapter, lesson);
      });
    });

    if (navigate) gotoScreen('konspekt-lessons');
  }

  function openKonspektSummary(subject, chapter, lesson) {
    document.getElementById('ks-kicker').textContent =
      `${subject[state.lang]} · ${toRoman(chapter.id)} · ${t('meta.lessons').replace('ები', '').replace('s', '')} ${lesson.id}`;
    document.getElementById('ks-title').textContent = lesson[state.lang];
    gotoScreen('konspekt-summary');
  }

  /* ---------- Exam periods ---------- */
  function openExamPeriods(subject, navigate = true) {
    document.getElementById('ep-title').textContent = subject[state.lang];

    const list = document.getElementById('period-list');
    list.innerHTML = PERIODS.map(p => `
      <button class="period-item" data-period="${p.id}">
        <div class="pi-left">
          <div class="pi-title">${p[state.lang]}</div>
          <div class="pi-meta">${p.recent ? t('meta.recent') + ' · ' : ''}${p.exams} ${t('meta.samples')}</div>
        </div>
        <span class="pi-count">${p.exams}</span>
      </button>
    `).join('');

    list.querySelectorAll('.period-item').forEach(item => {
      item.addEventListener('click', () => {
        const periodId = item.dataset.period;
        const period = PERIODS.find(p => p.id === periodId);
        state.exam.period = periodId;
        openExamList(subject, period);
      });
    });

    if (navigate) gotoScreen('exam-periods');
  }

  function openExamList(subject, period, navigate = true) {
    document.getElementById('el-title').textContent = period[state.lang];
    document.getElementById('el-meta').textContent = `${period.exams} ${t('meta.samples')}`;
    document.getElementById('er-meta').textContent = `${subject[state.lang]} · ${period[state.lang]} · 90 ${state.lang === 'ka' ? 'წთ' : 'min'}`;

    const communityContainer = document.getElementById('community-exam-cards');
    communityContainer.innerHTML = COMMUNITY_EXAMS.map(e => `
      <button class="exam-card">
        <div class="ec-avatar">${e.initials}</div>
        <div class="ec-body">
          <div class="ec-title">${e[state.lang]}</div>
          <div class="ec-meta">${state.lang === 'ka' ? 'ავტორი' : 'Author'}: ${e[state.lang === 'ka' ? 'author' : 'en']} · ${e.downloads} ${state.lang === 'ka' ? 'ჩამოტვირთვა' : 'downloads'}</div>
        </div>
        <div class="ec-rating">★ ${e.rating}</div>
      </button>
    `).join('');

    setExamMode('generate');
    if (navigate) gotoScreen('exam-list');
  }

  /* ---------- Exam mode ---------- */
  function setExamMode(mode) {
    state.exam.mode = mode;
    document.querySelectorAll('.mt-btn').forEach(b => {
      b.classList.toggle('is-on', b.dataset.mode === mode);
    });
    document.getElementById('generate-panel').hidden = mode !== 'generate';
    document.getElementById('community-list').hidden = mode !== 'community';
  }

  document.querySelectorAll('.mt-btn').forEach(btn => {
    btn.addEventListener('click', () => setExamMode(btn.dataset.mode));
  });

  /* ---------- Exam generation ---------- */
  const genBtn = document.getElementById('generate-exam-btn');
  const examResult = document.getElementById('exam-result');
  const btnLabel = genBtn.querySelector('.btn-label');
  const btnLoader = genBtn.querySelector('.btn-loader');

  genBtn.addEventListener('click', () => {
    genBtn.disabled = true;
    btnLabel.hidden = true;
    btnLoader.hidden = false;
    examResult.hidden = true;

    setTimeout(() => {
      genBtn.disabled = false;
      btnLabel.hidden = false;
      btnLoader.hidden = true;
      examResult.hidden = false;
      examResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1600);
  });

  /* ---------- Source toggle ---------- */
  document.querySelectorAll('.st-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.st-btn').forEach(b => b.classList.remove('is-on'));
      btn.classList.add('is-on');
      const author = document.querySelector('.meta-author');
      const labels = {
        ai: t('source.ai'),
        textbook: t('source.textbook'),
        student: state.lang === 'ka' ? 'წყარო: სტუდენტის ატვირთული' : 'Source: student upload',
      };
      if (author) author.textContent = labels[btn.dataset.source] || author.textContent;
    });
  });

  /* ---------- Flashcard ---------- */
  const flashcard = document.getElementById('fc-1');
  const fcCount = document.getElementById('fc-count');

  if (flashcard) {
    flashcard.addEventListener('click', () => flashcard.classList.toggle('flipped'));
  }

  document.querySelectorAll('.fc-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dir = btn.dataset.fc;
      if (dir === 'next') state.fcIndex = Math.min(state.fcTotal, state.fcIndex + 1);
      else state.fcIndex = Math.max(1, state.fcIndex - 1);
      fcCount.textContent = `${state.fcIndex} / ${state.fcTotal}`;
      flashcard.classList.remove('flipped');
    });
  });

  /* ---------- Upload toggle ---------- */
  document.querySelectorAll('.ut-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ut-btn').forEach(b => b.classList.remove('is-on'));
      btn.classList.add('is-on');
    });
  });

  /* ---------- Dropzone ---------- */
  const dz = document.getElementById('dropzone');
  if (dz) {
    dz.addEventListener('click', () => {
      document.getElementById('dz-title').textContent = state.lang === 'ka' ? 'ფაილი არჩეულია' : 'File selected';
      document.getElementById('dz-sub').textContent = 'gexam_2024.pdf · 2.4 MB';
      dz.classList.add('is-drag');
    });
  }

  /* ---------- Continue card ---------- */
  const continueCard = document.querySelector('.continue-card');
  if (continueCard) {
    continueCard.addEventListener('click', () => {
      const physics = SUBJECTS[0];
      state.konspekt.subject = 'physics';
      openKonspektChapters(physics);
    });
  }

  /* ---------- CTA ---------- */
  document.querySelectorAll('[data-action="exam-from-summary"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const physics = SUBJECTS[0];
      state.exam.subject = 'physics';
      openExamPeriods(physics);
    });
  });

  /* ---------- Keyboard ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !headerBack.hidden) headerBack.click();
  });

  /* ---------- Helpers ---------- */
  function toRoman(num) {
    const map = { 10: 'X', 9: 'IX', 5: 'V', 4: 'IV', 1: 'I' };
    let result = '';
    let n = num;
    for (const [val, sym] of Object.entries(map).sort((a, b) => b[0] - a[0])) {
      while (n >= parseInt(val, 10)) {
        result += sym;
        n -= parseInt(val, 10);
      }
    }
    return result;
  }

  /* ---------- Initial render ---------- */
  renderSubjects('konspekt-subjects', 'konspekt');
  renderSubjects('exam-subjects', 'exam');
  gotoScreen('konspekt-home');

})();
