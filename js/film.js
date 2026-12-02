// The Tune! film on the home page: a tour of the app, rebuilt in HTML and played from a
// timeline. Every frame is worked out from the time alone, so it can be paused, scrubbed and
// jumped through by chapter. Sound effects are made live in the browser (Web Audio); the
// voiceover is a set of small audio files in /audio. Nothing here talks to a server.

const ICONS = {"home":"<path d=\"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m16 16 4.5 4.5\"/>","songs":"<path d=\"M9 18V6l10-2v12\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"16.5\" cy=\"16\" r=\"2.5\"/>","albums":"<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\".6\" fill=\"currentColor\"/>","sidebar":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M9.5 4.5v15\"/>","panel":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M14.5 4.5v15\"/>","back":"<path d=\"m14.5 6-6 6 6 6\"/>","close":"<path d=\"m6.5 6.5 11 11m0-11-11 11\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","folder":"<path d=\"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/>","settings":"<path d=\"M10.3 3.6a1 1 0 0 1 1-.85h1.4a1 1 0 0 1 1 .85l.27 1.73a6.9 6.9 0 0 1 1.62.94l1.64-.63a1 1 0 0 1 1.22.44l.7 1.21a1 1 0 0 1-.22 1.29l-1.36 1.1a7 7 0 0 1 0 1.88l1.36 1.1a1 1 0 0 1 .22 1.29l-.7 1.21a1 1 0 0 1-1.22.44l-1.64-.63a6.9 6.9 0 0 1-1.62.94l-.27 1.73a1 1 0 0 1-1 .85h-1.4a1 1 0 0 1-1-.85l-.27-1.73a6.9 6.9 0 0 1-1.62-.94l-1.64.63a1 1 0 0 1-1.22-.44l-.7-1.21a1 1 0 0 1 .22-1.29l1.36-1.1a7 7 0 0 1 0-1.88l-1.36-1.1a1 1 0 0 1-.22-1.29l.7-1.21a1 1 0 0 1 1.22-.44l1.64.63a6.9 6.9 0 0 1 1.62-.94z\"/><circle cx=\"12\" cy=\"12\" r=\"2.75\"/>","quote":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M8.5 10.5c0-1.2.8-2 2-2M8.5 10.5v3h2.5v-3H8.5M13.5 10.5c0-1.2.8-2 2-2M13.5 10.5v3H16v-3h-2.5\"/>","download":"<path d=\"M12 4v11m-4.5-4.5L12 15l4.5-4.5\"/><path d=\"M5 19.5h14\"/>","emoji":"<circle cx=\"12\" cy=\"12\" r=\"8.25\"/><path d=\"M8.75 14a4 4 0 0 0 6.5 0\"/><path d=\"M9.25 9.75h.01M14.75 9.75h.01\" stroke-width=\"2.4\"/>","words":"<path d=\"M3.5 9.5h5\" stroke-width=\"2.6\"/><path d=\"M11.5 9.5h4M18.5 9.5h2M3.5 14.5h7M13.5 14.5h7\"/>","mini":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><rect x=\"11.5\" y=\"12\" width=\"6.5\" height=\"5\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>","tools":"<path d=\"M14.7 6.3a4 4 0 0 0 5 5L20 11.6a5.5 5.5 0 0 1-6.8 1.2l-6.4 6.4a2 2 0 1 1-2.8-2.8l6.4-6.4a5.5 5.5 0 0 1 1.2-6.8l.3-.3a4 4 0 0 0 2.8 3.4z\"/>","folderAdd":"<path d=\"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/><path d=\"M12 10.75v5.5M9.25 13.5h5.5\"/>","volume":"<path d=\"M4 9.5v5h3.5L12 18V6L7.5 9.5z\"/><path d=\"M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11\"/>","play":"<path d=\"M8 5.6v12.8a1 1 0 0 0 1.5.86l10.4-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z\" fill=\"currentColor\" stroke=\"none\"/>","pause":"<rect x=\"6.5\" y=\"5\" width=\"4\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"13.5\" y=\"5\" width=\"4\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>","disc":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M12 3.5a8.5 8.5 0 0 1 8.5 8.5\" opacity=\".5\"/>","shuffle":"<path d=\"M3.5 7h3.2c1.6 0 3 .8 3.9 2.1l2.8 5.8c.9 1.3 2.3 2.1 3.9 2.1h3.2\"/><path d=\"M3.5 17h3.2c1.6 0 3-.8 3.9-2.1M13.4 9.1c.9-1.3 2.3-2.1 3.9-2.1h3.2\"/><path d=\"m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5-2.5 2.5\"/>","prev":"<path d=\"M18 5.6v12.8a.9.9 0 0 1-1.4.74L7.5 12.74a.9.9 0 0 1 0-1.48l9.1-6.4A.9.9 0 0 1 18 5.6z\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"5\" y=\"5\" width=\"2.4\" height=\"14\" rx=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>","next":"<path d=\"M6 5.6v12.8a.9.9 0 0 0 1.4.74l9.1-6.4a.9.9 0 0 0 0-1.48l-9.1-6.4A.9.9 0 0 0 6 5.6z\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"16.6\" y=\"5\" width=\"2.4\" height=\"14\" rx=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>","repeat":"<path d=\"M17 3.5 19.5 6 17 8.5\"/><path d=\"M4.5 11.5V10a4 4 0 0 1 4-4h11\"/><path d=\"M7 20.5 4.5 18 7 15.5\"/><path d=\"M19.5 12.5V14a4 4 0 0 1-4 4h-11\"/>","queue":"<path d=\"M4 6.5h11M4 11.5h11M4 16.5h7\"/><path d=\"M15.5 14v5.5l4.5-2.75z\" fill=\"currentColor\"/>","playlist":"<path d=\"M4 6.5h12M4 11.5h12M4 16.5h7\"/><circle cx=\"16.5\" cy=\"17\" r=\"2.5\"/><path d=\"M19 17V9.5l2-.6\"/>","more":"<circle cx=\"5.5\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/>","flame":"<path d=\"M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-2.6 1.4-4.6 3.1-6.2.3 1.6 1.1 2.7 2.2 3.3-.2-3.4 1.2-6.1 3.7-8.4.4 2.9 1.7 4.6 3.1 6.2 1.3 1.5 1.9 3.1 1.9 5.1 0 3.6-2.6 6.2-6.5 6.2z\"/>","sparkle":"<path d=\"M12 3.5c.6 3.9 2.1 5.4 6 6-3.9.6-5.4 2.1-6 6-.6-3.9-2.1-5.4-6-6 3.9-.6 5.4-2.1 6-6z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M18.5 15.5c.25 1.6.9 2.25 2.5 2.5-1.6.25-2.25.9-2.5 2.5-.25-1.6-.9-2.25-2.5-2.5 1.6-.25 2.25-.9 2.5-2.5z\" fill=\"currentColor\" stroke=\"none\"/>","lyrics":"<path d=\"M5.5 5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 3.5V17h-1a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z\"/><path d=\"M8 9.5h8M8 12.5h5\"/>","check":"<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>","chat":"<path d=\"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z\"/>","send":"<path d=\"M5 12h12.5\"/><path d=\"m12.5 6 6 6-6 6\"/>","chevron":"<path d=\"m9.5 6 6 6-6 6\"/>","expand":"<path d=\"M14.5 4.5h5v5M9.5 19.5h-5v-5M19.5 4.5l-6 6M4.5 19.5l6-6\"/>","shrink":"<path d=\"M19.5 9.5h-5v-5M4.5 14.5h5v5M14.5 9.5l5.5-5.5M9.5 14.5 4 20\"/>","fullscreen":"<path d=\"M4.5 9V5.5a1 1 0 0 1 1-1H9M15 4.5h3.5a1 1 0 0 1 1 1V9M19.5 15v3.5a1 1 0 0 1-1 1H15M9 19.5H5.5a1 1 0 0 1-1-1V15\"/>","wave":"<path d=\"M3 12h2l2-5 3 10 3-14 3 12 2-3h3\"/>","mic":"<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5M9 20.5h6\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>","users":"<circle cx=\"9\" cy=\"8.5\" r=\"3.2\"/><path d=\"M3.5 19.5a5.5 5.5 0 0 1 11 0\"/><path d=\"M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.4a5.5 5.5 0 0 1 3 5.1\"/>","image":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><circle cx=\"9\" cy=\"9.5\" r=\"1.7\"/><path d=\"m4 17.5 5-4.5 4 3.5 3-2.5 4.5 3.8\"/>","brush":"<path d=\"M19.5 4.5 11 13\"/><path d=\"M9.5 12.5c-2.2 0-3.5 1.5-3.5 3.4 0 1.5-.7 2.6-2.5 3.1 3.9 1.3 8.2.2 8.4-3.6z\"/>","heart":"<path d=\"M12 19.5s-7.5-4.4-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.6-7.5 10-7.5 10z\"/>","tree":"<path d=\"M12 3.5 6.5 11h3L6 15.5h12L14.5 11h3z\"/><path d=\"M12 15.5V20.5\"/>"};

const W = 1280;
const H = 800;
const END = 114;

// Each chapter: where it starts, its caption, and its voiceover (file and length in seconds).
const CHAPTERS = [
  { id: "intro", t: 0, name: "Intro", vo: ["intro", 0.7, 4.6] },
  { id: "home", t: 6, name: "Home", eb: "Home", cap: "Your music, <em>beautifully yours.</em>", vo: ["home", 6.8, 6.35] },
  { id: "library", t: 17.6, name: "Library", eb: "Library", cap: "Find anything. <em>Every artist</em> gets a page.", vo: ["library", 18.4, 4.84] },
  { id: "albums", t: 29.8, name: "Albums", eb: "Albums", cap: "Peek inside. <em>Fold them away.</em>", vo: ["albums", 30.6, 4.52] },
  { id: "lyrics", t: 40.2, name: "Lyrics", eb: "Lyrics", cap: "Timed to <em>every word.</em>", vo: ["lyrics", 41.2, 3.48] },
  { id: "lucid", t: 50.8, name: "Lucid", eb: "Lucid", cap: "Full screen. <em>Seven ways</em> to see it.", vo: ["lucid", 51.4, 4.68] },
  { id: "cards", t: 75, name: "Lyric cards", eb: "Lyric cards", cap: "Make it. <em>Share it anywhere.</em>", vo: ["cards", 75.8, 3.97] },
  { id: "party", t: 85, name: "Listening Party", eb: "Listening Parties", cap: "Same song. <em>Same second.</em>", vo: ["party", 85.8, 5.15] },
  { id: "recap", t: 98, name: "Recap", eb: "Recap & stories", cap: "Your week, <em>worth posting.</em>", vo: ["recap", 98.8, 2.27] },
  { id: "outro", t: 106, name: "Get Tune!", vo: ["outro", 107.3, 3.87] },
];

// ── Little helpers ──
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const EASE = {
  out: (x) => 1 - (1 - x) ** 3,
  io: (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  back: (x) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2;
  },
};
/** 0 → 1 over [a, a + fin], back to 0 over [b - fout, b]. */
const win = (t, a, b, fin = 0.35, fout = 0.3) => Math.min(EASE.out(seg(t, a, a + fin)), 1 - EASE.out(seg(t, b - fout, b)));
/** Interpolates keyframes [[time, value | number[]], …]. */
function keys(t, ks, ease = EASE.io) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 0; i < ks.length - 1; i++) {
    const [t0, v0] = ks[i];
    const [t1, v1] = ks[i + 1];
    if (t < t1) {
      const p = ease(seg(t, t0, t1));
      return Array.isArray(v0) ? v0.map((v, j) => lerp(v, v1[j], p)) : lerp(v0, v1, p);
    }
  }
  return ks[ks.length - 1][1];
}
function rng(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const icon = (name, size = 20, extra = "") => `<svg class="tf-ico" viewBox="0 0 24 24" style="--s:${size}px" aria-hidden="true" ${extra}>${ICONS[name] ?? ""}</svg>`;
const solid = (name, size) => icon(name, size, `style="--s:${size}px;fill:currentColor;stroke:none"`);

// ── The library in the film (the app's test library) ──
const PAL = [
  ["#7b2ff7", "#ff2e88"],
  ["#22e4ff", "#7b2ff7"],
  ["#ffd23f", "#ff2e88"],
  ["#3dffa8", "#14b87a"],
  ["#ff8a3d", "#ff2e88"],
  ["#a46bff", "#3fe3ff"],
  ["#ff4d4d", "#7b2ff7"],
  ["#9dff3c", "#3a64ff"],
];
const cover = (i, cls = "", style = "") =>
  i === "q" ? `<div class="cv q ${cls}" style="${style}"></div>` : `<div class="cv ${cls}" style="--a:${PAL[i % 8][0]};--b:${PAL[i % 8][1]};${style}"></div>`;

const SONGS = [
  ["Glow Mirror", "Unknown artist", "", 8, "Today", "2:47", "q"],
  ["Neon Fever", "Midnight Arcade", "Dreams Season 0", 15, "Today", "3:32", 0],
  ["Ghost Static", "Lucid Avenue", "Dreams Season 0", 22, "Today", "4:26", 1],
  ["Signal Ghost", "Glass Hearts", "Signal Season 6", 29, "Today", "2:44", 2],
  ["Purple Static", "Violet Static", "Dreams Season 3", 36, "Today", "4:25", 3],
  ["Orbit Mirror", "Lucid Avenue", "Dreams Season 0", 3, "Today", "2:14", 4],
  ["Purple Neon", "Midnight Arcade", "Neon Season 16", 17, "Yesterday", "2:02", 6],
  ["Static Haze", "Lucid Avenue", "Echo Season 22", 10, "Yesterday", "3:23", 5],
  ["Neon Velvet", "Glass Hearts", "Velvet Season 2", 12, "Yesterday", "3:05", 7],
  ["Echo Neon", "Violet Static", "Echo Season 36", 9, "Monday", "3:41", 2],
];
const PLAYING = 1; // Neon Fever

const LINES = [
  "Neon on the window",
  "City humming low (low, low)",
  "Count the lights till morning",
  "Nowhere left to go",
  "(Yeah) Turn it up and drift away",
  "Purple in the haze",
  "Every echo sounds like you",
  "Lost inside the days",
];
const LDUR = 2.1;
const L0 = 40.8;
/** Where the song's lyrics are at film time T. */
function lyricAt(T) {
  const lt = T - L0;
  if (lt < 0) return { i: -1, li: 0, local: 0, ws: LINES[0].split(" "), words: 0 };
  const i = Math.floor(lt / LDUR);
  const local = lt - i * LDUR;
  const li = ((i % LINES.length) + LINES.length) % LINES.length;
  const ws = LINES[li].split(" ");
  const words = Math.min(ws.length, Math.floor((local / (LDUR * 0.78)) * ws.length) + 1);
  return { i, li, local, ws, words };
}
/** When word j of an n-word line starts, in seconds into the line. */
const wordStart = (j, n) => (j / n) * LDUR * 0.78;
const isAdlib = (w) => w.startsWith("(") || w.endsWith(")");
const lineHtml = (text) => text.replace(/\(([^)]*)\)/g, '<span class="ad">$1</span>');

