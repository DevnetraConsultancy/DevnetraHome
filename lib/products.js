// Products on the devnetra.vercel.app home page.
// hero: screenshot on the first (overview) slide. features: one slide each — screenshot, title, one line.
// theme: preview colours matched to the product's own screenshots (b1/b2 base, g1/g2 glows, ac accent). Screenshots live in /public/shots.
const GH = 'https://github.com/DevnetraConsultancy/';
const S = (f) => `/shots/${f}.webp`;

export const GROUPS = [
  {
    title: 'Websites',
    apps: [
      {
        id: 'godwatch', name: 'GodWatch', icon: '/icons/godwatch.webp', href: 'https://godwatch-theta.vercel.app', host: 'godwatch-theta.vercel.app',
        kind: 'Website', open: 'Open', theme: { b1: '#0e1a12', b2: '#08110b', g1: '#2e9b5a59', g2: '#d4a01733', ac: '#6fdc9a' },
        desc: 'Daily habit tracker with streaks.',
        tip: 'A date-first habit tracker. Mark each day completed, failed or missed, and let streaks and analytics show your consistency.',
        facts: ['Completed, failed or missed per day', 'Streaks and analytics', 'Reminders and badges', 'Installs as an app'],
        hero: S('godwatch-dashboard'),
        features: [
          { src: S('godwatch-dark'), t: 'One grid for every day', d: 'Each habit is a column and each day a row. One click marks it completed, failed or missed.' },
          { src: S('godwatch-analytics'), t: 'Analytics', d: 'Completion rate, streaks and a 30-day trend for every habit.' },
          { src: S('godwatch-times'), t: 'Habit times', d: 'Set a time window for each weekday and get a reminder.' },
          { src: S('godwatch-mobile'), t: 'On your phone', d: 'Install it as an app and check in from anywhere.' },
          { src: S('godwatch-1'), t: 'Simple to start', d: 'Sign in with Google and add your first habit in seconds.' },
        ],
      },
      {
        id: 'neeline', name: 'NeeLine', icon: '/icons/neeline.webp', href: 'https://neeline.vercel.app', host: 'neeline.vercel.app',
        kind: 'Website', open: 'Open', theme: { b1: '#070605', b2: '#161007', g1: '#c98a124d', g2: '#7a3d0a4d', ac: '#f0b429' },
        desc: 'History on a number line.',
        tip: 'Plots historical events on one horizontal line, from deep antiquity to today. Group them into layers, mark periods and export.',
        facts: ['BCE to present on one axis', 'Layers and periods', 'Export PNG, TXT or JSON', 'Guest mode, no sign-up'],
        hero: S('neeline-1'),
        features: [],
      },
      {
        id: 'familyvista', name: 'FamilyVista', icon: '/icons/familyvista.webp', href: 'https://familyvista.vercel.app', host: 'familyvista.vercel.app',
        kind: 'Website', open: 'Open', theme: { b1: '#1c0f12', b2: '#0f0809', g1: '#c46a7a59', g2: '#e3a93b2e', ac: '#f0a8b4' },
        desc: 'Family photo albums.',
        tip: 'Family albums in one private place. Upload in bulk, reorder by dragging, share with relatives and watch as a slideshow.',
        facts: ['Albums and sub-albums', 'Bulk upload, drag to reorder', 'Share with family by email', 'Full-screen slideshow'],
        hero: S('familyvista-1'),
        features: [{ src: S('familyvista-2'), t: 'Private sign-in', d: 'Sign in with Google to reach your family’s albums.' }],
      },
      {
        id: 'geoonline', name: 'GeoOnline', icon: '/icons/geoonline.webp', href: 'https://devnetra-study.pages.dev/geography/', host: 'devnetra-study.pages.dev/geography',
        kind: 'Website', open: 'Open', theme: { b1: '#0c2428', b2: '#061719', g1: '#2a9d8f66', g2: '#f08a2426', ac: '#5fd3c2' },
        desc: 'UPSC map atlas and quiz.',
        tip: 'An interactive map atlas for UPSC: Indian and world geography, international relations, history, art and culture.',
        facts: ['234 chapters, 9,900+ places', 'Map quizzes', 'Search any place', 'Works offline'],
        hero: S('geo-1'),
        features: [
          { src: S('geo-2'), t: 'Rivers of India', d: 'Major rivers and tributaries, coloured by river system.' },
          { src: S('geo-whs'), t: 'World Heritage Sites', d: 'UNESCO sites of India, each pinned with a short note.' },
          { src: S('geo-currents'), t: 'Ocean currents', d: 'Warm and cold currents of the world on one map.' },
          { src: S('geo-history'), t: 'Historical maps', d: 'Empires and kingdoms across time, such as India in 1783.' },
          { src: S('geo-groups'), t: 'International groups', d: 'Member countries of groupings like the UN Security Council.' },
          { src: S('geo-search'), t: 'Search any place', d: 'Type a name and jump straight to it on the map.' },
          { src: S('geo-quiz'), t: 'Map quiz', d: 'Test yourself on the map, topic by topic.' },
        ],
      },
      {
        id: 'math', name: 'Math Champion', icon: '/icons/math.svg', href: 'https://devnetra-study.pages.dev/math', host: 'devnetra-study.pages.dev/math',
        kind: 'Website', open: 'Open', theme: { b1: '#1a2033', b2: '#0f1320', g1: '#ff6b2c4d', g2: '#ffcf4a26', ac: '#ff8a4c' },
        desc: 'SSC quantitative aptitude.',
        tip: 'Quantitative aptitude for SSC CGL and CHSL, from first lesson to timed quiz, with a worked solution for every question.',
        facts: ['45 chapters, 1,104 question types', 'Step-by-step solutions', 'Timed quizzes', 'XP, streaks and badges'],
        hero: S('math-home'),
        features: [
          { src: S('math-learn'), t: 'Lessons with figures', d: 'Each chapter starts from zero, with diagrams and worked examples.' },
          { src: S('math-practice'), t: 'Practice by type', d: 'Pick one question type or mix them all, from easy to hard.' },
          { src: S('math-calc'), t: 'Calculators', d: 'Enter your own numbers and see each step of the solution.' },
        ],
      },
      {
        id: 'polity', name: 'Polity Master', icon: '/icons/polity.svg', href: 'https://devnetra-study.pages.dev/polity', host: 'devnetra-study.pages.dev/polity',
        kind: 'Website', open: 'Open', theme: { b1: '#1a1f3d', b2: '#0e1124', g1: '#3d4fd666', g2: '#ffcf4a26', ac: '#8f9bff' },
        desc: 'Complete Indian Polity for UPSC.',
        tip: 'The whole Indian Polity syllabus in Bengali: chapter notes, articles, landmark cases, revision points, flashcards and quizzes with UPSC PYQs.',
        facts: ['78 chapters, 1,606 questions', 'Notes, articles and cases', 'Flashcards and quick revision', 'An explanation after each answer'],
        hero: S('polity-home'),
        features: [
          { src: S('polity-notes'), t: 'Chapter notes', d: 'Every chapter in short, collapsible points, in Bengali with the key terms in English.' },
          { src: S('polity-articles'), t: 'Find any article', d: 'Type an article number or a word and see what it says in one line.' },
          { src: S('polity-cases'), t: 'Landmark cases', d: 'The judgements that matter for each chapter, with the year and the ruling.' },
          { src: S('polity-quiz'), t: 'Quiz', d: 'Four options and an explanation after every answer.' },
        ],
      },
      {
        id: 'sgk', name: 'Static GK', icon: '/icons/sgk.svg', href: 'https://devnetra-study.pages.dev/static-gk', host: 'devnetra-study.pages.dev/static-gk',
        kind: 'Website', open: 'Open', theme: { b1: '#24123a', b2: '#140a22', g1: '#7b2cbf66', g2: '#ffcf4a26', ac: '#c49bff' },
        desc: 'Static GK, learn and quiz.',
        tip: 'Static GK in Bengali for WBCS, SSC, railway and UPSC prelims: books and authors, awards, Indian firsts, important days, sports, organisations, science and culture.',
        facts: ['2,851 facts in 88 topics', 'Learn lists and flashcards', 'Quizzes with explanations', 'Revision of wrong answers'],
        hero: S('sgk-home'),
        features: [
          { src: S('sgk-learn'), t: 'Learn by topic', d: 'Each topic as a searchable list, with answers you can hide to test yourself.' },
          { src: S('sgk-cards'), t: 'Flashcards', d: 'Flip a card, then mark whether you knew it.' },
          { src: S('sgk-quiz'), t: 'Quiz', d: 'Four options for every fact, topic by topic.' },
        ],
      },
      {
        id: 'reasoning', name: 'Reasoning Master', icon: '/icons/reasoning.svg', href: 'https://devnetra-study.pages.dev/reasoning', host: 'devnetra-study.pages.dev/reasoning',
        kind: 'Website', open: 'Open', theme: { b1: '#0f2a2a', b2: '#081818', g1: '#0d948866', g2: '#ffcf4a26', ac: '#5fd3c2' },
        desc: 'Verbal and non-verbal reasoning.',
        tip: 'Complete verbal and non-verbal reasoning in Bengali for SSC, WBCS, railway, bank and UPSC CSAT, from first lesson to timed quiz, with a worked solution for every question.',
        facts: ['38 chapters, 590 question types', 'Exam-style figure questions', 'Why each method works', 'XP, streaks and badges'],
        hero: S('rsn-home'),
        features: [
          { src: S('rsn-study'), t: 'Lessons from zero', d: 'Key points and worked examples, with a question to try beside them.' },
          { src: S('rsn-practice'), t: 'Figure questions', d: 'Practise one question type at a time, or mix them all.' },
        ],
      },
    ],
  },
  {
    title: 'Windows Software',
    apps: [
      {
        id: 'ndm', name: 'NDM', icon: '/icons/ndm.webp', href: GH + 'NDM-Nee-Download-Manager', host: 'NDM — Nee Download Manager',
        kind: 'Windows · Open source', open: 'GitHub', theme: { b1: '#1a1c21', b2: '#0f1115', g1: '#e8b10e40', g2: '#3b4a6366', ac: '#f2c230' },
        desc: 'Download manager for Windows.',
        tip: 'A free, open-source download manager for Windows. Splits files into parallel connections and captures downloads from the browser.',
        facts: ['Multi-connection downloads', 'Browser capture', 'Video and audio from social sites', 'Torrents and scheduler'],
        hero: S('ndm-main'),
        features: [
          { src: S('ndm-add'), t: 'Add a link', d: 'Paste a URL, pick the folder, and start now or later.' },
          { src: S('ndm-scheduler'), t: 'Scheduler', d: 'Start and stop downloads at set times, then sleep or shut down.' },
          { src: S('ndm-options'), t: 'Options', d: 'Download folder, parallel downloads, clipboard watching and start with Windows.' },
        ],
      },
    ],
  },
  {
    title: 'Chrome Extensions',
    apps: [
      {
        id: 'kshan', name: 'Kshan', icon: '/icons/kshan.webp', href: GH + 'Kshan', host: 'Kshan',
        kind: 'Chrome extension · Open source', open: 'GitHub', theme: { b1: '#1b1b1d', b2: '#0c0c0d', g1: '#e8a07a40', g2: '#5f8f9640', ac: '#f0b795' },
        desc: 'Screenshots in one click.',
        tip: 'Snaps an area, the visible view, a full page or a scrolling panel, copies it at once and opens it in a built-in editor.',
        facts: ['Area, visible, full page and scroll', 'Mark up, hide and crop', 'PNG, JPG or PDF', 'No network requests'],
        hero: S('kshan-hero'),
        features: [
          { src: S('kshan-area'), t: 'Area', d: 'Drag any area, or click a block to take exactly that block.' },
          { src: S('kshan-scroll'), t: 'Scroll', d: 'Starts where you are and stops when you say so. Made for chats and feeds.' },
          { src: S('kshan-editor'), t: 'Editor', d: 'Arrows, boxes, text, numbered steps and a highlighter. Hide private details before you share.' },
          { src: S('kshan-popup'), t: 'One small menu', d: 'Four snaps, each with a keyboard shortcut, and two switches.' },
        ],
      },
      {
        id: 'sutra', name: 'Sutra', icon: '/icons/sutra.webp', href: GH + 'Sutra-Fast-Bookmark-Manager', host: 'New Tab',
        kind: 'Chrome extension · Open source', open: 'GitHub', theme: { b1: '#16171a', b2: '#0b0c0e', g1: '#7c83ff40', g2: '#64748b4d', ac: '#a5a9ff' },
        desc: 'Bookmarks on a new tab.',
        tip: 'A fast, private new tab for Chrome. Your bookmarks in groups with real site icons, plus search, weather and a clock.',
        facts: ['Bookmark groups with site icons', 'Instant search', 'Weather and clock', 'No tracking'],
        hero: S('sutra-1'),
        features: [
          { src: S('sutra-2'), t: 'Instant search', d: 'Search your bookmarks and the web from one box.' },
          { src: S('sutra-4'), t: 'Weather and clock', d: 'Local weather and time on every new tab.' },
          { src: S('sutra-compact'), t: 'Compact view', d: 'Fit more bookmarks on one screen.' },
          { src: S('sutra-3'), t: 'Light theme', d: 'Switch between light and dark.' },
          { src: S('sutra-settings'), t: 'Settings', d: 'Choose the wallpaper, the layout and what to show.' },
        ],
      },
      {
        id: 'smriti', name: 'Smriti', icon: '/icons/smriti.webp', href: GH + 'Smriti-Auto-Fast-Browser-Form-Filler', host: 'Smriti',
        kind: 'Chrome extension', open: 'GitHub', theme: { b1: '#0d1c42', b2: '#08102a', g1: '#2f6bff59', g2: '#60a5fa2e', ac: '#8bb8ff' },
        desc: 'One-click form filler.',
        tip: 'Fills web forms in one click from profiles you save. Everything stays encrypted on your own device.',
        facts: ['One-click fill', 'AES-256 encrypted locally', 'Multiple profiles', 'No account, no network'],
        hero: S('smriti-1'),
        features: [
          { src: S('smriti-2'), t: 'One-click fill', d: 'Open the popup and fill the whole form.' },
          { src: S('smriti-3'), t: 'Profiles', d: 'Keep separate details for personal and work.' },
          { src: S('smriti-locked'), t: 'Locked by password', d: 'Your details stay encrypted until you unlock them.' },
          { src: S('smriti-dark'), t: 'Dark mode', d: 'The options page in a dark theme.' },
          { src: S('smriti-settings'), t: 'Backup and settings', d: 'Export an encrypted backup and set your preferences.' },
        ],
      },
    ],
  },
];
