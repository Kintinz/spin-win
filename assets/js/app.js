const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const uid = () => Math.random().toString(36).slice(2,10);

// Per-page mode restriction. Each landing page (spin.html, number.html, range.html,
// roller.html) sets <body data-mode="wheel|numbers|range|roller"> to lock the app
// to a single wheel type — powers unique URLs / SEO metadata per mode.
// The hub index.html leaves it unset ⇒ all types available.
const PAGE_MODE = (document.body?.dataset?.mode) || null;
const STATIC_PAGE_LANG = document.documentElement.lang === 'en' ? 'en' : 'vi';
const PAGE_MODE_LABELS = {wheel:'Vòng quay tên', numbers:'Quay số ngẫu nhiên', range:'Quay 1 số trong khoảng', roller:'Con lăn'};
document.documentElement.dataset.pageMode = PAGE_MODE || 'all';

// Lucide-inspired inline SVG paths: no CDN/dependency is required at runtime.
const ICON_PATHS = Object.freeze({
  hand:'<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 0 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-5.4-1.4-7-3.7L2.7 14a2 2 0 0 1 3.4-2.1L8 14"/>',
  bird:'<path d="M3.5 6.5c1.7 0 3.2 1.1 3.8 2.7A7.5 7.5 0 0 0 12 7c1.2 0 2.4.3 3.4.8L21 5l-2.5 5.2A7 7 0 0 1 12 17H8.5a4.5 4.5 0 0 1-4.5-4.5c0-.5.1-1 .2-1.5"/><path d="M12 17v4M9 21h6M16 7h.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  zap:'<path d="M4 14a1 1 0 0 1-.8-1.6l9.9-12.6a.5.5 0 0 1 .9.4l-1.7 6.6A1 1 0 0 0 13.3 8H20a1 1 0 0 1 .8 1.6l-9.9 12.6a.5.5 0 0 1-.9-.4l1.7-6.6A1 1 0 0 0 10.7 14Z"/>',
  'list-ordered':'<line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-1 2-2s-2-2-2-2"/>',
  play:'<polygon points="6 3 20 12 6 21 6 3"/>',
  menu:'<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  hash:'<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 6v14"/><path d="M4 6v14"/><path d="M2 4h20"/><path d="M2 20h20"/>',
  'users-round':'<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-2.4-1.4-4.5-3.5-5.4"/><path d="M18 3.1a5 5 0 0 1 0 9.8"/>',
  archive:'<path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/>',
  'qr-code':'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v.01"/><path d="M12 12v.01"/><path d="M12 16v.01"/><path d="M7 12v.01"/><path d="M7 16v.01"/><path d="M16 12v.01"/><path d="M16 7v.01"/>',
  'settings-2':'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  moon:'<path d="M20.9 15.1A8.5 8.5 0 0 1 8.9 3.1 8.5 8.5 0 1 0 20.9 15.1Z"/>',
  maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  'volume-2':'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7.1"/>',
  'volume-x':'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
  pencil:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  shuffle:'<path d="M2 18h1.4a3 3 0 0 0 2.5-1.3l4.2-6.4a3 3 0 0 1 2.5-1.3H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.4a3 3 0 0 1 2.5 1.3l1.7 2.6"/><path d="M12.5 16.2a3 3 0 0 0 2.5 1.3H22"/><path d="m18 14 4 4-4 4"/>',
  'arrow-down-up':'<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/>',
  'folder-open':'<path d="m6 14 1.5-7h3L12 9h6a2 2 0 0 1 2 2v1"/><path d="M3 19h15.5a2 2 0 0 0 1.9-1.4L22 12H7.5a2 2 0 0 0-1.9 1.4Z"/>',
  save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
  'trash-2':'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14H5V6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  'undo-2':'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v1"/>',
  'bar-chart-3':'<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  'triangle-alert':'<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  wind:'<path d="M9.8 4.5A2.5 2.5 0 1 1 12 8H2"/><path d="M14.5 9A2.5 2.5 0 1 1 17 13H2"/><path d="M17.5 16A2.5 2.5 0 1 1 20 20H4"/>',
  gauge:'<path d="m12 14 4-4"/><path d="M3.3 17a9 9 0 1 1 17.4 0"/><path d="M5 19h14"/>',
  'circle-dashed':'<path d="M10.1 2.2a10 10 0 0 1 3.8 0"/><path d="M17.8 5.1a10 10 0 0 1 2.1 3.1"/><path d="M21.8 10.1a10 10 0 0 1 0 3.8"/><path d="M18.9 17.8a10 10 0 0 1-3.1 2.1"/><path d="M13.9 21.8a10 10 0 0 1-3.8 0"/><path d="M6.2 18.9a10 10 0 0 1-2.1-3.1"/><path d="M2.2 13.9a10 10 0 0 1 0-3.8"/><path d="M5.1 6.2a10 10 0 0 1 3.1-2.1"/>',
  drum:'<path d="M5 9h14"/><path d="M7 9v7a5 5 0 0 0 10 0V9"/><path d="M4 9a8 5 0 0 1 16 0"/><path d="M12 4v5"/><path d="M4 16h16"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  'music-2':'<circle cx="8" cy="18" r="3"/><path d="M11 18V5l10-2v13"/><circle cx="18" cy="16" r="3"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14Z"/><path d="M11.6 15.5 13 21H8l-1.6-6.5"/><path d="M5 11v3"/>',
  clap:'<path d="m12 13 3.2-3.2a2.1 2.1 0 0 1 3 3L14 17a6 6 0 0 1-8.5 0l-2-2a2.1 2.1 0 0 1 3-3l1 1"/><path d="m8 7 2 2"/><path d="m12 5 2 2"/><path d="m16 5 1 1"/>',
  'slot-machine':'<rect width="18" height="16" x="3" y="5" rx="2"/><path d="M7 9h2v4H7zM11 9h2v4h-2zM15 9h2v4h-2z"/><path d="M12 2v3M8 2h8"/>',
  coins:'<circle cx="8" cy="8" r="5"/><path d="M8 5v6M5.5 8h5"/><path d="M13 12a5 5 0 0 0 5-5"/><path d="M13 12a5 5 0 0 0 5 5"/><path d="M18 7v10"/>',
  sparkles:'<path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5Z"/><path d="m19 15-.8 2.2L16 18l2.2.8L19 21l.8-2.2L22 18l-2.2-.8Z"/><path d="m5 3-.6 1.4L3 5l1.4.6L5 7l.6-1.4L7 5l-1.4-.6Z"/>',
  timer:'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="12" y1="14" y2="8"/><circle cx="12" cy="14" r="8"/>',
  palette:'<path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h3.5A5.5 5.5 0 0 0 21 7.5C19.3 4.8 16 3 12 3Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="9" cy="6.5" r=".8"/><circle cx="14" cy="6" r=".8"/>',
  rainbow:'<path d="M3 19a9 9 0 0 1 18 0"/><path d="M6 19a6 6 0 0 1 12 0"/><path d="M9 19a3 3 0 0 1 6 0"/>',
  'flower-2':'<path d="M12 22v-7"/><path d="M9 15c-3 0-5-2-5-5 0-2 1-4 3-5 1-2 3-3 5-3 2 0 4 1 5 3 2 1 3 3 3 5 0 3-2 5-5 5Z"/><path d="M12 15a4 4 0 0 1-4-4c0-2 2-4 4-4s4 2 4 4a4 4 0 0 1-4 4Z"/>',
  lightbulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.1 14a6 6 0 1 0-6.2 0c.7.5 1.1 1.2 1.1 2h4c0-.8.4-1.5 1.1-2Z"/>',
  circle:'<circle cx="12" cy="12" r="9"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9Z"/><path d="m2 9 10 12L22 9"/><path d="M6 3 2 9h20l-4-6"/><path d="m12 21 4-12-4-6-4 6Z"/>',
  'shield-check':'<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"/><path d="m9 12 2 2 4-4"/>',
  'image-down':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6"/><path d="m8 15 2 2 3-3 3 3"/><path d="M13 18v-4"/>',
  'file-down':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6"/><path d="M12 12v6"/><path d="m9 15 3 3 3-3"/>',
  'file-image':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6"/><circle cx="10" cy="13" r="2"/><path d="m4 19 4-4 3 3 2-2 5 5"/>',
  copy:'<rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  'monitor-up':'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m8 11 4-4 4 4"/><path d="M12 7v6"/>',
  'screen-share-off':'<path d="M13 3h5a2 2 0 0 1 2 2v10"/><path d="M2 5a2 2 0 0 1 2-2h2"/><path d="M2 15V5"/><path d="M2 15a2 2 0 0 0 2 2h5"/><path d="M20 15v2a2 2 0 0 1-2 2H7"/><path d="m2 2 20 20"/>',
  'external-link':'<path d="M15 3h6v6"/><path d="m10 14 11-11"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  paintbrush:'<path d="m14 6 4 4"/><path d="M4 20c2.5.5 4.5-.5 5.5-2.5L20 7a2.8 2.8 0 0 0-4-4L5.5 14.5C3.5 15.5 3.5 18 4 20Z"/><path d="M4 20c2.5.5 4.5-.5 5.5-2.5"/>',
  'rotate-ccw':'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  'circle-check':'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  'circle-x':'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
  clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  'hard-drive':'<rect width="20" height="8" x="2" y="4" rx="2"/><rect width="20" height="8" x="2" y="12" rx="2"/><path d="M6 8h.01M6 16h.01"/>',
  cpu:'<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  eye:'<path d="M2.1 12s3.5-6 9.9-6 9.9 6 9.9 6-3.5 6-9.9 6-9.9-6-9.9-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  lock:'<rect width="16" height="11" x="4" y="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock:'<rect width="16" height="11" x="4" y="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
  'gamepad-2':'<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="14" x2="14.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><path d="M6.5 7h11a4.5 4.5 0 0 1 4.4 5.5l-1.3 5a3 3 0 0 1-5.7.4l-.4-1H9.5l-.4 1a3 3 0 0 1-5.7-.4l-1.3-5A4.5 4.5 0 0 1 6.5 7Z"/>',
  'help-circle':'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-.9.8-1.8 1.2-1.8 2.3"/><path d="M12 16h.01"/>',
  'dice-5':'<rect width="16" height="16" x="4" y="4" rx="2"/><circle cx="8" cy="8" r=".8"/><circle cx="16" cy="8" r=".8"/><circle cx="12" cy="12" r=".8"/><circle cx="8" cy="16" r=".8"/><circle cx="16" cy="16" r=".8"/>',
  'calendar-days':'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  utensils:'<path d="M7 2v8a3 3 0 0 0 6 0V2"/><path d="M10 13v9"/><path d="M4 2v5M7 2v5M10 2v5"/><path d="M17 2v20"/><path d="M17 2a4 4 0 0 1 0 8"/>',
  coffee:'<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2"/><path d="M6 22h12"/><path d="M9 3c0 1 1 1 1 2M13 3c0 1 1 1 1 2"/>',
  clapperboard:'<path d="m3 3 18 0v18H3z"/><path d="m3 8 18 0"/><path d="m7 3 3 5M13 3l3 5M19 3l2 4"/><path d="m8 13 3 2-3 2Z"/>',
  dumbbell:'<path d="M6.5 6.5a2.5 2.5 0 0 0-3 3l7 7a2.5 2.5 0 0 0 3-3Z"/><path d="m14.5 9.5 1.7-1.7a2.5 2.5 0 0 1 3.5 3.5L18 13"/><path d="m3 14 4 4M7 10l4-4M14 17l4 4"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/>',
  gift:'<rect width="18" height="14" x="3" y="8" rx="2"/><path d="M12 8v14M3 12h18M12 8H7.5a2.5 2.5 0 1 1 2.5-2.5V8M12 8h4.5A2.5 2.5 0 1 0 14 5.5V8"/>',
  'globe-2':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  banknote:'<rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h.01M18 15h.01"/>',
  ticket:'<path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 0 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 4v2M13 18v2M13 10v4"/>'
  ,sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  waves:'<path d="M2 6c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.3 1"/><path d="M2 12c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.3 1"/><path d="M2 18c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.4 1 1.7-1 3.3-1 1.7 1 3.3 1"/>',
  trees:'<path d="m17 14 3-5h-2l2-4h-3l-2-3-2 3h-3l2 4h-2l3 5Z"/><path d="M15 14v8M9 22h12"/><path d="m7 18 2-4H7l2-4H6l-2-3-2 3h-2l2 4H2l2 4Z"/>',
  heart:'<path d="M20.8 8.6c0 5.5-8.8 10.4-8.8 10.4S3.2 14.1 3.2 8.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/>',
  crown:'<path d="m3 7 4 4 5-7 5 7 4-4-2 13H5Z"/><path d="M5 20h14"/>',
  rocket:'<path d="M4.5 16.5c-1.5 1.3-2 3.5-2 3.5s2.2-.5 3.5-2c.8-.8.8-2.1 0-2.9a2 2 0 0 0-1.5-.6Z"/><path d="m12 15-3-3a17 17 0 0 1 3-5c2-2 5-3 8-3 0 3-1 6-3 8a17 17 0 0 1-5 3Z"/><path d="m9 12-5 1 4 2M12 15l-1 5 4-4"/><circle cx="16" cy="8" r="1"/>',
  'building-2':'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M2 22h20M10 6h1M14 6h1M10 10h1M14 10h1M10 14h1M14 14h1M10 18h1M14 18h1"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 4 13C4 7 10 3 20 3c0 10-4 16-10 16Z"/><path d="M4 20c2.5-2.5 5.5-4.5 9-6.5"/>',
  type:'<path d="M4 7V4h16v3M12 4v16M8 20h8"/>',
  'calendar-range':'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2"/>',
  'circle-dollar-sign':'<circle cx="12" cy="12" r="9"/><path d="M16 8h-5.5a2.5 2.5 0 0 0 0 5H13a2.5 2.5 0 0 1 0 5H8M12 6v2M12 16v2"/>'
});

const BG_PRESETS = {
  'default':  {icon:'moon',       label:'Mặc định', css:'#171b21'},
  'aurora':   {icon:'sparkles',   label:'Aurora',   css:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)'},
  'sunset':   {icon:'sun',        label:'Sunset',   css:'linear-gradient(135deg,#ff6e7f,#bfe9ff)'},
  'ocean':    {icon:'waves',      label:'Ocean',    css:'linear-gradient(135deg,#2e3192,#1bffff)'},
  'forest':   {icon:'trees',      label:'Forest',   css:'linear-gradient(135deg,#134e5e,#71b280)'},
  'candy':    {icon:'heart',      label:'Candy',    css:'linear-gradient(135deg,#ff9a9e,#fad0c4,#fbc2eb)'},
  'noir':     {icon:'circle',     label:'Noir',     css:'linear-gradient(135deg,#000,#434343)'},
  'royal':    {icon:'crown',      label:'Royal',    css:'linear-gradient(135deg,#141e30,#243b55)'},
  'peach':    {icon:'sun',        label:'Peach',    css:'linear-gradient(135deg,#ffecd2,#fcb69f)'},
  'galaxy':   {icon:'rocket',     label:'Galaxy',   css:'radial-gradient(ellipse at bottom,#1b2735 0%,#090a0f 100%)'},
  'neon-city':{icon:'building-2', label:'Neon',     css:'linear-gradient(135deg,#0f0c29,#ff006e,#8338ec)'},
  'mint':     {icon:'leaf',       label:'Mint',     css:'linear-gradient(135deg,#a8edea,#fed6e3)'},
};

const PALETTES = {
  google:  ['#4285F4','#EA4335','#FBBC04','#34A853'],
  rainbow: ['#e53935','#fb8c00','#fdd835','#43a047','#00acc1','#3949ab','#8e24aa','#d81b60'],
  pastel:  ['#a8d8ea','#aa96da','#fcbad3','#ffffd2','#c9e4c5','#faedcb','#f7d1cd','#e8dff5'],
  neon:    ['#ff00ff','#00ffff','#ffff00','#00ff00','#ff8800','#ff0088','#8800ff','#0088ff'],
  mono:    ['#2c3e50','#34495e','#7f8c8d','#95a5a6','#bdc3c7','#5d6d7e','#4d5656','#616a6b'],
  brand:   ['#5d87b0','#78a4c7','#9bb9d0','#c7d8e3','#4f7da6','#6d9abb','#8aaec8','#3e6688'],
};
const DEFAULT_NAMES = ['Ali','Beatriz','Charles','Diya','Eric','Fatima','Gabriel','Hanna'];
const makeWheel = (name='Vòng 1') => ({
  id: uid(), name, type:'wheel',
  entries: DEFAULT_NAMES.map(n=>({id:uid(),name:n,image:null})),
  results: [], spinNo: 0, palette:'google',
  rotation:0, rigOne:'', schedule:[],
});
const DIGIT_COLORS = ['#4f6df5','#7c3aed','#ec4899','#f59e0b','#22c55e','#06b6d4','#ef4444','#a855f7','#eab308','#3b82f6','#f97316'];

