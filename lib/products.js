// Products on devnetra.vercel.app, in page order.
// bg/fg: the product's colour on the page. shots: [image in /public/shots, title, one line].
// Sentinel holds five subjects, so its shots are grouped.
const GH = 'https://github.com/DevnetraConsultancy/';
const repo = (r) => [
  { label: 'Download', href: `${GH}${r}/releases/latest`, icon: 'download' },
  { label: 'Code on GitHub', href: GH + r },
];
const site = (href, name) => [{ label: `Open ${name}`, href }];

export const PRODUCTS = [
  {
    id: 'godwatch', name: 'GodWatch', kind: 'Website', bg: '#8fe0a8', fg: '#000', links: site('https://godwatch-theta.vercel.app', 'GodWatch'),
    short: 'A habit tracker that keeps count.',
    about: 'Mark each day completed, failed or missed. Streaks and analytics then show how steady you have been.',
    facts: ['One click for each day', 'Streaks and analytics', 'Reminders and badges', 'Installs as an app'],
    shots: [
      ['godwatch-dashboard', 'One grid for every day', 'Each habit is a column and each day a row.'],
      ['godwatch-analytics', 'Analytics', 'Completion rate, streaks and a 30-day trend for every habit.'],
      ['godwatch-dark', 'Dark theme', 'The same grid at night.'],
      ['godwatch-times', 'Habit times', 'Set a time window for each weekday and get a reminder.'],
      ['godwatch-mobile', 'On your phone', 'Install it as an app and check in from anywhere.'],
    ],
  },
  {
    id: 'neeline', name: 'NeeLine', kind: 'Website', bg: '#3a1d06', fg: '#ffc53d', links: site('https://neeline.vercel.app', 'NeeLine'),
    short: 'All of history on one line.',
    about: 'Put events on one number line, from deep antiquity to today. Group them into layers, mark periods, and export the result for a paper or a class.',
    facts: ['BCE to today on one axis', 'Layers and periods', 'Export as PNG, TXT or JSON', 'Zoom from ages to years'],
    shots: [['neeline-1', 'The timeline', 'From the Great Pyramid to today, on one line.']],
  },
  {
    id: 'familyvista', name: 'FamilyVista', kind: 'Website', bg: '#ffb3c4', fg: '#000', links: site('https://familyvista.vercel.app', 'FamilyVista'),
    short: 'Family photos in one private place.',
    about: 'Private albums for the whole family. Upload in bulk, reorder by dragging, share with relatives by email and watch it all as a slideshow.',
    facts: ['Albums inside albums', 'Bulk upload, drag to reorder', 'Share by email', 'Full-screen slideshow'],
    shots: [
      ['familyvista-1', 'Every memory, kept', 'Albums, photos and the people you share them with.'],
      ['familyvista-2', 'Private sign-in', 'Sign in with Google to reach your family’s albums.'],
    ],
  },
  {
    id: 'ndm', name: 'NDM', kind: 'Windows software', bg: '#f7c930', fg: '#000', links: repo('NDM-Nee-Download-Manager'),
    short: 'A faster download manager for Windows.',
    about: 'A free, open-source download manager. It splits a file into parallel connections and picks up downloads from your browser.',
    facts: ['Parallel connections', 'Works with your browser', 'Video and audio from social sites', 'Torrents and a scheduler'],
    shots: [
      ['ndm-main', 'All your downloads', 'Sorted by type, with progress, speed and time left.'],
      ['ndm-add', 'Add a link', 'Paste a URL, pick the folder, and start now or later.'],
      ['ndm-scheduler', 'Scheduler', 'Start and stop at set times, then sleep or shut down.'],
      ['ndm-options', 'Options', 'Download folder, parallel downloads and start with Windows.'],
    ],
  },
  {
    id: 'sutra', name: 'Sutra', kind: 'Chrome extension', bg: '#b9bcff', fg: '#000', links: repo('Sutra-Fast-Bookmark-Manager'),
    short: 'Your bookmarks, on every new tab.',
    about: 'A fast, private new tab for Chrome. Your bookmarks sit in groups with their real site icons, next to search, weather and a clock.',
    facts: ['Bookmark groups with site icons', 'Instant search', 'Weather and clock', 'No tracking'],
    shots: [
      ['sutra-4', 'Every new tab', 'Your groups, the time and the local weather on one screen. Add a site or a group from the plus button.'],
      ['sutra-2', 'Instant search', 'Search your bookmarks and the web from one box.'],
      ['sutra-compact', 'Compact view', 'Fit more bookmarks on one screen.'],
      ['sutra-3', 'Light theme', 'Switch between light and dark.'],
      ['sutra-settings', 'Settings', 'Choose the wallpaper, the layout and what to show.'],
    ],
  },
  {
    id: 'smriti', name: 'Smriti', kind: 'Chrome extension', bg: '#1746c9', fg: '#fff', links: repo('Smriti-Auto-Fast-Browser-Form-Filler'),
    short: 'One click fills the whole form.',
    about: 'Save your details once and fill web forms in one click. Everything stays encrypted on your own device.',
    facts: ['One-click fill', 'AES-256 encryption on your device', 'Several profiles', 'No account, no network'],
    shots: [
      ['smriti-1', 'One-click fill', 'Open the popup and fill the whole form.'],
      ['smriti-2', 'See what was filled', 'The popup lists every field it filled, and any it left alone.'],
      ['smriti-3', 'Profiles', 'Keep separate details for personal and work.'],
      ['smriti-locked', 'Locked by a password', 'Your details stay encrypted until you unlock them.'],
      ['smriti-dark', 'Dark theme', 'The same page, easier on the eyes at night.'],
      ['smriti-settings', 'Backup and settings', 'Export an encrypted backup and set your preferences.'],
    ],
  },
  {
    id: 'kshan', name: 'Kshan', kind: 'Chrome extension', bg: '#f6bd98', fg: '#000', links: repo('Kshan'),
    short: 'Screenshots of anything, in one click.',
    about: 'Snap an area, the visible view, a full page or a scrolling panel. Kshan copies it at once and opens it in its own editor.',
    facts: ['Area, visible view, full page and scroll', 'Mark up, hide and crop', 'PNG, JPG or PDF', 'No network requests'],
    shots: [
      ['kshan-editor', 'Editor', 'Arrows, boxes, text, numbered steps and a highlighter. Hide private details before you share.'],
      ['kshan-area', 'Area', 'Drag any area, or click a block to take exactly that block.'],
      ['kshan-scroll', 'Scroll', 'Starts where you are and stops when you say so. Made for chats and feeds.'],
      ['kshan-popup', 'One small menu', 'Four snaps, each with a keyboard shortcut, and two switches.'],
    ],
  },
  {
    id: 'vismriti', name: 'Vismriti', kind: 'Chrome extension', bg: '#ff5c39', fg: '#000', links: repo('Vismriti'),
    short: 'Clears the cache. Keeps you signed in.',
    about: 'Clear the cache of one page or one site without losing your sign-ins. Or make a single site forget you completely.',
    facts: ['One page or one whole site', 'Keeps you signed in', 'Erase every trace of one site', 'No network requests'],
    shots: [
      ['vismriti-hero', 'Works on the page you are on', 'Open the menu and clear only this page or this site.'],
      ['vismriti-cache', 'Cache cleared', 'Fresh files on the next load, and you are still signed in.'],
      ['vismriti-confirm', 'It asks first', 'Erasing a site signs you out, so Vismriti checks before it does.'],
      ['vismriti-done', 'Says what it erased', 'The cookies and history items it removed, counted.'],
      ['vismriti-clean', 'Like a first visit', 'Before and after: the site no longer knows you.'],
    ],
  },
  {
    id: 'sentinel', name: 'Sentinel', kind: 'Study app', bg: '#0b4f4a', fg: '#fff', links: site('https://devnetra-study.pages.dev/', 'Sentinel'),
    short: 'Five subjects for UPSC, WBCS and SSC.',
    about: 'Geography, polity, maths, reasoning and static GK in one app. Read a chapter, practise it, then test yourself. Geography is in English and Bengali. The other lessons are in Bengali, with the key terms in English.',
    facts: ['Five subjects, one app', 'Notes, maps and worked solutions', 'Quizzes for every chapter', 'Free, no sign-in'],
    shots: [
      ['geo-rivers', 'Rivers of India', 'Major rivers and tributaries, coloured by river system.', 'Geography'],
      ['geo-empires', 'The world in 1700', 'Empires and kingdoms across time, on the same map.', 'Geography'],
      ['geo-mughal', 'Mughal Empire', 'Capitals, battles and monuments, with the borders of each reign.', 'Geography'],
      ['geo-heritage', 'World Heritage Sites', 'UNESCO sites of India, each pinned with a short note.', 'Geography'],
      ['geo-quiz', 'Map quiz', 'A place lights up. Pick its name.', 'Geography'],
      ['math-practice', 'Practice, step by step', 'Every answer comes with its full working and a shortcut.', 'Maths'],
      ['math-triangles', 'Lessons with figures', 'Each chapter starts from zero, with a question to try beside it.', 'Maths'],
      ['math-circles', 'Formulas in place', 'The formula sits next to the figure it belongs to.', 'Maths'],
      ['rsn-series', 'Figure series', 'See the rule, why it works and how to check it.', 'Reasoning'],
      ['rsn-cubes', 'Cubes and dice', 'Drawn questions, just like the exam.', 'Reasoning'],
      ['rsn-mirror', 'Mirror images', 'Mirror and water images, compared side by side.', 'Reasoning'],
      ['polity-notes', 'Chapter notes', 'Every chapter in short points and tables.', 'Polity'],
      ['polity-cases', 'Landmark cases', 'The judgements that matter, with the year and the ruling.', 'Polity'],
      ['polity-articles', 'Find any article', 'Type a number or a word and read it in one line.', 'Polity'],
      ['polity-quiz', 'Quiz', 'An explanation after every answer.', 'Polity'],
      ['sgk-learn', 'Lists by topic', 'Search a list, or hide the answers to test yourself.', 'Static GK'],
      ['sgk-cards', 'Flashcards', 'Flip a card, then mark whether you knew it.', 'Static GK'],
      ['sgk-quiz', 'Quiz', 'Four options for every fact.', 'Static GK'],
    ],
  },
];