// ── Building the film ──
function story(name, a, b, opts = {}) {
  return `<div class="tf-story"><span class="tf-ring ${opts.seen ? "seen" : ""}" ${opts.k ? `data-k="${opts.k}"` : ""} style="--r1:${opts.r1 ?? a};--r2:${opts.r2 ?? b}"><span class="tf-face" style="background:linear-gradient(140deg,${a},${b})">${name[0]}</span>${opts.plus ? `<span class="plus">${icon("plus", 11)}</span>` : ""}</span><span class="nm">${name}</span></div>`;
}

function buildHtml() {
  const navItems = [
    ["home", "Home", "navHome"],
    ["songs", "Songs", "navSongs"],
    ["albums", "Albums", "navAlbums"],
    ["sparkle", "Party", "navParty"],
  ];
  const sidebar = `<nav class="tf-sb">
    <div class="tf-nav">${navItems.map(([ic, l, k]) => `<a data-k="${k}"><span class="g">${icon(ic, 20)}</span>${l}</a>`).join("")}</div>
    <div class="tf-sec"><div class="hd"><span>Playlists</span>${icon("plus", 16)}</div>
      <div class="tf-pl"><span class="ph">${icon("playlist", 17)}</span><span><b>Gym</b><small>0 songs</small></span></div>
      <div class="tf-pl"><span class="tf-quad tf-q32">${cover(0)}${cover(3)}${cover(2)}${cover(5)}</span><span><b>Late night drive</b><small>5 songs</small></span></div>
    </div>
    <div class="tf-foot">
      <a><span class="g">${icon("tools", 20)}</span>Tools</a><a><span class="g">${icon("settings", 20)}</span>Settings</a>
      <div class="tf-me"><span class="g"><span class="tf-meav">Y</span></span><span class="tx"><span><b>You</b><span class="tf-streak">${icon("flame", 11)}11</span></span><small>@you</small></span><span class="tf-bell">4</span></div>
    </div>
    <div class="tf-hub"><span class="g">${icon("folder", 20)}</span>600 songs</div>
  </nav>`;

  const titlebar = `<header class="tf-tb"><span class="tf-tbi">${icon("sidebar", 18)}</span><span class="logo">Tune!</span>
    <div class="tf-search">${icon("search", 16)}<span>Search music and people</span></div>
    <div class="tf-winctl"><svg class="tf-ico" viewBox="0 0 24 24" style="--s:14px"><path d="M5 12h14"/></svg><svg class="tf-ico" viewBox="0 0 24 24" style="--s:13px"><rect x="5" y="5" width="14" height="14" rx="1.5"/></svg>${icon("close", 14)}</div></header>`;

  // Home
  const hours = [0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 2, 4, 6, 3, 9, 7, 5, 8, 12, 10, 14, 11, 6];
  const home = `<section class="tf-page" data-k="pHome"><div data-k="homeScroll">
    <h1 class="tf-h1">Good Evening, <em>You</em><span class="tf-clock">21:04 Sunday</span></h1>
    <ul class="tf-metrics"><li><b data-k="c1">600</b> songs</li><li><b data-k="c2">50</b> albums</li><li><b data-k="c3">34</b> hours of music</li></ul>
    <div class="tf-stories">${story("Your story", "#ff2e88", "#7b2ff7", { plus: true, seen: true, k: "myRing" })}${story("Ginge", "#22e4ff", "#7b2ff7", { r1: "#22e4ff", r2: "#3dffa8" })}${story("Maya", "#b8ff3c", "#14b87a", { seen: true })}${story("Neon Fever", "#7b2ff7", "#ff2e88", { r1: "#7b2ff7", r2: "#a46bff" })}</div>
    <div class="tf-mix">
      <div class="tf-quad tf-q114">${cover(0)}${cover(1)}${cover("q")}${cover(5)}</div>
      <div class="tx"><h3>Daily Mix <small>Sunday 7 Dec</small></h3><p>Your favourites, second chances and forgotten gems. Fresh every day.</p></div>
      <span class="tf-bigplay" data-k="mixPlay">${solid("play", 22)}</span>
    </div>
    <div class="tf-recap">
      <div class="tf-recap-head"><h3>Tune! Recap</h3><span class="tf-pill" data-k="shareRecap">${icon("expand", 13)} Share</span></div>
      <div class="tf-ptabs"><span class="on">Daily</span><span>🔒 This week <i>3 days</i></span><span>🔒 This month <i>26 days</i></span><span>🔒 This year <i>361 days</i></span></div>
      <div class="tf-today"><span class="arr">‹</span><b>Today</b><span class="arr dim">›</span></div>
      <div class="tf-recap-body">
        <div><div class="tf-big" data-k="bigTime">4 hr 32 min</div><small>listened today</small>
          <div class="tf-top">${[1, 2, 4].map((s, n) => `<div class="tf-row-mini"><span class="n">${n + 1}</span>${cover(SONGS[s][6])}<span><b>${SONGS[s][0]}</b><small>${SONGS[s][1]}</small></span></div>`).join("")}</div>
        </div>
        <div><b class="tf-mini-h">When you listen</b><div class="tf-hours">${hours.map((h, i) => `<i data-k="hr${i}" style="height:${Math.max(4, h * 6)}px"></i>`).join("")}</div><small>Most around 9 pm</small></div>
      </div>
    </div>
  </div></section>`;

  // Songs
  const rows = SONGS.map(
    ([t, a, al, pl, last, len, cv], i) =>
      `<div class="tf-tr ${i === PLAYING ? "now" : ""}" data-k="row${i}"><span></span><span class="n">${i === PLAYING ? `<span class="tf-eq"><i></i><i></i><i></i></span>` : i + 1}</span><span class="ti">${cover(cv)}<span class="tt"><b>${t}</b><small>${a}</small></span></span><span class="c">${al}</span><span class="c">${pl}</span><span class="c">${last}</span><span></span><span class="c">${len}</span><span></span></div>`,
  ).join("");
  const songs = `<section class="tf-page" data-k="pSongs">
    <div class="tf-head"><div class="t"><h1>Songs</h1><p class="tf-sub" data-k="songsSub">600 songs · 34 hours</p></div>
      <div class="tf-filter" data-k="filter">${icon("search", 15)}<span data-k="ph">Filter songs</span><span class="typed" data-k="typed"></span><span class="tf-caret" data-k="caret"></span></div>
      <div class="tf-sort"><span>Sort by</span><b>Artist ${icon("chevron", 12, 'style="--s:12px;rotate:90deg"')}</b></div></div>
    <div class="tf-artists"><span class="find">${icon("search", 13)} Find an artist</span><span>Violet Static<small>105</small></span><span>Glass Hearts<small>101</small></span><span>Static Bloom<small>101</small></span><span>Lucid Avenue<small>93</small></span><span>Midnight Arcade<small>88</small></span></div>
    <div class="tf-thead"><span></span><span class="n">#</span><span>Title</span><span>Album</span><span>Plays</span><span>Last played</span><span></span><span>Time</span><span></span></div>
    <div class="tf-rows" data-k="rows">${rows}</div>
  </section>`;

  // Artist
  const artist = `<section class="tf-page" data-k="pArtist">
    <div class="tf-hero" data-k="artistHero"><div class="tf-roundpic">${cover(0)}${cover(6)}${cover(4)}${cover(1)}</div>
      <div><span class="tf-kind">${icon("mic", 13)} Artist</span><h1>Midnight Arcade</h1><p class="tf-sub">42 songs · 3 albums · 2 hr 31 min · played 418 times</p>
      <div class="tf-acts"><span class="tf-playpill" data-k="artistPlay">${solid("play", 18)} Play</span><span class="tf-roundbtn">${icon("shuffle", 20)}</span><span class="tf-roundbtn">${icon("more", 20)}</span></div></div></div>
    <h2 class="tf-h2">Albums</h2>
    <div class="tf-albumrow">${[[0, "Dreams Season 0", "Midnight Arcade · 2018"], [6, "Neon Season 16", "Midnight Arcade · 2022"], [4, "Night Signals", "Midnight Arcade · 2024"]].map(([c, n, y]) => `<div class="tf-acard">${cover(c)}<b>${n}</b><small>${y}</small></div>`).join("")}</div>
    <div class="tf-listhead"><h2 class="tf-h2">Songs</h2><span class="tf-tabs2"><span class="on">All <i>42</i></span><span>Their songs <i>35</i></span><span>Features <i>7</i></span></span><small>Most played first</small></div>
  </section>`;

  // Albums
  const albumCards = [
    ["a1", 1, "Dreams Season 14", "Glass Hearts", "2020", "11 songs", "34 min"],
    ["a2", 7, "Echo Season 22", "Neon Halo", "2022", "9 songs", "31 min"],
    ["a3", 2, "Echo Season 36", "Violet Static", "2018", "12 songs", "43 min"],
    ["a4", 4, "Fever Season 9", "Glass Hearts", "2021", "10 songs", "38 min"],
    ["a5", 5, "Ghost Season 4", "Static Bloom", "2019", "8 songs", "29 min"],
  ]
    .map(
      ([k, c, n, a, y, s, l]) =>
        `<div class="tf-card" data-k="${k}"><span class="glow">${cover(c)}</span><div class="art">${cover(c)}<span class="yr">${y}</span>${
          k === "a1"
            ? `<div class="tf-peek" data-k="peek"><header>11 SONGS<i>${solid("play", 12)}</i></header>${["Echo Dreams", "Dreams Fever", "Haze Echo", "Orbit Echo", "Static Signal", "Dreams Static", "Neon Drift"]
                .map((t, i) => `<span data-k="pk${i}"><em style="text-align:right">${i + 1}</em>${t}<em>${["2:19", "2:46", "4:20", "4:20", "2:57", "2:08", "3:14"][i]}</em></span>`)
                .join("")}</div>`
            : ""
        }</div><b>${n}</b><small>${a}</small><div class="chips"><i>${icon("songs", 12)}${s}</i><i>${l}</i></div></div>`,
    )
    .join("");
  const albums = `<section class="tf-page" data-k="pAlbums">
    <div class="tf-head wrap"><div class="t"><h1>Albums</h1><p class="tf-sub">50 albums · 564 songs · 32 hours</p></div>
      <div class="tf-ctrls"><span class="tf-roundbtn sm">${icon("folder", 16)}</span><div class="tf-filter" style="width:240px">${icon("search", 15)}Filter albums</div><span class="tf-sizes"><i>${icon("albums", 14)}</i><i class="on">${icon("albums", 14)}</i><i>${icon("albums", 14)}</i></span><div class="tf-sort"><span>Sort by</span><b>Name ${icon("chevron", 12, 'style="--s:12px;rotate:90deg"')}</b></div></div></div>
    <div class="tf-grid" data-k="grid">
      <div class="tf-card folder" data-k="fold"><span class="glow">${cover(0)}</span><div class="art">${cover(0)}${cover(6)}${cover(3)}${cover(5)}<span class="tf-ftab">${icon("folder", 11)} Folder</span></div><b>Eras</b><small data-k="foldN">4 albums</small></div>
      ${albumCards}
    </div>
  </section>`;

  // Album page
  const albumPage = `<section class="tf-page" data-k="pAlbum">
    <div class="tf-back">${icon("back", 18)} Albums</div>
    <div class="tf-ahero"><span class="wash">${cover(1)}</span>
      ${cover(1, "art")}
      <div><span class="tf-kind">Album</span><h1>Dreams Season 14</h1><b class="by">Glass Hearts</b>
      <div class="tf-facts"><i>2020</i><i>11 songs</i><i>34 min</i><i class="hot">${solid("play", 10)} played 230 times</i></div>
      <div class="tf-acts"><span class="tf-playpill" style="background:linear-gradient(135deg,#22e4ff,#7b2ff7);box-shadow:0 14px 30px -12px #22e4ff">${solid("play", 18)} Play album</span><span class="tf-roundbtn">${icon("shuffle", 20)}</span><span class="tf-roundbtn">${icon("more", 20)}</span></div></div>
    </div>
    <div class="tf-alist">${["Echo Dreams", "Dreams Fever", "Haze Echo", "Orbit Echo"].map((t, i) => `<div class="r"><span class="n">${i + 1}</span><span class="tt"><b>${t}</b><small>Glass Hearts</small></span><span class="c">${["2:19", "2:46", "4:20", "4:20"][i]}</span></div>`).join("")}</div>
  </section>`;

  // Party (the room, as the host sees it, with the Now Playing panel closed)
  const crew = [
    ["You", "#ff2e88", "#7b2ff7", "Host", true],
    ["Maya", "#b8ff3c", "#14b87a", "Listening", false],
    ["Jay", "#ffd23f", "#ff8a3d", "Listening", false],
    ["Ginge", "#22e4ff", "#7b2ff7", "Listening", false],
  ];
  const party = `<section class="tf-page wide" data-k="pParty"><div class="tf-room">
    <div class="tf-rmain">
      <section class="tf-stagecard"><span class="bg">${cover(0)}</span>
        <div class="top"><span class="tf-livechip"><i></i>Live</span><b>Your party</b><span class="leave">End party</span></div>
        <div class="body"><div class="sleeve"><span class="disc" data-k="disc"><span></span></span>${cover(0, "art")}</div>
          <div class="nt"><span class="eb">Everyone's hearing</span><span class="ttl">Neon Fever</span><span class="ar">Midnight Arcade</span><div class="nf"><span class="pick">${icon("songs", 14)} Pick a song</span><small>You control playback</small></div></div></div>
      </section>
      <section class="tf-crew"><div class="sh"><h2>The crew</h2><span data-k="pCount">1/4</span></div><ul>${crew
        .map(
          ([n, a, b, st, host], i) =>
            `<li data-k="per${i}"><span class="tf-face lg" style="background:linear-gradient(140deg,${a},${b})">${n[0]}${host ? `<span class="crown">${icon("sparkle", 11)}</span>` : ""}</span><b>${n}</b><small class="${host ? "" : "ok"}">${st}</small></li>`,
        )
        .join("")}</ul></section>
      <div class="tf-duo">
        <section class="tf-ticket"><div class="stub"><span>Party code</span><b data-k="code">${"TUNE4U".split("").map((c, i) => `<span data-k="cd${i}">${c}</span>`).join("")}</b></div>
          <div class="acts"><span class="tf-pill">Copy invite link</span><span class="tf-pill">Copy code</span><span class="tf-pill hot">${icon("plus", 12)} Invite followers</span></div></section>
        <section class="tf-game"><span class="rec"></span><div><h2>Guess the Song</h2><p>20-second clips from your library. First to name it wins the most.</p></div><span class="go">${solid("play", 12)} Play</span></section>
      </div>
      <section class="tf-deck">${["🔥", "😍", "🎉", "😂", "💜", "🙌", "😮‍💨"].map((e, i) => `<span class="rx" data-k="deck${i}">${e}</span>`).join("")}</section>
    </div>
    <aside class="tf-chat"><header><h2>Chat</h2><small>Everyone in the party sees it</small></header><div class="log">
      ${[
        ["Maya", "#b8ff3c", "#14b87a", "this one 🔥🔥"],
        ["Jay", "#ffd23f", "#ff8a3d", "TURN IT UP"],
        ["Ginge", "#22e4ff", "#7b2ff7", "chorus incoming 👀"],
        ["You", "#ff2e88", "#7b2ff7", "3… 2… 1…"],
      ]
        .map(([n, a, b, m], i) => `<div class="msg ${n === "You" ? "me" : ""}" data-k="msg${i}"><span class="tf-face sm" style="background:linear-gradient(140deg,${a},${b})">${n[0]}</span><div class="bub"><span class="h">${n} <i>21:0${4 + i}</i></span><span class="m">${m}</span></div></div>`)
        .join("")}
    </div><div class="say"><span class="in">Say something…</span><span>😀</span></div></aside>
  </div></section>`;

  // Now Playing panel
  const wave = Array.from({ length: 48 }, (_, i) => `<i data-k="wv${i}"></i>`).join("");
  const panel = `<aside class="tf-np" data-k="np"><div class="tf-tabs"><span class="on">Now playing</span><span>Queue</span><span class="x">${icon("close", 15)}</span></div>
    <div class="tf-np-empty" data-k="npEmpty">${icon("wave", 24, 'style="--s:24px;color:#f2ecff"')}<span>Play something and it shows up here, with what's coming next.</span></div>
    <div class="tf-np-full" data-k="npFull">${cover(0)}<div class="tf-np-title">Neon Fever</div><div class="meta"><b>Midnight Arcade</b><br/>Dreams Season 0</div><div class="fmt">FLAC · 24-bit · 48 kHz</div><div class="tf-wave">${wave}</div>
      <div class="tf-next"><header>Next up<span>Open queue</span></header><div class="tf-row-mini">${cover(1)}<span><b>Ghost Static</b><small>Lucid Avenue</small></span></div></div></div>
  </aside>`;

  // Player bar
  const playerbar = `<footer class="tf-pb">
    <div class="tf-pb-song"><span class="art" data-k="pbCover"><span class="ph" data-k="pbPh"></span>${cover(0, "", "display:none")}</span><span class="tx"><b data-k="pbTitle">Nothing playing</b><small data-k="pbArtist">Double-click a song to play it</small></span></div>
    <div class="tf-transport"><div class="tf-btns"><span>${icon("shuffle", 18)}</span><span>${solid("prev", 18)}</span><span class="tf-playbtn" data-k="pbPlay"><span data-k="pbIcoPlay">${solid("play", 18)}</span><span data-k="pbIcoPause" style="display:none">${solid("pause", 18)}</span></span><span>${solid("next", 18)}</span><span>${icon("repeat", 18)}</span></div>
      <div class="tf-bar"><span class="t" data-k="pbPos">0:00</span><span class="track"><span class="fill" data-k="pbFill" style="width:0%"></span></span><span class="t" data-k="pbLen">-:--</span></div></div>
    <div class="tf-pb-right"><span>${icon("volume", 18)}</span><span class="tf-vol"><i></i></span><span>${icon("queue", 18)}</span><span class="hot" data-k="pbPanel">${icon("panel", 18)}</span><span>${icon("mini", 18)}</span><span data-k="pbLucid">${icon("fullscreen", 18)}</span></div>
  </footer>`;

  // Lucid
  const ringBars = Array.from({ length: 96 }, (_, i) => `<i data-k="rb${i}"></i>`).join("");
  const lucid = `<div class="tf-lucid" data-k="lucid">
    <div class="tf-lstyle tf-lc" data-k="ls0"><div class="ring" data-k="ring">${ringBars}</div>${cover(0, "cover3d", "")}
      <div class="info"><h2>Neon Fever</h2><p class="ar">Midnight Arcade</p><p class="al">Dreams Season 0</p>
        <div class="ly" data-k="lyLines">${Array.from({ length: 24 }, (_, k) => `<p data-k="ly${k}" data-line="${k}">${lineHtml(LINES[k % LINES.length])}</p>`).join("")}</div>
        <small class="src">Lyrics from LRCLIB</small>
        <div class="tf-bar wide"><span class="t" data-k="lyPos">0:12</span><span class="track"><span class="fill" data-k="lyFill"></span></span><span class="t">3:32</span></div>
        <div class="tf-btns lucidbtns"><span>${icon("shuffle", 18)}</span><span>${solid("prev", 18)}</span><span class="tf-playbtn on big">${solid("pause", 20)}</span><span>${solid("next", 18)}</span><span>${icon("repeat", 18)}</span></div>
      </div></div>
    <div class="tf-lstyle tf-lp" data-k="ls1"><div class="giant" data-k="gA">NEON FEVER · NEON FEVER · NEON FEVER · NEON FEVER</div><div class="giant b" data-k="gB">NEON FEVER · NEON FEVER · NEON FEVER · NEON FEVER</div>
      <div class="frame">${cover(0)}</div><div class="credits">Midnight Arcade<br/><span>Dreams Season 0 · 2018</span></div>
      <div class="words"><div class="side" data-k="pPrev"></div><div class="line" data-k="pLine"></div><div class="side" data-k="pNext"></div></div></div>
    <div class="tf-lstyle tf-lx" data-k="ls2"><div class="sheet"></div><div class="scraps" data-k="scraps"></div></div>
    <div class="tf-lstyle tf-lt" data-k="ls3"><div class="chat"><div class="who">${cover(0)}<b>Midnight Arcade</b><small>Neon Fever</small></div><div class="msgs" data-k="msgs"></div></div></div>
    <div class="tf-lstyle tf-lg" data-k="ls4"><div class="lamp" data-k="lamp"></div><svg class="trees" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMax slice" data-k="trees"></svg><div class="pane"></div><div class="patch"></div><div class="cast" data-k="cast" data-lyric="1"></div></div>
    <div class="tf-ltop" data-k="ltop"><i>${icon("folderAdd", 16)}</i><i class="on">${icon("words", 16)}</i><i>${icon("image", 16)}</i><i data-k="lLyr">${icon("lyrics", 16)}</i><i>${icon("volume", 16)}</i><i>${icon("fullscreen", 16)}</i><i>${icon("shrink", 16)}</i></div>
    <div class="tf-lchip" data-k="lchip"><span data-k="lchipIco"></span><span data-k="lchipName">3D cover</span></div>
  </div>`;

  // Lyric card maker
  const swatches = [
    ["Glow", `<b class="g">“Aa</b>`, "glow"],
    ["3D cover", `<i class="sq"></i><b class="c">Aa</b>`, "cover"],
    ["Poster", `<em>AA</em><i class="fr"></i><b class="p">Aa</b>`, "poster"],
    ["Cut-out", `<b class="s1">A</b><b class="s2">a</b><b class="s3">a</b>`, "cutout"],
    ["Texts", `<i class="m1"></i><i class="m2"></i>`, "texts"],
    ["Waveform", `<svg viewBox="0 0 60 24"><path d="M0 12 C10 2, 20 22, 30 12 S50 2, 60 12"/><path class="w2" d="M0 12 C10 20, 20 4, 30 12 S50 20, 60 12"/></svg>`, "waveform"],
    ["Particles", `${[[18, 30, 3], [34, 18, 2], [52, 34, 4], [66, 22, 2.5], [80, 40, 3], [44, 56, 2], [26, 62, 2.5], [70, 66, 3]].map(([x, y, r], i) => `<i class="dot" style="left:${x}%;top:${y}%;width:${r * 2}px;height:${r * 2}px"></i>`).join("")}<b>Aa</b>`, "particles"],
    ["Glass", `<svg class="pines" viewBox="0 0 60 30"><path d="M8 30 14 14 20 30zM36 30 44 8 52 30zM22 30 27 18 32 30z"/></svg><b class="gl">Aa</b>`, "glass"],
  ];
  const PLAT = {
    ig: ["#ff3d8b", '<rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>'],
    tt: ["#25f4ee", '<path d="M14 3v11.5a4 4 0 1 1-4-4" stroke-width="2.4"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6" stroke-width="2.4"/>'],
    sc: ["#fffc00", '<path d="M12 3.5c-2.9 0-4.8 2.1-4.8 4.9v2.1l-1.6-.4c-.5 0-.7.6-.3.9l1.7 1c-.6 1.7-1.9 3-3.6 3.6.3.8 1.6 1 2.6 1.2l.4 1.3 1.7-.2c.9.2 1.9 1.7 3.9 1.7s3-1.5 3.9-1.7l1.7.2.4-1.3c1-.2 2.3-.4 2.6-1.2-1.7-.6-3-1.9-3.6-3.6l1.7-1c.4-.3.2-.9-.3-.9l-1.6.4V8.4c0-2.8-1.9-4.9-4.8-4.9z"/>'],
    x: ["#e7e9ea", '<path d="M4 4l16 16M20 4L4 20" stroke-width="2.3"/>'],
  };
  const glassTrees = (() => {
    let d = "";
    for (const [x, h] of [
      [30, 150],
      [90, 200],
      [160, 130],
      [230, 220],
      [300, 170],
      [345, 140],
    ])
      d += `<path d="M${x - 4},450 L${x - 3},${450 - h * 0.5} L${x + 3},${450 - h * 0.5} L${x + 4},450Z M${x},${450 - h} L${x + h * 0.22},${450 - h * 0.18} L${x - h * 0.22},${450 - h * 0.18}Z"/>`;
    return d;
  })();
  const dialog = `<div class="tf-dialog" data-k="dlg">
    <header><h2>Lyric card</h2><span class="tf-songchip">${cover(0)}<span><b>Neon Fever</b><small>Midnight Arcade</small></span></span><span class="tf-seg dark"><span class="on">${icon("albums", 12)} Picture</span><span>${solid("play", 10)} Video</span></span><span class="tf-roundbtn xs">${icon("close", 13)}</span></header>
    <div class="tf-dbody">
      <div class="tf-dstage">
        <div class="tf-lcard" data-k="lcard">
          <div class="lay" data-k="cv0" style="background:radial-gradient(60% 50% at 10% 5%, rgb(255 46 136 / 0.5), transparent 70%),radial-gradient(60% 50% at 95% 90%, rgb(123 47 247 / 0.55), transparent 70%),#0b0914"><div class="quote">“</div><div class="lyric glowtext">(Yeah) Turn it up and drift away</div></div>
          <div class="lay" data-k="cv1" style="background:#120a22"><div class="chathead">${cover(0, "", "width:42px;height:42px;border-radius:50%")}Midnight Arcade</div><div class="bubs"><span class="tf-bub sm">Count the lights till morning</span><span class="tf-bub sm cur">(Yeah) Turn it up and drift away</span></div></div>
          <div class="lay" data-k="cv2" style="background:linear-gradient(180deg,#05030c,#1a0d33 55%,#3a1132)"><svg viewBox="0 0 360 450" class="cardtrees"><g fill="#0c0718">${glassTrees}</g></svg><div class="cardlamp"></div><div class="lyric cardcast">(Yeah) Turn it up and drift away</div></div>
          <div class="songrow">${cover(0)}<span><b>Neon Fever</b>Midnight Arcade</span></div>
          <div class="foot"><span>@you on Tune!</span><b>Tune!</b></div>
        </div>
        <div class="tf-seg"><span class="on">Post</span><span>Story</span></div>
        <div class="tf-share"><h4>ALSO SHARE TO</h4><div>${Object.entries(PLAT)
          .map(([k, [c, p]]) => `<i data-k="sh_${k}" style="--c:${c}"><svg viewBox="0 0 24 24">${p}</svg></i>`)
          .join("")}</div></div>
        <div class="tf-recent"><h4>RECENT <small>last 24 hours</small></h4><i style="background:linear-gradient(160deg,#ff2e88,#1c0b34)"></i><i style="background:linear-gradient(160deg,#22e4ff,#120a22)"></i><i data-k="recNew" style="background:linear-gradient(180deg,#05030c,#3a1132)"></i></div>
      </div>
      <div class="tf-panel">
        <h4>Look</h4>
        <div class="tf-looks">${swatches.map(([n, inner, cls], i) => `<span data-k="look${i}"><i class="sw ${cls}">${inner}</i>${n}</span>`).join("")}</div>
        <div class="tf-lineshead"><h4>Lines</h4><span class="cnt">1 of 4</span><span class="find">${icon("search", 13)} Find a line</span></div>
        <div class="tf-lines">${LINES.map((l, i) => `<span class="${i === 4 ? "on" : ""}"><em>0:${String(5 + i * 3).padStart(2, "0")}</em>${l}</span>`).join("")}</div>
        <p class="hint">Click a line, then the one above or below to add it. Shift-click picks a run. ↑ ↓ move it.</p>
      </div>
    </div>
    <div class="tf-dfoot"><span class="note" data-k="dnote">1080 × 1350, for posts</span><span class="tf-btn">Post to story</span><span class="tf-btn">Copy</span><span class="tf-btn pri" data-k="dSave">Save picture</span></div>
  </div>`;

  // Recap share card
  const rcard = `<div class="tf-rcard" data-k="rcard"><small>MY WEEK ON TUNE!</small><div class="num" data-k="rNum">272</div><div class="unit">minutes listened</div>
    <div class="boxes"><span><b>86</b>songs</span><span><b>14</b>artists</span><span><b>11</b>day streak</span></div>
    <div class="tops">${[1, 2, 4].map((s, n) => `<div class="tf-row-mini"><b class="rk">${n + 1}</b>${cover(SONGS[s][6])}<span><b>${SONGS[s][0]}</b><small>${SONGS[s][1]}</small></span></div>`).join("")}</div>
    <div class="foot">Tune!<span>@you</span></div>
  </div>
  <span class="tf-btn pri" data-k="rPost" style="position:absolute;z-index:20;left:560px;top:712px">${icon("plus", 13)} Post to story</span>
  <div class="tf-posted" data-k="posted">${icon("check", 16)} On your story</div>`;

  const menus = `
  <div class="tf-menu" data-k="mSong">${[
    ["next", "Play next"],
    ["queue", "Add to queue"],
    ["folderAdd", "Add to playlist", "›"],
    ["albums", "Go to album"],
    ["mic", "Go to artist"],
    ["quote", "Edit tags…"],
    ["folder", "Show in File Explorer"],
  ]
    .map(([ic, l, s], i) => `<span data-k="ms${i}">${icon(ic, 16)}${l}${s ? `<span style="margin-left:auto">${s}</span>` : ""}</span>`)
    .join("")}<hr/><span class="red">${icon("close", 16)}Delete</span></div>
  <div class="tf-menu" data-k="mLyr"><span data-k="ml0">${icon("quote", 16)}Make a lyric card</span><span class="dim">${icon("lyrics", 16)}Lyrics from LRCLIB</span><span data-k="ml2">NetEase · 42 lines · timed</span><span>Genius · 40 lines</span></div>`;

  const cursor = `<svg class="tf-cursor" data-k="cursor" viewBox="0 0 24 24"><path d="M5 2.5 L5 19.5 L9.6 15.3 L12.8 21.6 L15.6 20.2 L12.5 14 L18.8 14 Z" fill="#fff" stroke="#0b0914" stroke-width="1.4" stroke-linejoin="round"/></svg><div class="tf-click" data-k="click"></div>`;
  const reacts = Array.from({ length: 18 }, (_, i) => `<span class="tf-react" data-k="rx${i}">${["🔥", "😍", "🎉", "🔥", "💜", "🔥", "🙌", "😮‍💨", "🔥"][i % 9]}</span>`).join("");

  const intro = `<div class="tf-intro" data-k="intro"><div class="tf-mark">${[46, 78, 120, 86, 58].map((h, i) => `<i data-k="mb${i}" style="height:${h}px"></i>`).join("")}</div><div class="tf-word" data-k="iword">Tune<em>!</em></div><div class="tf-tag">${["Your music.", "Your friends.", '<span class="pink">In sync.</span>'].map((w, i) => `<span data-k="tg${i}">${w}</span>`).join(" ")}</div></div>`;
  const outro = `<div class="tf-outro" data-k="outro"><h2 data-k="oH">Play what <em>you own.</em></h2><p data-k="oP">Free for Windows 10 &amp; 11. No ads, no subscription, your music stays on your PC.</p>
    <div class="go" data-k="oGo"><a href="https://github.com/buckydevv/tunetheapp/releases/latest" data-stop>Download Tune!</a><button type="button" data-k="replay" data-stop>↺ Watch again</button></div></div>`;
  const caption = `<div class="tf-cap" data-k="cap"><span class="eb" data-k="capEb"></span><h3 data-k="capH"></h3></div>`;
  const bigplay = `<div class="tf-bigbtn" data-k="big"><span><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg></span></div>`;
  const soundChip = `<button type="button" class="tf-soundchip" data-k="soundChip" data-stop aria-label="Turn the sound on"><svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5c1 .7 1.5 1.6 1.5 2.5s-.5 1.8-1.5 2.5M18.5 7c1.8 1.4 2.7 3.1 2.7 5s-.9 3.6-2.7 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Sound on</button>`;

  const film = `<div class="tf" data-k="tf" tabindex="0" role="region" aria-label="A tour of Tune!: press Space to play or pause">
    <div class="tf-stage" data-k="stage">
      <div class="tf-cam" data-k="cam"><div class="tf-app" data-k="app">
        <span class="tf-aura" data-k="aura"></span>
        ${titlebar}${sidebar}
        <div class="tf-main" data-k="main">${home}${songs}${artist}${albums}${albumPage}${party}</div>
        ${panel}${playerbar}${lucid}
        <div class="tf-dim" data-k="dim"></div>${dialog}${rcard}${menus}${reacts}${cursor}
      </div></div>
      ${intro}${outro}${caption}${bigplay}${soundChip}
    </div>
  </div>`;

  const lanes = CHAPTERS.map((c, i) => {
    const next = CHAPTERS[i + 1]?.t ?? END;
    return `<i style="flex:${(next - c.t).toFixed(2)}" data-k="lane${i}"><b data-k="laneF${i}"></b></i>`;
  }).join("");
  const controls = `<div class="tf-ctl">
    <button class="tf-pp" type="button" data-k="pp" aria-label="Play"><svg viewBox="0 0 24 24" data-k="ppIco"><path d="M7 4.5v15l12-7.5z"/></svg></button>
    <span class="tf-time" data-k="time">0:00 / ${mmss(END)}</span>
    <div class="tf-scrub" data-k="scrub" role="slider" tabindex="0" aria-label="Where in the tour" aria-valuemin="0" aria-valuemax="${END}"><div class="lane">${lanes}</div><span class="knob" data-k="knob"></span></div>
    <button class="tf-iconbtn" type="button" data-k="snd" aria-label="Sound off" title="Sound"><svg viewBox="0 0 24 24" data-k="sndIco"></svg></button>
    <button class="tf-iconbtn" type="button" data-k="fs" aria-label="Full screen" title="Full screen"><svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
  </div>
  <div class="tf-chapters" data-k="chapters">${CHAPTERS.map((c, i) => `<button type="button" data-k="chap${i}" data-t="${c.t}">${c.name}</button>`).join("")}</div>`;
  return film + controls;
}