const TEMPLATES = [
  {icon:'circle-check', name:'Có / Không', cat:'Quyết định', entries:['Có','Không']},
  {icon:'help-circle', name:'Có / Không / Có thể', cat:'Quyết định', entries:['Có','Không','Có thể']},
  {icon:'dice-5', name:'1 - 6 (xúc xắc)', cat:'Số', entries:['1','2','3','4','5','6']},
  {icon:'list-ordered', name:'1 - 10', cat:'Số', entries:Array.from({length:10},(_,i)=>String(i+1))},
  {icon:'hash', name:'1 - 100', cat:'Số', entries:Array.from({length:100},(_,i)=>String(i+1))},
  {icon:'type', name:'A - Z', cat:'Chữ cái', entries:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')},
  {icon:'calendar-days', name:'Thứ 2 - Chủ nhật', cat:'Thời gian', entries:['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật']},
  {icon:'calendar-range', name:'12 tháng', cat:'Thời gian', entries:Array.from({length:12},(_,i)=>'Tháng '+(i+1))},
  {icon:'utensils', name:'Ăn gì hôm nay', cat:'Ẩm thực', entries:['🍜 Phở','🍚 Cơm tấm','🍝 Mì Ý','🍔 Burger','🍕 Pizza','🍣 Sushi','🌮 Taco','🥗 Salad','🍛 Cà ri','🍲 Lẩu','🌭 Hotdog','🍱 Cơm bento']},
  {icon:'coffee', name:'Uống gì', cat:'Ẩm thực', entries:['☕ Cà phê','🍵 Trà','🧋 Trà sữa','🥤 Coca','🧃 Nước ép','🥛 Sữa','🍺 Bia','🍷 Rượu vang']},
  {icon:'clapperboard', name:'Thể loại phim', cat:'Giải trí', entries:['Hành động','Hài','Tình cảm','Kinh dị','Khoa học viễn tưởng','Hoạt hình','Tài liệu','Trinh thám','Fantasy']},
  {icon:'dumbbell', name:'Bài tập thể dục', cat:'Sức khỏe', entries:['Push-up','Squat','Plank','Lunges','Burpee','Jumping jacks','Sit-up','Mountain climber']},
  {icon:'smile', name:'Cảm xúc', cat:'Khác', entries:['😀 Vui','😢 Buồn','😡 Giận','😨 Sợ','😲 Ngạc nhiên','😍 Yêu','😴 Buồn ngủ','🤔 Suy nghĩ']},
  {icon:'trophy', name:'Giải thưởng', cat:'Sự kiện', entries:['🥇 Giải nhất','🥈 Giải nhì','🥉 Giải ba','🎁 Giải khuyến khích','💫 Giải may mắn']},
  {icon:'users-round', name:'Chia 2 đội', cat:'Chia đội', entries:['Đội A','Đội B']},
  {icon:'users-round', name:'Chia 4 đội', cat:'Chia đội', entries:['Đội Đỏ','Đội Xanh','Đội Vàng','Đội Tím']},
  {icon:'palette', name:'Màu sắc', cat:'Khác', entries:['Đỏ','Cam','Vàng','Xanh lá','Xanh dương','Chàm','Tím','Hồng']},
  {icon:'globe-2', name:'Châu lục', cat:'Địa lý', entries:['Châu Á','Châu Âu','Châu Phi','Bắc Mỹ','Nam Mỹ','Châu Đại Dương','Nam Cực']},
  {icon:'banknote', name:'Xổ số 3 số', cat:'Số', type:'numbers', digitCount:3, count:1},
  {icon:'slot-machine', name:'Xổ số 6 số', cat:'Số', type:'numbers', digitCount:6, count:1},
  {icon:'dice-5', name:'Lô 5 giải × 2 số', cat:'Số', type:'numbers', digitCount:2, count:5},
];
const TEMPLATE_LABELS = [
  {name:{vi:'Có / Không',en:'Yes / No'},cat:{vi:'Quyết định',en:'Decision'}}, {name:{vi:'Có / Không / Có thể',en:'Yes / No / Maybe'},cat:{vi:'Quyết định',en:'Decision'}},
  {name:{vi:'1 - 6 (xúc xắc)',en:'1 - 6 (dice)'},cat:{vi:'Số',en:'Numbers'}}, {name:{vi:'1 - 10',en:'1 - 10'},cat:{vi:'Số',en:'Numbers'}}, {name:{vi:'1 - 100',en:'1 - 100'},cat:{vi:'Số',en:'Numbers'}},
  {name:{vi:'A - Z',en:'A - Z'},cat:{vi:'Chữ cái',en:'Letters'}}, {name:{vi:'Thứ 2 - Chủ nhật',en:'Monday - Sunday'},cat:{vi:'Thời gian',en:'Time'}}, {name:{vi:'12 tháng',en:'12 months'},cat:{vi:'Thời gian',en:'Time'}},
  {name:{vi:'Ăn gì hôm nay',en:'What to eat'},cat:{vi:'Ẩm thực',en:'Food'}}, {name:{vi:'Uống gì',en:'What to drink'},cat:{vi:'Ẩm thực',en:'Food'}}, {name:{vi:'Thể loại phim',en:'Movie genres'},cat:{vi:'Giải trí',en:'Entertainment'}},
  {name:{vi:'Bài tập thể dục',en:'Workout'},cat:{vi:'Sức khỏe',en:'Health'}}, {name:{vi:'Cảm xúc',en:'Feelings'},cat:{vi:'Khác',en:'Other'}}, {name:{vi:'Giải thưởng',en:'Prizes'},cat:{vi:'Sự kiện',en:'Events'}},
  {name:{vi:'Chia 2 đội',en:'Split into 2 teams'},cat:{vi:'Chia đội',en:'Team split'}}, {name:{vi:'Chia 4 đội',en:'Split into 4 teams'},cat:{vi:'Chia đội',en:'Team split'}}, {name:{vi:'Màu sắc',en:'Colors'},cat:{vi:'Khác',en:'Other'}},
  {name:{vi:'Châu lục',en:'Continents'},cat:{vi:'Địa lý',en:'Geography'}}, {name:{vi:'Xổ số 3 số',en:'3-digit lottery'},cat:{vi:'Số',en:'Numbers'}}, {name:{vi:'Xổ số 6 số',en:'6-digit lottery'},cat:{vi:'Số',en:'Numbers'}}, {name:{vi:'Lô 5 giải × 2 số',en:'5 prizes × 2 digits'},cat:{vi:'Số',en:'Numbers'}}
];
const TEMPLATE_ENTRIES = [
  {vi:['Có','Không'],en:['Yes','No']}, {vi:['Có','Không','Có thể'],en:['Yes','No','Maybe']}, null, null, null, null,
  {vi:['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'],en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']},
  {vi:Array.from({length:12},(_,i)=>'Tháng '+(i+1)),en:['January','February','March','April','May','June','July','August','September','October','November','December']},
  {vi:['🍜 Phở','🍚 Cơm tấm','🍝 Mì Ý','🍔 Burger','🍕 Pizza','🍣 Sushi','🌮 Taco','🥗 Salad','🍛 Cà ri','🍲 Lẩu','🌭 Hotdog','🍱 Cơm bento'],en:['🍜 Pho','🍚 Broken rice','🍝 Pasta','🍔 Burger','🍕 Pizza','🍣 Sushi','🌮 Taco','🥗 Salad','🍛 Curry','🍲 Hot pot','🌭 Hot dog','🍱 Bento']},
  {vi:['☕ Cà phê','🍵 Trà','🧋 Trà sữa','🥤 Coca','🧃 Nước ép','🥛 Sữa','🍺 Bia','🍷 Rượu vang'],en:['☕ Coffee','🍵 Tea','🧋 Milk tea','🥤 Cola','🧃 Juice','🥛 Milk','🍺 Beer','🍷 Wine']},
  {vi:['Hành động','Hài','Tình cảm','Kinh dị','Khoa học viễn tưởng','Hoạt hình','Tài liệu','Trinh thám','Fantasy'],en:['Action','Comedy','Romance','Horror','Sci-fi','Animation','Documentary','Mystery','Fantasy']},
  null,
  {vi:['😀 Vui','😢 Buồn','😡 Giận','😨 Sợ','😲 Ngạc nhiên','😍 Yêu','😴 Buồn ngủ','🤔 Suy nghĩ'],en:['😀 Happy','😢 Sad','😡 Angry','😨 Fear','😲 Surprised','😍 Love','😴 Sleepy','🤔 Thinking']},
  {vi:['🥇 Giải nhất','🥈 Giải nhì','🥉 Giải ba','🎁 Giải khuyến khích','💫 Giải may mắn'],en:['🥇 First prize','🥈 Second prize','🥉 Third prize','🎁 Consolation prize','💫 Lucky prize']},
  {vi:['Đội A','Đội B'],en:['Team A','Team B']}, {vi:['Đội Đỏ','Đội Xanh','Đội Vàng','Đội Tím'],en:['Red team','Blue team','Yellow team','Purple team']},
  {vi:['Đỏ','Cam','Vàng','Xanh lá','Xanh dương','Chàm','Tím','Hồng'],en:['Red','Orange','Yellow','Green','Blue','Indigo','Purple','Pink']},
  {vi:['Châu Á','Châu Âu','Châu Phi','Bắc Mỹ','Nam Mỹ','Châu Đại Dương','Nam Cực'],en:['Asia','Europe','Africa','North America','South America','Oceania','Antarctica']},
  null, null, null
];
const makeRollerWheel = (name='Con lăn 1') => ({
  id: uid(), name, type:'roller',
  entries: DEFAULT_NAMES.map(n=>({id:uid(),name:n,image:null})),
  palette:'google',
  rollerDir:'horizontal', // 'horizontal' | 'vertical'
  results:[], spinNo:0,
  rigOne:'', schedule:[],
});
const makeRangeWheel = (name='Quay dải 1') => ({
  id: uid(), name, type:'range',
  rangeMin:0, rangeMax:100, rangeStep:1,
  rangeDecimals:0, // số chữ số thập phân
  rangePrefix:'', rangeSuffix:'',
  rangeColor:'#4f6df5',
  rangePool:[], // nếu có → chỉ pick từ list
  results:[], spinNo:0,
  rangeRig:'', schedule:[],
});
const makeNumWheel = (name='Quay số 1') => ({
  id: uid(), name, type:'numbers',
  digitCount:3, count:1, digitMin:0, digitMax:9,
  digitColors: DIGIT_COLORS.slice(0,3),
  digitSet:'', // if empty → dùng digitMin..digitMax; nếu có → dùng ký tự tuỳ chỉnh
  separator:' × ', prefix:'', suffix:'',
  bgColor:'#0a0c18', durMul:1,
  spinStyle:'stagger', // 'stagger' | 'together' | 'sequential'
  showResult:true, allowDup:true,
  numPool:[], // danh sách kết quả cố định (VD ["NV001","NV042","ADMIN-01"])
  padChar:' ',
  results:[], spinNo:0,
  numRig:'', schedule:[], // schedule per number: {spinIndex, number}
});

const I18N = {
  vi: {
    'meta.title':'Spin & Win — Vòng Quay May Mắn & Bốc Thăm Ngẫu Nhiên',
    'language.label':'Ngôn ngữ',
    'mode.manual':'Thủ công', 'mode.together':'Cùng lúc', 'mode.sequential':'Lần lượt', 'mode.spinAll':'Quay tất cả', 'mode.manualTitle':'Từng vòng bấm SPIN riêng', 'mode.togetherTitle':'Quay tất cả cùng lúc', 'mode.sequentialTitle':'Quay lần lượt, chờ vòng trước xong',
    'nav.wheel':'Vòng quay', 'nav.number':'Quay số', 'nav.range':'Quay dải', 'nav.roller':'Con lăn', 'nav.templates':'Mẫu', 'nav.teams':'Chia đội', 'nav.sessions':'Sessions', 'nav.qr':'QR', 'nav.customize':'Tùy chỉnh', 'nav.mobileTools':'Công cụ', 'nav.mobileConfig':'Cấu hình',
    'nav.theme':'Sáng / Tối', 'nav.fullscreen':'Toàn màn hình', 'nav.sound':'Âm thanh', 'aside.currentWheel':'Vòng đang chỉnh sửa', 'aside.rename':'Đổi tên',
    'tabs.entries':'Mục', 'tabs.results':'Kết quả', 'toolbar.shuffle':'Xáo trộn', 'toolbar.sort':'Sắp xếp', 'toolbar.open':'Mở', 'toolbar.save':'Lưu', 'toolbar.clear':'Xoá',
    'num.configure':'Cấu hình chi tiết', 'entries.placeholder':'Nhập tên vào đây, mỗi dòng một tên...\n\nThêm ảnh:  Tên | https://link-anh.png',
    'results.undo':'Undo', 'results.stats':'Thống kê', 'results.clear':'Xoá', 'results.export':'Export', 'results.count':'{count} kết quả', 'warning.share':'PHÁT HIỆN CHIA SẺ MÀN HÌNH — Panel điều khiển đã bị tắt',
    'seo.title':'Vòng quay may mắn và bốc thăm ngẫu nhiên miễn phí', 'seo.lead':'Spin & Win là công cụ trực tuyến giúp bạn tạo vòng quay từ danh sách tên hoặc lựa chọn, quay số ngẫu nhiên, chia đội và đọc tên bằng TTS. Không cần đăng ký, phù hợp cho giải trí, lớp học, team building và các sự kiện hợp pháp.', 'seo.whatTitle':'Bạn có thể làm gì với Spin & Win?', 'seo.whatText':'Tạo nhiều vòng quay, nhập dữ liệu nhanh, xáo trộn danh sách, lưu kịch bản, chia sẻ bằng QR và mở overlay riêng cho trình chiếu hoặc OBS.', 'seo.featuresTitle':'Tính năng chính', 'seo.featureWheel':'Vòng quay tên và hình ảnh ngẫu nhiên', 'seo.featureNumber':'Quay số theo cấu hình hoặc danh sách có sẵn', 'seo.featureTeams':'Chia đội tự động và cân bằng', 'seo.featureExtras':'Âm thanh, TTS, giao diện sáng/tối và chia sẻ QR', 'seo.note':'Spin & Win chỉ là công cụ hỗ trợ giải trí và tổ chức hoạt động hợp pháp. Không sử dụng cho cá cược, cờ bạc, đổi thưởng, gian lận hoặc mục đích vi phạm pháp luật.',
    'policy.open':'Đọc quy định sử dụng', 'policy.title':'Quy định sử dụng Spin & Win', 'policy.lead':'Vui lòng đọc các nguyên tắc sử dụng dưới đây. Bạn vẫn có thể sử dụng web dù đồng ý hay không đồng ý với nội dung này.', 'policy.purposeTitle':'1. Mục đích sử dụng', 'policy.purposeText':'Spin & Win được cung cấp cho mục đích giải trí, random picker, bốc thăm, chia đội và các hoạt động hợp pháp.', 'policy.prohibitedTitle':'2. Hành vi không được phép', 'policy.prohibitedText':'Không sử dụng web cho hành vi vi phạm pháp luật, cá cược, đặt cược ăn tiền, đổi thưởng, xổ số hoặc cờ bạc trá hình; không gian lận, lừa đảo hoặc giả mạo kết quả.', 'policy.responsibilityTitle':'3. Trách nhiệm của người dùng', 'policy.responsibilityText':'Người dùng tự chịu trách nhiệm về mục đích sử dụng, nội dung nhập vào và quyền sử dụng tên, hình ảnh, âm thanh hoặc dữ liệu của bên thứ ba.', 'policy.resultTitle':'4. Kết quả và quyết định', 'policy.resultText':'Kết quả ngẫu nhiên chỉ hỗ trợ giải trí và vận hành sự kiện. Hãy tự kiểm tra và chịu trách nhiệm trước khi dùng kết quả cho quyết định quan trọng.', 'policy.ownerTitle':'5. Quyền của chủ web', 'policy.ownerText':'Chủ web có quyền thay đổi quy định, từ chối hỗ trợ, hạn chế hoặc ngừng quyền truy cập và gỡ nội dung có dấu hiệu vi phạm hoặc lạm dụng.', 'policy.disclaimerTitle':'6. Giới hạn trách nhiệm', 'policy.disclaimerText':'Trong phạm vi pháp luật cho phép, chủ web không chịu trách nhiệm về việc sử dụng sai mục đích, tranh chấp giữa các bên, nội dung do người dùng nhập hoặc gián đoạn do thiết bị, trình duyệt, mạng và dịch vụ bên ngoài.', 'policy.dataTitle':'7. Dữ liệu trên trình duyệt', 'policy.dataText':'Cấu hình và dữ liệu vận hành có thể được lưu cục bộ trong trình duyệt. Người dùng tự chịu trách nhiệm khi dùng thiết bị chung, xóa dữ liệu trình duyệt hoặc mất dữ liệu cục bộ.', 'policy.updateTitle':'8. Cập nhật quy định', 'policy.updateText':'Quy định có thể được cập nhật khi cần. Nội dung mới sẽ được hiển thị tại popup này để người dùng tiện theo dõi.', 'policy.footer':'Quy định này là thông báo sử dụng trên giao diện và không thay thế việc rà soát pháp lý chuyên nghiệp.', 'policy.close':'Đã hiểu, đóng',
    'nav.home':'Trang chủ', 'nav.deviceInfo':'Thông tin máy', 'common.saved':'Đã lưu', 'nav.duckLink':'Đua vịt', 'nav.duckTitle':'Đua vịt ngẫu nhiên', 'common.ok':'OK', 'common.cancel':'Huỷ', 'common.close':'Đóng', 'common.copy':'Copy', 'common.delete':'Xoá', 'common.apply':'Áp dụng', 'common.test':'Test', 'common.random':'Random',
    'result.title':'Kết quả', 'result.remove':'Xoá tên này', 'result.winnersCount':'{count} người thắng cuộc', 'suspense.default':'Người thắng là...',
    'customize.title':'Tùy chỉnh', 'customize.spinTab':'Trong khi quay', 'customize.afterTab':'Sau khi quay', 'customize.lookTab':'Giao diện',
    'settings.duration':'Thời gian quay', 'settings.volume':'Âm lượng', 'settings.tickEnabled':'Bật âm thanh khi quay', 'settings.tickType':'Loại âm quay', 'settings.uploadTick':'Upload âm quay', 'settings.uploadWin':'Upload âm thắng',
    'settings.audioUrl':'hoặc dán URL audio', 'settings.countdown':'Đếm ngược 3-2-1 trước khi quay', 'settings.sequentialDelay':'Delay 1s giữa các vòng khi Sequential',
    'settings.confetti':'Bắn pháo hoa khi trúng', 'settings.winSound':'Phát âm chiến thắng', 'settings.winType':'Loại âm thắng', 'settings.popup':'Hiển thị popup kết quả',
    'settings.message':'Tin nhắn', 'settings.suspense':'Suspense: pause với "Winner is..." trước khi hiện tên', 'settings.suspenseSeconds':'Suspense (giây)', 'settings.suspenseText':'Text suspense',
    'settings.removeWinner':'Tự xoá người thắng khỏi vòng', 'settings.autoClose':'Tự đóng popup sau 5s', 'settings.tts':'Đọc tên người thắng (Text-to-Speech)', 'settings.voice':'Giọng đọc', 'settings.readSpeed':'Tốc độ đọc',
    'settings.autoSpin':'Tự động quay lại sau khi trúng', 'settings.autoSpinDelay':'Khoảng cách (giây)', 'settings.tick':'Tick tắc', 'settings.woosh':'Woosh', 'settings.race':'Race', 'settings.roulette':'Roulette',
    'settings.drumRoll':'Drum roll', 'settings.bell':'Bell', 'settings.custom':'Custom', 'settings.fanfare':'Fanfare', 'settings.applause':'Vỗ tay', 'settings.casino':'Casino', 'settings.ding':'Ding', 'settings.coin':'Coin', 'settings.laser':'Laser',
    'look.palette':'Bảng màu vòng', 'look.google':'Google', 'look.rainbow':'Cầu vồng', 'look.pastel':'Pastel', 'look.neon':'Neon', 'look.mono':'Mono', 'look.brand':'Brand',
    'look.showLabel':'Hiển thị tên trên vòng quay', 'look.showBorder':'Đường viền giữa các phần', 'numbers.using':'Đang dùng loại', 'numbers.type':'Quay số', 'numbers.hint':'— bấm cấu hình trên card vòng để tuỳ chỉnh bảng màu, background, style riêng cho mỗi vòng số.',
    'admin.title':'Bảo mật admin (dev)', 'admin.password':'Mật khẩu admin', 'admin.passwordPlaceholder':'Để trống = không khoá', 'admin.save':'Lưu',
    'image.title':'Xuất ảnh vòng quay', 'image.png':'Tải PNG', 'image.jpg':'Tải JPG', 'image.copy':'Copy clipboard',
    'overlay.title':'Chế độ Overlay (OBS / Streaming)', 'overlay.description':'Mở URL riêng chỉ hiển thị vòng quay, không header/aside, nền trong suốt — thêm vào OBS làm Browser Source, đặt trên video của bạn.', 'overlay.open':'Mở tab overlay', 'overlay.copy':'Copy URL',
    'background.title':'Nền website', 'background.preset':'Preset', 'background.default':'Mặc định', 'background.aurora':'Aurora', 'background.sunset':'Sunset', 'background.ocean':'Ocean', 'background.forest':'Forest', 'background.candy':'Candy', 'background.noir':'Noir', 'background.royal':'Royal', 'background.peach':'Peach', 'background.galaxy':'Galaxy', 'background.neon-city':'Neon', 'background.mint':'Mint', 'background.customType':'Kiểu tùy chỉnh', 'background.solid':'Màu đặc', 'background.gradient':'Gradient 2 màu', 'background.image':'Ảnh URL', 'background.upload':'Upload ảnh', 'background.color':'Chọn màu', 'background.twoColors':'2 màu', 'background.imageUrl':'URL ảnh', 'background.file':'File', 'background.overlay':'Độ mờ overlay', 'background.reset':'Reset về mặc định',
    'sessions.title':'Sessions — Lưu / Load kịch bản', 'sessions.description':'Lưu toàn bộ vòng quay + cấu hình dưới 1 tên. Load lại khi cần dùng cho event khác nhau.', 'sessions.namePlaceholder':'Tên session (VD: Event Tết 2026)', 'sessions.saveCurrent':'Lưu hiện tại', 'sessions.export':'Export session JSON', 'sessions.import':'Import từ file', 'sessions.load':'Load', 'sessions.wheelsCount':'{count} vòng · {date}',
    'qr.title':'QR Share', 'qr.description':'Quét bằng điện thoại để mở vòng quay trên thiết bị khác',
    'teams.title':'Chia đội tự động', 'teams.description':'Dán danh sách người → chọn cách chia → nhận kết quả ngẫu nhiên cân bằng.', 'teams.names':'Danh sách', 'teams.namesPlaceholder':'Mỗi dòng 1 tên...', 'teams.method':'Cách chia', 'teams.fixed':'Số đội cố định', 'teams.perTeam':'Số người / đội', 'teams.count':'Số đội', 'teams.people':'Số người / đội', 'teams.teamNames':'Tên đội', 'teams.teamNamesPlaceholder':'VD: Đội A, Đội B, Đội C (để trống → tự đặt)', 'teams.randomize':'Chia ngẫu nhiên', 'teams.copy':'Copy kết quả',
    'templates.title':'Mẫu vòng quay có sẵn', 'templates.description':'Click 1 mẫu để tạo vòng quay mới.', 'stats.title':'Thống kê người thắng', 'number.configTitle':'Cấu hình chi tiết vòng quay số',
    'wheel.type':'Vòng quay', 'wheel.name':'Tên vòng quay', 'wheel.nameType':'Vòng quay tên', 'wheel.typeRange':'Dải số', 'wheel.typeRoller':'Con lăn', 'wheel.items':'mục', 'wheel.spins':'lượt', 'wheel.spin':'SPIN', 'wheel.clickToSpin':'Click để quay', 'wheel.duplicate':'Nhân bản', 'wheel.delete':'Xoá', 'wheel.itemsCount':'{count} mục', 'wheel.addNames':'Thêm tên', 'number.columnTitle':'Cột {count}',
    'range.type':'Dải số', 'range.name':'Quay dải', 'range.configure':'Cấu hình dải', 'range.from':'Từ', 'range.to':'Đến', 'range.step':'Bước', 'range.color':'Màu', 'range.meta':'Dải: {min} → {max} · bước {step}', 'range.summary':'[Quay dải số]\n\nDải: {min} → {max}\nBước: {step}\nĐịnh dạng: {decimals} số thập phân\nPrefix/Suffix: "{prefix}" ... "{suffix}"\n\n→ Bấm Cấu hình dải để cấu hình nâng cao\n→ Chỉnh dải, bước, màu trực tiếp trên card', 'range.decimalsPrompt':'Số chữ số thập phân (0 = số nguyên):', 'range.prefixPrompt':'Tiền tố (VD: "$" hoặc để trống):', 'range.suffixPrompt':'Hậu tố (VD: "đ" hoặc để trống):',
    'roller.type':'Con lăn', 'roller.name':'Con lăn', 'roller.direction':'Hướng', 'roller.horizontal':'Ngang', 'roller.vertical':'Dọc', 'roller.palette':'Bảng màu', 'roller.empty':'Chưa có mục',
    'number.digits':'chữ số', 'number.columns':'Số chữ số / cột', 'number.groups':'Số nhóm (nhân)', 'number.chooseList':'Chọn từ danh sách', 'number.orType':'Hoặc gõ tay', 'number.manual':'Số trúng', 'number.manualPlaceholder':'Gõ nguyên chuỗi (VD: NV001)', 'number.listPlaceholder':'Số VD: 042|123', 'number.randomPlaceholder':'VD: 042 hoặc 042|123 nếu nhiều nhóm', 'number.poolHeading':'Danh sách kết quả cố định', 'number.poolDescription':'Dán danh sách mã/tên (1 dòng 1 giá trị). Slot chỉ dừng ở 1 trong các giá trị này. Hỗ trợ cả số + chữ + ký hiệu.', 'number.poolCount':'Đang dùng {count} giá trị', 'number.noPool':'Chưa dùng (đang random tự do)', 'number.autoDigits':'Tự động theo danh sách', 'number.advanced':'Để cấu hình nâng cao', 'number.randomHeading':'Random tự do (khi không dùng danh sách):', 'number.disabledHeading':'Vô hiệu khi dùng danh sách:', 'number.digitMin':'Digit min', 'number.digitMax':'Digit max', 'number.charset':'Bộ ký tự', 'number.charsetPlaceholder':'Để trống dùng min-max. VD: 0123456789 hoặc ABCDEF hoặc XO', 'number.zeroToNine':'Số 0-9', 'number.hex':'Hex', 'number.binary':'Nhị phân', 'number.alphabet':'A-Z', 'number.dice':'Xúc xắc', 'number.cards':'Bài', 'number.slot':'Slot', 'number.separator':'Dấu phân cách', 'number.prefix':'Tiền tố', 'number.suffix':'Hậu tố', 'number.prefixSuffix':'Tiền tố / Hậu tố', 'number.bgColor':'Màu nền slot', 'number.columnColors':'Màu từng cột', 'number.durationMultiplier':'Tốc độ quay ×', 'number.spinStyle':'Kiểu quay', 'number.stagger':'Lệch nhịp', 'number.staggerDefault':'Lệch nhịp (mặc định)', 'number.together':'Cùng lúc', 'number.sequential':'Từng số một', 'number.staggerDescription':'các số dừng lệch nhau chút', 'number.togetherDescription':'tất cả số dừng đúng cùng thời điểm', 'number.sequentialDescription':'số 1 dừng xong mới đến số 2, rồi số 3...', 'number.showResult':'Hiển thị text kết quả dưới slot', 'number.preview':'Preview kết quả', 'number.allowDup':'Cho phép trùng số', 'number.padChar':'Ký tự đệm', 'number.applyList':'Áp dụng', 'number.clearList':'Bỏ danh sách',
    'status.light':'☀️ Chế độ sáng', 'status.dark':'🌙 Chế độ tối', 'status.shareClosed':'🔴 Đã đóng panel', 'status.needOneWheel':'⚠️ Phải có ít nhất 1 vòng', 'status.needTwoPeople':'⚠️ Cần ≥ 2 người', 'status.noResult':'Chưa có kết quả', 'status.noUndo':'Không có gì để undo', 'status.copied':'📋 Đã copy', 'status.saved':'💾 Đã lưu', 'status.loaded':'📂 Đã load', 'status.imported':'✅ Đã import', 'status.applied':'✅ Đã áp dụng', 'status.created':'✅ Đã tạo', 'status.downloaded':'📥 Đã tải xuống', 'status.cleared':'🗑 Đã xoá', 'status.wrongPassword':'❌ Sai password', 'status.shareActive':'🔴 Đang share', 'status.popupBlocked':'⚠️ Popup bị chặn', 'status.public':'👁 Public', 'status.admin':'🔓 Admin', 'status.clearAll':'🚨 CLEAR', 'status.emptyList':'⚠️ Danh sách trống', 'status.invalidChars':'⚠️ Bộ ký tự không hợp lệ', 'status.onlyNameWheel':'⚠️ Chỉ hỗ trợ Vòng quay tên', 'status.invalidFile':'File không hợp lệ: {error}', 'status.fileTooLarge':'File quá lớn (>5MB). Chọn ảnh nhỏ hơn hoặc nén trước.', 'status.customAudioRequired':'⚠️ Upload file / dán URL trước', 'status.noStats':'Chưa có kết quả nào', 'status.applyValues':'✅ Đã áp dụng {count} giá trị ({maxLen} ký tự)', 'status.removedValues':'🗑 Đã bỏ danh sách — về random tự do', 'status.uploadedTick':'🎵 Đã upload âm quay: {name}', 'status.setTickUrl':'🎵 Đã set URL âm quay', 'status.uploadedWin':'🎉 Đã upload âm thắng: {name}', 'status.setWinUrl':'🎉 Đã set URL âm thắng', 'status.createdTemplate':'✅ Đã tạo: {name}', 'status.undo':'↺ Undo: {name}', 'status.closedShare':'🔴 Đã đóng panel',
    'stats.totalSpins':'Tổng số lần quay', 'stats.times':'lần', 'empty.results':'Chưa có kết quả', 'empty.schedules':'Chưa có kịch bản', 'empty.wheels':'Chưa có vòng nào', 'empty.sessions':'Chưa có session nào lưu', 'auto.voice':'Auto (tiếng Việt nếu có)', 'auto.voiceEn':'Auto (English if available)',
    'teams.peopleCount':'{count} người', 'teams.teamNameDefault':'Đội {letter}', 'empty.resultHint':'Bấm SPIN để bắt đầu quay và xem lịch sử kết quả tại đây.', 'empty.spinNow':'Quay ngay', 'qr.error':'Không tải được QR (offline?). Copy URL:',
    'dialog.notice':'Thông báo', 'dialog.confirm':'Xác nhận', 'dialog.success':'Thành công', 'dialog.adminAuth':'Xác thực',
    'confirm.switchToRange':'Đang có loại vòng khác.\n\nChỉ có thể dùng 1 loại vòng cùng lúc. Xoá tất cả vòng hiện có và tạo Quay dải mới?', 'confirm.switchToRoller':'Đang có loại vòng khác.\n\nChỉ có thể dùng 1 loại vòng cùng lúc. Xoá tất cả vòng hiện có và tạo Con lăn mới?',
    'status.sessionNameRequired':'⚠️ Nhập tên session', 'status.importedNames':'✅ Đã nhập {count} tên', 'status.wheelEmpty':'⚠️ Vòng {name} chưa có tên', 'status.appliedImage':'✅ Đã áp dụng ảnh', 'status.copyImageUnsupported':'⚠️ Trình duyệt không hỗ trợ copy ảnh: {error}', 'status.error':'❌ Lỗi: {error}', 'status.passwordSet':'🔒 Đã đặt mật khẩu', 'status.passwordRemoved':'🔓 Đã bỏ khoá', 'status.clearedAudio':'🗑 Đã xoá âm {kind}', 'status.copiedWithValue':'📋 Đã copy: {value}', 'status.openedOverlay':'📺 Đã mở tab overlay', 'status.copiedQr':'📋 Đã copy', 'status.copiedOverlay':'📋 Đã copy URL cho OBS Browser Source', 'status.downloadedImage':'📥 Đã tải xuống', 'status.largeFile':'File {size}MB khá lớn, có thể chậm. Tiếp tục?', 'status.godMode':'🎮 God', 'status.panic':'🚨 CLEAR',
    'confirm.switchToNumber':'Đang có "Vòng quay tên".\n\nChỉ có thể dùng 1 loại vòng cùng lúc. Xoá tất cả vòng quay tên hiện có và tạo Vòng quay số mới?', 'confirm.switchToWheel':'Đang có vòng loại "Quay số".\n\nChỉ có thể dùng 1 loại vòng cùng lúc. Xoá tất cả vòng quay số hiện có và tạo Vòng quay mới?', 'confirm.deleteWheel':'Xoá vòng "{name}"?', 'confirm.clearEntries':'Xoá tất cả tên trong vòng này?', 'confirm.clearResults':'Xoá lịch sử kết quả của TẤT CẢ vòng?', 'confirm.clearStorage':'Xoá SẠCH localStorage và reload?', 'confirm.templateType':'Mẫu này là loại "{type}".\n\nĐang có vòng loại khác. Xoá tất cả và tạo mẫu mới?', 'confirm.loadSession':'Load session "{name}"? Sẽ ghi đè config hiện tại.', 'confirm.deleteSession':'Xoá session "{name}"?', 'confirm.importSession':'Import {count} vòng từ file? Sẽ ghi đè hiện tại?', 'prompt.rename':'Nhập tên vòng quay:', 'prompt.renameTitle':'Đổi tên vòng'
  },
  en: {
    'meta.title':'Spin & Win — Free Lucky Wheel and Random Picker', 'language.label':'Language',
    'mode.manual':'Manual', 'mode.together':'Together', 'mode.sequential':'Sequential', 'mode.spinAll':'Spin all', 'mode.manualTitle':'Spin each wheel separately', 'mode.togetherTitle':'Spin all wheels together', 'mode.sequentialTitle':'Spin in sequence, waiting for the previous wheel',
    'nav.wheel':'Wheel', 'nav.number':'Number', 'nav.range':'Range', 'nav.roller':'Roller', 'nav.templates':'Templates', 'nav.teams':'Team split', 'nav.sessions':'Sessions', 'nav.qr':'QR', 'nav.customize':'Customize', 'nav.mobileTools':'Tools', 'nav.mobileConfig':'Configure',
    'nav.theme':'Light / Dark', 'nav.fullscreen':'Fullscreen', 'nav.sound':'Sound', 'aside.currentWheel':'Wheel being edited', 'aside.rename':'Rename',
    'tabs.entries':'Entries', 'tabs.results':'Results', 'toolbar.shuffle':'Shuffle', 'toolbar.sort':'Sort', 'toolbar.open':'Open', 'toolbar.save':'Save', 'toolbar.clear':'Clear',
    'num.configure':'Detailed settings', 'entries.placeholder':'Enter names here, one name per line...\n\nAdd an image:  Name | https://image-link.png',
    'results.undo':'Undo', 'results.stats':'Statistics', 'results.clear':'Clear', 'results.export':'Export', 'results.count':'{count} results', 'warning.share':'SCREEN SHARING DETECTED — Control panel disabled',
    'seo.title':'Free lucky wheel and random picker', 'seo.lead':'Spin & Win is an online tool for creating wheels from names or choices, picking random numbers, splitting teams and reading names with TTS. No registration is required; it is suitable for entertainment, classrooms, team building and lawful events.', 'seo.whatTitle':'What can you do with Spin & Win?', 'seo.whatText':'Create multiple wheels, enter data quickly, shuffle lists, save scenarios, share by QR and open a separate overlay for presentations or OBS.', 'seo.featuresTitle':'Key features', 'seo.featureWheel':'Random name and image wheel', 'seo.featureNumber':'Number picker from settings or a prepared list', 'seo.featureTeams':'Automatic, balanced team split', 'seo.featureExtras':'Sound, TTS, light/dark themes and QR sharing', 'seo.note':'Spin & Win is a tool for entertainment and lawful activities only. Do not use it for betting, gambling, prize exchange, fraud or unlawful purposes.',
    'policy.open':'Read usage rules', 'policy.title':'Spin & Win usage rules', 'policy.lead':'Please read the principles below. You can continue using the website whether you agree or disagree with this content.', 'policy.purposeTitle':'1. Purpose of use', 'policy.purposeText':'Spin & Win is provided for entertainment, random picker, drawing, team splitting and other lawful activities.', 'policy.prohibitedTitle':'2. Prohibited use', 'policy.prohibitedText':'Do not use the website for unlawful conduct, gambling, cash betting, prize exchange, disguised lottery or gambling; do not cheat, defraud or falsify results.', 'policy.responsibilityTitle':'3. User responsibility', 'policy.responsibilityText':'Users are responsible for their purpose of use, submitted content and the right to use names, images, audio or data belonging to third parties.', 'policy.resultTitle':'4. Results and decisions', 'policy.resultText':'Random results only support entertainment and event operations. Verify the result yourself and take responsibility before using it for an important decision.', 'policy.ownerTitle':'5. Website owner rights', 'policy.ownerText':'The website owner may change these rules, refuse support, restrict or stop access, and remove content that appears to violate the rules or abuse the service.', 'policy.disclaimerTitle':'6. Liability limits', 'policy.disclaimerText':'To the extent permitted by law, the website owner is not responsible for misuse, disputes between parties, user-submitted content, or interruptions caused by devices, browsers, networks or external services.', 'policy.dataTitle':'7. Browser data', 'policy.dataText':'Configuration and operational data may be stored locally in the browser. Users are responsible for shared devices, clearing browser data or losing local data.', 'policy.updateTitle':'8. Rule updates', 'policy.updateText':'These rules may be updated when needed. New content will be shown in this popup for users to review.', 'policy.footer':'These rules are an on-screen usage notice and do not replace professional legal review.', 'policy.close':'Understood, close',
    'nav.home':'Home', 'nav.deviceInfo':'Device info', 'common.saved':'Saved', 'nav.duckLink':'Duck race', 'nav.duckTitle':'Random duck race', 'common.ok':'OK', 'common.cancel':'Cancel', 'common.close':'Close', 'common.copy':'Copy', 'common.delete':'Delete', 'common.apply':'Apply', 'common.test':'Test', 'common.random':'Random',
    'result.title':'Result', 'result.remove':'Remove this name', 'result.winnersCount':'{count} winners', 'suspense.default':'The winner is...',
    'customize.title':'Customize', 'customize.spinTab':'While spinning', 'customize.afterTab':'After spinning', 'customize.lookTab':'Appearance',
    'settings.duration':'Spin duration', 'settings.volume':'Volume', 'settings.tickEnabled':'Play sound while spinning', 'settings.tickType':'Spin sound', 'settings.uploadTick':'Upload spin sound', 'settings.uploadWin':'Upload winning sound',
    'settings.audioUrl':'or paste an audio URL', 'settings.countdown':'Countdown 3-2-1 before spinning', 'settings.sequentialDelay':'1s delay between wheels in Sequential mode',
    'settings.confetti':'Fire confetti when a winner is picked', 'settings.winSound':'Play winning sound', 'settings.winType':'Winning sound', 'settings.popup':'Show result popup',
    'settings.message':'Message', 'settings.suspense':'Suspense: pause with "Winner is..." before showing the name', 'settings.suspenseSeconds':'Suspense (seconds)', 'settings.suspenseText':'Suspense text',
    'settings.removeWinner':'Remove winner from the wheel', 'settings.autoClose':'Close popup automatically after 5s', 'settings.tts':'Read winner aloud (Text-to-Speech)', 'settings.voice':'Voice', 'settings.readSpeed':'Speech rate',
    'settings.autoSpin':'Spin again automatically after a winner', 'settings.autoSpinDelay':'Delay (seconds)', 'settings.tick':'Tick', 'settings.woosh':'Woosh', 'settings.race':'Race', 'settings.roulette':'Roulette',
    'settings.drumRoll':'Drum roll', 'settings.bell':'Bell', 'settings.custom':'Custom', 'settings.fanfare':'Fanfare', 'settings.applause':'Applause', 'settings.casino':'Casino', 'settings.ding':'Ding', 'settings.coin':'Coin', 'settings.laser':'Laser',
    'look.palette':'Wheel palette', 'look.google':'Google', 'look.rainbow':'Rainbow', 'look.pastel':'Pastel', 'look.neon':'Neon', 'look.mono':'Mono', 'look.brand':'Brand',
    'look.showLabel':'Show names on the wheel', 'look.showBorder':'Show dividers between sections', 'numbers.using':'Using', 'numbers.type':'Number wheel', 'numbers.hint':'— use the settings on the wheel card to customize its palette, background and style.',
    'admin.title':'Admin security (dev)', 'admin.password':'Admin password', 'admin.passwordPlaceholder':'Leave empty = unlocked', 'admin.save':'Save',
    'image.title':'Export wheel image', 'image.png':'Download PNG', 'image.jpg':'Download JPG', 'image.copy':'Copy to clipboard',
    'overlay.title':'Overlay mode (OBS / Streaming)', 'overlay.description':'Open a separate URL showing only the wheel, without the header or sidebar, with a transparent background — add it to OBS as a Browser Source.', 'overlay.open':'Open overlay tab', 'overlay.copy':'Copy URL',
    'background.title':'Website background', 'background.preset':'Preset', 'background.default':'Default', 'background.aurora':'Aurora', 'background.sunset':'Sunset', 'background.ocean':'Ocean', 'background.forest':'Forest', 'background.candy':'Candy', 'background.noir':'Noir', 'background.royal':'Royal', 'background.peach':'Peach', 'background.galaxy':'Galaxy', 'background.neon-city':'Neon', 'background.mint':'Mint', 'background.customType':'Custom type', 'background.solid':'Solid color', 'background.gradient':'Two-color gradient', 'background.image':'Image URL', 'background.upload':'Upload image', 'background.color':'Color', 'background.twoColors':'Two colors', 'background.imageUrl':'Image URL', 'background.file':'File', 'background.overlay':'Overlay opacity', 'background.reset':'Reset to default',
    'sessions.title':'Sessions — Save / Load scenarios', 'sessions.description':'Save all wheels and settings under one name. Load it again for another event.', 'sessions.namePlaceholder':'Session name (e.g. Event 2026)', 'sessions.saveCurrent':'Save current', 'sessions.export':'Export session JSON', 'sessions.import':'Import from file', 'sessions.load':'Load', 'sessions.wheelsCount':'{count} wheels · {date}',
    'qr.title':'QR Share', 'qr.description':'Scan with your phone to open the wheel on another device',
    'teams.title':'Automatic team split', 'teams.description':'Paste a list of people → choose a split method → get balanced random teams.', 'teams.names':'Names', 'teams.namesPlaceholder':'One name per line...', 'teams.method':'Split method', 'teams.fixed':'Fixed number of teams', 'teams.perTeam':'People per team', 'teams.count':'Teams', 'teams.people':'People / team', 'teams.teamNames':'Team names', 'teams.teamNamesPlaceholder':'e.g. Team A, Team B, Team C (leave empty to auto-name)', 'teams.randomize':'Split randomly', 'teams.copy':'Copy result',
    'templates.title':'Ready-made wheel templates', 'templates.description':'Click a template to create a new wheel.', 'stats.title':'Winner statistics', 'number.configTitle':'Detailed number wheel settings',
    'wheel.type':'Wheel', 'wheel.name':'Wheel name', 'wheel.nameType':'Name wheel', 'wheel.typeRange':'Number range', 'wheel.typeRoller':'Roller', 'wheel.items':'items', 'wheel.spins':'spins', 'wheel.spin':'SPIN', 'wheel.clickToSpin':'Click to spin', 'wheel.duplicate':'Duplicate', 'wheel.delete':'Delete', 'wheel.itemsCount':'{count} items', 'wheel.addNames':'Add names', 'number.columnTitle':'Column {count}',
    'range.type':'Number range', 'range.name':'Range', 'range.configure':'Range settings', 'range.from':'From', 'range.to':'To', 'range.step':'Step', 'range.color':'Color', 'range.meta':'Range: {min} → {max} · step {step}', 'range.summary':'[Number range]\n\nRange: {min} → {max}\nStep: {step}\nDecimals: {decimals}\nPrefix/Suffix: "{prefix}" ... "{suffix}"\n\n→ Open Range settings for advanced options\n→ Edit range, step and color directly on the card', 'range.decimalsPrompt':'Decimal places (0 = integer):', 'range.prefixPrompt':'Prefix (e.g. "$" or leave empty):', 'range.suffixPrompt':'Suffix (e.g. "đ" or leave empty):',
    'roller.type':'Roller', 'roller.name':'Roller', 'roller.direction':'Direction', 'roller.horizontal':'Horizontal', 'roller.vertical':'Vertical', 'roller.palette':'Palette', 'roller.empty':'No entries yet',
    'number.digits':'digits', 'number.columns':'Digits / column', 'number.groups':'Number of groups', 'number.chooseList':'Choose from list', 'number.orType':'Or type manually', 'number.manual':'Winning number', 'number.manualPlaceholder':'Type the full value (e.g. NV001)', 'number.listPlaceholder':'Number, e.g. 042|123', 'number.randomPlaceholder':'e.g. 042 or 042|123 for multiple groups', 'number.poolHeading':'Fixed result list', 'number.poolDescription':'Paste codes or names, one value per line. The slot will stop at one of these values. Numbers, letters and symbols are supported.', 'number.poolCount':'Using {count} values', 'number.noPool':'Not used (free random)', 'number.autoDigits':'Automatic from list', 'number.advanced':'for advanced settings', 'number.randomHeading':'Free random (when no list is used):', 'number.disabledHeading':'Disabled when using a list:', 'number.digitMin':'Digit min', 'number.digitMax':'Digit max', 'number.charset':'Character set', 'number.charsetPlaceholder':'Leave empty for min-max. E.g. 0123456789 or ABCDEF or XO', 'number.zeroToNine':'0-9', 'number.hex':'Hex', 'number.binary':'Binary', 'number.alphabet':'A-Z', 'number.dice':'Dice', 'number.cards':'Cards', 'number.slot':'Slot', 'number.separator':'Separator', 'number.prefix':'Prefix', 'number.suffix':'Suffix', 'number.prefixSuffix':'Prefix / Suffix', 'number.bgColor':'Slot background', 'number.columnColors':'Column colors', 'number.durationMultiplier':'Spin speed ×', 'number.spinStyle':'Spin style', 'number.stagger':'Staggered', 'number.staggerDefault':'Staggered (default)', 'number.together':'Together', 'number.sequential':'One by one', 'number.staggerDescription':'numbers stop slightly apart', 'number.togetherDescription':'all numbers stop at the same time', 'number.sequentialDescription':'number 1 stops before number 2, then number 3...', 'number.showResult':'Show result text below slot', 'number.preview':'Result preview', 'number.allowDup':'Allow duplicate numbers', 'number.padChar':'Padding character', 'number.applyList':'Apply', 'number.clearList':'Clear list',
    'status.light':'☀️ Light mode', 'status.dark':'🌙 Dark mode', 'status.shareClosed':'🔴 Panel closed', 'status.needOneWheel':'⚠️ At least one wheel is required', 'status.needTwoPeople':'⚠️ At least 2 people are required', 'status.noResult':'No result yet', 'status.noUndo':'Nothing to undo', 'status.copied':'📋 Copied', 'status.saved':'💾 Saved', 'status.loaded':'📂 Loaded', 'status.imported':'✅ Imported', 'status.applied':'✅ Applied', 'status.created':'✅ Created', 'status.downloaded':'📥 Downloaded', 'status.cleared':'🗑 Cleared', 'status.wrongPassword':'❌ Wrong password', 'status.shareActive':'🔴 Sharing detected', 'status.popupBlocked':'⚠️ Popup blocked', 'status.public':'👁 Public', 'status.admin':'🔓 Admin', 'status.clearAll':'🚨 CLEAR', 'status.emptyList':'⚠️ List is empty', 'status.invalidChars':'⚠️ Invalid character set', 'status.onlyNameWheel':'⚠️ Only supported for name wheels', 'status.invalidFile':'Invalid file: {error}', 'status.fileTooLarge':'File is too large (>5MB). Choose a smaller file or compress it first.', 'status.customAudioRequired':'⚠️ Upload a file or paste a URL first', 'status.noStats':'No results yet', 'status.applyValues':'✅ Applied {count} values ({maxLen} characters)', 'status.removedValues':'🗑 List removed — back to free random', 'status.uploadedTick':'🎵 Spin sound uploaded: {name}', 'status.setTickUrl':'🎵 Spin sound URL set', 'status.uploadedWin':'🎉 Winning sound uploaded: {name}', 'status.setWinUrl':'🎉 Winning sound URL set', 'status.createdTemplate':'✅ Created: {name}', 'status.undo':'↺ Undo: {name}', 'status.closedShare':'🔴 Panel closed',
    'stats.totalSpins':'Total spins', 'stats.times':'times', 'empty.results':'No results yet', 'empty.schedules':'No scenarios yet', 'empty.wheels':'No wheels yet', 'empty.sessions':'No saved sessions yet', 'auto.voice':'Auto (Vietnamese if available)', 'auto.voiceEn':'Auto (English if available)',
    'teams.peopleCount':'{count} people', 'teams.teamNameDefault':'Team {letter}', 'empty.resultHint':'Press SPIN to start and view the result history here.', 'empty.spinNow':'Spin now', 'qr.error':'Could not load the QR (offline?). Copy the URL:',
    'dialog.notice':'Notice', 'dialog.confirm':'Confirm', 'dialog.success':'Success', 'dialog.adminAuth':'Authentication',
    'confirm.switchToRange':'Another wheel type already exists.\n\nOnly one wheel type can be used at a time. Remove all current wheels and create a range?', 'confirm.switchToRoller':'Another wheel type already exists.\n\nOnly one wheel type can be used at a time. Remove all current wheels and create a roller?',
    'status.sessionNameRequired':'⚠️ Enter a session name', 'status.importedNames':'✅ Imported {count} names', 'status.wheelEmpty':'⚠️ Wheel {name} has no names', 'status.appliedImage':'✅ Image applied', 'status.copyImageUnsupported':'⚠️ This browser cannot copy images: {error}', 'status.error':'❌ Error: {error}', 'status.passwordSet':'🔒 Password set', 'status.passwordRemoved':'🔓 Lock removed', 'status.clearedAudio':'🗑 {kind} sound cleared', 'status.copiedWithValue':'📋 Copied: {value}', 'status.openedOverlay':'📺 Overlay tab opened', 'status.copiedQr':'📋 Copied', 'status.copiedOverlay':'📋 OBS Browser Source URL copied', 'status.downloadedImage':'📥 Downloaded', 'status.largeFile':'This file is {size}MB and may be slow. Continue?', 'status.godMode':'🎮 God', 'status.panic':'🚨 CLEAR',
    'confirm.switchToNumber':'A name wheel already exists.\n\nOnly one wheel type can be used at a time. Remove all name wheels and create a number wheel?', 'confirm.switchToWheel':'A number wheel already exists.\n\nOnly one wheel type can be used at a time. Remove all number wheels and create a new wheel?', 'confirm.deleteWheel':'Delete wheel "{name}"?', 'confirm.clearEntries':'Remove all names from this wheel?', 'confirm.clearResults':'Clear result history for ALL wheels?', 'confirm.clearStorage':'Clear ALL localStorage and reload?', 'confirm.templateType':'This template is a "{type}" wheel.\n\nAnother wheel type already exists. Remove all and create this template?', 'confirm.loadSession':'Load session "{name}"? Current settings will be overwritten.', 'confirm.deleteSession':'Delete session "{name}"?', 'confirm.importSession':'Import {count} wheels from this file? Current data will be overwritten.', 'prompt.rename':'Enter wheel name:', 'prompt.renameTitle':'Rename wheel'
  }
};

const PAGE_SEO_COPY = Object.freeze({
  wheel: {
    vi: {
      metaTitle: 'Vòng Quay Tên — Random Name Picker Miễn Phí | Spin & Win',
      description: 'Vòng quay tên ngẫu nhiên miễn phí: nhập danh sách tên, quay để chọn người thắng. Đọc tên bằng giọng nói, chia sẻ QR và mở overlay OBS cho lớp học, sự kiện hoặc livestream.',
      ogTitle: 'Vòng Quay Tên Ngẫu Nhiên Miễn Phí | Spin & Win',
      ogDescription: 'Nhập danh sách tên và chọn người thắng ngẫu nhiên bằng vòng quay online miễn phí.',
      title: 'Vòng quay tên ngẫu nhiên miễn phí',
      lead: 'Nhập danh sách tên, quay để chọn người thắng ngẫu nhiên và dùng kết quả ngay cho lớp học, sự kiện hoặc livestream.',
      whatTitle: 'Cách dùng vòng quay tên',
      whatText: 'Dán mỗi tên trên một dòng, tùy chỉnh giao diện rồi bấm quay. Bạn có thể đọc tên bằng giọng nói, lưu kết quả và chia sẻ bằng QR.',
      featuresTitle: 'Tính năng của vòng quay tên',
      featureWheel: 'Chọn ngẫu nhiên một người từ danh sách tên',
      featureNumber: 'Đọc tên người thắng bằng Text-to-Speech',
      featureTeams: 'Xóa người đã trúng hoặc giữ lại danh sách',
      featureExtras: 'Chia sẻ QR và mở overlay nền trong suốt cho OBS',
      note: 'Spin & Win là công cụ hỗ trợ giải trí và tổ chức hoạt động hợp pháp, không dành cho cá cược hoặc cờ bạc.'
    },
    en: {
      metaTitle: 'Random Name Picker — Free Online Wheel | Spin & Win',
      description: 'Free random name picker: enter a list of names and spin to choose a winner. Read names aloud, share by QR and use a transparent OBS overlay for classes, events or livestreams.',
      ogTitle: 'Free Random Name Picker | Spin & Win',
      ogDescription: 'Enter names and choose a random winner with a free online name wheel.',
      title: 'Free random name picker',
      lead: 'Enter a list of names, spin to choose a random winner, and use the result for classes, events or livestreams.',
      whatTitle: 'How to use the name wheel',
      whatText: 'Paste one name per line, customize the appearance, and spin. You can read the winner aloud, save results, and share by QR.',
      featuresTitle: 'Name wheel features',
      featureWheel: 'Choose one random person from a name list',
      featureNumber: 'Read the winner aloud with text-to-speech',
      featureTeams: 'Remove a winner or keep the list for another spin',
      featureExtras: 'Share by QR and open a transparent OBS overlay',
      note: 'Spin & Win is a tool for entertainment and lawful activities, not betting or gambling.'
    }
  },
  numbers: {
    vi: {
      metaTitle: 'Quay Số Ngẫu Nhiên — Random Number Generator | Spin & Win',
      description: 'Quay số ngẫu nhiên online miễn phí: tạo dãy số, mã hoặc danh sách kết quả để bốc thăm, chọn số may mắn và dùng trong sự kiện.',
      ogTitle: 'Quay Số Ngẫu Nhiên Online | Spin & Win',
      ogDescription: 'Tạo và quay số ngẫu nhiên miễn phí cho bốc thăm, sự kiện và lớp học.',
      title: 'Quay số ngẫu nhiên online',
      lead: 'Tạo dãy số hoặc nhập danh sách kết quả có sẵn để bốc thăm, chọn số may mắn và tổ chức hoạt động nhanh hơn.',
      whatTitle: 'Cách dùng công cụ quay số',
      whatText: 'Chọn số chữ số, số nhóm hoặc dán danh sách mã kết quả. Công cụ sẽ quay và hiển thị kết quả trực quan ngay trên trình duyệt.',
      featuresTitle: 'Tính năng quay số',
      featureWheel: 'Tạo số ngẫu nhiên theo số chữ số hoặc danh sách',
      featureNumber: 'Hỗ trợ mã có chữ, số và ký hiệu',
      featureTeams: 'Điều chỉnh tốc độ quay và cách hiển thị kết quả',
      featureExtras: 'Dùng trực tiếp trên trình duyệt, không cần đăng ký',
      note: 'Spin & Win là công cụ hỗ trợ giải trí và tổ chức hoạt động hợp pháp, không dành cho cá cược hoặc cờ bạc.'
    },
    en: {
      metaTitle: 'Random Number Generator — Free Online | Spin & Win',
      description: 'Free online random number generator: create numbers, codes or a result list for drawings, lucky numbers and events.',
      ogTitle: 'Free Random Number Generator | Spin & Win',
      ogDescription: 'Create and spin random numbers for drawings, events and classrooms.',
      title: 'Free online random number generator',
      lead: 'Create a number sequence or enter a prepared result list for drawings, lucky numbers and fast event activities.',
      whatTitle: 'How to use the number generator',
      whatText: 'Choose the digit count, number of groups, or paste a list of result codes. The tool spins and shows the result in your browser.',
      featuresTitle: 'Number generator features',
      featureWheel: 'Generate random numbers by digit count or list',
      featureNumber: 'Support codes with letters, numbers and symbols',
      featureTeams: 'Adjust spin speed and result presentation',
      featureExtras: 'Run directly in the browser with no registration',
      note: 'Spin & Win is a tool for entertainment and lawful activities, not betting or gambling.'
    }
  },
  range: {
    vi: {
      metaTitle: 'Quay Số Trong Khoảng — Random Number Range | Spin & Win',
      description: 'Quay một số ngẫu nhiên trong khoảng tùy chọn, hỗ trợ số nguyên, bước nhảy, tiền tố và hậu tố. Miễn phí, dùng ngay trên trình duyệt.',
      ogTitle: 'Quay Một Số Trong Khoảng | Spin & Win',
      ogDescription: 'Chọn một số ngẫu nhiên trong khoảng tùy chỉnh cho trò chơi, lớp học và sự kiện.',
      title: 'Quay một số trong khoảng',
      lead: 'Chọn một số ngẫu nhiên từ khoảng bạn đặt, với bước nhảy và định dạng phù hợp cho trò chơi, lớp học hoặc sự kiện.',
      whatTitle: 'Cách dùng công cụ quay dải số',
      whatText: 'Nhập số bắt đầu, số kết thúc và bước nhảy. Bạn có thể thêm tiền tố, hậu tố và tùy chỉnh cách hiển thị kết quả.',
      featuresTitle: 'Tính năng quay số trong khoảng',
      featureWheel: 'Chọn một số ngẫu nhiên từ khoảng tùy chỉnh',
      featureNumber: 'Hỗ trợ bước nhảy và số thập phân',
      featureTeams: 'Thêm tiền tố hoặc hậu tố cho kết quả',
      featureExtras: 'Dùng miễn phí, không cần đăng ký tài khoản',
      note: 'Spin & Win là công cụ hỗ trợ giải trí và tổ chức hoạt động hợp pháp, không dành cho cá cược hoặc cờ bạc.'
    },
    en: {
      metaTitle: 'Random Number Range — Free Online Picker | Spin & Win',
      description: 'Pick a random number from a custom range with steps, decimals, prefixes and suffixes. Free and ready to use in your browser.',
      ogTitle: 'Random Number Range Picker | Spin & Win',
      ogDescription: 'Pick one random number from a custom range for games, classrooms and events.',
      title: 'Random number range picker',
      lead: 'Pick one random number from a range you define, with steps and formatting for games, classrooms or events.',
      whatTitle: 'How to use the range picker',
      whatText: 'Enter the start, end and step values. You can add a prefix, suffix and customize how the result is displayed.',
      featuresTitle: 'Range picker features',
      featureWheel: 'Pick a random number from a custom range',
      featureNumber: 'Support steps and decimal numbers',
      featureTeams: 'Add a prefix or suffix to the result',
      featureExtras: 'Free to use with no account required',
      note: 'Spin & Win is a tool for entertainment and lawful activities, not betting or gambling.'
    }
  },
  roller: {
    vi: {
      metaTitle: 'Con Lăn Ngẫu Nhiên — Slot Machine Picker | Spin & Win',
      description: 'Con lăn ngẫu nhiên online miễn phí: nhập danh sách, quay kiểu slot machine để chọn một kết quả trực quan cho trò chơi, lớp học hoặc sự kiện.',
      ogTitle: 'Con Lăn Ngẫu Nhiên Online | Spin & Win',
      ogDescription: 'Chọn kết quả ngẫu nhiên bằng con lăn kiểu slot machine miễn phí.',
      title: 'Con lăn ngẫu nhiên online',
      lead: 'Nhập danh sách lựa chọn và quay con lăn kiểu slot machine để tạo kết quả trực quan, nhanh và vui mắt.',
      whatTitle: 'Cách dùng con lăn ngẫu nhiên',
      whatText: 'Dán mỗi lựa chọn trên một dòng, chọn hướng con lăn và bấm quay. Kết quả được hiển thị bằng hiệu ứng slot machine.',
      featuresTitle: 'Tính năng con lăn',
      featureWheel: 'Chọn ngẫu nhiên một kết quả từ danh sách',
      featureNumber: 'Hiệu ứng con lăn ngang hoặc dọc',
      featureTeams: 'Tùy chỉnh màu sắc và tốc độ quay',
      featureExtras: 'Phù hợp cho trò chơi, lớp học, sự kiện và livestream',
      note: 'Spin & Win là công cụ hỗ trợ giải trí và tổ chức hoạt động hợp pháp, không dành cho cá cược hoặc cờ bạc.'
    },
    en: {
      metaTitle: 'Random Roller — Free Slot Machine Picker | Spin & Win',
      description: 'Free online random roller: enter a list and spin a slot-machine style picker for a visual result in games, classrooms or events.',
      ogTitle: 'Free Random Slot Machine Picker | Spin & Win',
      ogDescription: 'Choose a random result with a free slot-machine style roller.',
      title: 'Free online random roller',
      lead: 'Enter a list of choices and spin a slot-machine style roller for a fast, visual and fun result.',
      whatTitle: 'How to use the random roller',
      whatText: 'Paste one choice per line, choose the roller direction, and spin. The result appears with a slot-machine animation.',
      featuresTitle: 'Random roller features',
      featureWheel: 'Choose one random result from a list',
      featureNumber: 'Horizontal or vertical roller animation',
      featureTeams: 'Customize colors and spin speed',
      featureExtras: 'Useful for games, classrooms, events and livestreams',
      note: 'Spin & Win is a tool for entertainment and lawful activities, not betting or gambling.'
    }
  }
});

const STATIC_I18N = Object.freeze({
  '#saveIndicator':'common.saved', '#clientInfoModal .mbtn.ghost':'common.close',
  'header a.tbtn[href$="/duck/"]':'nav.duckLink',
  '#modeSel [data-mode="manual"]':'mode.manual', '#modeSel [data-mode="together"]':'mode.together', '#modeSel [data-mode="sequential"]':'mode.sequential', '#spinAllBtn':'mode.spinAll',
  'header button[onclick="app.addWheel()"]':'nav.wheel', 'header button[onclick="app.addNumWheel()"]':'nav.number', 'header button[onclick="app.addRangeWheel()"]':'nav.range', 'header button[onclick="app.addRollerWheel()"]':'nav.roller', 'header button[onclick="app.openTemplates()"]':'nav.templates', 'header button[onclick="app.openTeamSplit()"]':'nav.teams', 'header button[onclick="app.openSessions()"]':'nav.sessions', 'header button[onclick="app.openQR()"]':'nav.qr', 'header button[onclick="app.openCustomize()"]':'nav.customize',
  '.tab-bar button[data-tab="entries"]':'tabs.entries', '.tab-bar button[data-tab="results"]':'tabs.results',
  '#wheelToolbar button:nth-child(1)':'toolbar.shuffle', '#wheelToolbar button:nth-child(2)':'toolbar.sort', '#wheelToolbar button:nth-child(3)':'toolbar.open', '#wheelToolbar button:nth-child(4)':'toolbar.save', '#wheelToolbar button:nth-child(5)':'toolbar.clear', '#numToolbar button':'num.configure',
  '.panel-body[data-tab-content="results"] .toolbar button:nth-child(1)':'results.undo', '.panel-body[data-tab-content="results"] .toolbar button:nth-child(2)':'results.stats', '.panel-body[data-tab-content="results"] .toolbar button:nth-child(3)':'results.clear', '.panel-body[data-tab-content="results"] .toolbar button:nth-child(4)':'results.export',
  '#resultModal .msg':'result.title', '#resultModal .actions .mbtn.primary':'common.ok', '#resultModal .mbtn.ghost':'result.remove', '#customizeModal h3':'customize.title', '#customizeModal .dlg-tabs button[data-ctab="spin"]':'customize.spinTab', '#customizeModal .dlg-tabs button[data-ctab="after"]':'customize.afterTab', '#customizeModal .dlg-tabs button[data-ctab="look"]':'customize.lookTab',
  '#sessionsModal h3':'sessions.title', '#sessionsModal p':'sessions.description', '#sessionsModal .mbtn.primary':'sessions.saveCurrent', '#sessionsModal .sbtn:nth-child(1)':'sessions.export', '#sessionsModal .sbtn:nth-child(2)':'sessions.import',
  '#qrModal h3':'qr.title', '#qrModal .sbtn.primary':'common.copy', '#qrDescription':'qr.description', '#teamSplitModal h3':'teams.title', '#teamSplitModal p':'teams.description', '#teamSplitModal .mbtn.primary':'teams.randomize', '#teamSplitModal .mbtn.ghost':'teams.copy', '#numConfigModal h3':'number.configTitle', '#templatesModal h3':'templates.title', '#templatesModal p':'templates.description', '#statsModal h3':'stats.title',
  '#adminTitle':'admin.title', '#imageTitle':'image.title', '#overlayTitle':'overlay.title', '#backgroundTitle':'background.title', '#tickTypeLabel':'settings.tickType', '#winTypeLabel':'settings.winType', '#uploadWinLabel':'settings.uploadWin', '#bgPresetLabel':'background.preset', '#teamMethodLabel':'teams.method', '#tsNumLabel':'teams.count', '#customizeModal button[onclick="app.resetBg()"]':'background.reset', '#customizeModal .box > div:last-child .mbtn':'common.close', '#shareWarn':'warning.share',
  '#customizeModal button[onclick="app.setTickSound(\'tick\')"]':'settings.tick', '#customizeModal button[onclick="app.setTickSound(\'woosh\')"]':'settings.woosh', '#customizeModal button[onclick="app.setTickSound(\'race\')"]':'settings.race', '#customizeModal button[onclick="app.setTickSound(\'roulette\')"]':'settings.roulette', '#customizeModal button[onclick="app.setTickSound(\'drum\')"]':'settings.drumRoll', '#customizeModal button[onclick="app.setTickSound(\'bell\')"]':'settings.bell', '#customizeModal button[onclick="app.setTickSound(\'custom\')"]':'settings.custom', '#customizeModal [data-cpanel="spin"] button[onclick="app.previewTickSound()"]':'common.test',
  '#customizeModal button[onclick="app.setWinSound(\'fanfare\')"]':'settings.fanfare', '#customizeModal button[onclick="app.setWinSound(\'applause\')"]':'settings.applause', '#customizeModal button[onclick="app.setWinSound(\'casino\')"]':'settings.casino', '#customizeModal button[onclick="app.setWinSound(\'ding\')"]':'settings.ding', '#customizeModal button[onclick="app.setWinSound(\'coin\')"]':'settings.coin', '#customizeModal button[onclick="app.setWinSound(\'laser\')"]':'settings.laser', '#customizeModal button[onclick="app.setWinSound(\'custom\')"]':'settings.custom', '#customizeModal [data-cpanel="after"] button[onclick="app.previewWinSound()"]':'common.test',
  '#customizeModal button[onclick="app.setPalette(\'google\')"]':'look.google', '#customizeModal button[onclick="app.setPalette(\'rainbow\')"]':'look.rainbow', '#customizeModal button[onclick="app.setPalette(\'pastel\')"]':'look.pastel', '#customizeModal button[onclick="app.setPalette(\'neon\')"]':'look.neon', '#customizeModal button[onclick="app.setPalette(\'mono\')"]':'look.mono', '#customizeModal button[onclick="app.setPalette(\'brand\')"]':'look.brand',
  '#customizeModal button[onclick="app.exportWheelImage(\'png\')"]':'image.png', '#customizeModal button[onclick="app.exportWheelImage(\'jpg\')"]':'image.jpg', '#customizeModal button[onclick="app.copyWheelImage()"]':'image.copy', '#customizeModal button[onclick="app.openOverlay()"]':'overlay.open', '#customizeModal button[onclick="app.copyOverlayURL()"]':'overlay.copy'
});

const STATIC_I18N_ATTRS = Object.freeze([
  ['button[onclick="app.openClientInfo()"]','title','nav.deviceInfo'], ['button[onclick="app.openClientInfo()"]','aria-label','nav.deviceInfo'],
  ['header a.tbtn[href$="/duck/"]','title','nav.duckTitle'], ['a.logo','title','nav.home'],
  ['#wheelPicker','title','aside.currentWheel'], ['#asideRename','title','aside.rename'], ['#asideRename','aria-label','aside.rename'], ['#mobileConfigCloseButton','title','common.close'], ['#mobileConfigCloseButton','aria-label','common.close'], ['#themeButton','title','nav.theme'], ['#themeButton','aria-label','nav.theme'], ['#fullscreenButton','title','nav.fullscreen'], ['#fullscreenButton','aria-label','nav.fullscreen'], ['#muteButton','title','nav.sound'], ['#muteButton','aria-label','nav.sound'], ['#mobileToolsButton','title','nav.mobileTools'], ['#mobileToolsButton','aria-label','nav.mobileTools'], ['#mobileConfigButton','title','nav.mobileConfig'], ['#mobileConfigButton','aria-label','nav.mobileConfig'], ['header button[onclick="app.openQR()"]','title','nav.qr'], ['header button[onclick="app.openQR()"]','aria-label','nav.qr'], ['header button[onclick="app.openCustomize()"]','title','nav.customize'], ['header button[onclick="app.openCustomize()"]','aria-label','nav.customize'],
  ['#modeSel [data-mode="manual"]','title','mode.manualTitle'], ['#modeSel [data-mode="together"]','title','mode.togetherTitle'], ['#modeSel [data-mode="sequential"]','title','mode.sequentialTitle'],
  ['#entriesText','placeholder','entries.placeholder'], ['#sessName','placeholder','sessions.namePlaceholder'], ['#policyFab','title','policy.open'], ['#policyFab','aria-label','policy.open'],
  ['#tsNames','placeholder','teams.namesPlaceholder'], ['#tsTeamNames','placeholder','teams.teamNamesPlaceholder'], ['#cfg-tickURL','placeholder','settings.audioUrl'], ['#cfg-winURL','placeholder','settings.audioUrl'], ['#cfg-adminPwd','placeholder','admin.passwordPlaceholder'], ['#languageSelect','aria-label','language.label'], ['#languageSelect','title','language.label'],
  ['#customizeModal button[onclick="app.clearCustomSound(\'tick\')"]','title','settings.uploadTick'], ['#customizeModal button[onclick="app.clearCustomSound(\'tick\')"]','aria-label','settings.uploadTick'], ['#customizeModal button[onclick="app.clearCustomSound(\'win\')"]','title','settings.uploadWin'], ['#customizeModal button[onclick="app.clearCustomSound(\'win\')"]','aria-label','settings.uploadWin']
]);

const STATIC_I18N_OPTIONS = Object.freeze([
  ['#bg-type option[value="preset"]','background.preset'], ['#bg-type option[value="solid"]','background.solid'], ['#bg-type option[value="gradient"]','background.gradient'],
  ['#bg-type option[value="image"]','background.image'], ['#bg-type option[value="upload"]','background.upload']
]);

const STATIC_I18N_INPUTS = Object.freeze({
  'cfg-dur':'settings.duration', 'cfg-vol':'settings.volume', 'cfg-tick':'settings.tickEnabled', 'cfg-tickFile':'settings.uploadTick', 'cfg-winFile':'settings.uploadWin', 'cfg-countdown':'settings.countdown', 'cfg-seqDelay':'settings.sequentialDelay',
  'cfg-confetti':'settings.confetti', 'cfg-winSound':'settings.winSound', 'cfg-popup':'settings.popup', 'cfg-msg':'settings.message', 'cfg-suspense':'settings.suspense', 'cfg-suspenseDelay':'settings.suspenseSeconds', 'cfg-suspenseText':'settings.suspenseText',
  'cfg-removeWin':'settings.removeWinner', 'cfg-autoClose':'settings.autoClose', 'cfg-tts':'settings.tts', 'cfg-ttsVoice':'settings.voice', 'cfg-ttsRate':'settings.readSpeed', 'cfg-autoSpin':'settings.autoSpin', 'cfg-autoSpinDelay':'settings.autoSpinDelay',
  'cfg-showLabel':'look.showLabel', 'cfg-showBorder':'look.showBorder', 'cfg-adminPwd':'admin.password', 'bg-type':'background.customType', 'bg-color1':'background.color', 'bg-color2a':'background.twoColors', 'bg-url':'background.imageUrl', 'bg-file':'background.file', 'bg-overlay':'background.overlay',
  'tsNames':'teams.names', 'tsTeamNames':'teams.teamNames'
});

const app = {
  state: {
    wheels: [],
    activeWheelId: '',
    spinMode: 'manual', // manual | together | sequential
    cfg: {
      dur:6, vol:50, tick:true, countdown:false, seqDelay:true,
      confetti:true, winSound:true, popup:true, msg:'Kết quả',
      removeWin:false, autoClose:false,
      showLabel:true, showBorder:true,
      mute:false,
      bg:{type:'preset', preset:'default', color1:'#171b21', color2a:'#5d87b0', color2b:'#78a4c7', dir:'135deg', url:'', overlay:0},
      tts:false, ttsVoice:'', ttsRate:1,
      autoSpin:false, autoSpinDelay:5,
      theme:'dark',
      language:'vi',
      suspense:false, suspenseDelay:3, suspenseText:'Người thắng là...',
      winSoundType:'fanfare',
      tickSoundType:'tick',
      adminPwd:'', // nếu set → cần nhập mật khẩu để vào admin/trick
    },
    sessions:{}, // {name: {wheels, cfg snapshot}}
  },
  imgCache: {},
  bc:null,
  spinning: new Set(), // set of wheelId currently spinning

  icon(name, size=16){
    return `<svg class="ui-icon" width="${size}" height="${size}" style="width:${size}px;height:${size}px" viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICON_PATHS[name]||ICON_PATHS.sparkles}</svg>`;
  },
  mountIcons(){
    $$('.ui-icon-slot[data-icon]').forEach(el=>{
      el.innerHTML = this.icon(el.dataset.icon, el.dataset.size||16);
    });
  },

  getLanguage(){ return this.state.cfg?.language === 'en' ? 'en' : 'vi'; },
  t(key, vars={}){
    const lang = this.getLanguage();
    const pageSeo = PAGE_SEO_COPY[PAGE_MODE]?.[lang];
    const seoKey = key.startsWith('seo.') ? key.slice(4) : '';
    let text = pageSeo?.[seoKey] ?? I18N[lang]?.[key] ?? I18N.vi[key] ?? key;
    return String(text).replace(/\{(\w+)\}/g, (_, name)=> vars[name] == null ? '' : String(vars[name]));
  },
  templateText(template, field){
    const labels = TEMPLATE_LABELS[TEMPLATES.indexOf(template)];
    return labels?.[field]?.[this.getLanguage()] || template[field];
  },
  templateEntries(template){
    const entries = TEMPLATE_ENTRIES[TEMPLATES.indexOf(template)];
    return entries?.[this.getLanguage()] || template.entries;
  },
  setDirectText(el, key){
    if(!el) return;
    const node = [...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE && n.nodeValue.trim());
    if(node) node.nodeValue = this.t(key);
    else el.appendChild(document.createTextNode(this.t(key)));
  },
  applySeoMeta(){
    const seo = PAGE_SEO_COPY[PAGE_MODE]?.[this.getLanguage()];
    if(!seo) return;
    const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value);
    const url = new URL(location.href);
    const canonical = document.querySelector('link[rel="canonical"]');
    if(canonical) canonical.setAttribute('href', `${url.origin}${this.langPath(url.pathname, this.getLanguage())}`);
    document.title = seo.metaTitle;
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.ogTitle);
    setMeta('meta[property="og:description"]', seo.ogDescription);
    setMeta('meta[name="twitter:title"]', seo.ogTitle);
    setMeta('meta[name="twitter:description"]', seo.ogDescription);
    setMeta('meta[property="og:locale"]', this.getLanguage() === 'en' ? 'en_US' : 'vi_VN');
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
      try{
        const data = JSON.parse(script.textContent || '');
        if(data['@type'] !== 'WebApplication') return;
        data.name = seo.ogTitle;
        data.description = seo.description;
        data.url = url.href;
        data.inLanguage = this.getLanguage();
        script.textContent = JSON.stringify(data);
      }catch{}
    });
  },
  applyStaticLanguage(){
    this.localizeLinks();
    document.querySelectorAll('[data-i18n]').forEach(el=> this.setDirectText(el,el.dataset.i18n));
    Object.entries(STATIC_I18N).forEach(([selector,key])=> this.setDirectText(document.querySelector(selector),key));
    STATIC_I18N_ATTRS.forEach(([selector,attr,key])=>{
      const el = document.querySelector(selector); if(el) el.setAttribute(attr,this.t(key));
    });
    Object.entries(STATIC_I18N_INPUTS).forEach(([id,key])=>{
      const input = $('#'+id); if(!input) return;
      const label = input.closest('label') || input.closest('.dlg-row')?.querySelector('label');
      this.setDirectText(label,key);
    });
    const labels = [
      ['#teamSplitModal input[name="tsMode"][value="teams"]','teams.fixed'], ['#teamSplitModal input[name="tsMode"][value="perTeam"]','teams.perTeam'],
      ['#cfg-tickURL','settings.audioUrl'], ['#cfg-winURL','settings.audioUrl']
    ];
    labels.forEach(([selector,key])=>{
      const input = document.querySelector(selector); if(input) this.setDirectText(input.closest('label'),key);
    });
    STATIC_I18N_OPTIONS.forEach(([selector,key])=>{
      const option = document.querySelector(selector); if(option) option.textContent = this.t(key);
    });
    document.querySelectorAll('.dlg-close,.module-picker-close,.mobile-panel-close,.mobile-panel-backdrop').forEach(el=>{
      el.setAttribute('aria-label',this.t('common.close')); if(el.classList.contains('dlg-close') || el.hasAttribute('title')) el.setAttribute('title',this.t('common.close'));
    });
    const suspense = $('#suspenseText');
    if(suspense && (!this.state.cfg.suspenseText || this.state.cfg.suspenseText==='Người thắng là...' || this.state.cfg.suspenseText==='The winner is...')) suspense.textContent = this.t('suspense.default');
    const select = $('#languageSelect'); if(select) select.value = this.getLanguage();
    document.documentElement.lang = this.getLanguage();
    if(PAGE_MODE) this.applySeoMeta();
    else document.title = this.t('meta.title');
  },
  bindLanguage(){
    const select = $('#languageSelect');
    if(select) select.onchange = e => this.setLanguage(e.target.value);
  },
  bindPolicy(){
    const fab = $('#policyFab');
    const modal = $('#policyModal');
    if(fab) fab.onclick = ()=>this.openPolicy();
    if(modal) modal.addEventListener('click', e=>{ if(e.target===modal) this.closePolicy(); });
  },
  openPolicy(){ $('#policyModal')?.classList.add('on'); },
  closePolicy(){ $('#policyModal')?.classList.remove('on'); },
  bindMobilePanels(){
    $('.header-tools')?.addEventListener('click', e=>{
      if(e.target.closest('button,a')) this.closeMobilePanels();
    });
    document.addEventListener('keydown', e=>{
      if(e.key==='Escape' && document.body.classList.contains('mobile-tools-open')) this.closeMobilePanels();
    });
  },
  toggleMobileTools(){
    document.body.classList.remove('mobile-config-open');
    document.body.classList.toggle('mobile-tools-open');
  },
  toggleMobileConfig(){
    document.body.classList.remove('mobile-tools-open');
    document.body.classList.toggle('mobile-config-open');
  },
  closeMobilePanels(){ document.body.classList.remove('mobile-tools-open','mobile-config-open'); },
  setLanguage(lang){
    const next = lang === 'en' ? 'en' : 'vi';
    if(this.getLanguage()!==next){
      if(this.state.cfg.msg==='Kết quả' || this.state.cfg.msg==='Result') this.state.cfg.msg = next==='en' ? 'Result' : 'Kết quả';
      if(this.state.cfg.suspenseText==='Người thắng là...' || this.state.cfg.suspenseText==='The winner is...') this.state.cfg.suspenseText = next==='en' ? 'The winner is...' : 'Người thắng là...';
    }
    this.state.cfg.language = next;
    if(PAGE_MODE) this.syncLanguageUrl(next);
    this.applyLanguage();
    this.save();
  },
  // Khối nội dung SEO dài là HTML tĩnh theo từng ngôn ngữ; khi đổi ngôn ngữ tại chỗ thì lấy bản
  // tương ứng từ trang /en/... hoặc /... để không bị lệch ngôn ngữ với phần còn lại.
  async syncExtendedSeo(lang){
    const el = document.querySelector('.seo-summary-extended');
    if(!el) return;
    if(!this._extSeo){
      if(lang === STATIC_PAGE_LANG) return;
      this._extSeo = {[STATIC_PAGE_LANG]:{html:el.innerHTML,label:el.getAttribute('aria-label')}};
    }
    if(!this._extSeo[lang]){
      try{
        const res = await fetch(this.langPath(location.pathname, lang));
        const src = new DOMParser().parseFromString(await res.text(),'text/html').querySelector('.seo-summary-extended');
        if(src) this._extSeo[lang] = {html:src.innerHTML,label:src.getAttribute('aria-label')};
      }catch{}
    }
    const data = this._extSeo[lang];
    if(!data || this.getLanguage() !== lang) return;
    el.innerHTML = data.html;
    if(data.label) el.setAttribute('aria-label',data.label);
  },
  applyLanguage(render=true){
    if(PAGE_MODE) this.syncExtendedSeo(this.getLanguage());
    const motionTargets = render ? [document.querySelector('header'),document.querySelector('main'),...document.querySelectorAll('.modal.on')].filter(Boolean) : [];
    motionTargets.forEach(el=>el.classList.add('motion-language-target','language-out'));
    this.applyStaticLanguage();
    if(!render) return;
    this.renderAll(true);
    if($('#customizeModal')?.classList.contains('on')){ this.bindCustomize(); this.bindBg(); }
    if($('#sessionsModal')?.classList.contains('on')) this.renderSessions();
    if($('#templatesModal')?.classList.contains('on')) this.openTemplates();
    if($('#statsModal')?.classList.contains('on')) this.showStats();
    if($('#numConfigModal')?.classList.contains('on') && this._numCfgId) this.openNumConfig(this._numCfgId);
    const raf = window.requestAnimationFrame || (fn=>setTimeout(fn,0));
    raf(()=>{
      motionTargets.forEach(el=>el.classList.remove('language-out'));
      motionTargets.forEach(el=>el.classList.add('language-in'));
      setTimeout(()=>motionTargets.forEach(el=>el.classList.remove('motion-language-target','language-in')),360);
    });
  },

  init(){
    this.loadState(); this.applyURLLanguage(); this.applyURLMode();
    this.applyPageMode();
    if(!this.state.wheels.length) this.state.wheels = [makeWheel('Vòng 1')];
    if(!this.state.wheels.find(w=>w.id===this.state.activeWheelId)) this.state.activeWheelId = this.state.wheels[0].id;
    this.bindTabs(); this.bindKeys(); this.bindEntries(); this.bindCustomize(); this.bindMode(); this.bindLanguage(); this.bindPolicy(); this.bindMobilePanels();
    this.setupBroadcast(); this.setupScreenShareDetect();
    if(new URL(location.href).searchParams.get('admin')==='1'){
      // Nếu có password → hỏi trước khi bật admin
      if(this.state.cfg?.adminPwd){
        setTimeout(()=> this.checkAdminPwd().then(ok=>{ if(ok) document.body.classList.add('admin'); }), 300);
      } else document.body.classList.add('admin');
    }
    this.mountIcons();
    this.applyLanguage(false);
    this.applyTheme();
    this.applyBg();
    this.renderAll();
  },

  applyTheme(){
    const t = this.state.cfg.theme || 'dark';
    document.body.classList.toggle('light', t==='light');
    document.documentElement.setAttribute('data-theme', t);
    const ic = $('#themeIcon'); if(ic) ic.innerHTML = this.icon(t==='light' ? 'sun' : 'moon');
    const mute = $('#muteIcon'); if(mute) mute.innerHTML = this.icon(this.state.cfg.mute ? 'volume-x' : 'volume-2');
  },
  toggleTheme(){
    this.state.cfg.theme = (this.state.cfg.theme==='light') ? 'dark' : 'light';
    this.applyTheme();
    this.applyBg(); // re-apply background if using default
    this.save();
    this.toast(this.state.cfg.theme==='light' ? this.t('status.light') : this.t('status.dark'));
  },

  // ---- custom background
  applyBg(){
    const bg = this.state.cfg.bg || {};
    const light = this.state.cfg.theme==='light';
    let css = getComputedStyle(document.body).getPropertyValue('--page-bg').trim() || (light ? '#f5f7fa' : '#171b21');
    if(bg.type==='preset' && bg.preset && bg.preset!=='default') css = BG_PRESETS[bg.preset]?.css || css;
    else if(bg.type==='solid') css = bg.color1 || '#171b21';
    else if(bg.type==='gradient') css = `linear-gradient(${bg.dir||'135deg'},${bg.color2a||'#5d87b0'},${bg.color2b||'#78a4c7'})`;
    else if(bg.type==='image' || bg.type==='upload') css = bg.url ? `url("${bg.url}") center/cover no-repeat, #171b21` : css;
    document.body.style.background = css;
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundSize = 'cover';
    document.documentElement.style.setProperty('--bg-overlay', ((bg.overlay||0)/100).toString());
  },
  resetBg(){
    this.state.cfg.bg = {type:'preset', preset:'default', color1:'#171b21', color2a:'#5d87b0', color2b:'#78a4c7', dir:'135deg', url:'', overlay:0};
    this.applyBg(); this.bindBg(); this.save();
  },

  activeWheel(){ return this.state.wheels.find(w=>w.id===this.state.activeWheelId) || this.state.wheels[0]; },
  findWheel(id){ return this.state.wheels.find(w=>w.id===id); },

  applyURLMode(){
    const url = new URL(location.href);
    if(url.searchParams.get('mode')==='display') document.body.classList.add('display');
    if(url.searchParams.get('overlay')==='1'){
      document.body.classList.add('overlay');
      document.documentElement.classList.add('overlay');
    }
  },

  applyURLLanguage(){
    const lang = new URL(location.href).searchParams.get('lang');
    if(lang === 'en' || lang === 'vi') this.state.cfg.language = lang;
    else if(location.pathname.startsWith('/en/')) this.state.cfg.language = 'en';
    // Đường dẫn là nguồn chuẩn của ngôn ngữ: /spin/ luôn là tiếng Việt, /en/spin/ luôn là tiếng Anh
    else if(PAGE_MODE) this.state.cfg.language = 'vi';
    if(PAGE_MODE) this.syncLanguageUrl(this.getLanguage());
  },

  // Đưa URL về đúng trang của ngôn ngữ đang dùng (/spin/ <-> /en/spin/), bỏ tham số ?lang cũ
  // để canonical và link chia sẻ luôn trỏ tới bản tĩnh tương ứng.
  langPath(path, lang){
    const base = path.replace(/^\/en(?=\/|$)/, '') || '/';
    return lang === 'en' ? ('/en' + base).replace(/\/+$/, '') + '/' : base;
  },
  syncLanguageUrl(lang){
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    url.pathname = this.langPath(url.pathname, lang);
    if(url.href !== location.href) history.replaceState(null, '', url.href);
  },
  // Link nội bộ giữ nguyên ngôn ngữ đang chọn (không nhảy từ /en/ về bản tiếng Việt)
  localizeLinks(){
    const lang = this.getLanguage();
    document.querySelectorAll('a[href^="/"]').forEach(a=>{
      const href = a.getAttribute('href');
      if(href.startsWith('//') || /^\/(assets|build|docs)\//.test(href) || /\.[a-z0-9]+([?#]|$)/i.test(href)) return;
      const m = href.match(/^([^?#]*)(.*)$/);
      a.setAttribute('href', this.langPath(m[1], lang) + m[2]);
    });
  },

  // Restrict the app to one wheel type when the page declares a data-mode. Drops
  // wheels of other types from stored state, seeds a fresh default of the right
  // type, and hides UI for template/wheel-type switching.
  applyPageMode(){
    if(!PAGE_MODE) return;
    const KIND = PAGE_MODE; // 'wheel' | 'numbers' | 'range' | 'roller'
    const isKind = w => (w.type||'wheel') === KIND;
    this.state.wheels = (this.state.wheels||[]).filter(isKind);
    if(!this.state.wheels.length){
      if(KIND==='wheel')        this.state.wheels = [makeWheel('Vòng 1')];
      else if(KIND==='numbers') this.state.wheels = [makeNumWheel('Quay số 1')];
      else if(KIND==='range')   this.state.wheels = [makeRangeWheel('Quay dải 1')];
      else if(KIND==='roller')  this.state.wheels = [makeRollerWheel('Con lăn 1')];
    }
    this.state.activeWheelId = this.state.wheels[0].id;
    // Add CSS hook so main.css can hide the type-picker/template UI when locked.
    document.body.classList.add('page-mode', 'page-mode-'+KIND);
  },

  setupBroadcast(){
    try{
      this.bc = new BroadcastChannel('fortuna-v1');
      this.bc.onmessage = e => {
        const {type,data} = e.data;
        const isDisplay = document.body.classList.contains('display');
        if(isDisplay){
          if(type==='sync'){ Object.assign(this.state, data); this.renderAll(); }
          if(type==='spin'){ this.doSpin(data.wheelId, data.rotation); }
          if(type==='result'){ this.showResult(data.name, data.wheelName); }
        } else {
          if(type==='trick-update'){
            const w = this.findWheel(data.wheelId);
            if(w){
              w.rigOne = data.rigOne||'';
              w.schedule = data.schedule||[];
              if(data.numRig!==undefined) w.numRig = data.numRig;
              this.updateStealthDot();
              try{ localStorage.setItem('fortuna-v1', JSON.stringify(this.state)); }catch{}
            }
          }
          if(type==='trick-hello'){ this.broadcast('sync', this.state); }
        }
      };
    }catch(e){}
  },
  broadcast(type,data){ try{ this.bc?.postMessage({type,data}); }catch(e){} },

  screenShareActive:false, _extWin:null, _shareBc:null,
  setupScreenShareDetect(){
    if(!navigator.mediaDevices?.getDisplayMedia) return;
    const orig = navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getDisplayMedia = async (...a)=>{ const s = await orig(...a); this.onShareStart(s); return s; };
    try{ this._shareBc = new BroadcastChannel('fortuna-share'); this._shareBc.onmessage = e => { if(e.data==='start') this.onShareStart(); if(e.data==='end') this.onShareEnd(); }; }catch{}
  },
  onShareStart(stream){
    this.screenShareActive = true; $('#shareWarn').classList.add('on');
    if(this._extWin && !this._extWin.closed){ try{ this._extWin.close(); }catch{} }
    this._shareBc?.postMessage('start');
    if(stream) stream.getTracks().forEach(t=> t.addEventListener('ended',()=> this.onShareEnd()));
    this.toast(this.t('status.shareClosed'));
  },
  onShareEnd(){ this.screenShareActive=false; $('#shareWarn').classList.remove('on'); this._shareBc?.postMessage('end'); },

  loadState(){ try{ Object.assign(this.state, JSON.parse(localStorage.getItem('fortuna-v1')||'{}')); }catch{} },
  save(){
    try{
      localStorage.setItem('fortuna-v1', JSON.stringify(this.state));
      this.showSaveIndicator();
    }catch(e){
      this.toast('⚠️ Lưu thất bại: '+e.message);
    }
    this.broadcast('sync', this.state);
  },
  showSaveIndicator(){
    const el = $('#saveIndicator'); if(!el) return;
    clearTimeout(this._siT);
    el.classList.add('on');
    this._siT = setTimeout(()=>el.classList.remove('on'), 1200);
  },

  // ---- wheels
  async addWheel(){
    if(this.state.wheels.some(w=>w.type && w.type!=='wheel')){
      if(!await this.confirm(this.t('confirm.switchToWheel'))) return;
      this.state.wheels = this.state.wheels.filter(w=>!w.type || w.type==='wheel');
    }
    const n = this.state.wheels.length+1;
    const w = makeWheel((this.getLanguage()==='en'?'Wheel ':'Vòng ')+n);
    this.state.wheels.push(w); this.state.activeWheelId = w.id;
    this.renderAll(true); this.save();
  },
  async addRollerWheel(){
    const hasOther = this.state.wheels.some(w => w.type!=='roller');
    if(hasOther){
      if(!await this.confirm(this.t('confirm.switchToRoller'))) return;
      this.state.wheels = this.state.wheels.filter(w=>w.type==='roller');
    }
    const n = this.state.wheels.length+1;
    const w = makeRollerWheel(this.t('roller.name')+' '+n);
    this.state.wheels.push(w); this.state.activeWheelId = w.id;
    this.renderAll(); this.save();
  },
  async addRangeWheel(){
    // enforce single type
    const hasOther = this.state.wheels.some(w => w.type!=='range');
    if(hasOther){
      if(!await this.confirm(this.t('confirm.switchToRange'))) return;
      this.state.wheels = this.state.wheels.filter(w=>w.type==='range');
    }
    const n = this.state.wheels.length+1;
    const w = makeRangeWheel(this.t('range.name')+' '+n);
    this.state.wheels.push(w); this.state.activeWheelId = w.id;
    this.renderAll(); this.save();
  },
  async addNumWheel(){
    if(this.state.wheels.some(w=>w.type!=='numbers')){
      if(!await this.confirm(this.t('confirm.switchToNumber'))) return;
      this.state.wheels = this.state.wheels.filter(w=>w.type==='numbers');
    }
    // trigger fresh — else block below
    const n = this.state.wheels.filter(w=>w.type==='numbers').length+1;
    const w = makeNumWheel((this.getLanguage()==='en'?'Number wheel ':'Quay số ')+n);
    this.state.wheels.push(w); this.state.activeWheelId = w.id;
    this.renderAll(true); this.save();
  },
  async removeWheel(id){
    if(this.state.wheels.length<=1){ this.toast(this.t('status.needOneWheel')); return; }
    const w = this.findWheel(id);
    if(!await this.confirm(this.t('confirm.deleteWheel',{name:w?.name||''}))) return;
    this.state.wheels = this.state.wheels.filter(x=>x.id!==id);
    if(this.state.activeWheelId===id) this.state.activeWheelId = this.state.wheels[0].id;
    this.renderAll(true); this.save();
  },
  duplicateWheel(id){
    const w = this.findWheel(id); if(!w) return;
    const c = JSON.parse(JSON.stringify(w));
    c.id = uid();
    c.name = w.name+' ('+this.t('common.copy').toLowerCase()+')';
    c.results = []; c.spinNo = 0; c.rotation = 0;
    c.rigOne = ''; c.numRig = ''; c.schedule = [];
    if(Array.isArray(c.entries)) c.entries = c.entries.map(e=>({...e,id:uid()}));
    this.state.wheels.push(c);
    this.state.activeWheelId = c.id;
    this.renderAll(true); this.save();
    this.toast('⎘ '+this.t('status.created')+': '+c.name);
  },
  selectWheel(id){
    if(this.state.activeWheelId === id) return;
    this.state.activeWheelId = id; this.renderAll(true); this.save();
  },
  async renameWheel(){
    const w = this.activeWheel();
    const n = await this.prompt(this.t('prompt.rename'), w.name, this.t('prompt.renameTitle'));
    if(!n) return;
    w.name = n; this.renderAll(true); this.save();
  },

  // ---- spin mode
  bindMode(){
    const syncSpinAllButton = () => {
      const button = $('#spinAllBtn');
      const visible = this.state.spinMode !== 'manual';
      button.style.display = visible ? '' : 'none';
      button.classList.remove('mode-reveal');
      if(visible){
        const raf = window.requestAnimationFrame || (fn=>setTimeout(fn,0));
        raf(()=>{
          button.classList.add('mode-reveal');
          setTimeout(()=>button.classList.remove('mode-reveal'),360);
        });
      }
    };
    $$('#modeSel button').forEach(b=>{
      b.onclick = ()=>{
        $$('#modeSel button').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        this.state.spinMode = b.dataset.mode;
        syncSpinAllButton();
        this.save();
      };
    });
    // apply initial
    const cur = document.querySelector(`#modeSel button[data-mode="${this.state.spinMode}"]`);
    if(cur){ $$('#modeSel button').forEach(x=>x.classList.remove('active')); cur.classList.add('active'); }
    syncSpinAllButton();
  },

  async spinAll(){
    this._batchMode = true;
    this._batchWinners = [];
    if(this.state.spinMode==='together'){
      await Promise.all(this.state.wheels.map(w=> this.spin(w.id)));
    } else if(this.state.spinMode==='sequential'){
      for(const w of this.state.wheels){
        await this.spin(w.id);
        if(this.state.cfg.seqDelay) await new Promise(r=>setTimeout(r,1000));
      }
    }
    this._batchMode = false;
    // hiển thị popup gộp tất cả winners
    if(this.state.cfg.popup && this._batchWinners.length){
      this.showCombinedResult(this._batchWinners);
    }
    this._batchWinners = [];
  },
  showCombinedResult(winners){
    const box = $('#resultModal .box');
    box.innerHTML = `
      <div class="msg">${this.esc(this.state.cfg.msg||this.t('result.title'))}</div>
      <div style="font-size:16px;font-weight:600;color:var(--text);margin:6px 0 4px">${this.icon('trophy',18)} ${this.t('result.winnersCount',{count:winners.length})}</div>
      <div class="winners-list">
        ${winners.map(w=>`
          <div class="winner-row">
            <span class="wname">${this.esc(w.wheelName)}</span>
            <span class="wprize">${this.esc(w.name)}</span>
          </div>`).join('')}
      </div>
      <div class="actions">
        <button class="mbtn primary" onclick="app.closeResult()">${this.t('common.ok')}</button>
        <button class="mbtn ghost" onclick="app.exportBatch(${JSON.stringify(winners).replace(/"/g,'&quot;')})">${this.icon('file-down',16)} ${this.t('results.export')} CSV</button>
      </div>`;
    $('#resultModal').classList.add('on');
    this.playWin();
    if(this.state.cfg.confetti){ this.confetti(); setTimeout(()=>this.confetti(),300); }
    if(this.state.cfg.tts){
      const text = winners.map(w=>`${w.wheelName}: ${w.name}`).join('. ');
      this.speak(text);
    }
  },
  exportBatch(winners){
    const csv = 'wheel,winner,time\n'+winners.map(w=>`"${w.wheelName}","${w.name}",${new Date().toISOString()}`).join('\n');
    const blob=new Blob([csv],{type:'text/csv'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='batch-results.csv'; a.click();
  },

  // ---- entries (active wheel)
  bindEntries(){
    const ta = $('#entriesText');
    let t;
    ta.oninput = ()=>{
      clearTimeout(t);
      t = setTimeout(()=>{
        const w = this.activeWheel(); if(!w || w.type==='numbers' || w.type==='range') return;
        const lines = ta.value.split('\n').map(s=>s.trim());
        const oldByName = new Map((w.entries||[]).map(e=>[e.name,e]));
        w.entries = lines.filter(Boolean).map(line=>{
          const parts = line.split('|').map(s=>s.trim());
          const name = parts[0], image = parts[1]||null;
          const prev = oldByName.get(name);
          return {id:prev?.id||uid(), name, image:image||prev?.image||null};
        });
        this.updateCounts();
        if(w.type==='roller') this.renderRollerStrip(w);
        else this.renderWheel(w);
        this.save();
      },200);
    };
  },
  syncEntriesText(){
    const w = this.activeWheel(); if(!w) return;
    const ta = $('#entriesText');
    const isNum = w.type==='numbers';
    const isRange = w.type==='range';
    const isSpecial = isNum || isRange;
    // toggle toolbars
    const wt = $('#wheelToolbar'), nt = $('#numToolbar');
    if(wt) wt.hidden = isSpecial;
    if(nt) nt.hidden = !isSpecial;
    if(isRange){
      ta.value = this.t('range.summary',{min:w.rangeMin,max:w.rangeMax,step:w.rangeStep,decimals:w.rangeDecimals||0,prefix:w.rangePrefix||'',suffix:w.rangeSuffix||''});
      ta.disabled = true;
      ta.style.opacity = '.6';
      this.updateCounts();
      this.applyWheelTypeVisibility();
      return;
    }
    if(isNum){
      const chars = w.digitSet || `${w.digitMin}-${w.digitMax}`;
      const pool = w.numPool?.length ? `\n${this.t('number.poolCount',{count:w.numPool.length})}` : '';
      const spinStyle = w.spinStyle==='together' ? this.t('number.together') : w.spinStyle==='sequential' ? this.t('number.sequential') : this.t('number.stagger');
      ta.value = `[${this.t('numbers.type')}]\n\n${this.t('number.groups')}: ${w.count} × ${w.digitCount}\n${this.t('number.charset')}: ${chars}${pool}\n${this.t('number.spinStyle')}: ${spinStyle}\n\n→ ${this.t('num.configure')} ${this.t('number.advanced')}`;
      ta.disabled = true;
      ta.style.opacity = '.6';
    } else {
      const nEntries = w.entries?.length || 0;
      // Performance: nếu quá lớn, không đổ ra textarea (tránh treo browser)
      if(nEntries > 5000){
        ta.disabled = true;
        ta.style.opacity = '.7';
        const preview = w.entries.slice(0,10).map(e=>e.image?`${e.name} | ${e.image}`:e.name).join('\n');
        ta.value = `[${nEntries.toLocaleString()} mục — quá lớn để hiển thị]\n\nPreview 10 mục đầu:\n${preview}\n...\n\n→ Bấm Mở để import từ file\n→ Bấm Xoá để reset\n→ Xoá bớt xuống dưới 5000 mục để edit`;
      } else {
        ta.disabled = false;
        ta.style.opacity = '1';
        ta.value = (w.entries||[]).map(e=>e.image?`${e.name} | ${e.image}`:e.name).join('\n');
      }
    }
    this.updateCounts();
    this.applyWheelTypeVisibility();
  },
  applyWheelTypeVisibility(){
    const w = this.activeWheel();
    const isNum = w?.type==='numbers';
    document.body.classList.toggle('mode-numbers', !!isNum);
    document.body.classList.toggle('mode-wheels', !isNum);
    // update tab label
    const entryTab = document.querySelector('.tab-bar button[data-tab="entries"]');
    if(entryTab){
      const cnt = entryTab.querySelector('.count');
      entryTab.childNodes[0].nodeValue = isNum ? this.t('num.configure')+' ' : this.t('tabs.entries')+' ';
      if(cnt) entryTab.appendChild(cnt);
    }
  },
  openActiveNumConfig(){ const w = this.activeWheel(); if(w?.type==='numbers') this.openNumConfig(w.id); },
  openTrickForActive(){ this._openExt(); },

  // ==== Team Splitter ====
  openTeamSplit(){
    $('#teamSplitModal').classList.add('on');
    // pre-fill từ active wheel nếu có
    const w = this.activeWheel();
    if(w?.type!=='numbers' && w?.entries?.length){
      $('#tsNames').value = w.entries.map(e=>e.name).join('\n');
    }
    // bind mode toggle
    $$('input[name="tsMode"]').forEach(r=>{
      r.onchange = ()=>{ $('#tsNumLabel').textContent = this.t(r.value==='teams'?'teams.count':'teams.people'); };
    });
    $('#tsResult').style.display = 'none';
  },
  closeTeamSplit(){ $('#teamSplitModal').classList.remove('on'); },
  doTeamSplit(){
    const names = $('#tsNames').value.split('\n').map(s=>s.trim()).filter(Boolean);
    if(names.length<2){ this.toast(this.t('status.needTwoPeople')); return; }
    const mode = document.querySelector('input[name="tsMode"]:checked').value;
    const num = Math.max(1, +$('#tsNum').value||2);
    let teamCount, perTeam;
    if(mode==='teams'){ teamCount = num; }
    else { teamCount = Math.ceil(names.length/num); }
    if(teamCount<1) teamCount=1;
    // custom team names
    let teamNames = $('#tsTeamNames').value.split(/[,;]/).map(s=>s.trim()).filter(Boolean);
    while(teamNames.length < teamCount) teamNames.push(this.t('teams.teamNameDefault',{letter:String.fromCharCode(65+teamNames.length)}));
    teamNames = teamNames.slice(0, teamCount);
    // shuffle names
    const arr = [...names];
    for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; }
    // distribute round-robin
    const teams = Array.from({length:teamCount},()=>[]);
    arr.forEach((n,i)=> teams[i%teamCount].push(n));
    // render
    const colors = ['#4f6df5','#EA4335','#FBBC04','#34A853','#7c3aed','#ec4899','#f97316','#06b6d4','#84cc16','#eab308'];
    this._tsLastResult = teams.map((t,i)=>`${teamNames[i]}: ${t.join(', ')}`).join('\n');
    $('#tsResult').style.display = 'block';
    $('#tsResult').innerHTML = teams.map((t,i)=>`
      <div class="team-result-row" style="margin-bottom:12px">
        <div style="font-weight:700;font-size:14px;color:${colors[i%colors.length]};margin-bottom:6px">
           ${this.esc(teamNames[i])} <span style="color:var(--muted);font-weight:400">(${this.t('teams.peopleCount',{count:t.length})})</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">
          ${t.map(n=>`<span style="padding:3px 10px;background:var(--bg);border-radius:12px;font-size:12px">${this.esc(n)}</span>`).join('')}
        </div>
      </div>`).join('');
  },
  copyTeamResult(){
    if(!this._tsLastResult){ this.toast(this.t('status.noResult')); return; }
    navigator.clipboard.writeText(this._tsLastResult).then(()=> this.toast(this.t('status.copied')));
  },

  // ==== Drumroll audio for suspense ====
  playDrumroll(){
    if(this.state.cfg.mute) return;
    try{
      const ctx = this.audioCtx = this.audioCtx || new (window.AudioContext||window.webkitAudioContext)();
      const dur = (this.state.cfg.suspenseDelay||3);
      // low freq bass roll via noise-like square waves
      const vol = (this.state.cfg.vol||50)/100 * .05;
      let t = ctx.currentTime;
      const end = t + dur;
      while(t < end){
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 80 + Math.random()*40; o.type='sawtooth';
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t+0.04);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+0.04);
        t += 0.03 + Math.random()*.01;
      }
    }catch{}
  },

  // ==== Sessions ====
  openSessions(){
    this.renderSessions();
    $('#sessionsModal').classList.add('on');
  },
  closeSessions(){ $('#sessionsModal').classList.remove('on'); },
  renderSessions(){
    const s = this.state.sessions || {};
    const names = Object.keys(s);
     $('#sessList').innerHTML = names.length ? names.map(n=>{
      const sess = s[n];
      const wCount = sess.wheels?.length||0;
      return `<div class="session-row" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--panel2);border-radius:6px;margin-bottom:6px">
        <div>
          <div style="font-weight:600">${this.esc(n)}</div>
           <div style="color:var(--muted);font-size:11px">${this.t('sessions.wheelsCount',{count:wCount,date:new Date(sess.savedAt||0).toLocaleString(this.getLanguage()==='en'?'en-US':'vi-VN')})}</div>
        </div>
        <div style="display:flex;gap:6px">
           <button class="sbtn primary" onclick="app.loadSession('${this.esc(n)}')">${this.icon('folder-open',14)} ${this.t('sessions.load')}</button>
           <button class="sbtn" onclick="app.deleteSession('${this.esc(n)}')" title="${this.t('common.delete')}" aria-label="${this.t('common.delete')}">${this.icon('trash-2',14)}</button>
        </div>
      </div>`;
    }).join('') : `<div style="text-align:center;color:var(--muted);padding:30px;font-size:13px">${this.t('empty.sessions')}</div>`;
  },
  saveSession(){
    const name = $('#sessName').value.trim();
    if(!name){ this.toast(this.t('status.sessionNameRequired')); return; }
    this.state.sessions = this.state.sessions || {};
    this.state.sessions[name] = {
      wheels: JSON.parse(JSON.stringify(this.state.wheels)),
      cfg: JSON.parse(JSON.stringify(this.state.cfg)),
      spinMode: this.state.spinMode,
      savedAt: Date.now(),
    };
    $('#sessName').value = '';
    this.save(); this.renderSessions();
    this.toast(this.t('status.saved')+': '+name);
  },
  async loadSession(name){
    if(!await this.confirm(this.t('confirm.loadSession',{name}))) return;
    const s = this.state.sessions[name]; if(!s) return;
    this.state.wheels = JSON.parse(JSON.stringify(s.wheels));
    this.state.cfg = {...this.state.cfg, ...JSON.parse(JSON.stringify(s.cfg))};
    this.state.spinMode = s.spinMode || 'manual';
    this.state.activeWheelId = this.state.wheels[0]?.id || '';
    this.applyLanguage(false);
    this.applyTheme(); this.applyBg(); this.bindMode();
    this.renderAll(true); this.save(); this.closeSessions();
    this.toast(this.t('status.loaded')+': '+name);
  },
  async deleteSession(name){
    if(!await this.confirm(this.t('confirm.deleteSession',{name}))) return;
    delete this.state.sessions[name];
    this.save(); this.renderSessions();
  },
  exportSession(){
    const data = {wheels:this.state.wheels, cfg:this.state.cfg, spinMode:this.state.spinMode, exportedAt:Date.now()};
    const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`spin-win-session-${Date.now()}.json`; a.click();
  },
  importSession(){
    const inp = document.createElement('input'); inp.type='file'; inp.accept='.json';
    inp.onchange = async e => {
      const f = e.target.files[0]; if(!f) return;
      try{
        const j = JSON.parse(await f.text());
        if(!j.wheels) throw new Error('Invalid session file');
        if(!await this.confirm(this.t('confirm.importSession',{count:j.wheels.length}))) return;
        this.state.wheels = j.wheels;
        this.state.cfg = {...this.state.cfg, ...(j.cfg||{})};
        this.state.spinMode = j.spinMode || 'manual';
        this.state.activeWheelId = this.state.wheels[0]?.id||'';
        this.applyLanguage(false);
        this.applyTheme(); this.applyBg(); this.bindMode();
        this.renderAll(true); this.save(); this.closeSessions();
        this.toast(this.t('status.imported'));
      }catch(err){ this.alert(this.t('status.invalidFile',{error:err.message})); }
    };
    inp.click();
  },

  // ==== QR Share ====
  openQR(){
    const url = this.buildShareURL();
    $('#qrUrl').value = url;
    // draw QR using qr-generator library via API (google chart deprecated, use api.qrserver.com)
    const box = $('#qrBox');
    box.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(url)}" alt="QR" style="max-width:100%;height:auto" onerror="this.parentElement.innerHTML='<div style=color:#EA4335;text-align:center>'+app.t('qr.error')+'</div>'">`;
    $('#qrModal').classList.add('on');
  },
  closeQR(){ $('#qrModal').classList.remove('on'); },
  copyQRUrl(){ navigator.clipboard.writeText($('#qrUrl').value).then(()=>this.toast(this.t('status.copiedQr'))); },
  buildShareURL(){
    // encode current wheel entries as query param
    const w = this.activeWheel();
    if(!w || w.type==='numbers') return location.origin+location.pathname;
    const arr = w.entries.map(e=>e.name);
    return location.origin+location.pathname+'?d='+btoa(encodeURIComponent(JSON.stringify(arr)).replace(/%([0-9A-F]{2})/g,(m,p)=>String.fromCharCode('0x'+p)));
  },

  // ==== DevTools detection heuristic (disabled to prevent false positives on window resize/sidebars) ====
  _startDevToolsDetection(){},
  showDevToolsWarning(){
    if(document.getElementById('devToolsBlock')) return;
    const el = document.createElement('div');
    el.id = 'devToolsBlock';
    el.style.cssText = `position:fixed;inset:0;background:linear-gradient(135deg,#7a0000,#1a0000);
      z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;
      color:#fff;font-family:-apple-system,sans-serif;padding:40px;text-align:center;backdrop-filter:blur(10px)`;
    el.innerHTML = `
      <div style="font-size:100px;margin-bottom:20px;animation:cd .6s ease-out">${this.icon('triangle-alert',100)}</div>
      <div style="font-size:32px;font-weight:900;margin-bottom:12px;letter-spacing:1px">CẤM XEM MÃ NGUỒN</div>
      <div style="font-size:16px;opacity:.9;max-width:520px;line-height:1.6;margin-bottom:8px">
        Nội dung web này được bảo vệ bản quyền.<br>
        Việc kiểm tra / trích xuất mã nguồn không được phép.
      </div>
      <div style="font-size:13px;opacity:.7;max-width:520px;line-height:1.6;margin-bottom:24px">
        Please close Developer Tools to continue using this application.<br>
        Vui lòng đóng công cụ nhà phát triển để tiếp tục sử dụng.
      </div>
      <div style="font-size:12px;opacity:.5">Spin & Win © ${new Date().getFullYear()}</div>
    `;
    document.body.appendChild(el);
    try{ document.body.style.overflow='hidden'; }catch{}
  },
  hideDevToolsWarning(){
    const el = document.getElementById('devToolsBlock'); if(el) el.remove();
    try{ document.body.style.overflow=''; }catch{}
  },

  // ==== Client Info & Benchmark ====
  getClientInfo(){
    const nav = navigator;
    const ua = nav.userAgent;
    const browser = /Firefox\/(\d+)/.exec(ua)?.[0] || /Edg\/(\d+)/.exec(ua)?.[0] || /Chrome\/(\d+)/.exec(ua)?.[0] || /Safari\/(\d+)/.exec(ua)?.[0] || 'Unknown';
    const os = /Windows NT ([\d.]+)/.exec(ua)?.[0] || /Mac OS X ([\d_.]+)/.exec(ua)?.[0] || /Android (\d+)/.exec(ua)?.[0] || /iPhone OS ([\d_]+)/.exec(ua)?.[0] || 'Unknown';
    // Storage estimate
    let storageUsed = 0;
    try{
      for(let i=0;i<localStorage.length;i++){
        const k = localStorage.key(i);
        storageUsed += (k.length + (localStorage.getItem(k)?.length||0)) * 2; // UTF-16
      }
    }catch{}
    // Heuristic: browser localStorage cap ~5MB (Chrome/Edge/FF), 10MB (Safari desktop)
    const storageMax = /Safari/.test(ua) && !/Chrome/.test(ua) ? 10*1024*1024 : 5*1024*1024;
    // Current wheels usage
    const wheelStats = this.state.wheels.map(w=>{
      const size = JSON.stringify(w).length * 2;
      let items = 0;
      if(w.type==='numbers') items = w.count * w.digitCount;
      else if(w.type==='range') items = Math.abs(w.rangeMax - w.rangeMin)/Math.abs(w.rangeStep||1) + 1;
      else items = w.entries?.length || 0;
      return {name:w.name, type:w.type||'wheel', items, sizeKB:(size/1024).toFixed(1)};
    });
    return {
      ram: nav.deviceMemory || null,
      cores: nav.hardwareConcurrency || null,
      browser, os,
      language: nav.language,
      platform: nav.platform,
      online: nav.onLine,
      storageUsed, storageMax,
      wheelStats,
      // performance.memory (Chrome only)
      jsHeap: performance.memory ? {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      } : null,
    };
  },
  formatBytes(b){
    if(!b) return '0 B';
    if(b < 1024) return b+' B';
    if(b < 1024*1024) return (b/1024).toFixed(1)+' KB';
    if(b < 1024*1024*1024) return (b/1024/1024).toFixed(2)+' MB';
    return (b/1024/1024/1024).toFixed(2)+' GB';
  },
  recommendMax(info){
    // RAM ước tính (GB) — mặc định 4 nếu không lấy được
    const ram = info.ram || 4;
    const cores = info.cores || 2;
    // Base: 100k items/GB RAM cho wheel type (canvas downsample nên chịu tốt)
    const wheelMax = Math.floor(ram * 250000); // downsample lên đến 500 slices, N tùy ý
    const rollerMax = Math.floor(ram * 200000); // strip 60 items cố định
    const numberMax = 11; // digitCount max cố định
    const rangeMax = ram * 1000000; // range 0-N chỉ dùng random, không lưu N items
    return {wheel: wheelMax, roller: rollerMax, number: numberMax, range: rangeMax};
  },
  openClientInfo(){
    const info = this.getClientInfo();
    const rec = this.recommendMax(info);
    const storagePct = (info.storageUsed / info.storageMax * 100).toFixed(1);
    const storageColor = storagePct > 80 ? '#EA4335' : storagePct > 50 ? '#f59e0b' : '#22c55e';
    let html = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
        <div style="background:var(--panel2);padding:12px;border-radius:8px">
          <div style="color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">RAM (ước tính)</div>
          <div style="font-size:24px;font-weight:700;color:var(--brand)">${info.ram ? info.ram+' GB' : '≥ 4 GB (không đo được)'}</div>
        </div>
        <div style="background:var(--panel2);padding:12px;border-radius:8px">
          <div style="color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">CPU cores</div>
          <div style="font-size:24px;font-weight:700;color:var(--brand)">${info.cores || 'N/A'}</div>
        </div>
      </div>
      <div style="background:var(--panel2);padding:12px;border-radius:8px;margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
          <span style="color:var(--muted)">${this.icon('hard-drive',14)} localStorage: ${this.formatBytes(info.storageUsed)} / ${this.formatBytes(info.storageMax)}</span>
          <span style="color:${storageColor};font-weight:600">${storagePct}%</span>
        </div>
        <div style="height:6px;background:var(--bg);border-radius:3px;overflow:hidden">
          <div style="height:100%;width:${Math.min(100,storagePct)}%;background:${storageColor};transition:width .3s"></div>
        </div>
      </div>`;
    if(info.jsHeap){
      const heapPct = (info.jsHeap.used / info.jsHeap.limit * 100).toFixed(1);
      html += `<div style="background:var(--panel2);padding:12px;border-radius:8px;margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
          <span style="color:var(--muted)">${this.icon('cpu',14)} JS Heap: ${this.formatBytes(info.jsHeap.used)} / ${this.formatBytes(info.jsHeap.limit)}</span>
          <span style="color:${heapPct>70?'#EA4335':'#22c55e'};font-weight:600">${heapPct}%</span>
        </div>
        <div style="height:6px;background:var(--bg);border-radius:3px;overflow:hidden">
          <div style="height:100%;width:${Math.min(100,heapPct)}%;background:${heapPct>70?'#EA4335':'#22c55e'}"></div>
        </div>
      </div>`;
    }
    html += `
      <details style="background:var(--panel2);padding:10px 14px;border-radius:8px;margin-bottom:12px">
        <summary style="cursor:pointer;font-size:12px;color:var(--muted)">${this.icon('monitor',14)} Chi tiết môi trường</summary>
        <div style="font-size:12px;line-height:1.8;margin-top:8px;color:var(--muted)">
          <div>Trình duyệt: <b style="color:var(--text)">${this.esc(info.browser)}</b></div>
          <div>OS: <b style="color:var(--text)">${this.esc(info.os)}</b></div>
          <div>Ngôn ngữ: <b style="color:var(--text)">${this.esc(info.language)}</b></div>
          <div>Platform: <b style="color:var(--text)">${this.esc(info.platform)}</b></div>
          <div>Trạng thái mạng: <b style="color:${info.online?'#22c55e':'#EA4335'}">${info.online?this.icon('circle-check',13):this.icon('circle-x',13)} ${info.online?'Online':'Offline'}</b></div>
        </div>
      </details>

      <h4 style="margin:16px 0 8px;font-size:14px">${this.icon('target',16)} Khuyến nghị số lượng mục tối đa / 1 lượt quay</h4>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-bottom:12px">
        <div style="background:linear-gradient(135deg,rgba(66,133,244,.15),rgba(66,133,244,.05));padding:12px;border-radius:8px;border:1px solid rgba(66,133,244,.3)">
          <div style="font-size:11px;color:var(--muted);margin-bottom:2px">${this.icon('circle-dashed',13)} Vòng quay</div>
          <div style="font-size:18px;font-weight:700;color:#4285F4">${rec.wheel.toLocaleString()}</div>
          <div style="font-size:10px;color:var(--muted);margin-top:2px">mục</div>
        </div>
        <div style="background:linear-gradient(135deg,rgba(234,67,53,.15),rgba(234,67,53,.05));padding:12px;border-radius:8px;border:1px solid rgba(234,67,53,.3)">
          <div style="font-size:11px;color:var(--muted);margin-bottom:2px">${this.icon('slot-machine',13)} Con lăn</div>
          <div style="font-size:18px;font-weight:700;color:#EA4335">${rec.roller.toLocaleString()}</div>
          <div style="font-size:10px;color:var(--muted);margin-top:2px">mục</div>
        </div>
        <div style="background:linear-gradient(135deg,rgba(251,188,4,.15),rgba(251,188,4,.05));padding:12px;border-radius:8px;border:1px solid rgba(251,188,4,.3)">
          <div style="font-size:11px;color:var(--muted);margin-bottom:2px">${this.icon('hash',13)} Quay số</div>
          <div style="font-size:18px;font-weight:700;color:#FBBC04">${rec.number}</div>
          <div style="font-size:10px;color:var(--muted);margin-top:2px">chữ số/cột</div>
        </div>
        <div style="background:linear-gradient(135deg,rgba(52,168,83,.15),rgba(52,168,83,.05));padding:12px;border-radius:8px;border:1px solid rgba(52,168,83,.3)">
          <div style="font-size:11px;color:var(--muted);margin-bottom:2px">${this.icon('target',13)} Quay dải</div>
          <div style="font-size:18px;font-weight:700;color:#34A853">∞</div>
          <div style="font-size:10px;color:var(--muted);margin-top:2px">bounded ${rec.range.toLocaleString()}</div>
        </div>
      </div>
      <div style="font-size:11px;color:var(--muted);line-height:1.6;padding:8px 10px;background:rgba(0,0,0,.15);border-radius:6px;margin-bottom:12px">
        ${this.icon('lightbulb',14)} Số này chỉ là khuyến nghị an toàn. Wheel canvas dùng downsample nên hiển thị vẫn OK với triệu mục nhưng localStorage cap ~5MB — nếu vượt sẽ không save được. Range không lưu items nên gần như vô hạn.
      </div>`;

    if(info.wheelStats.length){
      html += `<h4 style="margin:16px 0 8px;font-size:14px">${this.icon('bar-chart-3',16)} Vòng quay hiện tại</h4>
        <div style="background:var(--panel2);border-radius:8px;overflow:hidden;font-size:12px">
        <div style="display:grid;grid-template-columns:1fr 60px 80px 70px;padding:8px 12px;background:rgba(0,0,0,.2);font-weight:600;color:var(--muted)">
          <span>Tên</span><span>Loại</span><span style="text-align:right">Items</span><span style="text-align:right">Size</span>
        </div>`;
      info.wheelStats.forEach(w=>{
        const icon = this.icon(w.type==='numbers'?'hash':w.type==='range'?'target':w.type==='roller'?'slot-machine':'circle-dashed',13);
        html += `<div style="display:grid;grid-template-columns:1fr 60px 80px 70px;padding:6px 12px;border-top:1px solid var(--border)">
          <span>${this.esc(w.name)}</span>
          <span>${icon}</span>
          <span style="text-align:right;font-weight:600">${w.items.toLocaleString()}</span>
          <span style="text-align:right;color:var(--muted)">${w.sizeKB} KB</span>
        </div>`;
      });
      html += '</div>';
    }

    html += '<div id="benchmarkResult" style="margin-top:12px"></div>';
    $('#clientInfoBody').innerHTML = html;
    $('#clientInfoModal').classList.add('on');
  },
  closeClientInfo(){ $('#clientInfoModal').classList.remove('on'); },
  async runBenchmark(){
    const res = $('#benchmarkResult');
    res.innerHTML = `<div style="padding:12px;background:rgba(79,109,245,.1);border-radius:8px;text-align:center">${this.icon('timer',15)} Đang chạy benchmark...</div>`;
    await new Promise(r=>setTimeout(r,50));
    const sizes = [1000, 10000, 100000, 1000000];
    const results = [];
    for(const n of sizes){
      // Test 1: create array + winner pick
      const t0 = performance.now();
      const arr = new Array(n);
      for(let i=0;i<n;i++) arr[i] = {id:i, name:'Item '+i};
      const t1 = performance.now();
      // Test 2: random pick 100 times
      for(let i=0;i<100;i++) Math.floor(Math.random()*n);
      const t2 = performance.now();
      // Test 3: JSON stringify + parse
      let jsonMs = 0;
      try{
        const j0 = performance.now();
        const s = JSON.stringify(arr);
        JSON.parse(s);
        jsonMs = performance.now() - j0;
      }catch(e){ jsonMs = -1; }
      results.push({n, createMs:t1-t0, pickMs:t2-t1, jsonMs, jsonKB:JSON.stringify(arr[0]).length*n/1024});
      await new Promise(r=>setTimeout(r,10));
    }
    // render
    let html = `<h4 style="margin:0 0 8px;font-size:14px">${this.icon('rocket',16)} Kết quả benchmark</h4>`;
    html += '<div style="background:var(--panel2);border-radius:8px;overflow:hidden;font-size:12px">';
    html += '<div style="display:grid;grid-template-columns:80px 1fr 1fr 1fr;padding:8px 12px;background:rgba(0,0,0,.2);font-weight:600;color:var(--muted)"><span>N items</span><span style="text-align:right">Create</span><span style="text-align:right">100 picks</span><span style="text-align:right">JSON r/w</span></div>';
    results.forEach(r=>{
      const goodCreate = r.createMs<100?'#22c55e':r.createMs<500?'#f59e0b':'#EA4335';
      const goodJson = r.jsonMs<0?'#EA4335':r.jsonMs<200?'#22c55e':r.jsonMs<1000?'#f59e0b':'#EA4335';
      html += `<div style="display:grid;grid-template-columns:80px 1fr 1fr 1fr;padding:6px 12px;border-top:1px solid var(--border)">
        <span style="font-weight:600">${r.n.toLocaleString()}</span>
        <span style="text-align:right;color:${goodCreate}">${r.createMs.toFixed(0)}ms</span>
        <span style="text-align:right;color:#22c55e">${r.pickMs.toFixed(1)}ms</span>
        <span style="text-align:right;color:${goodJson}">${r.jsonMs<0?this.icon('circle-x',13)+' overflow':r.jsonMs.toFixed(0)+'ms'}</span>
      </div>`;
    });
    html += '</div>';
    // recommendation
    const best = results.filter(r=>r.createMs<500 && r.jsonMs<1000 && r.jsonMs>0).slice(-1)[0];
    if(best){
      html += `<div style="margin-top:10px;padding:10px 12px;background:linear-gradient(135deg,rgba(34,197,94,.15),rgba(34,197,94,.05));border:1px solid rgba(34,197,94,.35);border-radius:8px;font-size:12px;color:#22c55e"><b>${this.icon('circle-check',13)} Máy này chạy tốt tới ${best.n.toLocaleString()} items</b> — spin và save đều <1s.</div>`;
    } else {
      html += `<div style="margin-top:10px;padding:10px 12px;background:rgba(234,67,53,.1);border:1px solid rgba(234,67,53,.35);border-radius:8px;font-size:12px;color:#EA4335"><b>${this.icon('triangle-alert',13)} Chỉ nên dùng <100k items</b> — máy hạn chế bộ nhớ.</div>`;
    }
    res.innerHTML = html;
  },

  // ==== Overlay mode ====
  overlayURL(){ return location.origin+location.pathname+'?overlay=1'; },
  openOverlay(){ window.open(this.overlayURL(),'_blank','width=800,height=800'); this.toast(this.t('status.openedOverlay')); },
  copyOverlayURL(){ navigator.clipboard.writeText(this.overlayURL()).then(()=>this.toast(this.t('status.copiedOverlay'))); },

  // ==== Screenshot wheel ====
  _wheelCanvas(){
    const w = this.activeWheel(); if(!w || w.type==='numbers'){ this.toast(this.t('status.onlyNameWheel')); return null; }
    return document.querySelector(`.wheel-canvas[data-w="${w.id}"]`);
  },
  async exportWheelImage(fmt='png'){
    const c = this._wheelCanvas(); if(!c) return;
    const mime = fmt==='jpg' ? 'image/jpeg' : 'image/png';
    const dataURL = c.toDataURL(mime, 0.95);
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = `wheel-${Date.now()}.${fmt}`;
    a.click();
    this.toast(this.t('status.downloadedImage'));
  },
  async copyWheelImage(){
    const c = this._wheelCanvas(); if(!c) return;
    try{
      c.toBlob(async blob => {
        try{
          await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]);
          this.toast(this.t('status.copied'));
        }catch(e){ this.toast(this.t('status.copyImageUnsupported',{error:e.message})); }
      }, 'image/png');
    }catch(e){ this.toast(this.t('status.error',{error:e.message})); }
  },

  // ==== Admin password lock ====
  saveAdminPwd(){
    const inp = $('#cfg-adminPwd');
    this.state.cfg.adminPwd = inp.value;
    this.save();
    this.toast(inp.value ? this.t('status.passwordSet') : this.t('status.passwordRemoved'));
  },
  async checkAdminPwd(){
    const pwd = this.state.cfg?.adminPwd;
    if(!pwd) return true; // không khoá
    if(this._adminUnlocked) return true; // đã unlock trong session này
    const entered = await this.prompt(this.t('admin.password'), '', this.t('dialog.adminAuth'));
    if(entered === pwd){ this._adminUnlocked = true; return true; }
    if(entered !== null) this.toast(this.t('status.wrongPassword'));
    return false;
  },
  shuffle(){
    const w = this.activeWheel(); if(!w) return;
    const a = w.entries;
    for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    this.syncEntriesText(); this.renderWheel(w); this.save();
  },
  sortEntries(){
    const w = this.activeWheel(); if(!w) return;
    w.entries.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
    this.syncEntriesText(); this.renderWheel(w); this.save();
  },
  async clearEntries(){
    const w = this.activeWheel(); if(!w) return;
    const backup = JSON.parse(JSON.stringify(w.entries||[]));
    if(backup.length===0){ this.toast('Chưa có mục để xoá'); return; }
    w.entries = [];
    this.syncEntriesText();
    if(w.type==='roller') this.renderRollerStrip(w); else this.renderWheel(w);
    this.save();
    this.toast(`🗑 Đã xoá ${backup.length} mục`, {
      undo: () => {
        w.entries = backup;
        this.syncEntriesText();
        if(w.type==='roller') this.renderRollerStrip(w); else this.renderWheel(w);
        this.save();
        this.toast('↺ Đã khôi phục');
      }
    });
  },
  importFile(){
    const inp = document.createElement('input'); inp.type='file'; inp.accept='.txt,.csv,.json';
    inp.onchange = async e => {
      const f = e.target.files[0]; if(!f) return;
      const text = await f.text();
      let names = [];
      if(f.name.endsWith('.json')){ try{ const j=JSON.parse(text); names = Array.isArray(j)?j.map(x=>typeof x==='string'?x:x.name||x.n):[]; }catch{} }
      else names = text.split('\n').map(s=>s.replace(/,.*$/,'').trim()).filter(Boolean);
      const w = this.activeWheel();
      w.entries = names.map(n=>({id:uid(),name:n,image:null}));
      this.syncEntriesText(); this.renderWheel(w); this.save();
      this.toast(this.t('status.importedNames',{count:names.length}));
    };
    inp.click();
  },
  exportFile(){
    const w = this.activeWheel();
    const data = w.entries.map(e=>e.name).join('\n');
    const blob = new Blob([data],{type:'text/plain'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`${w.name}.txt`; a.click();
  },
  async clearResults(){
    const backup = this.state.wheels.map(w=>({id:w.id, results:JSON.parse(JSON.stringify(w.results||[])), spinNo:w.spinNo}));
    const total = backup.reduce((s,b)=>s+b.results.length,0);
    if(total===0){ this.toast('Chưa có lịch sử'); return; }
    this.state.wheels.forEach(w=> w.results=[]);
    this.renderResults(); this.save();
    this.toast(`🗑 Đã xoá ${total} kết quả`, {
      undo: () => {
        backup.forEach(b => { const w = this.findWheel(b.id); if(w){ w.results = b.results; } });
        this.renderResults(); this.save();
        this.toast('↺ Đã khôi phục');
      }
    });
  },
  exportResults(){
    let csv = 'wheel,spin,name,time\n';
    for(const w of this.state.wheels){
      for(const r of (w.results||[])) csv += `"${w.name}",${r.spin},"${r.name}",${new Date(r.t).toISOString()}\n`;
    }
    const blob=new Blob([csv],{type:'text/csv'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='all-results.csv'; a.click();
  },

  // ---- winner picker (with trick per-wheel)
  pickWinnerIdx(w){
    const n = w.entries.length; if(!n) return -1;
    if(w.rigOne){ const i = w.entries.findIndex(e=>e.id===w.rigOne); if(i>=0){ w.rigOne=''; return i; } }
    if(w.schedule?.length){ const next = w.spinNo+1; const hit = w.schedule.find(x=>x.spinIndex===next); if(hit){ const i = w.entries.findIndex(e=>e.id===hit.entryId); if(i>=0) return i; } }
    return Math.floor(Math.random()*n);
  },

  // ---- spin (per wheel)
  async spin(wheelId){
    const w = wheelId ? this.findWheel(wheelId) : this.activeWheel();
    if(!w) return;
    if(this.spinning.has(w.id) || document.body.classList.contains('display')) return;
    if(w.type==='numbers') return this.spinNumbers(w);
    if(w.type==='range') return this.spinRange(w);
    if(w.type==='roller') return this.spinRoller(w);
    if(!w.entries.length){ this.toast(this.t('status.wheelEmpty',{name:w.name})); return; }
    if(this.state.cfg.countdown && this.spinning.size===0) await this.countdown();
    const idx = this.pickWinnerIdx(w); if(idx<0) return;
    const winner = w.entries[idx];
    const n = w.entries.length, slice = 360/n;
    const center = idx*slice + slice/2;
    const jitter = (Math.random()-.5)*slice*.7;
    const spins = 5 + Math.floor(Math.random()*3);
    const target = spins*360 + (90 - center) + jitter;
    const base = Math.floor(w.rotation/360)*360;
    const finalRot = base + target + 360;
    this.doSpin(w.id, finalRot);
    this.broadcast('spin',{wheelId:w.id, rotation:finalRot});
    const dur = this.state.cfg.dur||6;
    await new Promise(r=>setTimeout(r, dur*1000+100));
    w.spinNo++;
    w.results.unshift({name:winner.name,id:winner.id,t:Date.now(),spin:w.spinNo});
    if(w.results.length>500) w.results.length=500;
    if(this.state.cfg.removeWin){ w.entries.splice(idx,1); if(w.id===this.state.activeWheelId){ this.syncEntriesText(); this.renderWheel(w); } }
    this.renderResults();
    // winner badge on card
    this.showWinnerBadge(w.id, winner.name);
    if(this._batchMode){
      this._batchWinners.push({name:winner.name, wheelName:w.name});
    } else if(this.state.cfg.popup){
      this.showResult(winner.name, w.name);
    }
    this.broadcast('result',{name:winner.name, wheelName:w.name});
    this.save();
  },
  // ---- range spin (dải số 0-N)
  async spinRange(w){
    if(this.spinning.has(w.id)) return;
    this.spinning.add(w.id);
    try{ await this._doSpinRange(w); }
    catch(e){ console.error('[spinRange]', e); this.toast('⚠️ '+e.message); }
    finally{ this.spinning.delete(w.id); }
  },
  async _doSpinRange(w){
    // decide target
    const step = Math.abs(w.rangeStep)||1;
    const min = Math.min(w.rangeMin, w.rangeMax), max = Math.max(w.rangeMin, w.rangeMax);
    const stepCount = Math.floor((max-min)/step) + 1;
    const randomTarget = () => {
      const idx = Math.floor(Math.random()*stepCount);
      return +(min + idx*step).toFixed(w.rangeDecimals||10);
    };
    let target = null;
    if(w.rangeRig !== '' && w.rangeRig != null){
      target = +w.rangeRig;
      w.rangeRig = '';
    } else if(w.schedule?.length){
      const hit = w.schedule.find(x => x.spinIndex === w.spinNo+1);
      if(hit && hit.number !== undefined) target = +hit.number;
    }
    if(target==null || isNaN(target)) target = randomTarget();
    // clamp to range
    target = Math.max(min, Math.min(max, target));

    const dur = this.state.cfg.dur || 6;
    const cont = document.querySelector(`[data-range="${w.id}"]`);
    const disp = document.querySelector(`[data-rangenum="${w.id}"]`);
    if(!disp){ return; }
    cont?.classList.add('spinning');
    if(this.state.cfg.tick && !this.state.cfg.mute) this.playTick(dur);

    // Animate: rapid shuffle → slow → land target
    const start = performance.now();
    let lastFlash = 0;
    let lastValue = min + Math.random()*(max-min);
    await new Promise(resolve => {
      const frame = (now) => {
        const t = Math.min(1, (now-start)/(dur*1000));
        if(t >= 1){
          disp.textContent = this.formatRangeValue(w, target);
          resolve();
          return;
        }
        // Phase 1 (0-70%): rapid random flash — interval increases exponentially (slows down)
        if(t < 0.72){
          // interval từ 30ms → 400ms
          const interval = 30 + Math.pow(t/0.72, 2)*370;
          if(now - lastFlash > interval){
            lastValue = min + Math.random()*(max-min);
            disp.textContent = this.formatRangeValue(w, lastValue);
            lastFlash = now;
          }
        } else {
          // Phase 2 (70-100%): smooth converge from lastValue → target with ease-out
          const p = (t-0.72)/0.28;
          const eased = 1 - Math.pow(1-p, 3);
          const v = lastValue + (target - lastValue)*eased;
          disp.textContent = this.formatRangeValue(w, v);
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
    cont?.classList.remove('spinning');

    w.spinNo++;
    const displayStr = this.formatRangeValue(w, target);
    w.results.unshift({name:displayStr, value:target, t:Date.now(), spin:w.spinNo});
    if(w.results.length>500) w.results.length=500;
    this.renderResults();
    this.showWinnerBadge(w.id, displayStr);
    if(this._batchMode){ this._batchWinners.push({name:displayStr, wheelName:w.name}); }
    else if(this.state.cfg.popup) this.showResult(displayStr, w.name);
    this.save();
  },

  // ---- number spin
  async spinNumbers(w){
    if(this.spinning.has(w.id)) return;
    this.spinning.add(w.id);
    try{
      await this._doSpinNumbers(w);
    } catch(e){
      console.error('[spinNumbers]', e);
      this.toast(this.t('status.error',{error:e.message}));
    } finally {
      this.spinning.delete(w.id);
    }
  },
  async _doSpinNumbers(w){
    const chars = this.numChars(w);
    if(!chars || !chars.length){ this.toast(this.t('status.invalidChars')); return; }
    const range = chars.length;
    // decide target group indices (index into chars, not raw digit)
    let targetGroups = null; // array of arrays of indices
    // helper: convert string to per-column indices, padding to digitCount
    const strToIdx = (str) => {
      const arr = this.graphemes(str);
      const idx = [];
      const padIdx = chars.indexOf(w.padChar||' ');
      for(let i=0;i<w.digitCount;i++){
        const ch = arr[i];
        if(ch == null){ idx.push(padIdx>=0?padIdx:0); continue; }
        let ci = chars.indexOf(ch);
        if(ci<0) ci = chars.findIndex(c=>c.toLowerCase()===ch.toLowerCase());
        if(ci<0) ci = 0;
        idx.push(ci);
      }
      return idx;
    };
    if(w.numRig){
      // rig có thể là string trực tiếp hoặc chọn từ pool (case-insensitive match)
      const rigStrs = w.numRig.split(/[|,\s]+/).filter(Boolean);
      targetGroups = rigStrs.map(strToIdx);
      w.numRig='';
    } else if(w.schedule?.length){
      const hit = w.schedule.find(x=>x.spinIndex===w.spinNo+1);
      if(hit && hit.number){
        const strs = String(hit.number).split(/[|,\s]+/).filter(Boolean);
        targetGroups = strs.map(strToIdx);
      }
    }
    if(!targetGroups){
      targetGroups = [];
      if(w.numPool && w.numPool.length){
        // pick từ pool
        for(let g=0;g<w.count;g++){
          const pick = w.numPool[Math.floor(Math.random()*w.numPool.length)];
          targetGroups.push(strToIdx(pick));
        }
      } else {
        for(let g=0;g<w.count;g++){
          const idx = []; for(let i=0;i<w.digitCount;i++) idx.push(Math.floor(Math.random()*range));
          targetGroups.push(idx);
        }
      }
    }
    while(targetGroups.length < w.count){ const idx=[]; for(let i=0;i<w.digitCount;i++) idx.push(0); targetGroups.push(idx); }
    targetGroups = targetGroups.slice(0, w.count).map(g => {
      const out = []; for(let i=0;i<w.digitCount;i++) out.push(g[i]!=null ? Math.max(0,Math.min(range-1,g[i])) : 0);
      return out;
    });

    const dur = (this.state.cfg.dur||6) * (w.durMul||1);
    const cont = document.querySelector(`.slot-container[data-slot="${w.id}"]`);
    if(!cont) return;
    const firstCol = cont.querySelector('.slot-column');
    const stripH = firstCol ? firstCol.getBoundingClientRect().height : 72;
    cont.style.setProperty('--slot-h', stripH+'px');
    const resEl = document.querySelector(`[data-slotres="${w.id}"]`); if(resEl) resEl.textContent = '';
    if(this.state.cfg.tick && !this.state.cfg.mute) this.playTick(dur);

    const totalCols = w.count * w.digitCount;
    const style = w.spinStyle || 'stagger';
    // build ordered list of (g,i,targetIdx,strip)
    const cols = [];
    for(let g=0; g<w.count; g++){
      for(let i=0; i<w.digitCount; i++){
        cols.push({g, i, targetIdx: targetGroups[g][i], strip: cont.querySelector(`[data-strip="${g}-${i}"]`)});
      }
    }
    const spinOne = (col, colDur) => {
      const {strip, targetIdx} = col;
      if(!strip) return Promise.resolve();
      if(strip._pos == null) strip._pos = 0;
      const curIdx = strip._pos % range;
      const cycles = 5 + Math.floor(Math.random()*3);
      const delta = cycles*range + ((targetIdx - curIdx + range) % range);
      const newPos = strip._pos + delta;
      strip._pos = newPos;
      strip.style.transition = `transform ${colDur}s cubic-bezier(.15,.6,.2,1)`;
      requestAnimationFrame(()=>{ strip.style.transform = `translateY(-${newPos*stripH}px)`; });
      return new Promise(res=>{
        let done = false;
        const finish = ()=>{
          if(done) return; done = true;
          strip.removeEventListener('transitionend', finish);
          strip.style.transition = 'none';
          strip._pos = targetIdx;
          strip.style.transform = `translateY(-${targetIdx*stripH}px)`;
          strip.offsetHeight;
          res();
        };
        strip.addEventListener('transitionend', finish);
        setTimeout(finish, colDur*1000+500);
      });
    };

    if(style === 'sequential'){
      // từng cột 1: quay xong mới đến cột kế
      const perCol = dur / totalCols;
      for(const col of cols) await spinOne(col, Math.max(0.8, perCol));
    } else if(style === 'together'){
      // tất cả cùng lúc, dừng cùng thời điểm
      await Promise.all(cols.map(col => spinOne(col, dur)));
    } else {
      // stagger (mặc định)
      const promises = cols.map((col, idx) => spinOne(col, dur * (0.55 + 0.45*(idx+1)/totalCols)));
      await Promise.all(promises);
    }

    w.spinNo++;
    const sep = w.separator || ' × ';
    const numberStr = (w.prefix||'') + targetGroups.map(g => g.map(idx => chars[idx]).join('')).join(sep) + (w.suffix||'');
    w.results.unshift({name:numberStr, digitIdx:targetGroups, t:Date.now(), spin:w.spinNo});
    if(w.results.length>500) w.results.length=500;
    if(resEl && w.showResult!==false) resEl.textContent = numberStr;
    this.renderResults();
    this.showWinnerBadge(w.id, numberStr);
    if(this._batchMode){ this._batchWinners.push({name:numberStr, wheelName:w.name}); }
    else if(this.state.cfg.popup) this.showResult(numberStr, w.name);
    this.save();
  },

  showWinnerBadge(wheelId, name){
    const card = document.querySelector(`.wheel-card[data-w="${wheelId}"]`); if(!card) return;
    const old = card.querySelector('.last-winner'); if(old) old.remove();
    const el = document.createElement('div');
    el.className = 'last-winner';
    el.innerHTML = '<img class="winner-cup-image" src="assets/img/cup.png" alt="" aria-hidden="true">';
    el.append(document.createTextNode(' '+name));
    card.querySelector('.wheel-stage').appendChild(el);
    // Winner glow spotlight
    const inner = document.querySelector(`[data-inner="${wheelId}"]`);
    if(inner){ inner.classList.remove('winner-glow'); void inner.offsetWidth; inner.classList.add('winner-glow'); setTimeout(()=>inner.classList.remove('winner-glow'), 6100); }
  },
  doSpin(wheelId, rotation){
    const w = this.findWheel(wheelId); if(!w) return;
    this.spinning.add(w.id); w.rotation = rotation;
    const c = document.querySelector(`.wheel-canvas[data-w="${w.id}"]`);
    const path = document.querySelector(`.pointer-path[data-w="${w.id}"]`);
    if(c){ c.style.setProperty('--dur', (this.state.cfg.dur||6)+'s'); c.style.transform = `rotate(${rotation}deg)`; }
    if(this.state.cfg.tick && !this.state.cfg.mute) this.playTick(this.state.cfg.dur||6);
    let lastUpdate = 0;
    const rafLoop = (now)=>{
      if(!this.spinning.has(w.id)){ this.updatePointerColor(w, c, path); return; }
      if(!lastUpdate || now - lastUpdate >= 60){
        this.updatePointerColor(w, c, path);
        lastUpdate = now;
      }
      requestAnimationFrame(rafLoop);
    };
    requestAnimationFrame(rafLoop);
    setTimeout(()=>{ this.spinning.delete(w.id); this.updatePointerColor(w, c, path); }, (this.state.cfg.dur||6)*1000+100);
  },
  updatePointerColor(w, canvasEl, pathEl){
    const c = canvasEl || document.querySelector(`.wheel-canvas[data-w="${w.id}"]`); if(!c) return;
    const n = w.entries.length; if(!n) return;
    let cur = 0;
    try{ const m = new DOMMatrixReadOnly(getComputedStyle(c).transform); cur = Math.atan2(m.b,m.a)*180/Math.PI; }catch{ cur = w.rotation%360; }
    const angle = ((90 - cur)%360+360)%360;
    const idx = Math.floor(angle/(360/n))%n;
    const p = PALETTES[w.palette]||PALETTES.google;
    const path = pathEl || document.querySelector(`.pointer-path[data-w="${w.id}"]`);
    if(path) path.setAttribute('fill', p[idx%p.length]);
  },
  async countdown(){ for(const n of [3,2,1]){ this.toast(String(n)); await new Promise(r=>setTimeout(r,700)); } },

  // ---- audio
  audioCtx:null,
  playTick(dur){
    if(this.state.cfg.mute) return;
    const type = this.state.cfg.tickSoundType || 'tick';
    // Custom uploaded / URL
    if(type==='custom' && this.state.cfg.customTickSound){
      const a = this.playCustomAudio(this.state.cfg.customTickSound, true);
      if(a){ setTimeout(()=>this.stopCustomAudio(this.state.cfg.customTickSound), dur*1000); return; }
    }
    try{
      const ctx = this.audioCtx = this.audioCtx || new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state === 'suspended'){ ctx.resume().catch(()=>{}); }
      const vol = (this.state.cfg.vol||50)/100*.08;
      const now = ctx.currentTime, end = now + dur;
      const tone = (freq, start, duration, gain, wave='square') => {
        const o=ctx.createOscillator(), g=ctx.createGain();
        o.frequency.value = freq; o.type = wave;
        g.gain.setValueAtTime(gain, start); g.gain.exponentialRampToValueAtTime(.001, start+duration);
        o.connect(g).connect(ctx.destination); o.start(start); o.stop(start+duration);
      };
      const noise = (start, duration, gain) => {
        const buf = ctx.createBuffer(1, ctx.sampleRate*duration, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for(let i=0;i<data.length;i++) data[i] = (Math.random()*2-1);
        const src = ctx.createBufferSource(); src.buffer = buf;
        const g = ctx.createGain(); g.gain.setValueAtTime(gain, start); g.gain.exponentialRampToValueAtTime(.001, start+duration);
        src.connect(g).connect(ctx.destination); src.start(start); src.stop(start+duration);
      };
      switch(type){
        case 'tick': {
          let t = now, iv = .05;
          while(t<end){ tone(900, t, .03, vol, 'square'); t+=iv; iv*=1.06; }
          break;
        }
        case 'woosh': {
          // sweeping wind, low-to-high pitch swelling then fade
          const src = ctx.createBufferSource();
          const buf = ctx.createBuffer(1, ctx.sampleRate*dur, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for(let i=0;i<data.length;i++){
            const p = i/data.length;
            const env = 4*p*(1-p); // parabolic envelope peaks middle
            data[i] = (Math.random()*2-1) * env * .5;
          }
          src.buffer = buf;
          const filter = ctx.createBiquadFilter(); filter.type='bandpass';
          filter.frequency.setValueAtTime(200, now);
          filter.frequency.linearRampToValueAtTime(2000, now+dur*.7);
          filter.frequency.linearRampToValueAtTime(400, now+dur);
          filter.Q.value = 5;
          const g = ctx.createGain(); g.gain.value = vol*4;
          src.connect(filter).connect(g).connect(ctx.destination); src.start(now); src.stop(now+dur);
          break;
        }
        case 'race': {
          // Engine revving - decreasing frequency
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(200, now);
          o.frequency.exponentialRampToValueAtTime(60, now+dur);
          g.gain.setValueAtTime(vol*1.5, now); g.gain.exponentialRampToValueAtTime(.001, now+dur);
          o.connect(g).connect(ctx.destination); o.start(now); o.stop(now+dur);
          // secondary harmonic
          const o2 = ctx.createOscillator(), g2 = ctx.createGain();
          o2.type = 'square';
          o2.frequency.setValueAtTime(120, now);
          o2.frequency.exponentialRampToValueAtTime(40, now+dur);
          g2.gain.setValueAtTime(vol, now); g2.gain.exponentialRampToValueAtTime(.001, now+dur);
          o2.connect(g2).connect(ctx.destination); o2.start(now); o2.stop(now+dur);
          break;
        }
        case 'roulette': {
          // ball rolling: sine wave with slight frequency wobble slowing down
          let t = now, iv = .04;
          while(t<end){ tone(1200 - (t-now)*100, t, .06, vol*.6, 'sine'); t+=iv; iv*=1.04; }
          break;
        }
        case 'drum': {
          // continuous drum roll
          let t = now;
          while(t<end){
            noise(t, .03, vol*1.2);
            t += .02 + Math.random()*.02;
          }
          break;
        }
        case 'bell': {
          // ding-dong descending bells
          let t = now, iv = .08;
          let freqs = [1200, 900, 660, 495, 370, 275];
          let i = 0;
          while(t<end){
            const f = freqs[i%freqs.length];
            tone(f, t, .3, vol*.7, 'sine');
            tone(f*2, t, .15, vol*.3, 'sine');
            t += iv; iv *= 1.05; i++;
          }
          break;
        }
      }
    }catch{}
  },
  setTickSound(type){
    if(type==='custom' && !this.state.cfg.customTickSound){ this.toast(this.t('status.customAudioRequired')); return; }
    this.state.cfg.tickSoundType = type; this.save(); this.toast('🎵 '+this.t('settings.'+type)); this.previewTickSound();
  },
  previewTickSound(){ this.playTick(1.5); },

  // ==== Custom audio player ====
  _audioEl:{},
  playCustomAudio(url, loop=false){
    if(!url) return null;
    try{
      // reuse element for same url
      let a = this._audioEl[url];
      if(!a){
        a = new Audio(url);
        this._audioEl[url] = a;
      }
      a.loop = loop;
      a.currentTime = 0;
      a.volume = Math.min(1, (this.state.cfg.vol||50)/100);
      a.play().catch(e=> console.warn('audio play failed:', e.message));
      return a;
    }catch(e){ return null; }
  },
  stopCustomAudio(url){
    const a = this._audioEl[url]; if(a){ try{ a.pause(); a.currentTime=0; }catch{} }
  },
  clearCustomSound(kind){
    if(kind==='tick'){
      this.state.cfg.customTickSound = '';
      $('#cfg-tickFile').value = ''; $('#cfg-tickURL').value = '';
      if(this.state.cfg.tickSoundType==='custom') this.state.cfg.tickSoundType = 'tick';
    }
    else if(kind==='win'){
      this.state.cfg.customWinSound = '';
      $('#cfg-winFile').value = ''; $('#cfg-winURL').value = '';
      if(this.state.cfg.winSoundType==='custom') this.state.cfg.winSoundType = 'fanfare';
    }
    this.save(); this.toast(this.t('status.clearedAudio',{kind:kind==='tick'?this.t('settings.tick'):this.t('settings.fanfare')}));
  },
  async _loadFileToDataURL(f){
    if(f.size > 3*1024*1024){
      if(!await this.confirm(this.t('status.largeFile',{size:(f.size/1024/1024).toFixed(1)}))) return null;
    }
    return new Promise((res,rej)=>{
      const r = new FileReader();
      r.onload = e => res(e.target.result);
      r.onerror = rej;
      r.readAsDataURL(f);
    });
  },
  bindCustomAudioInputs(){
    const tf = $('#cfg-tickFile'), tu = $('#cfg-tickURL');
    if(tf){
      tf.onchange = async e => {
        const f = e.target.files[0]; if(!f) return;
        const url = await this._loadFileToDataURL(f); if(!url) return;
        this.state.cfg.customTickSound = url;
        this.state.cfg.tickSoundType = 'custom';
        tu.value = f.name;
        this.save(); this.toast(this.t('status.uploadedTick',{name:f.name}));
      };
      tu.value = this.state.cfg.customTickSound?.startsWith('data:') ? '(uploaded file)' : (this.state.cfg.customTickSound||'');
      tu.onchange = () => {
        const v = tu.value.trim();
        if(v && !v.startsWith('data:') && !v.startsWith('(')){
          this.state.cfg.customTickSound = v; this.state.cfg.tickSoundType='custom';
          this.save(); this.toast(this.t('status.setTickUrl'));
        }
      };
    }
    const wf = $('#cfg-winFile'), wu = $('#cfg-winURL');
    if(wf){
      wf.onchange = async e => {
        const f = e.target.files[0]; if(!f) return;
        const url = await this._loadFileToDataURL(f); if(!url) return;
        this.state.cfg.customWinSound = url;
        this.state.cfg.winSoundType = 'custom';
        wu.value = f.name;
        this.save(); this.toast(this.t('status.uploadedWin',{name:f.name}));
      };
      wu.value = this.state.cfg.customWinSound?.startsWith('data:') ? '(uploaded file)' : (this.state.cfg.customWinSound||'');
      wu.onchange = () => {
        const v = wu.value.trim();
        if(v && !v.startsWith('data:') && !v.startsWith('(')){
          this.state.cfg.customWinSound = v; this.state.cfg.winSoundType='custom';
          this.save(); this.toast(this.t('status.setWinUrl'));
        }
      };
    }
  },
  playWin(){
    if(this.state.cfg.mute||!this.state.cfg.winSound) return;
    const type = this.state.cfg.winSoundType || 'fanfare';
    if(type==='custom' && this.state.cfg.customWinSound){
      this.playCustomAudio(this.state.cfg.customWinSound, false);
      return;
    }
    try{
      const ctx=this.audioCtx=this.audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state === 'suspended'){ ctx.resume().catch(()=>{}); }
      const vol=(this.state.cfg.vol||50)/100*.15;
      const now = ctx.currentTime;
      const tone = (freq, start, dur, gain, wave='triangle') => {
        const o=ctx.createOscillator(), g=ctx.createGain();
        o.frequency.setValueAtTime(freq, start); o.type = wave;
        g.gain.setValueAtTime(gain, start);
        g.gain.exponentialRampToValueAtTime(.001, start+dur);
        o.connect(g).connect(ctx.destination);
        o.start(start); o.stop(start+dur);
      };
      switch(type){
        case 'fanfare':
          [523,659,784,1047,1319].forEach((f,i)=> tone(f, now+i*.08, .5, vol));
          break;
        case 'applause': {
          // white noise burst → clapping
          const bufSize = ctx.sampleRate * 1.5;
          const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for(let i=0;i<bufSize;i++){
            const env = Math.exp(-i/bufSize*3);
            data[i] = (Math.random()*2-1) * env * (Math.random()>.4?1:.3);
          }
          const src = ctx.createBufferSource(); src.buffer = buf;
          const g = ctx.createGain(); g.gain.value = vol*1.5;
          src.connect(g).connect(ctx.destination); src.start(now);
          break;
        }
        case 'casino': // slot machine jingle
          [660,880,1100,880,660,880,1320].forEach((f,i)=> tone(f, now+i*.09, .12, vol, 'square'));
          break;
        case 'ding':
          tone(1760, now, .3, vol, 'sine');
          tone(2640, now+.02, .5, vol*.7, 'sine');
          tone(3520, now+.04, .8, vol*.5, 'sine');
          break;
        case 'coin': // classic Mario coin
          tone(988, now, .1, vol, 'square');
          tone(1319, now+.08, .3, vol, 'square');
          break;
        case 'laser': // sci-fi win
          for(let i=0;i<8;i++){ tone(400+i*300, now+i*.04, .1, vol*.8, 'sawtooth'); }
          tone(2000, now+.4, .5, vol, 'sine');
          break;
      }
    }catch{}
  },
  setWinSound(type){
    if(type==='custom' && !this.state.cfg.customWinSound){ this.toast(this.t('status.customAudioRequired')); return; }
    this.state.cfg.winSoundType = type;
    this.save();
    this.toast('🎵 '+this.t('settings.'+type));
    this.previewWinSound();
  },
  previewWinSound(){
    // temporarily enable winSound if muted
    const wasOn = this.state.cfg.winSound;
    this.state.cfg.winSound = true;
    this.playWin();
    this.state.cfg.winSound = wasOn;
  },

  // ---- rendering
  renderAll(animate=false){
    this.renderGrid(animate);
    this.renderPicker();
    this.syncEntriesText();
    this.renderResults();
    this.updateStealthDot();
  },
  renderGrid(animate=false){
    const grid = $('#wheelGrid');
    const wheels = this.state.wheels;
    grid.dataset.n = Math.min(9, wheels.length);
    grid.innerHTML = wheels.map(w=>{
      if(w.type==='numbers') return this.renderNumCard(w);
      if(w.type==='range') return this.renderRangeCard(w);
      if(w.type==='roller') return this.renderRollerCard(w);
      return this.renderWheelCard(w);
    }).join('');
    if(animate){
      const raf = window.requestAnimationFrame || (fn=>setTimeout(fn,0));
      raf(()=>{
        grid.querySelectorAll('.wheel-card').forEach((card,index)=>{
          card.classList.add('is-entering');
          card.style.animationDelay = `${Math.min(index*35,140)}ms`;
          setTimeout(()=>{ card.classList.remove('is-entering'); card.style.animationDelay=''; },420+Math.min(index*35,140));
        });
      });
    }
    wheels.forEach(w=>{
      if(w.type==='numbers') this.renderNumSlots(w);
      else if(w.type==='range') this.renderRangeDisplay(w);
      else if(w.type==='roller') this.renderRollerStrip(w);
      else this.renderWheel(w);
    });
    // observe resize to re-fit slot sizes
    if(!this._resizeBound){
      this._resizeBound = true;
      window.addEventListener('resize', ()=>{
        clearTimeout(this._rt);
        this._rt = setTimeout(()=>{ this.state.wheels.forEach(w=>{
          if(w.type==='numbers') this.fitSlotSize(w);
          else if(w.type==='roller') this.renderRollerStrip(w);
        }); }, 100);
      });
    }
  },
  renderWheelCard(w){
    return `<div class="wheel-card ${w.id===this.state.activeWheelId?'active':''}" data-w="${w.id}" onclick="app.selectWheel('${w.id}')">
      <div class="wheel-card-header">
        <input class="wheel-card-title" aria-label="${this.esc(this.t('wheel.name'))}" value="${this.esc(w.name)}" data-w="${w.id}" onclick="event.stopPropagation()" onchange="app.setWheelName('${w.id}',this.value)">
        <div class="wheel-card-actions" onclick="event.stopPropagation()">
          <button class="wc-btn" onclick="app.duplicateWheel('${w.id}')" title="${this.t('wheel.duplicate')}" aria-label="${this.t('wheel.duplicate')}">${this.icon('copy',15)}</button>
          <button class="wc-btn danger" onclick="app.removeWheel('${w.id}')" title="${this.t('wheel.delete')}" aria-label="${this.t('wheel.delete')}">${this.icon('trash-2',15)}</button>
        </div>
      </div>
      <div class="wheel-stage" onclick="event.stopPropagation();app.selectWheel('${w.id}');app.spin('${w.id}')" title="${this.t('wheel.clickToSpin')}">
        <div class="wheel-inner" data-inner="${w.id}">
          <canvas class="wheel-canvas" data-w="${w.id}" width="600" height="600"></canvas>
          <svg class="pointer" viewBox="0 0 56 56"><path class="pointer-path" data-w="${w.id}" d="M4 28 L44 6 Q52 28 44 50 Z" fill="#EA4335" stroke="#fff" stroke-width="3"/></svg>
          <div class="hub"><div class="logo-mini"><svg viewBox="0 0 24 24"><path d="M12 2 L14 10 L12 8 L10 10 Z" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#fff"/></svg></div></div>
        </div>
      </div>
      <div class="wheel-card-footer">
        <button class="spin-btn" onclick="event.stopPropagation();app.spin('${w.id}')" data-spinbtn="${w.id}">${this.t('wheel.spin')}</button>
        <span class="wheel-info">${this.t('wheel.itemsCount',{count:w.entries.length})} · ${w.spinNo} ${this.t('wheel.spins')}</span>
      </div>
    </div>`;
  },
  renderRollerCard(w){
    const dir = w.rollerDir || 'horizontal';
    return `<div class="wheel-card ${w.id===this.state.activeWheelId?'active':''}" data-w="${w.id}" onclick="app.selectWheel('${w.id}')">
      <div class="wheel-card-header">
        <input class="wheel-card-title" aria-label="${this.esc(this.t('wheel.name'))}" value="${this.esc(w.name)}" data-w="${w.id}" onclick="event.stopPropagation()" onchange="app.setWheelName('${w.id}',this.value)">
        <div class="wheel-card-actions" onclick="event.stopPropagation()">
          <button class="wc-btn" onclick="app.duplicateWheel('${w.id}')" title="${this.t('wheel.duplicate')}" aria-label="${this.t('wheel.duplicate')}">${this.icon('copy',15)}</button>
          <button class="wc-btn danger" onclick="app.removeWheel('${w.id}')" title="${this.t('wheel.delete')}" aria-label="${this.t('wheel.delete')}">${this.icon('trash-2',15)}</button>
        </div>
      </div>
      <div class="roller-config feature-config" onclick="event.stopPropagation()">
        <label>${this.t('roller.direction')}:
          <select class="feature-select" onchange="app.setRollerCfg('${w.id}','rollerDir',this.value)">
            <option value="horizontal" ${dir==='horizontal'?'selected':''}>${this.t('roller.horizontal')}</option>
            <option value="vertical" ${dir==='vertical'?'selected':''}>${this.t('roller.vertical')}</option>
          </select>
        </label>
        <label>${this.t('roller.palette')}:
          <select class="feature-select" onchange="app.setRollerCfg('${w.id}','palette',this.value)">
            ${['google','rainbow','pastel','neon','mono','brand'].map(p=>`<option value="${p}" ${w.palette===p?'selected':''}>${this.t('look.'+p)}</option>`).join('')}
          </select>
        </label>
        <span class="config-count">${this.t('wheel.itemsCount',{count:w.entries?.length||0})}</span>
      </div>
      <div class="wheel-stage" onclick="event.stopPropagation();app.selectWheel('${w.id}');app.spin('${w.id}')" title="${this.t('wheel.clickToSpin')}">
        <div class="roller-container" data-roller="${w.id}" style="--roller-brand:${(PALETTES[w.palette]||PALETTES.google)[0]}">
          <div class="roller-viewport ${dir}">
            <div class="roller-strip ${dir}" data-rollerstrip="${w.id}"></div>
            <div class="roller-center-line"></div>
            <div class="roller-pointer"></div>
          </div>
        </div>
      </div>
      <div class="wheel-card-footer">
        <button class="spin-btn" onclick="event.stopPropagation();app.spin('${w.id}')">${this.t('wheel.spin')}</button>
        <span class="wheel-info">${w.spinNo} ${this.t('wheel.spins')}</span>
      </div>
    </div>`;
  },
  setRollerCfg(id, key, val){
    const w = this.findWheel(id); if(!w) return;
    w[key] = val; this.renderGrid(); this.save();
  },
  renderRollerStrip(w){
    const strip = document.querySelector(`[data-rollerstrip="${w.id}"]`);
    const cont = document.querySelector(`[data-roller="${w.id}"]`);
    if(!strip || !cont) return;
    const dir = w.rollerDir || 'horizontal';
    const n = w.entries?.length || 0;
    if(!n){ strip.innerHTML = `<div class="roller-item roller-empty">${this.t('roller.empty')}</div>`; return; }
    const vp = cont.querySelector('.roller-viewport');
    const vpSize = dir==='horizontal' ? vp.clientWidth : vp.clientHeight;
    const visibleCount = 3;
    const itemSize = Math.floor(vpSize / visibleCount);
    strip._itemSize = itemSize;
    strip._vpSize = vpSize;
    strip._dir = dir;
    // Initial display: 3 items (or last winner if exists)
    const last = w.results?.[0];
    let centerIdx = 0;
    if(last && last.id){
      const i = w.entries.findIndex(e=>e.id===last.id);
      if(i>=0) centerIdx = i;
    }
    this._buildRollerStrip(w, strip, centerIdx, 0);
  },
  // Xây strip 60 items (30 trước + target + 29 sau) — không phụ thuộc N
  _buildRollerStrip(w, strip, targetIdx, cyclesBefore){
    const palette = PALETTES[w.palette] || PALETTES.google;
    const n = w.entries.length;
    const dir = strip._dir || 'horizontal';
    const itemSize = strip._itemSize;
    const before = 30 + cyclesBefore * 30; // items trước target
    const after = 30; // items sau target (cho padding)
    // Sample: [random_before]...target...[random_after]
    // Với N nhỏ, cycle qua entries; N lớn → random
    let html = '';
    const total = before + 1 + after;
    for(let i=0;i<total;i++){
      let entryIdx;
      if(i === before){ entryIdx = targetIdx; }
      else {
        // pseudo-random for smooth scroll feel, cycle for small N
        if(n <= 100) entryIdx = ((targetIdx - before + i) % n + n) % n;
        else entryIdx = Math.floor(Math.random()*n);
      }
      const e = w.entries[entryIdx];
      const color = e.color || palette[entryIdx % palette.length];
      const winnerClass = i === before ? ' roller-winner' : '';
      const style = dir==='horizontal'
        ? `width:${itemSize}px;height:100%;background:${color}`
        : `height:${itemSize}px;width:100%;background:${color}`;
      html += `<div class="roller-item${winnerClass}" style="${style}"><span>${this.esc(e.name)}</span></div>`;
    }
    strip.innerHTML = html;
    strip._targetSlot = before; // index của target trong strip
    strip._total = total;
  },
  _setRollerPos(strip, dir, pxOffset, vpSize, itemSize, animate){
    const translate = -(pxOffset + itemSize/2 - vpSize/2);
    if(!animate) strip.style.transition = 'none';
    strip.style.transform = dir==='horizontal' ? `translateX(${translate}px)` : `translateY(${translate}px)`;
  },
  async spinRoller(w){
    if(this.spinning.has(w.id)) return;
    this.spinning.add(w.id);
    try{ await this._doSpinRoller(w); }
    catch(e){ console.error('[spinRoller]', e); this.toast('⚠️ '+e.message); }
    finally{ this.spinning.delete(w.id); }
  },
  async _doSpinRoller(w){
    if(!w.entries?.length){ this.toast(this.t('status.emptyList')); return; }
    // pick winner
    let idx = -1;
    if(w.rigOne){ idx = w.entries.findIndex(e=>e.id===w.rigOne); if(idx>=0) w.rigOne=''; }
    if(idx<0 && w.schedule?.length){
      const hit = w.schedule.find(x=>x.spinIndex===w.spinNo+1);
      if(hit){ idx = w.entries.findIndex(e=>e.id===hit.entryId); }
    }
    if(idx<0) idx = Math.floor(Math.random()*w.entries.length);
    const winner = w.entries[idx];

    const dir = w.rollerDir || 'horizontal';
    const strip = document.querySelector(`[data-rollerstrip="${w.id}"]`);
    const cont = document.querySelector(`[data-roller="${w.id}"]`);
    if(!strip || !cont) return;
    const vp = cont.querySelector('.roller-viewport');
    const vpSize = dir==='horizontal' ? vp.clientWidth : vp.clientHeight;
    const itemSize = strip._itemSize || Math.floor(vpSize/3);

    // Build strip finite: [random x N + target + random x M] — độc lập kích thước entries
    const cyclesBefore = 2 + Math.floor(Math.random()*2); // 2-3 để scroll dài hơn
    this._buildRollerStrip(w, strip, idx, cyclesBefore);
    const targetSlot = strip._targetSlot;
    // Vị trí đầu strip = slot 0, cuối = _total - 1
    // Đặt strip sao cho lúc đầu SHOW slot 0-2 (đầu strip) rồi trượt về targetSlot ở center
    const startPx = 0;
    const jitter = (Math.random()-0.5) * itemSize * 0.3;
    const targetPx = targetSlot * itemSize + jitter;

    const dur = this.state.cfg.dur || 6;
    if(this.state.cfg.tick && !this.state.cfg.mute) this.playTick(dur);
    // Set startPx với transition=none
    strip.style.transition = 'none';
    this._setRollerPos(strip, dir, startPx, vpSize, itemSize, false);
    strip.offsetHeight;
    // Animate về targetPx
    requestAnimationFrame(()=>{
      strip.style.transition = `transform ${dur}s cubic-bezier(.15,.65,.2,1)`;
      requestAnimationFrame(()=>{
        this._setRollerPos(strip, dir, targetPx, vpSize, itemSize, true);
      });
    });
    await new Promise(r=>setTimeout(r, dur*1000+300));
    // snap chính xác không jitter
    strip.style.transition = 'none';
    this._setRollerPos(strip, dir, targetSlot*itemSize, vpSize, itemSize, false);
    strip.offsetHeight;

    w.spinNo++;
    w.results.unshift({name:winner.name, id:winner.id, t:Date.now(), spin:w.spinNo});
    if(w.results.length>500) w.results.length=500;
    this.renderResults();
    this.showWinnerBadge(w.id, winner.name);
    if(this._batchMode){ this._batchWinners.push({name:winner.name, wheelName:w.name}); }
    else if(this.state.cfg.popup) this.showResult(winner.name, w.name);
    this.save();
  },

  renderRangeCard(w){
    const color = w.rangeColor || '#4f6df5';
    const glowRGB = this.hexToRGB(color);
    return `<div class="wheel-card ${w.id===this.state.activeWheelId?'active':''}" data-w="${w.id}" onclick="app.selectWheel('${w.id}')">
      <div class="wheel-card-header">
        <input class="wheel-card-title" aria-label="${this.esc(this.t('wheel.name'))}" value="${this.esc(w.name)}" data-w="${w.id}" onclick="event.stopPropagation()" onchange="app.setWheelName('${w.id}',this.value)">
        <div class="wheel-card-actions" onclick="event.stopPropagation()">
          <button class="wc-btn" onclick="app.openRangeConfig('${w.id}')" title="${this.t('range.configure')}" aria-label="${this.t('range.configure')}">${this.icon('settings-2',15)}</button>
          <button class="wc-btn" onclick="app.duplicateWheel('${w.id}')" title="${this.t('wheel.duplicate')}" aria-label="${this.t('wheel.duplicate')}">${this.icon('copy',15)}</button>
          <button class="wc-btn danger" onclick="app.removeWheel('${w.id}')" title="${this.t('wheel.delete')}" aria-label="${this.t('wheel.delete')}">${this.icon('trash-2',15)}</button>
        </div>
      </div>
      <div class="range-config feature-config" onclick="event.stopPropagation()">
        <label>${this.t('range.from')} <input type="number" value="${w.rangeMin}" onchange="app.setRangeCfg('${w.id}','rangeMin',+this.value)"></label>
        <label>${this.t('range.to')} <input type="number" value="${w.rangeMax}" onchange="app.setRangeCfg('${w.id}','rangeMax',+this.value)"></label>
        <label>${this.t('range.step')} <input type="number" step="any" value="${w.rangeStep}" onchange="app.setRangeCfg('${w.id}','rangeStep',+this.value)"></label>
        <label>${this.t('range.color')} <input type="color" value="${color}" aria-label="${this.t('range.color')}" onchange="app.setRangeCfg('${w.id}','rangeColor',this.value)"></label>
      </div>
      <div class="wheel-stage" onclick="event.stopPropagation();app.selectWheel('${w.id}');app.spin('${w.id}')" title="${this.t('wheel.clickToSpin')}">
        <div class="range-container" data-range="${w.id}" style="--range-color:${color};--range-color-glow:rgba(${glowRGB},.5);--range-glow:rgba(${glowRGB},.15)">
          <div class="range-display" data-rangenum="${w.id}">${this.formatRangeValue(w, w.results?.[0]?.value ?? w.rangeMin)}</div>
          <div class="range-meta">${this.t('range.meta',{min:w.rangeMin,max:w.rangeMax,step:w.rangeStep})}</div>
        </div>
      </div>
      <div class="wheel-card-footer">
        <button class="spin-btn" onclick="event.stopPropagation();app.spin('${w.id}')">${this.t('wheel.spin')}</button>
        <span class="wheel-info">${w.spinNo} ${this.t('wheel.spins')}</span>
      </div>
    </div>`;
  },
  renderRangeDisplay(w){
    const el = document.querySelector(`[data-rangenum="${w.id}"]`);
    if(el){ el.textContent = this.formatRangeValue(w, w.results?.[0]?.value ?? w.rangeMin); }
  },
  formatRangeValue(w, v){
    if(v==null || isNaN(v)) v = w.rangeMin;
    const dec = w.rangeDecimals||0;
    const num = Number(v).toFixed(dec);
    return (w.rangePrefix||'') + num + (w.rangeSuffix||'');
  },
  hexToRGB(hex){
    try{
      const n = parseInt(hex.slice(1),16);
      return `${(n>>16)&255},${(n>>8)&255},${n&255}`;
    }catch{ return '79,109,245'; }
  },
  setRangeCfg(id, key, val){
    const w = this.findWheel(id); if(!w) return;
    w[key] = val;
    if(key==='rangeMin' && w.rangeMin>w.rangeMax) w.rangeMax = w.rangeMin;
    if(key==='rangeMax' && w.rangeMax<w.rangeMin) w.rangeMin = w.rangeMax;
    this.renderGrid(); this.save();
  },
  openRangeConfig(id){
    // simple prompt for advanced options
    const w = this.findWheel(id); if(!w) return;
    // TODO: full modal — for now use prompt
    this.prompt(this.t('range.decimalsPrompt'), String(w.rangeDecimals||0), this.t('range.configure')).then(v=>{
      if(v==null) return;
      w.rangeDecimals = Math.max(0, Math.min(10, parseInt(v)||0));
      this.prompt(this.t('range.prefixPrompt'), w.rangePrefix||'', this.t('range.configure')).then(p=>{
        if(p!==null) w.rangePrefix = p;
        this.prompt(this.t('range.suffixPrompt'), w.rangeSuffix||'', this.t('range.configure')).then(s=>{
          if(s!==null) w.rangeSuffix = s;
          this.renderGrid(); this.save();
        });
      });
    });
  },

  renderNumCard(w){
    return `<div class="wheel-card ${w.id===this.state.activeWheelId?'active':''}" data-w="${w.id}" onclick="app.selectWheel('${w.id}')">
      <div class="wheel-card-header">
        <input class="wheel-card-title" aria-label="${this.esc(this.t('wheel.name'))}" value="${this.esc(w.name)}" data-w="${w.id}" onclick="event.stopPropagation()" onchange="app.setWheelName('${w.id}',this.value)">
        <div class="wheel-card-actions" onclick="event.stopPropagation()">
          <button class="wc-btn" onclick="app.openNumConfig('${w.id}')" title="${this.t('num.configure')}" aria-label="${this.t('num.configure')}">${this.icon('settings-2',15)}</button>
          <button class="wc-btn" onclick="app.duplicateWheel('${w.id}')" title="${this.t('wheel.duplicate')}" aria-label="${this.t('wheel.duplicate')}">${this.icon('copy',15)}</button>
          <button class="wc-btn danger" onclick="app.removeWheel('${w.id}')" title="${this.t('wheel.delete')}" aria-label="${this.t('wheel.delete')}">${this.icon('trash-2',15)}</button>
        </div>
      </div>
      <div class="slot-config" onclick="event.stopPropagation()">
        <label>${this.t('number.columns')}: <input type="number" min="1" max="11" value="${w.digitCount}" onchange="app.setNumCfg('${w.id}','digitCount',+this.value)"></label>
         <div class="color-list">${w.digitColors.slice(0,w.digitCount).map((c,i)=>`<input type="color" value="${c}" onchange="app.setDigitColor('${w.id}',${i},this.value)" title="${this.t('number.columnTitle',{count:i+1})}">`).join('')}</div>
        <span style="color:var(--muted);font-size:11px;margin-left:auto">${this.icon('settings-2',13)} ${this.t('number.advanced')}</span>
      </div>
      <div class="wheel-stage" onclick="event.stopPropagation();app.selectWheel('${w.id}');app.spin('${w.id}')" title="${this.t('wheel.clickToSpin')}">
        <div class="slot-container" data-slot="${w.id}"></div>
      </div>
      <div class="slot-result" data-slotres="${w.id}"></div>
      <div class="wheel-card-footer">
        <button class="spin-btn" onclick="event.stopPropagation();app.spin('${w.id}')" data-spinbtn="${w.id}">${this.t('wheel.spin')}</button>
        <span class="wheel-info">${w.spinNo} ${this.t('wheel.spins')}</span>
      </div>
    </div>`;
  },
  graphemes(s){
    if(!s) return [];
    try{
      if(typeof Intl !== 'undefined' && Intl.Segmenter){
        const seg = new Intl.Segmenter('vi',{granularity:'grapheme'});
        return [...seg.segment(s)].map(x=>x.segment);
      }
    }catch{}
    // fallback regex for common emoji sequences (ZWJ, variation selector, keycap)
    return Array.from(s.match(/(\P{M}\p{M}*|\p{Emoji_Presentation}(?:️⃣)?|.)/gu) || []);
  },
  numChars(w){
    // Nếu dùng danh sách cố định → union tất cả graphemes trong pool + pad char
    if(w.numPool && w.numPool.length){
      const set = new Set();
      for(const s of w.numPool){
        for(const g of this.graphemes(s)) set.add(g);
      }
      set.add(w.padChar||' ');
      return [...set];
    }
    if(w.digitSet && w.digitSet.length>0) return this.graphemes(w.digitSet);
    const range = w.digitMax - w.digitMin + 1;
    if(range<=0) return null;
    const arr = [];
    for(let d=w.digitMin; d<=w.digitMax; d++) arr.push(String(d));
    return arr;
  },
  renderNumSlots(w){
    const cont = document.querySelector(`.slot-container[data-slot="${w.id}"]`);
    if(!cont) return;
    w.digitColors = w.digitColors || [];
    while(w.digitColors.length < w.digitCount) w.digitColors.push(DIGIT_COLORS[w.digitColors.length%DIGIT_COLORS.length]);
    const chars = this.numChars(w);
    if(!chars || !chars.length){ cont.innerHTML=`<div style="color:var(--red);font-size:12px">${this.icon('triangle-alert',14)} Bộ ký tự trống hoặc Min &gt; Max</div>`; return; }
    const sepChar = (w.separator||' × ').trim() || '·';
    const groups = [];
    for(let g=0; g<w.count; g++){
      if(g>0) groups.push(`<div class="slot-mul">${this.esc(sepChar)}</div>`);
      const cols = [];
      for(let i=0;i<w.digitCount;i++){
        const c = w.digitColors[i]||DIGIT_COLORS[i%DIGIT_COLORS.length];
        const digits = [];
        for(let r=0;r<30;r++) digits.push(...chars);
        cols.push(`<div class="slot-column" data-col="${g}-${i}" style="--slot-color:${c}"><div class="slot-strip" data-strip="${g}-${i}">${digits.map(d=>this.renderSlotCell(d, c)).join('')}</div></div>`);
      }
      groups.push(`<div class="slot-group" style="background:linear-gradient(180deg,${w.bgColor||'#1a1d2e'},${this.darken(w.bgColor||'#0a0c18',15)})">${cols.join('')}</div>`);
    }
    cont.innerHTML = groups.join('');
    this.fitSlotSize(w, cont);
    // apply last result
    const last = w.results?.[0];
    if(last && last.digitIdx){
      last.digitIdx.forEach((groupIdx, g)=>{
        groupIdx.forEach((idx, i)=>{
          const strip = cont.querySelector(`[data-strip="${g}-${i}"]`);
          if(strip){
            strip._pos = idx;
            strip.style.transition = 'none';
            strip.style.transform = `translateY(-${idx * (strip._h||72)}px)`;
          }
        });
      });
      const resEl = document.querySelector(`[data-slotres="${w.id}"]`); if(resEl && w.showResult!==false) resEl.textContent = last.name;
    }
  },
  fitSlotSize(w, cont){
    cont = cont || document.querySelector(`.slot-container[data-slot="${w.id}"]`);
    if(!cont) return;
    // Đo width khả dụng
    const availW = cont.clientWidth - 32; // trừ padding
    if(availW<=0) { requestAnimationFrame(()=>this.fitSlotSize(w)); return; }
    const totalCols = w.count * w.digitCount;
    const gapPerCol = 4; // gap giữa các column
    const groupPad = 16; // padding của .slot-group
    const groupCount = w.count;
    const sepW = groupCount>1 ? (groupCount-1)*30 : 0; // wall for × separators
    const gapsW = totalCols * gapPerCol + groupCount*groupPad;
    const perCol = Math.max(22, Math.min(64, Math.floor((availW - sepW - gapsW) / totalCols)));
    const h = Math.round(perCol / 0.72);
    const fontSize = Math.round(perCol * 0.62);
    cont.style.setProperty('--slot-w', perCol+'px');
    cont.style.setProperty('--slot-h', h+'px');
    cont.style.setProperty('--slot-font', fontSize+'px');
    cont.querySelectorAll('.slot-strip').forEach(s=>{
      s._h = h;
      // reapply position with new h
      if(s._pos != null){ s.style.transition='none'; s.style.transform=`translateY(-${(s._pos%1===0?s._pos:0)*h}px)`; }
    });
  },
  // Render 1 ô của slot strip — nếu là ký tự xúc xắc unicode thì vẽ SVG đẹp
  renderSlotCell(d, color){
    const diceMap = {'⚀':1,'⚁':2,'⚂':3,'⚃':4,'⚄':5,'⚅':6};
    const n = diceMap[d];
    if(n) return `<div class="dice">${this.diceSVG(n, color)}</div>`;
    return `<div>${this.esc(d)}</div>`;
  },
  diceSVG(n, color='#333'){
    // dot positions in 3x3 grid (indices 0-8)
    const patterns = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8],
    };
    const dots = patterns[n] || [];
    const positions = [[15,15],[50,15],[85,15],[15,50],[50,50],[85,50],[15,85],[50,85],[85,85]];
    let svg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<defs><linearGradient id="dg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f0f0f5"/></linearGradient></defs>`;
    svg += `<rect x="4" y="4" width="92" height="92" rx="18" ry="18" fill="url(#dg${n})" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`;
    // subtle inner shadow
    svg += `<rect x="6" y="6" width="88" height="88" rx="16" ry="16" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="1"/>`;
    dots.forEach(idx => {
      const [x,y] = positions[idx];
      svg += `<circle cx="${x}" cy="${y}" r="9" fill="${color}"/>`;
      svg += `<circle cx="${x-2.5}" cy="${y-2.5}" r="2.5" fill="rgba(255,255,255,.35)"/>`;
    });
    svg += `</svg>`;
    return svg;
  },
  darken(hex, pct){
    try{
      const n = parseInt(hex.slice(1),16);
      const r = Math.max(0,((n>>16)&0xff) - pct*2);
      const g = Math.max(0,((n>>8)&0xff) - pct*2);
      const b = Math.max(0,(n&0xff) - pct*2);
      return '#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
    }catch{ return '#000'; }
  },
  setNumCfg(id, key, val){
    const w = this.findWheel(id); if(!w) return;
    if(key==='digitCount') val = Math.max(1, Math.min(11, val));
    if(key==='count') val = Math.max(1, Math.min(10, val));
    if(key==='digitMin' || key==='digitMax') val = Math.max(0, Math.min(9, val));
    w[key] = val;
    if(w.digitMin > w.digitMax) w.digitMin = w.digitMax;
    // resize color array
    while(w.digitColors.length < w.digitCount) w.digitColors.push(DIGIT_COLORS[w.digitColors.length%DIGIT_COLORS.length]);
    this.renderGrid(); this.save();
  },
  setDigitColor(id, i, color){
    const w = this.findWheel(id); if(!w) return;
    w.digitColors[i] = color; this.renderNumSlots(w); this.save();
  },

  // ==== Number wheel detailed config ====
  _numCfgId:null,
  openNumConfig(id){
    const w = this.findWheel(id); if(!w || w.type!=='numbers') return;
    this._numCfgId = id;
    const set = (path, val) => { w[path] = val; this.renderGrid(); this.save(); };
    $('#numConfigBody').innerHTML = `
      <div style="background:rgba(93,135,176,.08);border:1px solid rgba(93,135,176,.20);border-radius:8px;padding:14px;margin-bottom:14px">
        <div style="font-weight:700;font-size:13px;margin-bottom:6px;color:var(--brand)">${this.icon('copy',15)} ${this.t('number.poolHeading')}</div>
        <div style="color:var(--muted);font-size:12px;margin-bottom:8px;line-height:1.5">${this.t('number.poolDescription')}<br>VD: <code>NV001</code>, <code>ADMIN-01</code>, <code>ID#42</code>, <code>🎁VIP</code></div>
        <textarea id="numPoolText" placeholder="NV001&#10;NV042&#10;NV103&#10;ADMIN-01&#10;GUEST-99" style="width:100%;min-height:110px;background:var(--input-bg);border:1px solid var(--border);color:var(--text);border-radius:6px;padding:8px 10px;font-family:ui-monospace,monospace;font-size:13px;outline:none;resize:vertical">${this.esc((w.numPool||[]).join('\n'))}</textarea>
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center">
          <button class="sbtn primary" onclick="app.applyNumPool()">${this.icon('check',15)} ${this.t('number.applyList')}</button>
          <button class="sbtn" onclick="app.clearNumPool()">${this.icon('trash-2',15)} ${this.t('number.clearList')}</button>
          <span style="color:var(--muted);font-size:12px;margin-left:auto">${w.numPool?.length ? this.t('number.poolCount',{count:`<b style="color:var(--brand)">${w.numPool.length}</b>`}) : this.t('number.noPool')}</span>
        </div>
      </div>

      <div class="dlg-row"><label>${this.t('number.columns')}</label><input type="number" min="1" max="11" value="${w.digitCount}" data-nc="digitCount" ${(w.numPool?.length)?`disabled title="${this.t('number.autoDigits')}"`:''}></div>
      <div class="dlg-row"><label>${this.t('number.groups')}</label><input type="number" min="1" max="10" value="${w.count}" data-nc="count"></div>
      <div class="dlg-sep"></div>

      <div style="opacity:${w.numPool?.length?.5:1}">
      <div style="font-weight:600;font-size:12px;margin-bottom:6px;color:var(--muted)">${w.numPool?this.icon('triangle-alert',14)+' '+this.t('number.disabledHeading'):this.t('number.randomHeading')}</div>
      <div class="dlg-row"><label>${this.t('number.digitMin')}</label><input type="number" min="0" max="9" value="${w.digitMin}" data-nc="digitMin" ${w.digitSet?'disabled':''}></div>
      <div class="dlg-row"><label>${this.t('number.digitMax')}</label><input type="number" min="0" max="9" value="${w.digitMax}" data-nc="digitMax" ${w.digitSet?'disabled':''}></div>
      <div class="dlg-row"><label>${this.t('number.charset')}</label>
        <div>
          <input type="text" value="${this.esc(w.digitSet||'')}" placeholder="${this.t('number.charsetPlaceholder')}" data-nc="digitSet" style="margin-bottom:6px">
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button class="sbtn" onclick="app.applyDigitSet('')">${this.t('number.zeroToNine')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('0123456789ABCDEF')">${this.t('number.hex')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('01')">${this.t('number.binary')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('ABCDEFGHIJKLMNOPQRSTUVWXYZ')">${this.t('number.alphabet')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('⚀⚁⚂⚃⚄⚅')">${this.icon('dice-5',15)} ${this.t('number.dice')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('❤️♦️♣️♠️')">${this.icon('heart',15)} ${this.t('number.cards')}</button>
            <button class="sbtn" onclick="app.applyDigitSet('🍒🍋🍊🍇🔔⭐7️⃣')">${this.icon('slot-machine',15)} ${this.t('number.slot')}</button>
          </div>
        </div>
      </div>
      </div><!-- /opacity -->
      <div class="dlg-sep"></div>
      <div class="dlg-row"><label>${this.t('number.separator')}</label>
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
          <input type="text" value="${this.esc(w.separator||' × ')}" data-nc="separator" style="max-width:120px">
          <button class="sbtn" onclick="app.applySep(' × ')">×</button>
          <button class="sbtn" onclick="app.applySep(', ')">,</button>
          <button class="sbtn" onclick="app.applySep(' - ')">-</button>
           <button class="sbtn" onclick="app.applySep(' ')">${this.getLanguage()==='en'?'Space':'Khoảng trắng'}</button>
           <button class="sbtn" onclick="app.applySep('')">${this.getLanguage()==='en'?'None':'Không'}</button>
          <button class="sbtn" onclick="app.applySep(' | ')">|</button>
        </div>
      </div>
      <div class="dlg-row"><label>${this.t('number.prefixSuffix')}</label>
        <div style="display:flex;gap:6px;align-items:center">
          <input type="text" value="${this.esc(w.prefix||'')}" placeholder="${this.t('number.prefix')} (VD $)" data-nc="prefix" style="max-width:120px">
          <span style="color:var(--muted)">…</span>
          <input type="text" value="${this.esc(w.suffix||'')}" placeholder="${this.t('number.suffix')} (VD đ)" data-nc="suffix" style="max-width:120px">
        </div>
      </div>
      <div class="dlg-sep"></div>
      <div class="dlg-row"><label>${this.t('number.bgColor')}</label><input type="color" value="${w.bgColor||'#0a0c18'}" data-nc="bgColor" style="width:60px;height:36px"></div>
      <div class="dlg-row"><label>${this.t('number.columnColors')}</label>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center" id="numDigitColors"></div>
      </div>
      <div class="dlg-sep"></div>
      <div class="dlg-row"><label>${this.t('number.spinStyle')}</label>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="sbtn ${w.spinStyle==='stagger'||!w.spinStyle?'primary':''}" onclick="app.setSpinStyle('stagger')">${this.icon('waves',15)} ${this.t('number.staggerDefault')}</button>
          <button class="sbtn ${w.spinStyle==='together'?'primary':''}" onclick="app.setSpinStyle('together')">${this.icon('zap',15)} ${this.t('number.together')}</button>
          <button class="sbtn ${w.spinStyle==='sequential'?'primary':''}" onclick="app.setSpinStyle('sequential')">${this.icon('list-ordered',15)} ${this.t('number.sequential')}</button>
        </div>
      </div>
      <div style="font-size:11px;color:var(--muted);margin:-4px 0 8px 140px">
        • ${this.t('number.stagger')}: ${this.t('number.staggerDescription')}<br>
        • ${this.t('number.together')}: ${this.t('number.togetherDescription')}<br>
        • ${this.t('number.sequential')}: ${this.t('number.sequentialDescription')}
      </div>
      <div class="dlg-row"><label>${this.t('number.durationMultiplier')}</label><input type="range" min="0.3" max="3" step="0.1" value="${w.durMul||1}" data-nc="durMul"> <span id="dm-v">${(w.durMul||1).toFixed(1)}×</span></div>
      <label class="dlg-check"><input type="checkbox" data-nc="showResult" ${w.showResult!==false?'checked':''}> ${this.t('number.showResult')}</label>
      <div class="dlg-sep"></div>
      <div class="dlg-row"><label>${this.t('number.preview')}</label>
        <div id="numPreview" style="font-family:monospace;font-size:18px;font-weight:700;color:var(--brand)">—</div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
         <button class="mbtn ghost" onclick="app.closeNumConfig()">${this.icon('x',15)} ${this.t('common.close')}</button>
      </div>`;
    // bind inputs
    $('#numConfigBody').querySelectorAll('[data-nc]').forEach(el=>{
      const k = el.dataset.nc;
      const handler = ()=>{
        let v = el.type==='checkbox' ? el.checked : el.value;
        if(el.type==='number') v = +v;
        if(k==='digitCount') v = Math.max(1, Math.min(11, v));
        if(k==='count') v = Math.max(1, Math.min(20, v));
        if(k==='digitMin' || k==='digitMax') v = Math.max(0, Math.min(9, v));
        if(k==='durMul') { v = +v; $('#dm-v').textContent = v.toFixed(1)+'×'; }
        w[k] = v;
        if(k==='digitMin' && w.digitMin>w.digitMax) w.digitMin=w.digitMax;
        if(k==='digitCount'){ while(w.digitColors.length<w.digitCount) w.digitColors.push(DIGIT_COLORS[w.digitColors.length%DIGIT_COLORS.length]); }
        this.renderGrid(); this.save(); this.updateNumPreview(w); this.renderDigitColors(w);
      };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
    });
    this.renderDigitColors(w);
    this.updateNumPreview(w);
    $('#numConfigModal').classList.add('on');
  },
  renderDigitColors(w){
    const el = $('#numDigitColors'); if(!el) return;
    el.innerHTML = w.digitColors.slice(0,w.digitCount).map((c,i)=>
      `<label style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;color:var(--muted)"><input type="color" value="${c}" onchange="app.setDigitColor('${w.id}',${i},this.value);app.updateNumPreview(app.findWheel('${w.id}'))" style="width:32px;height:32px;padding:0;border:1px solid var(--border);border-radius:4px;cursor:pointer"><span>${i+1}</span></label>`
    ).join('');
  },
  updateNumPreview(w){
    const el = $('#numPreview'); if(!el) return;
    const chars = w.digitSet ? w.digitSet.split('') : Array.from({length:w.digitMax-w.digitMin+1},(_,i)=>String(w.digitMin+i));
    if(!chars.length){ el.textContent = '—'; return; }
    const groups = [];
    for(let g=0;g<w.count;g++){
      let n=''; for(let i=0;i<w.digitCount;i++) n += chars[Math.floor(Math.random()*chars.length)];
      groups.push(n);
    }
    el.textContent = (w.prefix||'') + groups.join(w.separator||' × ') + (w.suffix||'');
  },
  applyDigitSet(set){
    const w = this.findWheel(this._numCfgId); if(!w) return;
    w.digitSet = set;
    this.renderGrid(); this.save();
    this.openNumConfig(w.id);
  },
  applySep(s){
    const w = this.findWheel(this._numCfgId); if(!w) return;
    w.separator = s;
    this.renderGrid(); this.save();
    const inp = $('#numConfigBody').querySelector('[data-nc="separator"]');
    if(inp) inp.value = s;
    this.updateNumPreview(w);
  },
  setSpinStyle(style){
    const w = this.findWheel(this._numCfgId); if(!w) return;
    w.spinStyle = style; this.save();
    this.openNumConfig(w.id); // re-render to update active state
  },
  applyNumPool(){
    const w = this.findWheel(this._numCfgId); if(!w) return;
    const txt = $('#numPoolText').value.trim();
    const list = txt.split('\n').map(s=>s.trim()).filter(Boolean);
    if(!list.length){ this.toast(this.t('status.emptyList')); return; }
    w.numPool = list;
    // auto compute digitCount = max grapheme length
    const maxLen = Math.max(...list.map(s=>this.graphemes(s).length));
    w.digitCount = Math.max(1, Math.min(11, maxLen));
    // pad char = space
    w.padChar = ' ';
    this.renderGrid(); this.save(); this.openNumConfig(w.id);
    this.toast(this.t('status.applyValues',{count:list.length,maxLen}));
  },
  clearNumPool(){
    const w = this.findWheel(this._numCfgId); if(!w) return;
    w.numPool = [];
    this.renderGrid(); this.save(); this.openNumConfig(w.id);
    this.toast(this.t('status.removedValues'));
  },
  closeNumConfig(){ $('#numConfigModal').classList.remove('on'); this._numCfgId=null; },
  setWheelName(id, name){ const w = this.findWheel(id); if(w){ w.name=name; this.renderPicker(); this.save(); } },

  renderWheel(w){
    const c = document.querySelector(`.wheel-canvas[data-w="${w.id}"]`);
    if(!c) return;
    const ctx = c.getContext('2d'), size=c.width, r=size/2-8, cx=size/2, cy=size/2;
    ctx.clearRect(0,0,size,size);
    const n = w.entries.length;
    if(!n){
      ctx.fillStyle='#2d3151'; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#a0a7c2'; ctx.font='16px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
       ctx.fillText(this.t('wheel.addNames'), cx, cy);
      return;
    }
    const p = PALETTES[w.palette]||PALETTES.google;
    const cfg = this.state.cfg;
    // Perf: nếu N cực lớn → downsample display xuống MAX_SLICES, giữ nguyên winner logic
    const MAX_SLICES = 500;
    const displayN = Math.min(n, MAX_SLICES);
    const arc = Math.PI*2/displayN;
    const heavy = n>200;
    const superHeavy = n>5000;
    for(let i=0;i<displayN;i++){
      // Với heavy, không lấy entry cụ thể (bỏ label/image), chỉ tô màu
      const start = i*arc - Math.PI/2, end = start+arc;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,start,end); ctx.closePath();
      ctx.fillStyle = p[i%p.length]; ctx.fill();
      if(cfg.showBorder && !heavy){ ctx.lineWidth=2; ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.stroke(); }
      if(!superHeavy && arc>.04){
        // Với display downsample, ánh xạ i → entry gốc
        const entryIdx = Math.floor(i * n / displayN);
        const e = w.entries[entryIdx];
        const mid = start+arc/2;
        ctx.save(); ctx.translate(cx,cy); ctx.rotate(mid);
        const img = (!heavy && e.image) ? this.loadImg(e.image, w) : null;
        const imgSize = Math.min(50, r*arc*.5, r*.22);
        if(img){ try{ ctx.save(); ctx.translate(r*.55,0); ctx.rotate(Math.PI/2); ctx.beginPath(); ctx.arc(0,0,imgSize/2,0,Math.PI*2); ctx.clip(); ctx.drawImage(img,-imgSize/2,-imgSize/2,imgSize,imgSize); ctx.restore(); }catch{} }
        if(cfg.showLabel && !heavy){
          ctx.fillStyle='#fff'; ctx.font=`bold ${Math.max(9,Math.min(20,350/displayN+7))}px -apple-system,sans-serif`; ctx.textAlign='right'; ctx.textBaseline='middle';
          ctx.shadowColor='rgba(0,0,0,.5)'; ctx.shadowBlur=2;
          const maxCh = Math.max(3, Math.floor(28-displayN/5));
          const label = e.name.length>maxCh ? e.name.slice(0,maxCh-1)+'…' : e.name;
          const xOff = img ? r-imgSize-24 : r-16;
          ctx.fillText(label, xOff, 0);
        }
        ctx.restore();
      }
    }
    ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.lineWidth=5; ctx.strokeStyle='rgba(0,0,0,.15)'; ctx.stroke();
    // Overlay text hiển thị số lượng khi downsample
    if(n > MAX_SLICES){
      ctx.fillStyle='rgba(255,255,255,.9)';
      ctx.font=`bold 14px -apple-system,sans-serif`;
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=4;
      ctx.fillText(`${n.toLocaleString()} mục`, cx, cy + r*.5);
      ctx.shadowBlur=0;
    }
  },
  loadImg(url,w){
    if(!url) return null;
    if(this.imgCache[url]) return this.imgCache[url].complete ? this.imgCache[url] : null;
    const img = new Image(); img.crossOrigin='anonymous'; img.src=url;
    img.onload = ()=>{ if(w) this.renderWheel(w); };
    this.imgCache[url] = img; return null;
  },

  renderPicker(){
    const sel = $('#wheelPicker');
    sel.innerHTML = this.state.wheels.map(w=>{
      let info, typeLabel;
      if(w.type==='numbers'){ info = `${w.count}×${w.digitCount}`; typeLabel = this.t('numbers.type'); }
      else if(w.type==='range'){ info = `${w.rangeMin}-${w.rangeMax}`; typeLabel = this.t('range.type'); }
      else if(w.type==='roller'){ info = this.t('wheel.itemsCount',{count:w.entries?.length||0}); typeLabel = this.t('roller.type'); }
      else { info = this.t('wheel.itemsCount',{count:w.entries?.length||0}); typeLabel = this.t('wheel.type'); }
      return `<option value="${w.id}" ${w.id===this.state.activeWheelId?'selected':''}>${typeLabel} · ${this.esc(w.name)} (${info})</option>`;
    }).join('');
    sel.onchange = e => this.selectWheel(e.target.value);
  },
  renderResults(){
    const el = $('#resultsList');
    const wheels = this.state.wheels.filter(w=>w.results?.length);
    if(!wheels.length){
      el.innerHTML = `<div class="empty-cta">
        <div class="icon">${this.icon('target',30)}</div>
        <div class="title">${this.t('empty.results')}</div>
        <div class="desc">${this.t('empty.resultHint')}</div>
        <div class="actions">
          <button class="sbtn primary" onclick="app.spin()">${this.icon('play',14)}${this.t('empty.spinNow')}</button>
        </div>
      </div>`;
      this.updateCounts(); return;
    }
    el.innerHTML = wheels.map(w=>`
      <div class="res-group">
        <div class="res-group-title">${this.esc(w.name)} <span style="color:var(--muted);font-weight:400;text-transform:none;letter-spacing:0"> · ${this.t('results.count',{count:w.results.length})}</span></div>
        ${w.results.slice(0,50).map(r=>`<div class="result-item"><span class="n">#${r.spin} · ${this.esc(r.name)}</span><span class="t">${new Date(r.t).toLocaleTimeString(this.getLanguage()==='en'?'en-US':'vi-VN')}</span></div>`).join('')}
      </div>`).join('');
    this.updateCounts();
  },
  updateCounts(){
    const w = this.activeWheel();
    $('#entryCount').textContent = w?.type==='numbers' ? (w.count*w.digitCount) : (w?.entries?.length||0);
    const total = this.state.wheels.reduce((s,w)=>s+(w.results?.length||0),0);
    $('#resultCount').textContent = total;
  },
  updateStealthDot(){
    const active = this.state.wheels.some(w=>w.rigOne || w.numRig || w.schedule?.length>0);
    $('#stealthDot').classList.toggle('on', !!active);
  },
  esc(s){ return String(s).replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); },

  // ---- customize
  openCustomize(){ this.bindCustomize(); this.bindBg(); this.bindCustomAudioInputs(); $('#customizeModal').classList.add('on'); },

  bindBg(){
    const bg = this.state.cfg.bg = this.state.cfg.bg || {type:'preset',preset:'default',overlay:0};
    // render presets
    const pre = $('#bgPresets');
    pre.innerHTML = Object.entries(BG_PRESETS).map(([k,v])=>
      `<button class="sbtn" data-bg="${k}" style="background:${v.css};color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);border-color:transparent;min-width:110px">${this.icon(v.icon,14)}${this.t('background.'+k)}</button>`
    ).join('');
    pre.querySelectorAll('[data-bg]').forEach(b=>{
      b.onclick = ()=>{ bg.type='preset'; bg.preset=b.dataset.bg; $('#bg-type').value='preset'; this.applyBg(); this.save(); this.showBgRow(); };
    });
    // bind controls
    $('#bg-type').value = bg.type||'preset';
    $('#bg-type').onchange = e => { bg.type = e.target.value; this.showBgRow(); this.applyBg(); this.save(); };
    $('#bg-color1').value = bg.color1||'#171b21';
    $('#bg-color1').oninput = e => { bg.color1 = e.target.value; this.applyBg(); this.save(); };
    $('#bg-color2a').value = bg.color2a||'#5d87b0';
    $('#bg-color2a').oninput = e => { bg.color2a = e.target.value; this.applyBg(); this.save(); };
    $('#bg-color2b').value = bg.color2b||'#78a4c7';
    $('#bg-color2b').oninput = e => { bg.color2b = e.target.value; this.applyBg(); this.save(); };
    $('#bg-grad-dir').value = bg.dir||'135deg';
    $('#bg-grad-dir').onchange = e => { bg.dir = e.target.value; this.applyBg(); this.save(); };
    $('#bg-url').value = bg.type==='image' ? (bg.url||'') : '';
    $('#bg-url').oninput = e => { bg.url = e.target.value; this.applyBg(); this.save(); };
    $('#bg-file').onchange = async e => {
      const f = e.target.files[0]; if(!f) return;
       if(f.size > 5*1024*1024){ this.alert(this.t('status.fileTooLarge')); return; }
      const reader = new FileReader();
       reader.onload = ev => { bg.url = ev.target.result; bg.type='upload'; this.applyBg(); this.save(); this.toast(this.t('status.appliedImage')); };
      reader.readAsDataURL(f);
    };
    $('#bg-overlay').value = bg.overlay||0;
    $('#bg-overlay-v').textContent = (bg.overlay||0)+'%';
    $('#bg-overlay').oninput = e => { bg.overlay = +e.target.value; $('#bg-overlay-v').textContent = bg.overlay+'%'; this.applyBg(); this.save(); };
    this.showBgRow();
  },
  showBgRow(){
    const t = $('#bg-type').value;
    $('#bg-row-solid').hidden = t!=='solid';
    $('#bg-row-grad').hidden = t!=='gradient';
    $('#bg-row-image').hidden = t!=='image';
    $('#bg-row-upload').hidden = t!=='upload';
  },

  closeCustomize(){ $('#customizeModal').classList.remove('on'); this.save(); },
  bindCustomize(){
    const c = this.state.cfg;
    const bind = (id, key, fmt)=>{
      const el = $('#cfg-'+id); if(!el) return;
      if(el.type==='checkbox'){ el.checked=!!c[key]; el.onchange=()=>{c[key]=el.checked; this.state.wheels.forEach(w=>this.renderWheel(w)); this.save();}; }
      else if(el.type==='range'){ el.value=c[key]; const v=$('#cfg-'+id+'-v'); if(v) v.textContent=fmt?fmt(c[key]):c[key]; el.oninput=()=>{c[key]=+el.value; if(v)v.textContent=fmt?fmt(c[key]):c[key]; this.save();}; }
      else { el.value=c[key]||''; el.oninput=()=>{c[key]=el.value; this.save();}; }
    };
    bind('dur','dur',v=>v+'s'); bind('vol','vol',v=>v+'%');
    ['tick','countdown','seqDelay','confetti','winSound','popup','removeWin','autoClose','showLabel','showBorder','tts','autoSpin','suspense'].forEach(k=>bind(k,k));
    bind('suspenseDelay','suspenseDelay',v=>v+'s');
    bind('suspenseText','suspenseText');
    const pw = $('#cfg-adminPwd'); if(pw) pw.value = this.state.cfg.adminPwd||'';
    bind('msg','msg');
    bind('ttsRate','ttsRate',v=>(+v).toFixed(1));
    bind('autoSpinDelay','autoSpinDelay',v=>v+'s');
    // load TTS voices
    if(window.speechSynthesis){
      const loadVoices = ()=>{
        const voices = speechSynthesis.getVoices();
        const sel = $('#cfg-ttsVoice');
        if(!sel) return;
         sel.innerHTML = `<option value="">${this.t('auto.voice')}</option>` +
          voices.map(v=>`<option value="${this.esc(v.name)}" ${c.ttsVoice===v.name?'selected':''}>${this.esc(v.name)} (${v.lang})</option>`).join('');
        sel.onchange = ()=>{ c.ttsVoice = sel.value; this.save(); };
      };
      loadVoices(); speechSynthesis.onvoiceschanged = loadVoices;
    }
  },
  setPalette(p){ this.activeWheel().palette=p; this.renderWheel(this.activeWheel()); this.save(); this.toast('🎨 '+this.t('look.'+p)); },

  // ---- result modal
  async showResult(name, wheelName){
    // Suspense delay: hiện overlay "Winner is..." trước
    if(this.state.cfg.suspense){
      $('#suspenseText').textContent = this.state.cfg.suspenseText || this.t('suspense.default');
      $('#suspenseOverlay').classList.add('on');
      this.playDrumroll();
      await new Promise(r=> setTimeout(r, (this.state.cfg.suspenseDelay||3)*1000));
      $('#suspenseOverlay').classList.remove('on');
    }
    const box = $('#resultModal .box');
    // Tìm entry có tên khớp để lấy image (photo winner)
    let photoHtml = '';
    for(const wh of this.state.wheels){
      if(wh.type==='numbers' || wh.type==='range') continue;
      const found = wh.entries?.find(e => e.name === name);
      if(found?.image){
        photoHtml = `<img class="winner-photo" src="${found.image}" alt="${this.esc(name)}" onerror="this.remove()">`;
        break;
      }
    }
    box.innerHTML = `
      <div class="msg">${this.esc(this.state.cfg.msg||this.t('result.title'))}${wheelName?' — '+this.esc(wheelName):''}</div>
      ${photoHtml}
      <div class="winner">${this.esc(name)}</div>
      <div class="actions">
        <button class="mbtn primary" onclick="app.closeResult()">${this.t('common.ok')}</button>
        <button class="mbtn ghost" onclick="app.copyWinner('${this.esc(name).replace(/'/g,'&#39;')}')">${this.icon('copy',15)} ${this.t('common.copy')}</button>
        <button class="mbtn ghost" onclick="app.removeWinner('${this.esc(name)}')">${this.icon('trash-2',15)} ${this.t('common.delete')}</button>
        <button class="mbtn ghost" onclick="app.undoLastSpin()">${this.icon('undo-2',15)} ${this.t('results.undo')}</button>
      </div>`;
    $('#resultModal').classList.add('on');
    this.playWin();
    if(this.state.cfg.confetti) this.confetti();
    if(this.state.cfg.tts) this.speak(name);
    if(this.state.cfg.autoClose){ clearTimeout(this._ac); this._ac = setTimeout(()=>this.closeResult(),5000); }
    if(this.state.cfg.autoSpin && !this._batchMode){
      clearTimeout(this._as);
      this._as = setTimeout(()=>{ this.closeResult(); this.spin(); }, (this.state.cfg.autoSpinDelay||5)*1000);
    }
  },

  // ==== Text-to-Speech ====
  speak(text){
    if(!window.speechSynthesis) return;
    try{
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = this.state.cfg.ttsRate||1;
      u.volume = (this.state.cfg.vol||50)/100;
      const voices = speechSynthesis.getVoices();
      let voice = null;
      if(this.state.cfg.ttsVoice) voice = voices.find(v=>v.name===this.state.cfg.ttsVoice);
      if(!voice) voice = voices.find(v=>v.lang.startsWith('vi'));
      if(!voice) voice = voices[0];
      if(voice) u.voice = voice;
      u.lang = voice?.lang || 'vi-VN';
      speechSynthesis.speak(u);
    }catch(e){}
  },

  // ==== Templates ====
  openTemplates(){
    const cats = {};
    TEMPLATES.forEach(t=>{ const cat=this.templateText(t,'cat'); (cats[cat] = cats[cat]||[]).push(t); });
    const html = Object.entries(cats).map(([cat, items])=>`
      <div style="grid-column:1/-1;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--muted);margin-top:10px;letter-spacing:1px">${this.esc(cat)}</div>
      ${items.map((t,idx)=>`
        <button class="sbtn" style="padding:14px 12px;flex-direction:column;gap:6px;text-align:center;height:auto" onclick="app.useTemplate(${TEMPLATES.indexOf(t)})">
          <div class="template-icon">${this.icon(t.icon,26)}</div>
          <div style="font-weight:600;font-size:13px;color:var(--text)">${this.esc(this.templateText(t,'name'))}</div>
          <div style="font-size:11px;color:var(--muted)">${t.type==='numbers'?`${t.count}×${t.digitCount} ${this.t('number.digits')}`:`${t.entries.length} ${this.t('wheel.items')}`}</div>
        </button>`).join('')}
    `).join('');
    $('#templatesGrid').innerHTML = html;
    $('#templatesModal').classList.add('on');
  },
  closeTemplates(){ $('#templatesModal').classList.remove('on'); },
  async useTemplate(idx){
    const t = TEMPLATES[idx]; if(!t) return;
    const wantType = t.type==='numbers' ? 'numbers' : 'wheel';
    const hasOther = this.state.wheels.some(w=> (w.type==='numbers'?'numbers':'wheel') !== wantType);
    if(hasOther){
      if(!await this.confirm(this.t('confirm.templateType',{type:wantType==='numbers'?this.t('numbers.type'):this.t('wheel.nameType')}))) return;
      this.state.wheels = this.state.wheels.filter(w=> (w.type==='numbers'?'numbers':'wheel') === wantType);
    }
    let w;
    if(t.type==='numbers'){
      w = makeNumWheel(this.templateText(t,'name'));
      w.digitCount = t.digitCount; w.count = t.count;
      while(w.digitColors.length < w.digitCount) w.digitColors.push(DIGIT_COLORS[w.digitColors.length%DIGIT_COLORS.length]);
    } else {
      w = makeWheel(this.templateText(t,'name'));
      w.entries = this.templateEntries(t).map(n=>({id:uid(),name:n,image:null}));
    }
    this.state.wheels.push(w); this.state.activeWheelId = w.id;
    this.closeTemplates(); this.renderAll(true); this.save();
    this.toast(this.t('status.createdTemplate',{name:this.templateText(t,'name')}));
  },

  // ==== Statistics ====
  showStats(){
    const counts = {};
    let total = 0;
    this.state.wheels.forEach(w=>{
      w.results?.forEach(r=>{
        const key = `${w.name}|||${r.name}`;
        counts[key] = (counts[key]||0)+1;
        total++;
      });
    });
    if(!total){ this.alert(this.t('status.noStats'),this.t('stats.title')); return; }
    const arr = Object.entries(counts).map(([k,c])=>{ const [wn,name] = k.split('|||'); return {wn,name,c,pct:c/total*100}; }).sort((a,b)=>b.c-a.c);
    const max = arr[0].c;
    $('#statsContent').innerHTML = `
      <div style="color:var(--muted);font-size:12px;margin-bottom:12px">${this.t('stats.totalSpins')}: <b style="color:var(--text)">${total}</b></div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${arr.map(r=>`
          <div class="stats-row" style="background:var(--panel2);padding:10px 12px;border-radius:8px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
              <span><b>${this.esc(r.name)}</b> <span style="color:var(--muted);font-size:11px">— ${this.esc(r.wn)}</span></span>
               <span style="color:var(--brand);font-weight:600">${r.c} ${this.t('stats.times')} (${r.pct.toFixed(1)}%)</span>
            </div>
            <div style="height:6px;background:var(--bg);border-radius:3px;overflow:hidden">
              <div style="height:100%;background:var(--brand);width:${r.c/max*100}%"></div>
            </div>
          </div>`).join('')}
      </div>`;
    $('#statsModal').classList.add('on');
  },
  closeStats(){ $('#statsModal').classList.remove('on'); },
  closeResult(){ $('#resultModal').classList.remove('on'); clearTimeout(this._ac); },
  copyWinner(name){
    const decoded = String(name).replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
    navigator.clipboard.writeText(decoded).then(()=>this.toast(this.t('status.copiedWithValue',{value:decoded})));
  },
  undoLastSpin(){
    // tìm vòng có result mới nhất, restore
    let latestWheel=null, latestT=0;
    for(const w of this.state.wheels){
      const r = w.results?.[0];
      if(r && r.t>latestT){ latestT = r.t; latestWheel = w; }
    }
    if(!latestWheel){ this.toast(this.t('status.noUndo')); return; }
    const r = latestWheel.results.shift();
    // restore entry nếu đã bị xoá (removeWin)
    if(latestWheel.type!=='numbers' && r.id && !latestWheel.entries.find(e=>e.id===r.id)){
      latestWheel.entries.push({id:r.id, name:r.name, image:null});
    }
    latestWheel.spinNo = Math.max(0, latestWheel.spinNo-1);
    this.closeResult();
    this.syncEntriesText(); this.renderAll(true); this.save();
    this.toast(this.t('status.undo',{name:r.name}));
  },
  removeWinner(name){
    if(!name){ const wn = document.querySelector('#resultModal .winner'); name = wn?.textContent; }
    if(!name) return;
    for(const w of this.state.wheels){
      const i = w.entries.findIndex(e=>e.name===name);
      if(i>=0){ w.entries.splice(i,1); if(w.id===this.state.activeWheelId){ this.syncEntriesText(); } this.renderWheel(w); this.save(); break; }
    }
    this.closeResult();
  },

  // ---- tabs
  bindTabs(){
    $$('.tab-bar button').forEach(b=>{ b.onclick=()=>{ $$('.tab-bar button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); $$('[data-tab-content]').forEach(p=>p.hidden=p.dataset.tabContent!==b.dataset.tab); }; });
    $$('.dlg-tabs button').forEach(b=>{ b.onclick=()=>{ b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); b.closest('.box').querySelectorAll('[data-cpanel]').forEach(p=>p.hidden=p.dataset.cpanel!==b.dataset.ctab); }; });
  },

  // ---- custom dialog (thay alert/confirm/prompt native)
  dialog({title, body, input, buttons}){
    return new Promise(resolve => {
      const m = $('#dialogModal');
      $('#dlgTitle').textContent = title||'';
      $('#dlgBody').innerHTML = body||'';
      $('#dlgBody').style.display = body ? 'block' : 'none';
      const ip = $('#dlgInput');
      if(input !== undefined){ ip.style.display=''; ip.value = input||''; setTimeout(()=>{ ip.focus(); ip.select(); },50); }
      else ip.style.display='none';
      const acts = $('#dlgActions');
      acts.innerHTML = '';
      (buttons||[{label:'OK',value:true,primary:true}]).forEach(b=>{
        const btn = document.createElement('button');
        btn.className = 'mbtn '+(b.primary?'primary':'ghost');
        btn.textContent = b.label;
        btn.onclick = ()=>{ m.classList.remove('on'); const val = input!==undefined ? (b.value===false?null:ip.value) : b.value; resolve(val); };
        acts.appendChild(btn);
      });
      const onKey = e => {
        if(e.key==='Enter' && input!==undefined){ e.preventDefault(); const b = (buttons||[]).find(x=>x.primary); if(b){ m.classList.remove('on'); resolve(ip.value); window.removeEventListener('keydown',onKey); } }
        if(e.key==='Escape'){ m.classList.remove('on'); resolve(null); window.removeEventListener('keydown',onKey); }
      };
      window.addEventListener('keydown', onKey);
      m.classList.add('on');
    });
  },
  alert(msg,title){ return this.dialog({title:title||this.t('dialog.notice'), body:msg, buttons:[{label:this.t('common.ok'),value:true,primary:true}]}); },
  confirm(msg,title){ return this.dialog({title:title||this.t('dialog.confirm'), body:msg, buttons:[{label:this.t('common.cancel'),value:false},{label:this.t('common.ok'),value:true,primary:true}]}); },
  prompt(msg,defaultValue='',title){ return this.dialog({title:title||this.t('prompt.rename'), body:msg, input:defaultValue, buttons:[{label:this.t('common.cancel'),value:false},{label:this.t('common.ok'),value:true,primary:true}]}); },

  toggleFullscreen(){ if(!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); },
  toggleMute(){ this.state.cfg.mute=!this.state.cfg.mute; $('#muteIcon').innerHTML=this.icon(this.state.cfg.mute?'volume-x':'volume-2'); this.save(); },
  toast(msg, opts){
    const t=$('#toast');
    t.innerHTML = '';
    const toastIcons = [
      ['⚠️','triangle-alert'], ['⚠','triangle-alert'], ['❌','circle-x'], ['✅','circle-check'],
      ['🗑','trash-2'], ['📋','clipboard'], ['📂','folder-open'], ['📥','file-down'],
      ['💾','hard-drive'], ['🧠','cpu'], ['🖥️','monitor'], ['🔴','circle'],
      ['👁','eye'], ['🔓','unlock'], ['🔒','lock'], ['🚨','triangle-alert'],
      ['🎮','gamepad-2'], ['🎵','music-2'], ['🎉','sparkles'], ['🎨','palette'],
      ['🎩','sparkles'], ['🚀','rocket'], ['📺','monitor-up'], ['💡','lightbulb'],
      ['☀️','sun'], ['🌙','moon'], ['⛔','triangle-alert'], ['↺','undo-2'], ['⎘','copy']
    ];
    let message = String(msg ?? ''), iconName = opts?.icon || '';
    if(!iconName){
      const match = toastIcons.find(([prefix])=>message.startsWith(prefix));
      if(match){ iconName=match[1]; message=message.slice(match[0].length).trimStart(); }
    }
    if(iconName){
      const icon = document.createElement('span');
      icon.className = 'toast-icon'; icon.innerHTML = this.icon(iconName,15); t.appendChild(icon);
    }
    const span = document.createElement('span'); span.textContent = message; t.appendChild(span);
    if(opts?.undo){
      const btn = document.createElement('button');
      btn.className = 'undo-btn'; btn.textContent = opts.undoLabel || this.t('results.undo');
      btn.onclick = () => { opts.undo(); t.classList.remove('on'); };
      t.appendChild(btn);
    }
    t.classList.add('on');
    clearTimeout(this._tt);
    this._tt=setTimeout(()=>t.classList.remove('on'), opts?.duration || (opts?.undo ? 4500 : 1800));
  },

  confetti(){
    const c=document.createElement('canvas'); c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1500'; c.width=innerWidth; c.height=innerHeight; document.body.appendChild(c);
    const ctx=c.getContext('2d');
    const parts=Array.from({length:160},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*18,vy:(Math.random()-1)*18,c:`hsl(${Math.random()*360} 80% 60%)`,s:Math.random()*8+4,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3}));
    let f=0; const anim=()=>{ ctx.clearRect(0,0,c.width,c.height); parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.5;p.r+=p.vr;p.vx*=.99; ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r); ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6); ctx.restore();}); f++; if(f<150) requestAnimationFrame(anim); else c.remove(); };
    anim();
  },

  // ---- secret hotkeys
  _openExt(){
    if(this.screenShareActive){ this.toast(this.t('status.shareActive')); return; }
    if(this._extWin && !this._extWin.closed){ this._extWin.focus(); return; }
    const w=560,h=720, left=screen.width-w-20, top=60;
    this._extWin = window.open('trick.html','_lw_'+Date.now(),`popup=1,width=${w},height=${h},left=${left},top=${top}`);
    if(!this._extWin) this.toast(this.t('status.popupBlocked'));
  },
  _closeExt(){ if(this._extWin && !this._extWin.closed){ try{ this._extWin.close(); }catch{} } },

  bindKeys(){
    let esc=0, konami=[], seq=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let buf='';
    // ==== Chặn DevTools & View Source ====
    // Chuột phải: cho phép hoàn toàn (user có thể paste/back/copy)
    // View Source (Ctrl+U + browser menu): browser xử lý riêng, JS không bắt được click menu
    //   → dùng DevTools-detection heuristic + HTML comment warning ở đầu file
    // Skip DevTools detection on localhost/dev to avoid false positives.
    // DevTools detection heuristic removed to avoid false positive lock screens
    window.addEventListener('keydown', e => {
      // F12
      if(e.key === 'F12'){ e.preventDefault(); this.stealthFlash('#EA4335'); return; }
      // Ctrl+U (view source)
      if(e.ctrlKey && !e.shiftKey && !e.altKey && (e.key === 'u' || e.key === 'U')){ e.preventDefault(); this.stealthFlash('#EA4335'); return; }
      // Ctrl+Shift+I / J / C (DevTools shortcuts)
      if(e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')){
        // KHÔNG chặn Ctrl+Shift+A (admin) hoặc các phím khác của app
        e.preventDefault(); this.stealthFlash('#EA4335'); return;
      }
      // Ctrl+S (save page)
      if(e.ctrlKey && !e.shiftKey && !e.altKey && (e.key === 's' || e.key === 'S')){
        const inField = ['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName);
        if(!inField){ e.preventDefault(); return; }
      }
    }, true); // capture phase để chặn trước

    window.addEventListener('keydown', e=>{
      const inField = ['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName);
      konami.push(e.key); if(konami.length>seq.length) konami.shift();
      if(konami.join(',').toLowerCase()===seq.join(',').toLowerCase()){ window.wheel=this; document.body.classList.add('admin'); this.toast(this.t('status.godMode')); konami=[]; return; }
      if(!inField){
        // Check if we're mid-stealth-command (đã gõ `//`, chưa gõ `!`)
        const cmdStart = buf.lastIndexOf('//');
        const inCmd = cmdStart >= 0 && !buf.slice(cmdStart).includes('!');
        if(inCmd){
          if(e.key==='Escape'){ e.preventDefault(); buf = buf.slice(0, cmdStart); this.stealthFlash(); return; }
          if(e.key==='Backspace'){ e.preventDefault(); buf = buf.slice(0,-1); return; }
          if(e.key===' ' || e.key.length===1){
            e.preventDefault();
            buf = (buf + (e.key===' '?' ':e.key.toLowerCase())).slice(-80);
            if(buf.endsWith('!')){
              const cmd = buf.slice(buf.lastIndexOf('//')+2, -1).trim();
              buf = '';
              if(cmd) this.runStealthCmd(cmd);
            }
            return;
          }
        }
      }
      if(!inField && e.key.length===1){
        buf=(buf+e.key.toLowerCase()).slice(-80);
        if(buf.endsWith('admin')){ buf=''; this.checkAdminPwd().then(ok=>{ if(ok){ document.body.classList.add('admin'); this.stealthFlash(); } }); return; }
        if(buf.endsWith('boss')){ document.body.classList.remove('admin'); return; }
        if(buf.endsWith('nuke')){ this.confirm(this.t('confirm.clearStorage')).then(ok=>{ if(ok){ localStorage.clear(); location.reload(); } }); return; }
        // Nếu vừa gõ `//` → chấm nháy báo đang vào command mode
        if(buf.endsWith('//')){ this.stealthFlash(); return; }
      }
      if(inField) return;
      if(e.ctrlKey && e.altKey){
        const k = e.key.toLowerCase();
        if(k==='t'){ e.preventDefault(); this._openExt(); return; }
        if(k==='c'){ e.preventDefault(); console.log(this.state); return; }
      }
      if(e.key===' '){ e.preventDefault(); this.state.spinMode==='manual'?this.spin():this.spinAll(); }
      else if(e.ctrlKey && e.shiftKey && e.key.toLowerCase()==='a'){ e.preventDefault();
        if(document.body.classList.contains('admin')){ document.body.classList.remove('admin'); this.stealthFlash(); }
        else this.checkAdminPwd().then(ok=>{ if(ok){ document.body.classList.add('admin'); this.stealthFlash('#22c55e'); } });
      }
      else if(e.key==='Escape'){ if(!esc) esc=Date.now(); }
      else if(e.key==='f'||e.key==='F'){ this.toggleFullscreen(); }
      else if(e.key==='m'||e.key==='M'){ this.toggleMute(); }
    });
    window.addEventListener('keyup', e=>{ if(e.key==='Escape'){ if(esc && Date.now()-esc>1800) this.panic(); else { this.closeResult(); this.closeCustomize(); this.closePolicy(); this.closeMobilePanels(); this._closeExt(); } esc=0; } });
    let clk=0, tmr=null;
    document.querySelector('.logo')?.addEventListener('click',()=>{ clk++; clearTimeout(tmr); tmr=setTimeout(()=>{
      if(clk>=3){
        if(document.body.classList.contains('admin')){ document.body.classList.remove('admin'); this.toast(this.t('status.public')); }
        else this.checkAdminPwd().then(ok=>{ if(ok){ document.body.classList.add('admin'); this.toast(this.t('status.admin')); } });
      } clk=0;
    },700); });
  },
  panic(){ this.state.wheels.forEach(w=>{ w.rigOne=''; w.numRig=''; w.schedule=[]; }); document.body.classList.remove('admin'); this._closeExt(); this.renderAll(true); this.save(); this.toast(this.t('status.panic')); },

  // ==== STEALTH TRICK (gõ lệnh, không popup) ====
  // Chỉ để dev dùng, an toàn 100% cả khi share entire screen (ký tự gõ + flash không thấy được)
  stealthFlash(color='#4f6df5'){
    // Chỉ 1 chấm 6px, tránh lộ trên video stream. Không có text.
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;bottom:3px;right:3px;width:6px;height:6px;background:${color};border-radius:50%;z-index:99999;pointer-events:none;opacity:.7`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(), 350);
  },
  // Chuẩn hoá tiếng Việt: bỏ dấu + hạ chữ thường → so khớp fuzzy
  vnNorm(s){
    return String(s||'').toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g,'')
      .replace(/đ/g,'d');
  },
  findEntry(w, q){
    if(!q || !w?.entries?.length) return null;
    const nq = this.vnNorm(q);
    // exact match trước
    let f = w.entries.find(x => this.vnNorm(x.name) === nq);
    if(f) return f;
    // startsWith
    f = w.entries.find(x => this.vnNorm(x.name).startsWith(nq));
    if(f) return f;
    // contains (fuzzy)
    return w.entries.find(x => this.vnNorm(x.name).includes(nq));
  },
  runStealthCmd(raw){
    const [cmd, ...args] = raw.split(/\s+/);
    const arg = args.join(' ');
    const w = this.activeWheel();
    if(!w) return this.stealthFlash();
    const isNum = w.type==='numbers';
    try{
      let msg = '';
      switch(cmd.toLowerCase()){
        case 'rig': {
          if(isNum){ w.numRig = arg; msg = '🎩 '+arg; }
          else {
            if(!arg){ w.rigOne=''; msg='clear rig'; break; }
            const f = this.findEntry(w, arg);
            if(f){ w.rigOne = f.id; msg = '🎩 '+f.name; }
            else return this.stealthFlash('#EA4335'); //'✗ '+arg);
          }
          break;
        }
        case 'rignum': w.numRig = arg; msg = '🎩 '+arg; break;
        case 'clr': case 'clear': w.rigOne=''; w.numRig=''; w.schedule=[]; msg='cleared'; break;
        case 'rmwin': this.state.cfg.removeWin = !this.state.cfg.removeWin; msg='rmWin: '+(this.state.cfg.removeWin?'ON':'OFF'); break;
        case 'sched': {
          const m = arg.match(/^(\d+)\s*=\s*(.+)$/);
          if(m){
            const [, n, val] = m;
            if(isNum){ w.schedule.push({spinIndex:+n, number:val}); msg=`#${n}=${val}`; }
            else {
              const f = this.findEntry(w, val);
              if(f){ w.schedule.push({spinIndex:+n, entryId:f.id}); msg=`#${n}=${f.name}`; }
              else return this.stealthFlash('#EA4335'); //'✗ '+val);
            }
          }
          break;
        }
        case 'reset': w.spinNo = 0; msg='counter=0'; break;
        case 'spin': this.spin(); return;
        case 'all': this.spinAll(); return;
        default: return this.stealthFlash('#EA4335'); //'? '+cmd);
      }
      this.stealthFlash('#22c55e'); //'✓ '+msg);
      this.updateStealthDot();
      this.save();
    }catch(e){ this.stealthFlash('#EA4335'); }
  },
};

app.init();