// ── Trees for the Glass scene: three depths, trunks always running up into the leaves ──
function makeTrees() {
  const r = rng(20251207);
  const out = [];
  const rows = [
    { n: 13, base: 600, h: [110, 180] },
    { n: 9, base: 690, h: [220, 320] },
    { n: 5, base: 830, h: [380, 520] },
  ];
  rows.forEach((row, layer) => {
    for (let i = 0; i < row.n; i++) {
      let x = ((i + 0.2 + r() * 0.6) / row.n) * W;
      if (layer === 2) x = i < 3 ? 40 + i * 140 + r() * 40 : W - 60 - (i - 3) * 150 - r() * 40;
      const h = row.h[0] + r() * (row.h[1] - row.h[0]);
      const base = row.base + r() * 24;
      const pine = r() < 0.55;
      const tw = h * 0.05;
      const top = pine ? base - h * 0.45 : base - h * 0.62;
      let d = `M${x - tw / 2},${base} L${x - tw * 0.3},${top} L${x + tw * 0.3},${top} L${x + tw / 2},${base}Z `;
      if (pine) {
        const tiers = 4 + Math.floor(r() * 3);
        for (let t = 0; t < tiers; t++) {
          const bot = base - h * (0.2 + (0.62 * t) / tiers);
          const apex = base - h * (0.38 + (0.62 * (t + 1)) / tiers);
          const half = h * 0.27 * (1 - (t / tiers) * 0.72) * (0.9 + r() * 0.2);
          d += `M${x},${apex} L${x + half * 0.55},${(apex + bot) / 2} L${x + half * 0.42},${(apex + bot) / 2 + 3} L${x + half},${bot} L${x - half},${bot} L${x - half * 0.42},${(apex + bot) / 2 + 3} L${x - half * 0.55},${(apex + bot) / 2} Z `;
        }
      } else {
        const cy = base - h * 0.68;
        const R = h * 0.3;
        const n = 18 + Math.floor(r() * 8);
        for (let c = 0; c < n; c++) {
          const a = r() * Math.PI * 2;
          const dd = Math.sqrt(r()) * R * 0.8;
          const cr = R * (0.2 + r() * 0.2);
          const cx = x + Math.cos(a) * dd * 1.15;
          const ccy = cy + Math.sin(a) * dd * 0.8;
          const ry = cr * 0.82;
          d += `M${cx - cr},${ccy} a${cr},${ry} 0 1,0 ${cr * 2},0 a${cr},${ry} 0 1,0 ${-cr * 2},0 `;
        }
      }
      out.push({ x, base, layer, phase: r() * Math.PI * 2, d });
    }
  });
  return out;
}
const TREES = makeTrees();

// ── The timeline ──
const CAM = [
  [0, [1, 640, 400]],
  [8.6, [1, 640, 400]],
  [10.2, [1.6, 620, 420]],
  [13.0, [1.6, 620, 420]],
  [14.6, [1, 640, 400]],
  [19.0, [1, 640, 400]],
  [19.8, [1.45, 600, 240]],
  [21.9, [1.45, 600, 300]],
  [22.8, [1.25, 540, 330]],
  [24.4, [1.25, 540, 330]],
  [25.2, [1, 640, 400]],
  [25.6, [1, 640, 400]],
  [26.4, [1.4, 470, 190]],
  [28.6, [1.4, 470, 190]],
  [29.4, [1, 640, 400]],
  [31.0, [1, 640, 400]],
  [31.7, [1.55, 600, 330]],
  [34.4, [1.55, 600, 330]],
  [35.0, [1.15, 560, 380]],
  [36.9, [1.15, 560, 380]],
  [37.5, [1, 640, 400]],
  [38.2, [1, 640, 400]],
  [38.9, [1.3, 590, 210]],
  [39.8, [1.3, 590, 210]],
  [40.4, [1, 640, 400]],
  [42, [1, 640, 400]],
  [44.5, [1.3, 880, 300]],
  [47.4, [1.3, 880, 300]],
  [48.2, [1.12, 820, 330]],
  [50.2, [1, 640, 400]],
  [51.4, [1, 640, 400]],
  [55.9, [1.1, 700, 380]],
  [56.1, [1, 640, 400]],
  [61.4, [1.08, 640, 360]],
  [61.6, [1, 640, 400]],
  [66.9, [1.12, 640, 520]],
  [67.1, [1, 640, 400]],
  [72.8, [1.14, 640, 330]],
  [74.0, [1.05, 640, 380]],
  [75.0, [1, 640, 400]],
  [76.4, [1, 640, 400]],
  [77.0, [1.3, 960, 250]],
  [79.2, [1.3, 960, 250]],
  [79.9, [1.4, 420, 560]],
  [81.4, [1.4, 420, 560]],
  [82.0, [1, 640, 400]],
  [85.6, [1, 640, 400]],
  [86.4, [1.35, 520, 260]],
  [88.4, [1.35, 520, 360]],
  [89.2, [1.3, 980, 330]],
  [91.6, [1.3, 980, 360]],
  [92.4, [1.2, 700, 520]],
  [95.0, [1.2, 700, 520]],
  [95.8, [1, 640, 400]],
  [99.0, [1, 640, 400]],
  [99.8, [1.35, 620, 470]],
  [100.6, [1.35, 620, 470]],
  [101.2, [1, 640, 400]],
  [101.8, [1.22, 640, 420]],
  [103.4, [1.22, 640, 420]],
  [104.0, [1, 640, 400]],
];

const PAGES = [
  ["pHome", 4.6, 17.7],
  ["pSongs", 17.7, 24.7],
  ["pArtist", 24.7, 29.9],
  ["pAlbums", 29.9, 37.7],
  ["pAlbum", 37.7, 85.1],
  ["pParty", 85.1, 97.9],
  ["pHome", 97.9, END + 1],
];
const NAV = [
  ["navHome", 0, 17.7],
  ["navSongs", 17.7, 29.9],
  ["navAlbums", 29.9, 85.1],
  ["navParty", 85.1, 97.9],
  ["navHome", 97.9, END + 1],
];
/** The Now Playing panel closes for the party (the chat needs the room), and comes back after. */
const PANEL_SHUT = [84.9, 97.9];

const TYPED = [19.75, 20.0, 20.25, 20.5];
const QUERY = "neon";
const matches = (q) =>
  SONGS.map((s, i) => [s, i])
    .filter(([s]) => !q || `${s[0]} ${s[1]} ${s[2]}`.toLowerCase().split(/[^a-z0-9]+/).some((w) => w.startsWith(q)))
    .map(([, i]) => i);
const LAYOUTS = [0, 1, 2, 3, 4].map((n) => matches(QUERY.slice(0, n)));

// Album grid slots (3 across), like the app at this size.
const slot = (n) => [(n % 3) * 220, Math.floor(n / 3) * 335];

// Lucid: the styles shown, and when.
const STYLES = [
  ["3D cover", "disc", 40.2, 51.0, 1],
  ["Poster", "image", 51.0, 56.0, 4],
  ["Cut-out", "brush", 56.0, 61.5, 5],
  ["Texts", "chat", 61.5, 67.0, 6],
  ["Glass", "tree", 67.0, 75.2, 7],
];
const LUCID_IN = 40.2;
const LUCID_OUT = 75.2;

let P = {};
let E = {};

function cursorKeys() {
  const at = (k, dx = 0, dy = 0) => [P[k][0] + dx, P[k][1] + dy];
  const rowY = (idx) => P.rowsTop + idx * 56 + 28;
  const menuX = 460;
  const menuY = rowY(0) + 10;
  return {
    path: [
      [6.4, [760, 560]],
      [9.4, [760, 560]],
      [11.0, at("mixPlay")],
      [12.2, at("mixPlay")],
      [14.0, [560, 470]],
      [16.4, [560, 470]],
      [17.2, at("navSongs")],
      [18.6, at("navSongs")],
      [19.3, at("filter", -40)],
      [21.0, at("filter", -40)],
      [22.2, [menuX - 6, menuY - 6]],
      [22.8, [menuX - 6, menuY - 6]],
      [23.6, [menuX + 70, menuY + 6 + 4 * 32 + 16]],
      [24.4, [menuX + 70, menuY + 6 + 4 * 32 + 16]],
      [25.4, at("artistPlay")],
      [28.8, at("artistPlay", 40, 60)],
      [29.5, at("navAlbums")],
      [30.6, at("navAlbums")],
      [31.4, at("a1", 0, -40)],
      [32.6, at("a1", 0, -60)],
      [33.2, at("a1", 0, -35)],
      [33.8, at("a1", 0, -10)],
      [34.7, at("a2", 0, -40)],
      [35.2, at("a2", 0, -40)],
      [36.5, at("fold", 0, -40)],
      [36.9, at("fold", 0, -40)],
      [37.4, at("a1", 0, 60)],
      [38.0, at("a1", 0, 60)],
      [39.4, at("pbCover")],
      [40.4, at("pbCover")],
      [41.2, [1100, 700]],
      [47.2, [1100, 700]],
      [47.9, [900, 330]],
      [48.6, [900, 330]],
      [49.0, [1000, 405]],
      [50.0, [1150, 650]],
      [73.4, [1150, 650]],
      [74.0, [640, 370]],
      [74.3, [640, 370]],
      [74.7, [700, 386]],
      [75.4, [700, 386]],
      [77.2, at("look4")],
      [77.6, at("look4")],
      [78.6, at("look7")],
      [79.0, at("look7")],
      [80.2, at("sh_ig")],
      [80.8, at("sh_ig")],
      [82.2, at("dSave")],
      [82.8, at("dSave")],
      [84.1, at("npClose")],
      [84.6, at("npClose")],
      [85.0, at("navParty")],
      [85.4, at("navParty")],
      [86.6, [700, 560]],
      [92.0, [700, 560]],
      [92.4, at("deck0")],
      [93.8, at("deck0")],
      [94.6, at("deck3")],
      [96.6, [700, 560]],
      [97.5, at("navHome")],
      [98.4, at("navHome")],
      [100.8, at("shareRecap", 0, -330)],
      [101.4, at("shareRecap", 0, -330)],
      [102.8, at("rPost")],
      [103.4, at("rPost")],
      [104.6, [900, 640]],
    ],
    clicks: [11.4, 17.5, 19.4, 22.6, 24.2, 29.7, 35.2, 36.8, 37.6, 40.0, 48.3, 74.2, 74.6, 77.4, 78.8, 80.5, 82.5, 84.4, 85.2, 92.6, 92.9, 93.2, 93.5, 95.0, 98.1, 101.1, 103.1],
    shown: [
      [6.4, 40.9],
      [47.6, 49.9],
      [73.6, 104.8],
    ],
  };
}
let CUR = null;

// ── Sound ──
// Effects are synthesized on the spot; the voiceover is one small file per chapter.
const SFX = [];
const sfx = (t, name, v = 1) => SFX.push([t, name, v]);
sfx(0.3, "rise", 0.9);
[0.3, 0.42, 0.54, 0.66, 0.78].forEach((t, i) => sfx(t, "pluck", 0.5 + i * 0.1));
sfx(1.05, "hit", 0.9);
sfx(4.5, "whoosh", 0.9);
[11.4, 17.5, 19.4, 24.2, 29.7, 37.6, 40.0, 74.6, 77.4, 78.8, 80.5, 82.5, 84.4, 85.2, 98.1, 101.1, 103.1].forEach((t) => sfx(t, "click"));
TYPED.forEach((t) => sfx(t, "key"));
sfx(22.6, "click", 0.8);
sfx(22.7, "pop", 0.5);
sfx(48.3, "click", 0.8);
sfx(48.4, "pop", 0.5);
sfx(74.2, "click", 0.8);
sfx(74.3, "pop", 0.5);
[17.7, 24.7, 29.9, 37.7, 85.1, 97.9].forEach((t) => sfx(t, "swish", 0.5));
sfx(31.7, "pop", 0.6);
sfx(35.25, "lift", 0.7);
sfx(36.75, "drop", 0.9);
sfx(40.2, "whoosh", 0.8);
[51.0, 56.0, 61.5, 67.0].forEach((t) => sfx(t, "shift", 0.8));
sfx(75.2, "whoosh", 0.6);
sfx(80.9, "chime", 0.7);
sfx(82.7, "chime", 0.7);
[85.6, 85.72, 85.84, 85.96, 86.08, 86.2].forEach((t) => sfx(t, "tick", 0.7));
[85.3, 87.0, 87.8, 88.6].forEach((t) => sfx(t, "join", 0.8));
[89.4, 90.4, 91.4, 93.0].forEach((t) => sfx(t, "bubble", 0.7));
for (let i = 0; i < 18; i++) sfx(92.0 + i * 0.17, "pop", 0.35 + (i % 3) * 0.1);
sfx(101.3, "pop", 0.7);
sfx(103.2, "chime", 0.8);
sfx(106.0, "whoosh", 0.8);
sfx(107.0, "hit", 0.8);
// Lucid's lyrics: a soft tick on each new line.
for (let i = 0; i < 16; i++) {
  const t = L0 + i * LDUR;
  if (t > 41 && t < 74) sfx(t, "softtick", 0.25);
}

class Sound {
  ctx = null;
  on = false;
  vo = {};
  voPlaying = null;
  out = null;
  async enable() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.out = this.ctx.createGain();
      this.out.gain.value = 0.9;
      const comp = this.ctx.createDynamicsCompressor();
      this.out.connect(comp).connect(this.ctx.destination);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // The voiceover loads in the background; effects work straight away.
      for (const c of CHAPTERS)
        fetch(`/audio/vo-${c.vo[0]}.mp3`)
          .then((r) => r.arrayBuffer())
          .then((b) => this.ctx.decodeAudioData(b))
          .then((buf) => (this.vo[c.vo[0]] = buf))
          .catch(() => {});
    }
    if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => {});
    this.on = true;
    return true;
  }
  disable() {
    this.on = false;
    this.stopVo();
  }
  /** One synthesized effect. */
  play(name, v = 1) {
    if (!this.on || !this.ctx) return;
    const c = this.ctx;
    const t = c.currentTime;
    const g = c.createGain();
    g.connect(this.out);
    const env = (peak, a, d) => {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * v), t + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    };
    const osc = (type, f0, f1, dur) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      o.connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
      return o;
    };
    const noise = (dur, type, f0, f1, q = 1) => {
      const s = c.createBufferSource();
      s.buffer = this.noise;
      const f = c.createBiquadFilter();
      f.type = type;
      f.Q.value = q;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      s.connect(f).connect(g);
      s.start(t, Math.random() * 0.5);
      s.stop(t + dur + 0.05);
    };
    switch (name) {
      case "click":
        env(0.35, 0.002, 0.05);
        osc("triangle", 1900, 900, 0.05);
        noise(0.03, "bandpass", 4000, 3000, 2);
        break;
      case "key":
        env(0.18, 0.001, 0.035);
        noise(0.03, "bandpass", 3200, 2600, 3);
        break;
      case "tick":
        env(0.2, 0.002, 0.06);
        osc("sine", 1500, 1700, 0.06);
        break;
      case "softtick":
        env(0.12, 0.004, 0.12);
        osc("sine", 1320, 1320, 0.12);
        break;
      case "pop":
        env(0.4, 0.004, 0.12);
        osc("sine", 420 + Math.random() * 120, 980, 0.1);
        break;
      case "bubble":
        env(0.35, 0.005, 0.16);
        osc("sine", 620, 1240, 0.12);
        break;
      case "join":
        env(0.3, 0.01, 0.35);
        osc("sine", 660, 660, 0.35);
        osc("sine", 990, 990, 0.35);
        break;
      case "chime":
        env(0.35, 0.005, 0.8);
        osc("sine", 1046, 1046, 0.8);
        osc("sine", 1568, 1568, 0.8);
        break;
      case "swish":
        env(0.22, 0.05, 0.22);
        noise(0.3, "bandpass", 900, 3500, 0.8);
        break;
      case "whoosh":
        env(0.45, 0.18, 0.45);
        noise(0.65, "bandpass", 300, 2600, 0.7);
        break;
      case "shift":
        env(0.4, 0.04, 0.4);
        noise(0.45, "highpass", 600, 5000, 0.6);
        osc("sine", 220, 440, 0.3);
        break;
      case "lift":
        env(0.25, 0.03, 0.2);
        osc("sine", 300, 600, 0.2);
        break;
      case "drop":
        env(0.6, 0.004, 0.3);
        osc("sine", 160, 55, 0.3);
        break;
      case "rise":
        env(0.3, 0.8, 0.4);
        noise(1.1, "bandpass", 200, 4000, 0.9);
        break;
      case "pluck":
        env(0.25, 0.004, 0.25);
        osc("triangle", 523 * (1 + v * 0.6), 523 * (1 + v * 0.6), 0.25);
        break;
      case "hit":
        env(0.7, 0.004, 0.6);
        osc("sine", 110, 48, 0.6);
        noise(0.25, "lowpass", 3000, 400, 0.7);
        break;
    }
  }
  /** Starts a voiceover clip from `offset` seconds in. */
  playVo(name, offset = 0) {
    if (!this.on || !this.ctx) return;
    const buf = this.vo[name];
    if (!buf || offset >= buf.duration) return;
    this.stopVo();
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.value = 1.15;
    s.connect(g).connect(this.out);
    s.start(this.ctx.currentTime, offset);
    this.voPlaying = s;
    s.onended = () => {
      if (this.voPlaying === s) this.voPlaying = null;
    };
  }
  stopVo() {
    try {
      this.voPlaying?.stop();
    } catch {
      /* already stopped */
    }
    this.voPlaying = null;
  }
}
const sound = new Sound();

// ── Rendering one moment ──
const style = (el, s) => {
  if (!el) return;
  for (const k in s) el.style[k] = s[k];
};
const show = (el, o) => {
  if (!el) return;
  el.style.opacity = String(o);
  el.style.visibility = o <= 0.001 ? "hidden" : "visible";
};

let lastLine = { scraps: -1, msgs: -1, cast: -1, poster: -1 };

function render(T) {
  let [s, fx, fy] = keys(T, CAM);
  const appIn = EASE.out(seg(T, 4.4, 6.2));
  const out = EASE.io(seg(T, 106, 107.8));
  let tx = W / 2 - fx * s;
  let ty = H / 2 - fy * s;
  tx = clamp(tx, W - W * s, 0);
  ty = clamp(ty, H - H * s, 0);
  const introS = lerp(0.86, 1, appIn);
  const outS = lerp(1, 0.56, out);
  const S = s * introS * outS;
  const cx = (tx + (W * s) / 2) * introS * outS + (W / 2) * (1 - introS * outS);
  const cy = (ty + (H * s) / 2) * introS * outS + (H / 2) * (1 - introS * outS) - out * 150;
  E.cam.style.transform = `translate(${(cx - (W * S) / 2).toFixed(2)}px, ${(cy - (H * S) / 2).toFixed(2)}px) scale(${S.toFixed(4)})`;
  // Never fully transparent: Chrome then draws the app ahead of time, not all at once as it fades in.
  E.app.style.opacity = String(Math.max(appIn, 0.002));
  E.app.style.borderRadius = out > 0 ? `${(out * 18).toFixed(1)}px` : "0px";
  E.app.style.boxShadow = out > 0 ? `0 ${(out * 60).toFixed(0)}px ${(out * 120).toFixed(0)}px -20px rgb(0 0 0 / ${(out * 0.8).toFixed(2)}), 0 0 0 ${out.toFixed(2)}px rgb(242 236 255 / 0.12)` : "none";

  // The accent follows the playing song's cover, as in the app.
  const playing = T >= 11.5;
  E.app.classList.toggle("playing", playing);

  // Intro
  const introO = 1 - EASE.io(seg(T, 4.6, 6.0));
  show(E.intro, introO);
  if (introO > 0) {
    E.intro.style.transform = `scale(${lerp(1, 2.4, EASE.io(seg(T, 4.4, 6.0)))})`;
    for (let i = 0; i < 5; i++) {
      const grow = EASE.back(seg(T, 0.3 + i * 0.12, 0.9 + i * 0.12));
      const bounce = T > 1.2 ? 0.75 + 0.25 * Math.abs(Math.sin(T * 3.2 + i * 1.3)) : 1;
      E[`mb${i}`].style.transform = `scaleY(${(grow * bounce).toFixed(3)})`;
    }
    const w = EASE.out(seg(T, 1.0, 1.7));
    style(E.iword, { opacity: String(w), transform: `translateY(${(1 - w) * 30}px) scale(${lerp(0.9, 1, w)})`, filter: `blur(${(1 - w) * 8}px)` });
    for (let i = 0; i < 3; i++) {
      const p = EASE.out(seg(T, 2.1 + i * 0.45, 2.6 + i * 0.45));
      style(E[`tg${i}`], { opacity: String(p), transform: `translateY(${(1 - p) * 16}px)` });
    }
  }

  // Outro
  const oO = EASE.out(seg(T, 107.0, 108.0));
  show(E.outro, oO);
  if (oO > 0) {
    const a = EASE.out(seg(T, 107.0, 107.8));
    const b = EASE.out(seg(T, 107.5, 108.3));
    const c = EASE.out(seg(T, 108.0, 108.8));
    style(E.oH, { opacity: String(a), transform: `translateY(${(1 - a) * 24}px)` });
    style(E.oP, { opacity: String(b), transform: `translateY(${(1 - b) * 16}px)` });
    style(E.oGo, { opacity: String(c), transform: `translateY(${(1 - c) * 12}px)` });
  }

  // Captions: up while the voiceover says them.
  let ci = 0;
  for (let i = 0; i < CHAPTERS.length; i++) if (T >= CHAPTERS[i].t) ci = i;
  const ch = CHAPTERS[ci];
  const capEnd = Math.max(ch.t + 5.0, ch.vo[1] + ch.vo[2] + 0.5);
  const capO = ch.cap ? win(T, ch.t + 0.8, capEnd, 0.45, 0.4) : 0;
  show(E.cap, capO);
  if (capO > 0) {
    if (E.cap.dataset.ch !== ch.id) {
      E.cap.dataset.ch = ch.id;
      E.capEb.textContent = ch.eb;
      E.capH.innerHTML = ch.cap;
    }
    const p = EASE.out(seg(T, ch.t + 0.8, ch.t + 1.4));
    E.cap.style.transform = `translateY(${(1 - p) * 20}px)`;
  }

  // Pages, the sidebar and the panel
  for (const k of ["pHome", "pSongs", "pArtist", "pAlbums", "pAlbum", "pParty"]) {
    let o = 0;
    let dy = 0;
    for (const [pk, a, b] of PAGES) {
      if (pk !== k) continue;
      const v = Math.min(EASE.out(seg(T, a, a + 0.35)), 1 - seg(T, b - 0.05, b));
      if (v > o) {
        o = v;
        dy = (1 - EASE.out(seg(T, a, a + 0.45))) * 10;
      }
    }
    show(E[k], o);
    if (o > 0) E[k].style.transform = `translateY(${dy.toFixed(1)}px)`;
  }
  for (const k of ["navHome", "navSongs", "navAlbums", "navParty"]) E[k].classList.toggle("on", NAV.some(([nk, a, b]) => nk === k && T >= a && T < b));
  const shut = EASE.io(seg(T, PANEL_SHUT[0], PANEL_SHUT[0] + 0.4)) - EASE.io(seg(T, PANEL_SHUT[1], PANEL_SHUT[1] + 0.4));
  E.main.style.width = `${(712 + 320 * shut).toFixed(1)}px`;
  show(E.np, 1 - shut);
  E.pbPanel.classList.toggle("hot", shut < 0.5);

  // The player
  const pos = playing ? 12 + (T - 11.5) : 0;
  E.pbPh.style.display = playing ? "none" : "";
  E.pbCover.querySelector(".cv").style.display = playing ? "" : "none";
  E.pbTitle.textContent = playing ? "Neon Fever" : "Nothing playing";
  E.pbArtist.textContent = playing ? "Midnight Arcade" : "Double-click a song to play it";
  E.pbPlay.classList.toggle("on", playing);
  E.pbIcoPlay.style.display = playing ? "none" : "";
  E.pbIcoPause.style.display = playing ? "" : "none";
  E.pbPos.textContent = playing ? mmss(pos % 212) : "0:00";
  E.pbLen.textContent = playing ? "3:32" : "-:--";
  E.pbFill.style.width = `${playing ? (((pos % 212) / 212) * 100).toFixed(2) : 0}%`;
  const npO = EASE.out(seg(T, 11.6, 12.2));
  show(E.npFull, npO);
  show(E.npEmpty, 1 - npO);
  if (npO > 0 && shut < 1) {
    for (let i = 0; i < 48; i++) {
      const h = 8 + 34 * (0.5 + 0.5 * Math.sin(i * 0.55 + T * 4)) * (0.55 + 0.45 * Math.sin(i * 1.7 - T * 2.3));
      E[`wv${i}`].style.height = `${h.toFixed(1)}px`;
    }
  }

  renderHome(T);
  renderSongs(T);
  renderAlbums(T);
  renderLucid(T);
  renderCards(T);
  renderParty(T);
  renderRecap(T);
  renderCursor(T);
  renderControls(T);
}

function renderHome(T) {
  const c = EASE.out(seg(T, 5.6, 7.4));
  E.c1.textContent = String(Math.round(600 * c));
  E.c2.textContent = String(Math.round(50 * c));
  E.c3.textContent = String(Math.round(34 * c));
  const press = seg(T, 11.4, 11.7);
  E.mixPlay.style.transform = `scale(${press > 0 && press < 1 ? 1 - Math.sin(press * Math.PI) * 0.12 : 1})`;
}

function renderSongs(T) {
  if (T < 17 || T > 25.5) {
    show(E.mSong, 0);
    return;
  }
  const focused = T >= 19.4 && T < 24.6;
  E.filter.classList.toggle("on", focused);
  let n = 0;
  for (const kt of TYPED) if (T >= kt) n++;
  E.typed.textContent = QUERY.slice(0, n);
  E.ph.style.display = n ? "none" : "";
  E.caret.style.opacity = focused && (T * 2) % 1 < 0.6 ? "1" : "0";
  E.songsSub.textContent = n === 4 ? "4 of 600 songs · 34 hours" : "600 songs · 34 hours";
  const prev = LAYOUTS[Math.max(0, n - 1)];
  const cur = LAYOUTS[n];
  const p = n ? EASE.out(seg(T, TYPED[n - 1], TYPED[n - 1] + 0.4)) : 1;
  const hot = T >= 22.6 && T < 24.5 ? cur[0] : -1;
  for (let i = 0; i < SONGS.length; i++) {
    const a = prev.indexOf(i);
    const b = cur.indexOf(i);
    let y = 0;
    let o = 1;
    if (a >= 0 && b >= 0) y = lerp(a, b, p) * 56;
    else if (a >= 0) {
      y = a * 56;
      o = 1 - p;
    } else if (b >= 0) {
      y = b * 56;
      o = p;
    } else o = 0;
    const el = E[`row${i}`];
    el.style.transform = `translateY(${y.toFixed(1)}px) scale(${lerp(0.97, 1, o).toFixed(3)})`;
    show(el, o);
    el.classList.toggle("hot", i === hot);
  }
  const m = win(T, 22.65, 24.45, 0.15, 0.15);
  show(E.mSong, m);
  if (m > 0) {
    style(E.mSong, { left: "460px", top: `${P.rowsTop + 38}px`, transform: `scale(${lerp(0.94, 1, m)})` });
    E.ms4.classList.toggle("hot", T >= 23.55);
  }
}

function renderAlbums(T) {
  if (T < 29.5 || T > 38.5) return;
  const pk = win(T, 31.7, 34.6, 0.3, 0.3);
  show(E.peek, pk);
  const row = T < 32.6 ? -1 : T < 33.2 ? 0 : T < 33.8 ? 1 : 2;
  for (let i = 0; i < 7; i++) E[`pk${i}`].classList.toggle("hot", i === row);
  const dropped = T >= 36.8;
  const reflow = EASE.io(seg(T, 36.9, 37.4));
  const cards = { a1: 1, a3: 3, a4: 4, a5: 5 };
  for (const k in cards) {
    const n = cards[k];
    const from = slot(n);
    const to = slot(k === "a1" ? 1 : n - 1);
    const [x, y] = k === "a1" ? from : [lerp(from[0], to[0], reflow), lerp(from[1], to[1], reflow)];
    E[k].style.transform = `translate(${x}px, ${y}px)`;
  }
  E.fold.classList.toggle("glowing", T >= 35.9 && T < 37.0);
  E.foldN.textContent = dropped ? "5 albums" : "4 albums";
  const into = seg(T, 36.6, 36.95);
  const [hx, hy] = slot(2);
  let x = hx;
  let y = hy;
  let sc = 1;
  let rot = 0;
  let o = 1;
  if (T >= 35.2) {
    const cp = cursorAt(T);
    const lift = EASE.out(seg(T, 35.2, 35.5));
    x = lerp(hx, cp[0] - P.gridLeft - 101, lift);
    y = lerp(hy, cp[1] - P.gridTop - 150, lift);
    sc = lerp(1, 0.66, lift);
    rot = lift * 5;
  }
  if (T >= 36.6) {
    sc = lerp(0.66, 0.15, EASE.io(into));
    o = 1 - into;
  }
  E.a2.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
  E.a2.style.zIndex = T >= 35.2 ? "5" : "";
  show(E.a2, T > 36.95 ? 0 : o);
}

function renderLucid(T) {
  const o = win(T, LUCID_IN, LUCID_OUT, 0.5, 0.4);
  show(E.lucid, o);
  const m1 = win(T, 48.4, 49.9, 0.15, 0.15);
  const m2 = win(T, 74.25, 75.0, 0.15, 0.1);
  const m = Math.max(m1, m2);
  show(E.mLyr, m);
  if (m > 0) {
    style(E.mLyr, { left: m1 > 0 ? "904px" : "644px", top: m1 > 0 ? "336px" : "376px", transform: `scale(${lerp(0.94, 1, m)})` });
    E.ml2.classList.toggle("hot", m1 > 0 && T > 49.0);
    E.ml0.classList.toggle("hot", m2 > 0 && T > 74.55);
  }
  if (o <= 0) return;
  // Opens from the player bar's cover.
  const grow = EASE.out(seg(T, LUCID_IN, LUCID_IN + 0.6));
  E.lucid.style.transform = `scale(${lerp(0.9, 1, grow)})`;
  E.lucid.style.borderRadius = grow < 1 ? `${(1 - grow) * 30}px` : "0";
  const L = lyricAt(T);
  let si = 0;
  STYLES.forEach((st, i) => {
    const first = i === 0;
    const last = i === STYLES.length - 1;
    const so = first ? 1 - EASE.out(seg(T, st[3] - 0.25, st[3] + 0.25)) : last ? EASE.out(seg(T, st[2] - 0.25, st[2] + 0.25)) : win(T, st[2] - 0.25, st[3] + 0.25, 0.5, 0.5);
    show(E[`ls${i}`], so);
    if (T >= st[2]) si = i;
  });
  if (E.lchip.dataset.s !== String(si)) {
    E.lchip.dataset.s = String(si);
    E.lchipIco.innerHTML = icon(STYLES[si][1], 17);
    E.lchipName.innerHTML = `${STYLES[si][0]} <small>${STYLES[si][4]}/7</small>`;
  }
  E.lchip.style.transform = `scale(${1 + Math.sin(seg(T, STYLES[si][2], STYLES[si][2] + 0.4) * Math.PI) * 0.08})`;
  // The top buttons hide while nothing is moving, as in the app.
  const idle = !(T < LUCID_IN + 1.6 || (T > 47.6 && T < 50) || T > 73.6);
  show(E.ltop, idle ? 0.25 : 1);
  show(E.lchip, idle && !(T > 50.8 && T < 67.5) ? 0.35 : 1);
  E.lLyr.classList.toggle("on", T >= LUCID_IN + 0.9);
  const beat = Math.exp(-((T * 2.05) % 1) * 5);

  // 3D cover, with the lyrics (switched on a moment after it opens).
  if (T < 51.5) {
    const ry = Math.sin(T * 0.9) * 10;
    const rx = Math.cos(T * 0.7) * 5;
    E.ls0.querySelector(".cover3d").style.transform = `perspective(900px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${1 + beat * 0.03})`;
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * 360;
      const h = 14 + 70 * (0.5 + 0.5 * Math.sin(i * 0.37 + T * 5)) * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.11 - T * 1.7))) * (0.75 + beat * 0.5);
      E[`rb${i}`].style.height = `${h.toFixed(1)}px`;
      E[`rb${i}`].style.transform = `rotate(${a}deg) translateY(-188px)`;
    }
    const lyrOn = EASE.out(seg(T, LUCID_IN + 0.9, LUCID_IN + 1.5));
    E.lyLines.style.opacity = String(lyrOn);
    E.lyLines.style.maxHeight = `${lerp(0, 230, lyrOn)}px`;
    const pos = 12 + (T - 11.5);
    E.lyPos.textContent = mmss(pos % 212);
    E.lyFill.style.width = `${(((pos % 212) / 212) * 100).toFixed(2)}%`;
    const cur = Math.max(0, L.i);
    const scroll = cur + (L.i >= 0 ? EASE.out(seg(L.local, 0, 0.45)) : 0) - 3;
    for (let k = 0; k < 24; k++) {
      const el = E[`ly${k}`];
      el.style.transform = `translateY(${((k - scroll) * 38).toFixed(1)}px)`;
      const on = k === L.i;
      el.classList.toggle("on", on);
      if (on) el.style.setProperty("--p", `${(clamp(L.local / (LDUR * 0.82)) * 100).toFixed(1)}%`);
      el.style.opacity = k < L.i - 3 || k > L.i + 2 ? "0" : k < L.i ? String(0.55 - (L.i - k) * 0.12) : k > L.i ? "0.5" : "1";
    }
  }
  // Poster
  if (T > 50.5 && T < 56.5) {
    E.gA.style.transform = `translateX(${(-T * 22) % 400}px)`;
    E.gB.style.transform = `translateX(${-400 + ((T * 18) % 400)}px)`;
    if (lastLine.poster !== L.i) {
      lastLine.poster = L.i;
      E.pPrev.textContent = LINES[(((L.li - 1) % 8) + 8) % 8];
      E.pNext.textContent = LINES[(L.li + 1) % 8];
      E.pLine.innerHTML = L.ws.map((w) => `<span class="w">${w}</span>`).join(" ");
    }
    E.pLine.querySelectorAll(".w").forEach((w, j) => w.classList.toggle("on", j < L.words));
  }
  // Cut-out
  if (T > 55.5 && T < 62) {
    if (lastLine.scraps !== L.i) {
      lastLine.scraps = L.i;
      const looks = ["", "ink", "acc", "goth", "", "cap", "ink", ""];
      E.scraps.innerHTML = L.ws.map((w, j) => `<span class="tf-scrap ${looks[(L.li * 3 + j) % looks.length]}">${w}</span>`).join("");
    }
    E.scraps.querySelectorAll(".tf-scrap").forEach((el, j) => {
      const st = wordStart(j, L.ws.length);
      if (L.local < st) {
        el.style.opacity = "0";
        return;
      }
      const k = seg(L.local, st, st + 0.32);
      const hash = ((L.li * 7 + j * 13) % 9) - 4;
      const u = EASE.out(clamp(k / 0.6));
      const sc = k < 0.6 ? lerp(1.9, 0.94, u) : lerp(0.94, 1, (k - 0.6) / 0.4);
      el.style.opacity = String(clamp(k / 0.25));
      el.style.transform = `rotate(${(hash + 14 * (1 - u)).toFixed(1)}deg) translateY(${(-30 * (1 - u)).toFixed(1)}px) scale(${sc.toFixed(3)})`;
    });
  }
  // Texts
  if (T > 61 && T < 67.5) {
    if (lastLine.msgs !== L.i) {
      lastLine.msgs = L.i;
      const prev = [3, 2, 1].map((d) => LINES[(((L.li - d) % 8) + 8) % 8]);
      E.msgs.innerHTML = prev.map((t) => `<span class="tf-bub">${t}</span>`).join("") + `<span class="tf-bub typing"><i></i><i></i><i></i></span><span class="tf-bub cur">${LINES[L.li]}</span>`;
    }
    const typing = E.msgs.querySelector(".typing");
    const curB = E.msgs.querySelector(".cur");
    const arrive = seg(L.local, 0.35, 0.7);
    typing.style.display = L.local < 0.35 ? "" : "none";
    typing.querySelectorAll("i").forEach((d, j) => (d.style.transform = `translateY(${(Math.sin(T * 10 - j) * 3).toFixed(1)}px)`));
    curB.style.display = L.local >= 0.35 ? "" : "none";
    curB.style.transform = `scale(${lerp(0.6, 1, EASE.back(arrive)).toFixed(3)})`;
    curB.style.opacity = String(clamp(arrive * 2));
  }
  // Glass
  if (T > 66.5) {
    if (!E.trees.dataset.built) {
      E.trees.dataset.built = "1";
      const fills = ["rgb(52 30 84 / 0.75)", "#1a0f2c", "#06040c"];
      E.trees.innerHTML = [0, 1, 2].map((layer) => `<g fill="${fills[layer]}">${TREES.map((tr, i) => (tr.layer === layer ? `<path data-tree="${i}" d="${tr.d}"/>` : "")).join("")}</g>`).join("");
      E.treeEls = [...E.trees.querySelectorAll("[data-tree]")];
    }
    for (const el of E.treeEls) {
      const tr = TREES[Number(el.dataset.tree)];
      const amp = [0.8, 1.6, 2.6][tr.layer];
      const lag = (tr.x / W) * 0.3;
      const g = Math.exp(-(((T - lag) * 2.05) % 1) * 3);
      el.setAttribute("transform", `rotate(${(Math.sin(T * 0.9 + tr.phase) * amp * 0.7 + g * amp * 1.1).toFixed(2)} ${tr.x.toFixed(1)} ${tr.base.toFixed(1)})`);
    }
    E.lamp.style.opacity = String(0.55 + Math.exp(-((T * 2.05) % 1) * 3) * 0.3);
    if (lastLine.cast !== L.i) {
      lastLine.cast = L.i;
      E.cast.innerHTML = L.ws.map((w) => `<span class="w" style="${isAdlib(w) ? "font-size:0.55em" : ""}">${w}</span>`).join(" ");
    }
    E.cast.querySelectorAll(".w").forEach((el, j) => {
      const st = wordStart(j, L.ws.length);
      const on = EASE.out(seg(L.local, st, st + 0.35));
      el.style.opacity = String(0.14 + 0.86 * on);
      el.style.filter = on < 1 ? `blur(${((1 - on) * 7).toFixed(1)}px)` : "none";
    });
  }
}

function renderCards(T) {
  const d = win(T, 75.3, 84.1, 0.4, 0.35);
  show(E.dlg, d);
  show(E.dim, Math.max(d, win(T, 101.3, 104.0, 0.3, 0.35)));
  if (d <= 0) return;
  E.dlg.style.transform = `translateY(${((1 - EASE.out(seg(T, 75.3, 75.8))) * 14).toFixed(1)}px)`;
  const look = T < 77.4 ? 0 : T < 78.8 ? 4 : 7;
  for (let i = 0; i < 8; i++) E[`look${i}`].classList.toggle("on", i === look);
  for (let i = 0; i < 3; i++) show(E[`cv${i}`], win(T, [75.3, 77.4, 78.8][i], [77.4, 78.8, 999][i] + 0.2, 0.3, 0.2));
  const shared = T >= 80.7;
  const saved = T >= 82.6;
  E.dnote.classList.toggle("done", shared);
  E.dnote.innerHTML = saved ? `${icon("check", 15)} Saved` : shared ? `${icon("check", 15)} Copied and saved. Paste it into Instagram.` : "1080 × 1350, for posts";
  E.recNew.style.transform = `scale(${EASE.back(seg(T, 80.9, 81.3)).toFixed(3)})`;
  E.recNew.style.boxShadow = T > 80.9 && T < 82.4 ? "0 0 0 2px #ff2e88" : "";
  E.sh_ig.style.transform = `scale(${1 + Math.sin(seg(T, 80.5, 80.8) * Math.PI) * 0.18})`;
}

function renderParty(T) {
  if (T < 84.8 || T > 98.4) {
    for (let i = 0; i < 18; i++) show(E[`rx${i}`], 0);
    return;
  }
  for (let i = 0; i < 6; i++) {
    const p = EASE.back(seg(T, 85.6 + i * 0.12, 85.95 + i * 0.12));
    E[`cd${i}`].style.transform = `translateY(${((1 - p) * 12).toFixed(1)}px)`;
    E[`cd${i}`].style.opacity = String(clamp(p));
  }
  E.disc.style.transform = `rotate(${((T * 90) % 360).toFixed(1)}deg)`;
  const joins = [85.3, 87.0, 87.8, 88.6];
  let count = 0;
  joins.forEach((jt, i) => {
    const p = EASE.back(seg(T, jt, jt + 0.45));
    if (T >= jt) count++;
    style(E[`per${i}`], { opacity: String(clamp(p)), transform: `scale(${lerp(0.7, 1, clamp(p, 0, 1.1)).toFixed(3)})` });
  });
  E.pCount.textContent = `${count}/4`;
  [89.4, 90.4, 91.4, 93.0].forEach((mt, i) => {
    const p = EASE.back(seg(T, mt, mt + 0.35));
    style(E[`msg${i}`], { opacity: String(clamp(p)), transform: `translateY(${((1 - clamp(p)) * 14).toFixed(1)}px)` });
  });
  // Pressing reactions: they fly up across everyone's screen.
  [0, 0, 0, 0, 3].forEach((d, i) => {
    const t = [92.6, 92.9, 93.2, 93.5, 95.0][i];
    const p = seg(T, t, t + 0.25);
    if (p > 0 && p < 1) E[`deck${d}`].style.transform = `scale(${1 - Math.sin(p * Math.PI) * 0.15})`;
  });
  for (let i = 0; i < 4; i++) if (!(T > 92.5 && T < 95.4)) E[`deck${i}`].style.transform = "";
  E.deck0.classList.toggle("hot", T > 92.5 && T < 94.2);
  for (let i = 0; i < 18; i++) {
    const st = 92.0 + i * 0.17;
    const p = seg(T, st, st + 2.3);
    const el = E[`rx${i}`];
    if (p <= 0 || p >= 1) {
      show(el, 0);
      continue;
    }
    const x = 420 + ((i * 53) % 260) + Math.sin(p * 6 + i) * 30;
    const y = 640 - p * 560;
    show(el, Math.min(1, p * 5, (1 - p) * 3));
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.6 + Math.sin(p * Math.PI) * 0.7).toFixed(3)})`;
  }
}

function renderRecap(T) {
  if (T < 97.5) {
    E.homeScroll.style.transform = "";
    show(E.rcard, 0);
    show(E.rPost, 0);
    show(E.posted, 0);
    return;
  }
  const down = EASE.io(seg(T, 98.3, 99.3)) - EASE.io(seg(T, 103.7, 104.4));
  E.homeScroll.style.transform = `translateY(${(-330 * down).toFixed(1)}px)`;
  for (let i = 0; i < 24; i++) E[`hr${i}`].style.transform = `scaleY(${clamp(EASE.back(seg(T, 99.0 + i * 0.04, 99.5 + i * 0.04)), 0, 1.2).toFixed(3)})`;
  const mins = Math.round(272 * EASE.out(seg(T, 99.0, 100.4)));
  E.bigTime.textContent = `${Math.floor(mins / 60)} hr ${mins % 60} min`;
  const card = win(T, 101.3, 104.3, 0.4, 0.5);
  show(E.rcard, card);
  show(E.rPost, win(T, 101.6, 103.4, 0.3, 0.2));
  if (card > 0) {
    const fly = EASE.io(seg(T, 103.6, 104.3));
    const tx = lerp(0, P.myRing[0] - 640, fly);
    const ty = lerp(0, P.myRing[1] - 392, fly);
    E.rcard.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${lerp(lerp(0.9, 1, EASE.back(seg(T, 101.3, 101.8))), 0.06, fly).toFixed(3)})`;
    E.rNum.textContent = String(Math.round(272 * EASE.out(seg(T, 101.4, 102.4))));
  }
  show(E.posted, win(T, 103.2, 105.4, 0.25, 0.4));
  E.myRing.classList.toggle("seen", T < 104.3);
  E.myRing.style.transform = `scale(${1 + Math.sin(seg(T, 104.3, 104.8) * Math.PI) * 0.15})`;
}

function cursorAt(T) {
  return keys(T, CUR.path, EASE.io);
}
function renderCursor(T) {
  const o = CUR.shown.reduce((m, [a, b]) => Math.max(m, win(T, a, b, 0.25, 0.25)), 0);
  show(E.cursor, o);
  const [x, y] = cursorAt(T);
  E.cursor.style.transform = `translate(${(x - 5).toFixed(1)}px, ${(y - 3).toFixed(1)}px)`;
  let ck = 0;
  for (const c of CUR.clicks) {
    const p = seg(T, c, c + 0.45);
    if (p > 0 && p < 1) ck = p;
  }
  show(E.click, ck > 0 && o > 0 ? 1 - ck : 0);
  E.click.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${lerp(0.3, 1.4, EASE.out(ck)).toFixed(3)})`;
}

function renderControls(T) {
  E.time.textContent = `${mmss(T)} / ${mmss(END)}`;
  let ci = 0;
  CHAPTERS.forEach((c, i) => {
    const next = CHAPTERS[i + 1]?.t ?? END;
    E[`laneF${i}`].style.width = `${(seg(T, c.t, next) * 100).toFixed(2)}%`;
    if (T >= c.t) ci = i;
  });
  E.knob.style.left = `${((T / END) * 100).toFixed(3)}%`;
  CHAPTERS.forEach((_, i) => E[`chap${i}`].classList.toggle("on", i === ci));
  E.scrub.setAttribute("aria-valuenow", String(Math.round(T)));
  E.scrub.setAttribute("aria-valuetext", `${mmss(T)}, ${CHAPTERS[ci].name}`);
}

// ── Putting it on the page ──
const SOUND_KEY = "tune.filmSound";
function mount(root) {
  root.innerHTML = buildHtml();
  E = {};
  root.querySelectorAll("[data-k]").forEach((el) => (E[el.dataset.k] = el));

  const fit = () => {
    E.stage.style.transform = `scale(${E.tf.clientWidth / W})`;
  };
  new ResizeObserver(fit).observe(E.tf);
  fit();

  const measure = () => {
    E.cam.style.transform = "none";
    const k = E.tf.clientWidth / W;
    const base = E.app.getBoundingClientRect();
    const centre = (el) => {
      const r = el.getBoundingClientRect();
      return [(r.left - base.left + r.width / 2) / k, (r.top - base.top + r.height / 2) / k];
    };
    const hidden = [...root.querySelectorAll(".tf-app [data-k]")].filter((el) => el.style.visibility === "hidden");
    hidden.forEach((el) => (el.style.visibility = "visible"));
    for (const key of ["mixPlay", "navHome", "navSongs", "navAlbums", "navParty", "filter", "artistPlay", "pbCover", "look4", "look7", "sh_ig", "dSave", "shareRecap", "rPost", "myRing"]) P[key] = centre(E[key]);
    P.npClose = centre(E.np.querySelector(".x"));
    // The party lays out with the panel shut: measure the reaction buttons that way.
    E.main.style.width = "1032px";
    P.deck0 = centre(E.deck0);
    P.deck3 = centre(E.deck3);
    E.main.style.width = "";
    const g = E.grid.getBoundingClientRect();
    P.gridLeft = (g.left - base.left) / k;
    P.gridTop = (g.top - base.top) / k;
    P.a1 = [P.gridLeft + slot(1)[0] + 101, P.gridTop + slot(1)[1] + 120];
    P.a2 = [P.gridLeft + slot(2)[0] + 101, P.gridTop + slot(2)[1] + 120];
    P.fold = [P.gridLeft + 101, P.gridTop + 120];
    P.rowsTop = (E.rows.getBoundingClientRect().top - base.top) / k;
    hidden.forEach((el) => (el.style.visibility = ""));
    CUR = cursorKeys();
  };

  let T = 0;
  let playing = false;
  let userPaused = false;
  let last = 0;
  let raf = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sound: off until someone asks for it (browsers only allow it after a click), then
  // remembered for next time.
  let wantSound = false;
  try {
    wantSound = localStorage.getItem(SOUND_KEY) === "1";
  } catch {
    /* not remembered */
  }
  const SPEAKER_ON = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5c1 .7 1.5 1.6 1.5 2.5s-.5 1.8-1.5 2.5M18.5 7c1.8 1.4 2.7 3.1 2.7 5s-.9 3.6-2.7 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
  const SPEAKER_OFF = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
  const setSoundIcon = () => {
    E.sndIco.innerHTML = sound.on ? SPEAKER_ON : SPEAKER_OFF;
    E.snd.setAttribute("aria-label", sound.on ? "Sound off" : "Sound on");
    show(E.soundChip, sound.on || T >= 107.6 ? 0 : 1);
  };
  /** The voiceover from where the film is (mid-sentence after a seek). */
  const syncVo = () => {
    sound.stopVo();
    if (!sound.on || !playing) return;
    for (const c of CHAPTERS) {
      const [name, at, len] = c.vo;
      if (T >= at && T < at + len) sound.playVo(name, T - at);
    }
  };
  const soundOn = async () => {
    if (!(await sound.enable())) return;
    try {
      localStorage.setItem(SOUND_KEY, "1");
    } catch {
      /* not remembered */
    }
    setSoundIcon();
    // The clips load in the background; pick up the current line once they're in.
    setTimeout(syncVo, 700);
    syncVo();
  };
  const soundOff = () => {
    sound.disable();
    try {
      localStorage.setItem(SOUND_KEY, "0");
    } catch {
      /* not remembered */
    }
    setSoundIcon();
  };

  const setIcon = () => {
    E.ppIco.innerHTML = playing ? '<path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z"/>' : '<path d="M7 4.5v15l12-7.5z"/>';
    E.pp.setAttribute("aria-label", playing ? "Pause" : "Play");
    show(E.big, playing || T >= 107.6 ? 0 : 1);
    setSoundIcon();
  };
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const prev = T;
    T += dt;
    if (T >= END) {
      T = END;
      pause();
    }
    if (sound.on) {
      for (const [t, name, v] of SFX) if (t > prev && t <= T) sound.play(name, v);
      for (const c of CHAPTERS) if (c.vo[1] > prev && c.vo[1] <= T) sound.playVo(c.vo[0], T - c.vo[1]);
    }
    render(T);
  };
  // The first time it comes on screen, show every scene for one frame behind a cover that looks like
  // the opening frame. Chrome then draws each scene before it's needed, rather than stalling when it first appears.
  let warmed = false;
  let warming = false;
  let inView = false;
  let ready = false; // measured, once the fonts have loaded
  const WARM_AT = [7, 20, 33, 44, 55, 62, 70, 78, 82, 88, 95, 100, 103, 108];
  const warm = () => {
    if (!ready) return; // start() warms up once it has measured
    warmed = warming = true;
    const cover = document.createElement("div");
    cover.className = "tf-warm";
    E.tf.appendChild(cover);
    let i = 0;
    const step = () => {
      if (i < WARM_AT.length) {
        try {
          seek(WARM_AT[i++]);
        } catch {
          i = WARM_AT.length; // never leave the cover up
        }
        requestAnimationFrame(step);
        return;
      }
      seek(0);
      requestAnimationFrame(() => {
        cover.remove();
        warming = false;
        if (inView && !userPaused) play();
      });
    };
    requestAnimationFrame(step);
  };
  const play = () => {
    if (playing) return;
    if (warming) return;
    if (T >= END) T = 0;
    playing = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
    setIcon();
    syncVo();
  };
  const pause = () => {
    playing = false;
    cancelAnimationFrame(raf);
    sound.stopVo();
    setIcon();
  };
  const seek = (t) => {
    T = clamp(t, 0, END);
    lastLine = { scraps: -1, msgs: -1, cast: -1, poster: -1 };
    render(T);
    setIcon();
    syncVo();
  };
  const toggle = () => {
    if (playing) {
      userPaused = true;
      pause();
    } else {
      userPaused = false;
      if (wantSound && !sound.on) void soundOn();
      play();
    }
  };

  E.tf.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop]")) return;
    toggle();
  });
  E.soundChip.addEventListener("click", () => {
    void soundOn();
    if (!playing) {
      userPaused = false;
      play();
    }
  });
  E.snd.addEventListener("click", () => (sound.on ? soundOff() : void soundOn()));
  E.replay.addEventListener("click", () => {
    seek(0);
    userPaused = false;
    play();
  });
  E.tf.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    } else if (e.key === "ArrowRight") seek(T + 5);
    else if (e.key === "ArrowLeft") seek(T - 5);
    else if (e.key.toLowerCase() === "m") sound.on ? soundOff() : void soundOn();
  });
  E.pp.addEventListener("click", toggle);
  E.fs.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.requestFullscreen?.().catch(() => {});
  });
  root.querySelectorAll("[data-t]").forEach((b) =>
    b.addEventListener("click", () => {
      seek(Number(b.dataset.t));
      userPaused = false;
      play();
    }),
  );
  const fromX = (x) => {
    const r = E.scrub.getBoundingClientRect();
    return clamp((x - r.left) / r.width) * END;
  };
  let wasPlaying = false;
  E.scrub.addEventListener("pointerdown", (e) => {
    wasPlaying = playing;
    pause();
    E.scrub.setPointerCapture(e.pointerId);
    seek(fromX(e.clientX));
  });
  E.scrub.addEventListener("pointermove", (e) => {
    if (E.scrub.hasPointerCapture(e.pointerId)) seek(fromX(e.clientX));
  });
  E.scrub.addEventListener("pointerup", (e) => {
    E.scrub.releasePointerCapture(e.pointerId);
    if (wasPlaying) play();
  });
  E.scrub.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") seek(T + 5);
    else if (e.key === "ArrowLeft") seek(T - 5);
    else if (e.key === "Home") seek(0);
    else if (e.key === "End") seek(END);
  });

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.45;
      if (inView) {
        if (!userPaused && !reduce) {
          if (warmed) play();
          else warm();
        }
      } else pause();
    },
    { threshold: [0, 0.45] },
  );
  io.observe(E.tf);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  // A first click anywhere on the page counts as permission for sound, if it was on last time.
  document.addEventListener(
    "pointerdown",
    () => {
      if (wantSound && !sound.on) void soundOn();
    },
    { once: true },
  );

  // For checking a frame by hand: element.filmSeek(seconds).
  root.filmSound = () => ({ on: sound.on, state: sound.ctx?.state, clips: Object.keys(sound.vo).length, speaking: !!sound.voPlaying });
  root.filmSeek = (t) => {
    userPaused = true;
    pause();
    seek(t);
  };

  const start = () => {
    measure();
    seek(reduce ? 14.8 : 0);
    ready = true;
    if (inView && !userPaused && !reduce && !warmed) warm();
  };
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else start();
}

const root = document.querySelector("[data-film]");
if (root) mount(root);
