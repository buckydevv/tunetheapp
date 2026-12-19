// The tour on the home page: one Tune! window, rebuilt in HTML, that turns into each feature
// as you scroll. Scrolling picks the scene and the step; the buttons beside it (and the app's
// own controls) change the options. Nothing here talks to a server, and it makes no sound.

const ICONS = {"bell":"<path d=\"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.8H5z\"/><path d=\"M10 20.5a2.2 2.2 0 0 0 4 0\"/>","home":"<path d=\"M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m16 16 4.5 4.5\"/>","songs":"<path d=\"M9 18V6l10-2v12\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"16.5\" cy=\"16\" r=\"2.5\"/>","albums":"<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\".6\" fill=\"currentColor\"/>","sidebar":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M9.5 4.5v15\"/>","panel":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M14.5 4.5v15\"/>","back":"<path d=\"m14.5 6-6 6 6 6\"/>","close":"<path d=\"m6.5 6.5 11 11m0-11-11 11\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","folder":"<path d=\"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/>","settings":"<path d=\"M10.3 3.6a1 1 0 0 1 1-.85h1.4a1 1 0 0 1 1 .85l.27 1.73a6.9 6.9 0 0 1 1.62.94l1.64-.63a1 1 0 0 1 1.22.44l.7 1.21a1 1 0 0 1-.22 1.29l-1.36 1.1a7 7 0 0 1 0 1.88l1.36 1.1a1 1 0 0 1 .22 1.29l-.7 1.21a1 1 0 0 1-1.22.44l-1.64-.63a6.9 6.9 0 0 1-1.62.94l-.27 1.73a1 1 0 0 1-1 .85h-1.4a1 1 0 0 1-1-.85l-.27-1.73a6.9 6.9 0 0 1-1.62-.94l-1.64.63a1 1 0 0 1-1.22-.44l-.7-1.21a1 1 0 0 1 .22-1.29l1.36-1.1a7 7 0 0 1 0-1.88l-1.36-1.1a1 1 0 0 1-.22-1.29l.7-1.21a1 1 0 0 1 1.22-.44l1.64.63a6.9 6.9 0 0 1 1.62-.94z\"/><circle cx=\"12\" cy=\"12\" r=\"2.75\"/>","quote":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M8.5 10.5c0-1.2.8-2 2-2M8.5 10.5v3h2.5v-3H8.5M13.5 10.5c0-1.2.8-2 2-2M13.5 10.5v3H16v-3h-2.5\"/>","download":"<path d=\"M12 4v11m-4.5-4.5L12 15l4.5-4.5\"/><path d=\"M5 19.5h14\"/>","emoji":"<circle cx=\"12\" cy=\"12\" r=\"8.25\"/><path d=\"M8.75 14a4 4 0 0 0 6.5 0\"/><path d=\"M9.25 9.75h.01M14.75 9.75h.01\" stroke-width=\"2.4\"/>","words":"<path d=\"M3.5 9.5h5\" stroke-width=\"2.6\"/><path d=\"M11.5 9.5h4M18.5 9.5h2M3.5 14.5h7M13.5 14.5h7\"/>","mini":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><rect x=\"11.5\" y=\"12\" width=\"6.5\" height=\"5\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>","tools":"<path d=\"M14.7 6.3a4 4 0 0 0 5 5L20 11.6a5.5 5.5 0 0 1-6.8 1.2l-6.4 6.4a2 2 0 1 1-2.8-2.8l6.4-6.4a5.5 5.5 0 0 1 1.2-6.8l.3-.3a4 4 0 0 0 2.8 3.4z\"/>","folderAdd":"<path d=\"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/><path d=\"M12 10.75v5.5M9.25 13.5h5.5\"/>","volume":"<path d=\"M4 9.5v5h3.5L12 18V6L7.5 9.5z\"/><path d=\"M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11\"/>","play":"<path d=\"M8 5.6v12.8a1 1 0 0 0 1.5.86l10.4-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z\" fill=\"currentColor\" stroke=\"none\"/>","pause":"<rect x=\"6.5\" y=\"5\" width=\"4\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"13.5\" y=\"5\" width=\"4\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>","disc":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M12 3.5a8.5 8.5 0 0 1 8.5 8.5\" opacity=\".5\"/>","shuffle":"<path d=\"M3.5 7h3.2c1.6 0 3 .8 3.9 2.1l2.8 5.8c.9 1.3 2.3 2.1 3.9 2.1h3.2\"/><path d=\"M3.5 17h3.2c1.6 0 3-.8 3.9-2.1M13.4 9.1c.9-1.3 2.3-2.1 3.9-2.1h3.2\"/><path d=\"m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5-2.5 2.5\"/>","prev":"<path d=\"M18 5.6v12.8a.9.9 0 0 1-1.4.74L7.5 12.74a.9.9 0 0 1 0-1.48l9.1-6.4A.9.9 0 0 1 18 5.6z\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"5\" y=\"5\" width=\"2.4\" height=\"14\" rx=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>","next":"<path d=\"M6 5.6v12.8a.9.9 0 0 0 1.4.74l9.1-6.4a.9.9 0 0 0 0-1.48l-9.1-6.4A.9.9 0 0 0 6 5.6z\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"16.6\" y=\"5\" width=\"2.4\" height=\"14\" rx=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>","repeat":"<path d=\"M17 3.5 19.5 6 17 8.5\"/><path d=\"M4.5 11.5V10a4 4 0 0 1 4-4h11\"/><path d=\"M7 20.5 4.5 18 7 15.5\"/><path d=\"M19.5 12.5V14a4 4 0 0 1-4 4h-11\"/>","queue":"<path d=\"M4 6.5h11M4 11.5h11M4 16.5h7\"/><path d=\"M15.5 14v5.5l4.5-2.75z\" fill=\"currentColor\"/>","playlist":"<path d=\"M4 6.5h12M4 11.5h12M4 16.5h7\"/><circle cx=\"16.5\" cy=\"17\" r=\"2.5\"/><path d=\"M19 17V9.5l2-.6\"/>","more":"<circle cx=\"5.5\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/>","flame":"<path d=\"M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-2.6 1.4-4.6 3.1-6.2.3 1.6 1.1 2.7 2.2 3.3-.2-3.4 1.2-6.1 3.7-8.4.4 2.9 1.7 4.6 3.1 6.2 1.3 1.5 1.9 3.1 1.9 5.1 0 3.6-2.6 6.2-6.5 6.2z\"/>","sparkle":"<path d=\"M12 3.5c.6 3.9 2.1 5.4 6 6-3.9.6-5.4 2.1-6 6-.6-3.9-2.1-5.4-6-6 3.9-.6 5.4-2.1 6-6z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M18.5 15.5c.25 1.6.9 2.25 2.5 2.5-1.6.25-2.25.9-2.5 2.5-.25-1.6-.9-2.25-2.5-2.5 1.6-.25 2.25-.9 2.5-2.5z\" fill=\"currentColor\" stroke=\"none\"/>","lyrics":"<path d=\"M5.5 5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 3.5V17h-1a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z\"/><path d=\"M8 9.5h8M8 12.5h5\"/>","check":"<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>","chat":"<path d=\"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z\"/>","send":"<path d=\"M5 12h12.5\"/><path d=\"m12.5 6 6 6-6 6\"/>","chevron":"<path d=\"m9.5 6 6 6-6 6\"/>","expand":"<path d=\"M14.5 4.5h5v5M9.5 19.5h-5v-5M19.5 4.5l-6 6M4.5 19.5l6-6\"/>","shrink":"<path d=\"M19.5 9.5h-5v-5M4.5 14.5h5v5M14.5 9.5l5.5-5.5M9.5 14.5 4 20\"/>","fullscreen":"<path d=\"M4.5 9V5.5a1 1 0 0 1 1-1H9M15 4.5h3.5a1 1 0 0 1 1 1V9M19.5 15v3.5a1 1 0 0 1-1 1H15M9 19.5H5.5a1 1 0 0 1-1-1V15\"/>","wave":"<path d=\"M3 12h2l2-5 3 10 3-14 3 12 2-3h3\"/>","mic":"<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5M9 20.5h6\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>","users":"<circle cx=\"9\" cy=\"8.5\" r=\"3.2\"/><path d=\"M3.5 19.5a5.5 5.5 0 0 1 11 0\"/><path d=\"M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.4a5.5 5.5 0 0 1 3 5.1\"/>","image":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><circle cx=\"9\" cy=\"9.5\" r=\"1.7\"/><path d=\"m4 17.5 5-4.5 4 3.5 3-2.5 4.5 3.8\"/>","brush":"<path d=\"M19.5 4.5 11 13\"/><path d=\"M9.5 12.5c-2.2 0-3.5 1.5-3.5 3.4 0 1.5-.7 2.6-2.5 3.1 3.9 1.3 8.2.2 8.4-3.6z\"/>","heart":"<path d=\"M12 19.5s-7.5-4.4-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.6-7.5 10-7.5 10z\"/>","tree":"<path d=\"M12 3.5 6.5 11h3L6 15.5h12L14.5 11h3z\"/><path d=\"M12 15.5V20.5\"/>"};

const W = 1280;
const H = 800;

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
function rng(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const icon = (name, size = 20, extra = "") => `<svg class="tf-ico" viewBox="0 0 24 24" style="--s:${size}px" aria-hidden="true" ${extra}>${ICONS[name] ?? ""}</svg>`;
const solid = (name, size) => icon(name, size, `style="--s:${size}px;fill:currentColor;stroke:none"`);

// ── The library in the tour (the app's test library) ──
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
/** Tune!'s cover for a song with no artwork (every song here), exactly as the app draws it. */
const QMARK = `<svg class="tq" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="url(#tq-bg)"/><circle cx="50" cy="50" r="34" fill="none" stroke="#f2ecff" stroke-opacity=".07" stroke-width="10"/><text x="50" y="51" text-anchor="middle" dominant-baseline="central" font-family="Unbounded, Segoe UI, sans-serif" font-weight="800" font-size="58" fill="url(#tq-ink)">?</text></svg>`;
const QDEFS = `<svg class="tq-defs" width="0" height="0" aria-hidden="true"><defs><linearGradient id="tq-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a0f4f"/><stop offset="1" stop-color="#0e1030"/></linearGradient><linearGradient id="tq-ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2e88"/><stop offset="1" stop-color="#7b2ff7"/></linearGradient></defs></svg>`;
const cover = (i, cls = "", style = "") => `<div class="cv ${cls}" style="${style}">${QMARK}</div>`;

const SONGS = [
  ["Voice Memo 14", "Unknown artist", "", 8, "Today", "2:47", "q"],
  ["Call Me Back", "Jonah Reyes", "Side B", 15, "Today", "3:32", 0],
  ["Left on Read", "Sunday Kids", "Good Company", 22, "Today", "4:26", 1],
  ["Backseat", "Tess Monroe", "Small Hours", 29, "Today", "2:44", 2],
  ["Kitchen Floor", "Mika Lowe", "Tapes Vol. 2", 36, "Today", "4:25", 3],
  ["Half Past Two", "Sunday Kids", "Good Company", 3, "Today", "2:14", 4],
  ["Back Roads", "Jonah Reyes", "Homesick", 17, "Yesterday", "2:02", 6],
  ["Slow Mornings", "Sunday Kids", "Rooftops", 10, "Yesterday", "3:23", 5],
  ["Run It Back", "Tess Monroe", "Small Hours", 12, "Yesterday", "3:05", 7],
  ["Borrowed Time", "Mika Lowe", "Tapes Vol. 2", 9, "Monday", "3:41", 2],
];
const PLAYING = 1; // Call Me Back

const LINES = [
  "Phone face down on the table",
  "Said you're fine, I know you're not (not, not)",
  "We could talk until the morning",
  "Or say nothing, that's enough",
  "(Yeah) Call me back when you get home",
  "Windows down, the radio low",
  "Every song still sounds like you",
  "I don't wanna be alone",
];
const LDUR = 2.1;

/** Home's "New from your artists": title, artist, kind, whether it's still to come, and its colours. */
const NEW_RELEASES = [
  ["Static Hearts", "Tess Monroe", "Album", true, "#ff4fa3", "#8d5cff"],
  ["Night Bus Home", "Sunday Kids", "EP", false, "#22e4ff", "#3a64ff"],
  ["Low Tide Radio", "Mika Lowe", "Single", false, "#ffd23f", "#ff8a3d"],
  ["Second Floor", "Jonah Reyes", "Single", false, "#3dffa8", "#14b87a"],
];
/** The two songs in the story's poll, as indexes into SONGS, and how the vote ends up. */
const POLL = [
  [2, 64],
  [4, 36],
];
/** Guess the Song on a story: the song (an index into SONGS), the line it gives, and what's typed. */
const GUESS = { song: 3, line: "Streetlights counting us to sleep", typed: "backseat" };
/** Moments friends left on Call Me Back: who, their colours, and the second. The one at 1:32 pops up. */
const MOMENTS = [
  ["Jay", "#ffd23f", "#ff8a3d", 41],
  ["Hazey", "#b8ff3c", "#14b87a", 92, "🔥", "this drop"],
  ["Ginge", "#22e4ff", "#7b2ff7", 140],
  ["Seazy", "#7b2ff7", "#ff2e88", 171],
];
const MOMENT_AT = 92;
/** When word j of an n-word line starts, in seconds into the line. */
const wordStart = (j, n) => (j / n) * LDUR * 0.78;
const isAdlib = (w) => w.startsWith("(") || w.endsWith(")");
const lineHtml = (text) => text.replace(/\(([^)]*)\)/g, '<span class="ad">$1</span>');

// ── Building the app ──
function story(name, a, b, opts = {}) {
  return `<div class="tf-story"><span class="tf-ring ${opts.seen ? "seen" : ""}" ${opts.k ? `data-k="${opts.k}"` : ""} style="--r1:${opts.r1 ?? a};--r2:${opts.r2 ?? b}"><span class="tf-face" style="background:linear-gradient(140deg,${a},${b})">${name[0]}</span>${opts.plus ? `<span class="plus">${icon("plus", 11)}</span>` : ""}</span><span class="nm">${name}</span></div>`;
}

function buildApp() {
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
      <div class="tf-pl"><span class="tf-quad tf-q32">${cover(0)}${cover(3)}${cover(2)}${cover(5)}</span><span><b>Driving</b><small>5 songs</small></span></div>
    </div>
    <div class="tf-foot">
      <a><span class="g">${icon("tools", 20)}</span>Tools</a><a><span class="g">${icon("settings", 20)}</span>Settings</a>
      <div class="tf-me"><span class="g"><span class="tf-meav">Y</span></span><span class="tx"><span><b>You</b><span class="tf-streak">${icon("flame", 11)}11</span></span><small>@you</small></span><span class="tf-bell">${icon("bell", 16)}<i>4</i></span></div>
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
    <div class="tf-stories">${story("Your story", "#ff2e88", "#7b2ff7", { plus: true, seen: true, k: "myRing" })}${story("Ginge", "#22e4ff", "#7b2ff7", { r1: "#22e4ff", r2: "#3dffa8" })}${story("Hazey", "#b8ff3c", "#14b87a", { seen: true })}${story("Seazy", "#7b2ff7", "#ff2e88", { r1: "#7b2ff7", r2: "#a46bff" })}</div>
    <div class="tf-mix">
      <div class="tf-quad tf-q114">${cover(0)}${cover(1)}${cover("q")}${cover(5)}</div>
      <div class="tx"><h3>Daily Mix <small>Sunday 7 Dec</small></h3><p>Your favourites, second chances and forgotten gems. Fresh every day.</p></div>
      <span class="tf-bigplay" data-k="mixPlay">${solid("play", 22)}</span>
    </div>
    <div class="tf-otd" data-k="otd">
      <span class="pile"><span class="b b0">${cover(2)}</span><span class="b b1">${cover(4)}</span><span class="f">${cover(0)}</span><span class="stamp"><b>7</b>Dec<i>2024</i></span></span>
      <div class="tx"><span class="eye">${icon("clock", 11)} On this day</span><h3>A year ago today you had <em>Call Me Back</em> on repeat</h3><p>9 plays of it, and 11 other songs. Hear that day again.</p></div>
      <span class="tf-bigplay" data-k="otdPlay">${solid("play", 22)}</span>
    </div>
    <section class="tf-newrel" data-k="newRel"><header><h3>New from your artists</h3><span>From MusicBrainz</span></header>
      <ul>${NEW_RELEASES.map(([t, a, kind, soon, c1, c2]) => `<li><span class="art" style="--a:${c1};--b:${c2}"><span class="none">${t[0]}</span><span class="tag ${soon ? "soon" : ""}">${soon ? "Out Friday" : "New"}</span></span><b>${t}</b><small>${a} · ${kind}</small></li>`).join("")}</ul>
    </section>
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
    <div class="tf-artists"><span class="find">${icon("search", 13)} Find an artist</span><span>Mika Lowe<small>105</small></span><span>Tess Monroe<small>101</small></span><span>Dre Callum<small>101</small></span><span>Sunday Kids<small>93</small></span><span>Jonah Reyes<small>88</small></span></div>
    <div class="tf-thead"><span></span><span class="n">#</span><span>Title</span><span>Album</span><span>Plays</span><span>Last played</span><span></span><span>Time</span><span></span></div>
    <div class="tf-rows" data-k="rows">${rows}</div>
  </section>`;

  // Artist
  const artist = `<section class="tf-page" data-k="pArtist">
    <div class="tf-hero" data-k="artistHero"><div class="tf-roundpic">${cover(0)}${cover(6)}${cover(4)}${cover(1)}</div>
      <div><span class="tf-kind">${icon("mic", 13)} Artist</span><h1>Jonah Reyes</h1><p class="tf-sub">42 songs · 3 albums · 2 hr 31 min · played 418 times</p>
      <div class="tf-acts"><span class="tf-playpill" data-k="artistPlay">${solid("play", 18)} Play</span><span class="tf-roundbtn">${icon("shuffle", 20)}</span><span class="tf-roundbtn">${icon("more", 20)}</span></div></div></div>
    <h2 class="tf-h2">Albums</h2>
    <div class="tf-albumrow">${[[0, "Side B", "Jonah Reyes · 2018"], [6, "Homesick", "Jonah Reyes · 2022"], [4, "Leave the Light On", "Jonah Reyes · 2024"]].map(([c, n, y]) => `<div class="tf-acard">${cover(c)}<b>${n}</b><small>${y}</small></div>`).join("")}</div>
    <div class="tf-listhead"><h2 class="tf-h2">Songs</h2><span class="tf-tabs2"><span class="on">All <i>42</i></span><span>Their songs <i>35</i></span><span>Features <i>7</i></span></span><small>Most played first</small></div>
  </section>`;

  // Albums
  const albumCards = [
    ["a1", 1, "Small Hours", "Tess Monroe", "2020", "11 songs", "34 min"],
    ["a2", 7, "Rooftops", "Rosa Lin", "2022", "9 songs", "31 min"],
    ["a3", 2, "Tapes Vol. 2", "Mika Lowe", "2018", "12 songs", "43 min"],
    ["a4", 4, "Good Company", "Tess Monroe", "2021", "10 songs", "38 min"],
    ["a5", 5, "Borrowed Time", "Dre Callum", "2019", "8 songs", "29 min"],
  ]
    .map(
      ([k, c, n, a, y, s, l]) =>
        `<div class="tf-card" data-k="${k}"><span class="glow">${cover(c)}</span><div class="art">${cover(c)}<span class="yr">${y}</span>${
          k === "a1"
            ? `<div class="tf-peek" data-k="peek"><header>11 SONGS<i>${solid("play", 12)}</i></header>${["Side B", "Good Company", "Small Hours", "Homesick", "Static Signal", "Dreams Static", "Neon Drift"]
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
      <div><span class="tf-kind">Album</span><h1>Small Hours</h1><b class="by">Tess Monroe</b>
      <div class="tf-facts"><i>2020</i><i>11 songs</i><i>34 min</i><i class="hot">${solid("play", 10)} played 230 times</i></div>
      <div class="tf-acts"><span class="tf-playpill" style="background:linear-gradient(135deg,#22e4ff,#7b2ff7);box-shadow:0 14px 30px -12px #22e4ff">${solid("play", 18)} Play album</span><span class="tf-roundbtn">${icon("shuffle", 20)}</span><span class="tf-roundbtn">${icon("more", 20)}</span></div></div>
    </div>
    <div class="tf-alist">${["Backseat", "Run It Back", "Paper Planes", "Small Hours"].map((t, i) => `<div class="r"><span class="n">${i + 1}</span><span class="tt"><b>${t}</b><small>Tess Monroe</small></span><span class="c">${["2:19", "2:46", "4:20", "4:20"][i]}</span></div>`).join("")}</div>
  </section>`;

  // Party (the room, as the host sees it, with the Now Playing panel closed)
  const crew = [
    ["You", "#ff2e88", "#7b2ff7", "Host", true],
    ["Hazey", "#b8ff3c", "#14b87a", "Listening", false],
    ["Jay", "#ffd23f", "#ff8a3d", "Listening", false],
    ["Ginge", "#22e4ff", "#7b2ff7", "Listening", false],
  ];
  const party = `<section class="tf-page wide" data-k="pParty"><div class="tf-room">
    <div class="tf-rmain">
      <section class="tf-stagecard"><span class="bg">${cover(0)}</span>
        <div class="top"><span class="tf-livechip"><i></i>Live</span><b>Your party</b><span class="leave">End party</span></div>
        <div class="body"><div class="sleeve"><span class="disc" data-k="disc"><span></span></span>${cover(0, "art")}</div>
          <div class="nt"><span class="eb">Everyone's hearing</span><span class="ttl">Call Me Back</span><span class="ar">Jonah Reyes</span><div class="nf"><span class="pick">${icon("songs", 14)} Pick a song</span><small>You control playback</small></div></div></div>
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
      <section class="tf-deck"><div class="row">${REACTS.map((e, i) => `<span class="rx" data-k="deck${i}"><span class="em">${e}</span></span>`).join("")}</div><p>Everyone sees it. Keep hitting one for a combo.</p></section>
    </div>
    <aside class="tf-chat"><header><h2>Chat</h2><small>Everyone in the party sees it</small></header><div class="log">
      ${[
        ["Hazey", "#b8ff3c", "#14b87a", "this one 🔥🔥"],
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
    <div class="tf-np-full" data-k="npFull">${cover(0)}<div class="tf-np-title">Call Me Back</div><div class="meta"><b>Jonah Reyes</b><br/>Side B</div><div class="fmt">FLAC · 24-bit · 48 kHz</div><div class="tf-wave">${wave}</div>
      <div class="tf-next"><header>Next up<span>Open queue</span></header><div class="tf-row-mini">${cover(1)}<span><b>Left on Read</b><small>Sunday Kids</small></span></div></div></div>
  </aside>`;

  // Player bar
  const playerbar = `<div class="tf-pb">
    <div class="tf-pb-song"><span class="art" data-k="pbCover"><span class="ph" data-k="pbPh"></span>${cover(0, "", "display:none")}</span><span class="tx"><b data-k="pbTitle">Nothing playing</b><small data-k="pbArtist">Double-click a song to play it</small></span></div>
    <div class="tf-transport"><div class="tf-btns"><span>${icon("shuffle", 18)}</span><span>${solid("prev", 18)}</span><span class="tf-playbtn" data-k="pbPlay"><span data-k="pbIcoPlay">${solid("play", 18)}</span><span data-k="pbIcoPause" style="display:none">${solid("pause", 18)}</span></span><span>${solid("next", 18)}</span><span>${icon("repeat", 18)}</span></div>
      <div class="tf-bar"><span class="t" data-k="pbPos">0:00</span><span class="track"><span class="fill" data-k="pbFill" style="width:0%"></span><span class="tf-moms" data-k="moms">${MOMENTS.map(([n, a, b, at], i) => `<span class="tf-mf" data-k="mf${i}" style="left:${((at / 212) * 100).toFixed(2)}%;--c:${a};--i:${i};background:linear-gradient(140deg,${a},${b})">${n[0]}</span>`).join("")}</span></span><span class="t" data-k="pbLen">-:--</span></div></div>
    <div class="tf-pb-right"><span>${icon("volume", 18)}</span><span class="tf-vol"><i></i></span><span>${icon("queue", 18)}</span><span class="hot" data-k="pbPanel">${icon("panel", 18)}</span><span>${icon("mini", 18)}</span><span data-k="pbLucid">${icon("fullscreen", 18)}</span></div>
  </div>`;

  // Lucid
  const ringBars = Array.from({ length: 96 }, (_, i) => `<i data-k="rb${i}"></i>`).join("");
  const lucid = `<div class="tf-lucid" data-k="lucid">
    <div class="tf-lstyle tf-lc" data-k="ls0"><div class="ring" data-k="ring">${ringBars}</div>${cover(0, "cover3d", "")}
      <div class="info"><h2>Call Me Back</h2><p class="ar">Jonah Reyes</p><p class="al">Side B</p>
        <div class="ly" data-k="lyLines">${Array.from({ length: 24 }, (_, k) => `<p data-k="ly${k}" data-line="${k}">${lineHtml(LINES[k % LINES.length])}</p>`).join("")}</div>
        <small class="src">Lyrics from LRCLIB</small>
        <div class="tf-bar wide"><span class="t" data-k="lyPos">0:12</span><span class="track"><span class="fill" data-k="lyFill"></span></span><span class="t">3:32</span></div>
        <div class="tf-btns lucidbtns"><span>${icon("shuffle", 18)}</span><span>${solid("prev", 18)}</span><span class="tf-playbtn on big">${solid("pause", 20)}</span><span>${solid("next", 18)}</span><span>${icon("repeat", 18)}</span></div>
      </div></div>
    <div class="tf-lstyle tf-lp" data-k="ls1"><div class="giant" data-k="gA">CALL ME BACK · CALL ME BACK · CALL ME BACK · CALL ME BACK</div><div class="giant b" data-k="gB">CALL ME BACK · CALL ME BACK · CALL ME BACK · CALL ME BACK</div>
      <div class="frame">${cover(0)}</div><div class="credits">Jonah Reyes<br/><span>Side B · 2018</span></div>
      <div class="words"><div class="side" data-k="pPrev"></div><div class="line" data-k="pLine"></div><div class="side" data-k="pNext"></div></div></div>
    <div class="tf-lstyle tf-lx" data-k="ls2"><div class="sheet"></div><div class="scraps" data-k="scraps"></div></div>
    <div class="tf-lstyle tf-lt" data-k="ls3"><div class="tx-phone"><div class="tx-head"><span class="tx-face">${QMARK}</span><span class="tx-who"><b>Jonah Reyes</b><small>Call Me Back</small></span></div><div class="tx-thread" data-k="msgs"></div></div></div>
    <div class="tf-lstyle tf-lg" data-k="ls4"><div class="sky"></div><div class="lamp" data-k="lamp"></div><svg class="trees" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" data-k="trees"></svg><div class="pane"><i class="sheen"></i></div><div class="patch"></div><div class="cast" data-k="cast" data-lyric="1"></div></div>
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
  const dialog = `<div class="tf-dialog" data-k="dlg">
    <header><h2>Lyric card</h2><span class="tf-songchip">${cover(0)}<span><b>Call Me Back</b><small>Jonah Reyes</small></span></span><span class="tf-seg dark"><span class="on">${icon("albums", 12)} Picture</span><span>${solid("play", 10)} Video</span></span><span class="tf-roundbtn xs">${icon("close", 13)}</span></header>
    <div class="tf-dbody">
      <div class="tf-dstage">
        <div class="tf-lcard" data-k="lcard">
          <div class="lay" data-k="cv0" style="background:radial-gradient(60% 50% at 10% 5%, rgb(255 46 136 / 0.5), transparent 70%),radial-gradient(60% 50% at 95% 90%, rgb(123 47 247 / 0.55), transparent 70%),#0b0914"><div class="quote">“</div><div class="lyric glowtext">(Yeah) Call me back when you get home</div></div>
          <div class="lay ctx" data-k="cv1"><div class="chathead"><b>Jonah Reyes</b><span class="face">${QMARK}</span><small>Call Me Back</small></div><div class="bubs"><span class="tf-cbub">We could talk until the morning</span><span class="tf-cbub cur">(Yeah) Call me back when you get home</span></div></div>
          <div class="lay cgl" data-k="cv2"><div class="cardlamp"></div><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" class="cardtrees" data-k="ctrees">${treesSvg()}</svg><div class="cardpane"></div><div class="cardpatch"></div><div class="lyric cardcast">(Yeah) Call me back when you get home</div></div>
          <div class="songrow">${cover(0)}<span><b>Call Me Back</b>Jonah Reyes</span></div>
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
  const reacts = `<div class="tf-rx" data-k="rxLayer"></div>`;

  // ── Added for the site: Guess the Song, pairing a phone, and the phone itself ──
  const players = [
    ["You", "#ff2e88", "#7b2ff7"],
    ["Hazey", "#b8ff3c", "#14b87a"],
    ["Jay", "#ffd23f", "#ff8a3d"],
    ["Ginge", "#22e4ff", "#7b2ff7"],
  ];
  const game = `<div class="tf-gg" data-k="gg">
    <header><span class="rec"></span><b>Guess the Song</b><i class="mode">Party</i><span class="end">End game</span><span class="x">${icon("close", 16)}</span></header>
    <div class="gg-body">
      <main>
        <span class="round" data-k="ggRound">Round 1 of 5</span>
        <div class="gg-disc">
          <svg class="ring" viewBox="0 0 120 120"><circle class="track" cx="60" cy="60" r="56"/><circle class="left" data-k="ggRing" cx="60" cy="60" r="56" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"/></svg>
          <div class="disc" data-k="ggDisc"><span class="grooves"></span><span class="lab"><b data-k="ggQ">?</b><span class="ans" data-k="ggArt">${cover(0)}</span></span></div>
          <span class="gain" data-k="ggGain">+840</span>
        </div>
        <p class="timer" data-k="ggTimer">20s</p>
        <div class="gg-line" data-k="ggLine"></div>
        <div class="gg-ans" data-k="ggAns"><h2 data-k="ggAnsT">Call Me Back</h2><p data-k="ggAnsA">Jonah Reyes · Side B</p></div>
        <div class="gg-guess" data-k="ggForm"><span class="rec sm"></span><span class="in" data-k="ggIn"></span><span class="pips"><i></i><i></i><i></i></span><span class="send">${icon("send", 17)}</span></div>
        <span class="gg-note" data-k="ggNote">${icon("check", 13)} <span>You got it!</span> <b data-k="ggPts">+840</b></span>
      </main>
      <aside><h3>Scores</h3><ol data-k="ggScores">${players
        .map(([n, a, b], i) => `<li data-k="ggP${i}"><span class="tf-face sm" style="background:linear-gradient(140deg,${a},${b})">${n[0]}</span><b>${n}</b><em data-k="ggS${i}">0</em></li>`)
        .join("")}</ol></aside>
    </div>
  </div>`;

  const qr = (() => {
    const r = rng(77);
    let d = "";
    const corner = (x, y) => (x < 8 && y < 8 ? [x, y] : x > 12 && y < 8 ? [x - 14, y] : x < 8 && y > 12 ? [x, y - 14] : null);
    for (let y = 0; y < 21; y++)
      for (let x = 0; x < 21; x++) {
        const c = corner(x, y);
        const dark = c ? c[0] >= 0 && c[0] < 7 && c[1] >= 0 && c[1] < 7 && (c[0] === 0 || c[0] === 6 || c[1] === 0 || c[1] === 6 || (c[0] > 1 && c[0] < 5 && c[1] > 1 && c[1] < 5)) : r() < 0.48;
        if (dark) d += `M${x} ${y}h1v1h-1z`;
      }
    return `<svg viewBox="-1 -1 23 23" shape-rendering="crispEdges"><rect x="-1" y="-1" width="23" height="23" rx="1.2" fill="#fff"/><path d="${d}" fill="#0b0914"/></svg>`;
  })();
  const phoneIco = `<svg class="tf-ico" viewBox="0 0 24 24" style="--s:20px"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>`;
  const pair = `<div class="tf-pairc" data-k="pairc">
    <h3>Tune! on your phone</h3>
    <div class="qr">${qr}</div>
    <div class="or"><small>or type this code</small><b>K7P-Q2M</b></div>
    <p>Scan it, or open <b>tunetheapp.co.uk/remote</b></p>
  </div>
  <div class="tf-allow" data-k="allow"><span class="ph">${phoneIco}</span><span class="tx"><b>A phone wants in</b><small>It typed your code just now</small></span><span class="tf-btn">Not now</span><span class="tf-btn pri" data-k="allowYes">Allow</span></div>`;

  // The phone: the Remote page itself (site/remote.html), piece for piece.
  const rs = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const rsvg = (inner, attrs = "") => `<svg viewBox="0 0 24 24" ${attrs}>${inner}</svg>`;
  const rctl = (k, cls, inner) => `<span class="rm-ctl ${cls}" data-k="${k}">${inner}</span>`;
  const rPrev = rsvg('<path fill="currentColor" d="M18 5.6v12.8a.9.9 0 0 1-1.4.74l-9.1-6.4a.9.9 0 0 1 0-1.48l9.1-6.4A.9.9 0 0 1 18 5.6z"/><rect fill="currentColor" x="5" y="5" width="2.4" height="14" rx="1.1"/>');
  const rNext = rsvg('<path fill="currentColor" d="M6 5.6v12.8a.9.9 0 0 0 1.4.74l9.1-6.4a.9.9 0 0 0 0-1.48l-9.1-6.4A.9.9 0 0 0 6 5.6z"/><rect fill="currentColor" x="16.6" y="5" width="2.4" height="14" rx="1.1"/>');
  const rPlay = `<svg viewBox="0 0 24 24" class="pp">${RM_PAUSE}</svg>`;
  const rBar = (fill, pos, len) =>
    `<div><div class="rm-bar"><div class="rm-track"><div class="rm-fill" data-k="${fill}"></div></div></div><div class="rm-times"><span data-k="${pos}">0:12</span><span data-k="${len}">3:32</span></div></div>`;
  const phone = `<div class="tf-phone" data-k="phone" data-screen="ask" data-look="classic">
    <div class="scr"><div class="rm">
      <div class="rm-aurora"><i></i><i></i><i></i></div>
      <div class="rm-page"><div class="rm-main" data-k="rmMain">
        <div class="rm-head"><span class="rm-brand"><span class="rm-mark"></span>Tune!</span><span class="rm-pill off" data-k="phPill"><span class="rm-dot"></span><span data-k="phStatus">Connecting…</span></span></div>
        <div class="rm-modes"><span class="rm-glider"></span><span class="mb" data-k="phHere">On this phone</span><span class="mb" data-k="phPc">Control PC</span></div>
        <div class="rm-ask">
          <div class="rm-duo"><span class="pc"><i></i></span><span class="beam"><b></b><b></b><b></b></span><span class="hand"><span></span></span></div>
          <div class="h">Your music, <em>on your phone</em></div>
          <p>Type the code from Tune! on your PC: Settings → You and friends.</p>
          <div class="rm-codeform"><div class="rm-code"><span data-k="phCode"></span><i class="tf-caret"></i></div><div class="rm-primary" data-k="phGo">Connect</div></div>
          <div class="rm-or">or</div>
          <div class="rm-secondary">Sign in, and it connects by itself</div>
          <p class="sm">Tune! needs to be open on your PC (the tray is fine). Nothing is uploaded: your songs come straight from your PC.</p>
        </div>
        <div class="rm-wait">
          <div class="rm-ping"><span>${rsvg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', 'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}</span></div>
          <div class="h">Allow it on your PC</div>
          <p>Tune! on your PC is asking whether to let this phone in. Press <b>Allow</b> there, and you won't need the code again.</p>
          <div class="rm-secondary">Use a different code</div>
        </div>
        <div class="rm-pc">
          <div class="rm-coverwrap"><span class="rm-glow">${QMARK}</span><div class="rm-cover">${QMARK}</div></div>
          <div class="rm-titles"><div class="t1" data-k="phTitle">Call Me Back</div><div class="t2" data-k="phArtist">Jonah Reyes · Side B</div></div>
          ${rBar("phFill", "phPos", "phLen")}
          <div class="rm-controls">${rctl("phShuf", "small", rsvg('<path d="M3.5 7h3.2c1.6 0 3 .8 3.9 2.1l2.8 5.8c.9 1.3 2.3 2.1 3.9 2.1h3.2"/><path d="M3.5 17h3.2c1.6 0 3-.8 3.9-2.1M13.4 9.1c.9-1.3 2.3-2.1 3.9-2.1h3.2"/><path d="m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5-2.5 2.5"/>', rs))}${rctl("phPrev", "", rPrev)}${rctl("phPlay", "play", rPlay)}${rctl("phNext", "", rNext)}${rctl("phRep", "small", rsvg('<path d="M17 3.5 19.5 6 17 8.5"/><path d="M4.5 11.5V10a4 4 0 0 1 4-4h11"/><path d="M7 20.5 4.5 18 7 15.5"/><path d="M19.5 12.5V14a4 4 0 0 1-4 4h-11"/>', rs))}</div>
          <div class="rm-vol">${rsvg('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"')}<input type="range" min="0" max="100" value="80" tabindex="-1" aria-hidden="true" /></div>
          <div class="rm-lyric"><div class="now" data-k="phLine"></div><div class="next" data-k="phNextLine"></div></div>
          <div class="rm-h2">Up next</div>
          <div class="rm-up" data-k="phUp"></div>
        </div>
        <div class="rm-here">
          <div class="rm-searchbar"><div class="rm-search">Search your songs</div><div class="rm-tabs"><span class="on">Songs</span><span>Albums</span><span>Playlists</span></div></div>
          <div class="rm-rows">${SONG_SET.map(
            (s, n) => `<div class="rm-song ${n === 0 ? "now" : ""}" data-k="phRow${n}"><span class="rm-thumb">${QMARK}</span><span class="txt"><b>${SONGS[s][0]}</b><span>${SONGS[s][1]}</span></span><span class="len">${SONGS[s][5]}</span><svg class="rm-dl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5V15m0 0-4.5-4.5M12 15l4.5-4.5M5.5 19.5h13"/></svg></div>`,
          ).join("")}</div>
        </div>
      </div></div>
      <div class="rm-mini" data-k="phMini"><span class="rm-thumb">${QMARK}</span><span class="open"><b data-k="phMiniT">Call Me Back</b><span data-k="phMiniA">Jonah Reyes</span></span><span class="mini-play" data-k="phMiniPlay">${rPlay}</span><span class="prog" data-k="phMiniProg"></span></div>
      <div class="rm-sheet">
        <div class="rm-sbg">${QMARK}</div>
        <div class="rm-trees"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice">
          <g><path d="M60 300V214M60 214l-34 30h68zM60 176l-28 30h56zM60 140l-22 28h44zM60 108l-15 22h30z" stroke="#050912" stroke-width="8"/><path d="M26 244h68L60 214zM32 206h56L60 176zM38 168h44L60 140zM45 130h30L60 108z"/></g>
          <g><rect x="150" y="190" width="12" height="110"/><circle cx="156" cy="160" r="46"/><circle cx="122" cy="186" r="32"/><circle cx="190" cy="184" r="34"/><circle cx="156" cy="120" r="30"/></g>
          <g><rect x="262" y="150" width="9" height="150"/><ellipse cx="266" cy="120" rx="24" ry="78"/></g>
          <g><path d="M350 300V230M350 230l-30 26h60zM350 196l-25 26h50zM350 166l-19 24h38z" stroke="#050912" stroke-width="7"/><path d="M320 256h60L350 230zM325 222h50L350 196zM331 190h38L350 166z"/></g>
        </svg></div>
        <div class="rm-inner">
          <div class="rm-sheet-top"><span class="down" data-k="phDown">${rsvg('<path d="M5 9l7 7 7-7"/>', 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"')}</span><div class="rm-looks" data-k="phLooks">${["Classic", "Glow", "Glass", "Poster"].map((l) => `<span data-look="${l.toLowerCase()}">${l}</span>`).join("")}</div></div>
          <div class="rm-cover">${QMARK}</div>
          <div class="rm-titles"><div class="t1" data-k="phSTitle">Call Me Back</div><div class="t2" data-k="phSArtist">Jonah Reyes · Side B</div></div>
          <div class="rm-stage"><p class="big" data-k="phBig"></p><p class="bignext" data-k="phBigNext"></p></div>
          ${rBar("phSFill", "phSPos", "phSLen")}
          <div class="rm-controls">${rctl("phSShuf", "small", rsvg('<path d="M16 4h4v4M4 20 20 4M20 16v4h-4M4 4l5 5M15 15l5 5"/>', rs))}${rctl("phSPrev", "", rPrev)}${rctl("phSPlay", "play", rPlay)}${rctl("phSNext", "", rNext)}<span class="rm-ctl small spacer"></span></div>
          <div class="rm-lyrics" data-k="phLyrics"><div class="in" data-k="phLyIn"></div></div>
        </div>
      </div>
    </div></div>
  </div>`;

  // ── Added for the site: a friend's story with stickers, and a moment coming in ──
  const pr = rng(9);
  const PIX = ["#2a0f4f", "#7b2ff7", "#ff2e88", "#22e4ff", "#ffd23f", "#0e1030", "#a46bff", "#ff8a3d"];
  const pixels = Array.from({ length: 64 }, () => `<i style="background:${PIX[Math.floor(pr() * PIX.length)]}"></i>`).join("");
  const storyView = `<div class="tf-sv" data-k="sv" data-kind="poll">
    <div class="sv-poll">
      <span class="half l"></span><span class="half r"></span>
      ${POLL.map(([s], i) => `${cover(SONGS[s][6], `pc pc${i}`)}<b class="pn pn${i}">${SONGS[s][0]}</b>`).join("")}
      <span class="vs">VS</span>
    </div>
    <div class="sv-guess" data-k="svGuess">
      <div class="gart">${cover(SONGS[GUESS.song][6])}<span class="px">${pixels}</span><b class="q">?</b></div>
    </div>
    <div class="sv-bars"><i><b data-k="svBar0"></b></i><i><b data-k="svBar1"></b></i></div>
    <div class="sv-head"><span class="tf-face sm" style="background:linear-gradient(140deg,#22e4ff,#7b2ff7)">G</span><b>Ginge</b><small>2h</small><span class="x">${icon("close", 16)}</span></div>
    <div class="stk poll"><b class="sq">Which is better?</b>${POLL.map(([s], i) => `<span class="o o${i}" data-k="po${i}"><span class="f" data-k="pf${i}"></span><b>${SONGS[s][0]}</b><em data-k="pp${i}"></em></span>`).join("")}</div>
    <div class="stk guess"><span class="lab">GUESS THE SONG</span><p>“${GUESS.line}”</p><span class="in"><span data-k="gIn"></span><i class="cr"></i></span><span class="ok" data-k="gOk">${icon("check", 14)} You got it</span></div>
    <div class="sv-foot"><span>Reply to Ginge…</span>${icon("heart", 22)}${icon("send", 22)}</div>
  </div>`;
  const [mn, ma, mb, mat, me, mnote] = MOMENTS[1];
  const moment = `<div class="tf-moment" data-k="moment"><span class="tf-face" style="background:linear-gradient(140deg,${ma},${mb});--c:${ma}">${mn[0]}</span><span class="tx"><span class="hd"><b>${mn}</b><span class="at">at ${mmss(mat)}</span></span><span class="note">${me} ${mnote}</span></span><span class="life"></span></div>`;

  // The app, as one piece. (The film's album pages and its pointer aren't used here.)
  return `<div class="tf-cam" data-k="cam"><div class="tf-app playing" data-k="app">${QDEFS}
    <span class="tf-aura"></span>
    ${titlebar}${sidebar}
    <div class="tf-main" data-k="main">${home}${songs}${artist}${party}</div>
    ${panel}${playerbar}${lucid}
    <div class="tf-dim" data-k="dim"></div>${dialog}${rcard}${storyView}${menus}${game}${pair}${phone}${reacts}${moment}
  </div></div>`;
}

// ── Trees for the Glass scene and the Glass card: the app's own, grown the same way (a 1600 × 900 scene) ──
const f1 = (n) => n.toFixed(1);

/** A filled ellipse (always drawn the same way round). */
function ellipse(cx, cy, rx, ry) {
  return `M${f1(cx - rx)},${f1(cy)} a${f1(rx)},${f1(ry)} 0 1,0 ${f1(rx * 2)},0 a${f1(rx)},${f1(ry)} 0 1,0 ${f1(-rx * 2)},0 Z `;
}

/** A tapering limb from (x0, y0) to (x1, y1), w0 wide at the start and w1 at the end, with a
 *  slight bend. Drawn as one closed shape, same way round as the leaves. */
function limb(x0, y0, x1, y1, w0, w1, bend) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  // A unit vector across the limb.
  const nx = -dy / len;
  const ny = dx / len;
  const mx = (x0 + x1) / 2 + nx * bend;
  const my = (y0 + y1) / 2 + ny * bend;
  const wm = (w0 + w1) / 2;
  return (
    `M${f1(x0 - (nx * w0) / 2)},${f1(y0 - (ny * w0) / 2)} ` +
    `Q${f1(mx - (nx * wm) / 2)},${f1(my - (ny * wm) / 2)} ${f1(x1 - (nx * w1) / 2)},${f1(y1 - (ny * w1) / 2)} ` +
    `L${f1(x1 + (nx * w1) / 2)},${f1(y1 + (ny * w1) / 2)} ` +
    `Q${f1(mx + (nx * wm) / 2)},${f1(my + (ny * wm) / 2)} ${f1(x0 + (nx * w0) / 2)},${f1(y0 + (ny * w0) / 2)} Z `
  );
}

/** A fir: a trunk nearly to the tip, and drooping tiers that overlap all the way up. */
function fir(r, x, base, h) {
  const tw = h * 0.05;
  // Flared at the foot, thin by the top (hidden in the tiers).
  const trunk = limb(x, base + 2, x, base - h * 0.9, tw * 1.5, tw * 0.25, 0) + limb(x, base + 2, x, base - h * 0.2, tw * 2.2, tw, 0);
  let foliage = "";
  const tiers = 5 + Math.floor(r() * 3);
  const low = base - h * 0.14;
  const step = (h - h * 0.14) / (tiers + 0.6);
  for (let t = 0; t < tiers; t++) {
    const k = t / (tiers - 1);
    const bot = low - t * step;
    // Each tier reaches well up into the one above it, so they read as one tree.
    const top = t === tiers - 1 ? base - h : bot - step * 2.1;
    const half = h * 0.27 * (1 - k * 0.82) * (0.9 + r() * 0.2);
    // The lower edge: a few drooping points, ragged.
    const pts = 6;
    let edge = "";
    for (let p = 0; p <= pts; p++) {
      const u = p / pts;
      const px = x + half - u * half * 2;
      const lift = p % 2 ? step * (0.18 + r() * 0.12) : (r() - 0.5) * step * 0.06;
      edge += `L${f1(px)},${f1(bot - lift)} `;
    }
    foliage += `M${f1(x)},${f1(top)} Q${f1(x + half * 0.42)},${f1(top + (bot - top) * 0.55)} ${f1(x + half)},${f1(bot)} ${edge}Q${f1(x - half * 0.42)},${f1(top + (bot - top) * 0.55)} ${f1(x)},${f1(top)} Z `;
  }
  return { trunk, foliage };
}

/** A broad tree: a trunk into the crown with two or three branches, and a crown built from a
 *  solid core with lumpy clumps round its edge. */
function broad(r, x, base, h) {
  const R0 = h * 0.3;
  const cx = x + (r() - 0.5) * h * 0.04;
  const cy = base - h * 0.64;
  const rx = R0 * (0.95 + r() * 0.15);
  const ry = R0 * (0.72 + r() * 0.12);
  const tw = h * 0.055;
  let trunk = limb(x, base + 2, cx, cy, tw * 1.25, tw * 0.55, (r() - 0.5) * tw * 1.5);
  // Roots: a slight flare where it meets the ground.
  trunk += limb(x - tw * 1.1, base + 2, x, base - h * 0.08, tw * 0.9, tw * 0.5, 0) + limb(x + tw * 1.1, base + 2, x, base - h * 0.08, tw * 0.9, tw * 0.5, 0);
  // Branches: from inside the trunk to inside the crown's core.
  const forks = 2 + Math.floor(r() * 2);
  for (let b = 0; b < forks; b++) {
    const side = b % 2 ? 1 : -1;
    const fy = base - h * (0.36 + r() * 0.1);
    const ex = cx + side * rx * (0.45 + r() * 0.25);
    const ey = cy + ry * (0.05 + r() * 0.3);
    trunk += limb(x + (cx - x) * 0.3, fy, ex, ey, tw * 0.55, tw * 0.2, side * tw * 0.6);
  }
  // The crown: a solid core, then clumps all round its edge (each overlapping the core).
  let foliage = ellipse(cx, cy, rx * 0.85, ry * 0.85);
  const clumps = 13 + Math.floor(r() * 6);
  for (let c = 0; c < clumps; c++) {
    const a = (c / clumps) * Math.PI * 2 + (r() - 0.5) * 0.35;
    const reach = 0.62 + r() * 0.22;
    const ox = cx + Math.cos(a) * rx * reach;
    // The top is fuller than the underside.
    const oy = cy + Math.sin(a) * ry * reach * (Math.sin(a) > 0 ? 0.8 : 1.05);
    const cr = R0 * (0.3 + r() * 0.16);
    foliage += ellipse(ox, oy, cr, cr * (0.78 + r() * 0.15));
  }
  return { trunk, foliage };
}

/** A poplar: tall and narrow like a flame, a trunk up its middle, small leafy bumps on its edges. */
function poplar(r, x, base, h) {
  const tw = h * 0.035;
  const top = base - h;
  const bottom = base - h * 0.16;
  const rx = h * (0.09 + r() * 0.025);
  const trunk = limb(x, base + 2, x, base - h * 0.7, tw * 1.4, tw * 0.4, 0);
  // The flame: widest a third of the way up, pointed at the top, rounded at the bottom.
  const widest = bottom - (bottom - top) * 0.32;
  // Drawn the same way round as the bumps below (anticlockwise), so their overlaps stay solid.
  let foliage =
    `M${f1(x)},${f1(top)} ` +
    `C${f1(x - rx * 0.55)},${f1(top + (widest - top) * 0.3)} ${f1(x - rx * 1.05)},${f1(widest - (widest - top) * 0.25)} ${f1(x - rx)},${f1(widest)} ` +
    `C${f1(x - rx * 0.95)},${f1(widest + (bottom - widest) * 0.6)} ${f1(x - rx * 0.45)},${f1(bottom)} ${f1(x)},${f1(bottom)} ` +
    `C${f1(x + rx * 0.45)},${f1(bottom)} ${f1(x + rx * 0.95)},${f1(widest + (bottom - widest) * 0.6)} ${f1(x + rx)},${f1(widest)} ` +
    `C${f1(x + rx * 1.05)},${f1(widest - (widest - top) * 0.25)} ${f1(x + rx * 0.55)},${f1(top + (widest - top) * 0.3)} ${f1(x)},${f1(top)} Z `;
  // Small bumps along both edges, each half inside the flame, so the outline is leafy.
  const bumps = 14 + Math.floor(r() * 5);
  for (let c = 0; c < bumps; c++) {
    const u = 0.08 + ((c + r() * 0.5) / bumps) * 0.84;
    const y = top + (bottom - top) * u;
    const t = (y - top) / (bottom - top);
    const half = rx * (t < 0.68 ? Math.sin((t / 0.68) * (Math.PI / 2)) : Math.cos(((t - 0.68) / 0.32) * (Math.PI / 2)) * 0.9 + 0.1);
    const side = c % 2 ? 1 : -1;
    const br = rx * (0.22 + r() * 0.12);
    foliage += ellipse(x + side * half * 0.82, y, br, br * 1.2);
  }
  return { trunk, foliage };
}

const TREES = (() => {
  const r = rng(20251202);
  const out = [];
  // Far, middle and near rows; the near ones stay towards the sides, framing the words.
  const rows = [
    { n: 16, base: 640, h: [110, 190] },
    { n: 10, base: 760, h: [240, 380] },
    { n: 6, base: 930, h: [460, 640] },
  ];
  rows.forEach((row, layer) => {
    for (let i = 0; i < row.n; i++) {
      let x = ((i + 0.2 + r() * 0.6) / row.n) * 1600;
      if (layer === 2) x = i < row.n / 2 ? (i / (row.n / 2)) * 1600 * 0.26 - 40 + r() * 40 : 1600 - ((i - row.n / 2) / (row.n / 2)) * 1600 * 0.26 + 40 - r() * 40;
      const h = row.h[0] + r() * (row.h[1] - row.h[0]);
      const base = row.base + r() * 30;
      const pick = r();
      // Poplars only further back: up close they'd crowd the words.
      const shape = pick < 0.45 ? fir(r, x, base, h) : pick < 0.85 || layer === 2 ? broad(r, x, base, h) : poplar(r, x, base, h);
      out.push({ x, base, h, layer, phase: r() * Math.PI * 2, foliage: shape.foliage, trunk: shape.trunk });
    }
  });
  return out;
})();
/** The three rows of trees, far to near, with the hill behind the middle row. */
const treesSvg = () =>
  [0, 1, 2]
    .map(
      (layer) =>
        `<g class="r${layer}">${TREES.map((tr, i) => (tr.layer === layer ? `<g data-tree="${i}"><path d="${tr.trunk}"/><path d="${tr.foliage}"/></g>` : "")).join("")}${layer === 1 ? '<path class="hill" d="M0,900 L0,770 C300,730 520,790 820,760 C1100,732 1320,790 1600,752 L1600,900 Z"/>' : ""}</g>`,
    )
    .join("");

/** The app's little hash (lyric cards use it to pick each scrap's look and each mote's place). */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
const SCRAP_LOOKS = ["", "ink", "acc", "goth", "ital", "", "cap", ""];
const TEARS = [
  "0% 8%, 6% 0%, 22% 4%, 41% 0%, 63% 5%, 82% 1%, 100% 6%, 97% 32%, 100% 61%, 96% 100%, 74% 95%, 52% 100%, 31% 94%, 12% 100%, 0% 92%, 3% 55%",
  "2% 0%, 28% 5%, 47% 1%, 70% 4%, 100% 0%, 98% 26%, 100% 52%, 97% 78%, 100% 100%, 69% 96%, 44% 100%, 20% 95%, 0% 100%, 3% 71%, 0% 40%",
  "0% 3%, 17% 0%, 35% 6%, 58% 2%, 79% 7%, 100% 0%, 96% 47%, 100% 94%, 81% 100%, 61% 93%, 38% 99%, 15% 94%, 0% 100%, 4% 50%",
  "4% 4%, 30% 0%, 55% 4%, 76% 0%, 99% 5%, 100% 38%, 95% 70%, 99% 97%, 75% 100%, 50% 95%, 26% 100%, 2% 96%, 0% 63%, 3% 30%",
  "0% 0%, 24% 6%, 50% 0%, 73% 5%, 97% 1%, 100% 28%, 97% 58%, 100% 88%, 80% 100%, 57% 95%, 33% 100%, 9% 95%, 0% 74%, 4% 36%",
];
/** A word on a scrap of newspaper, as a lyric card cuts it out. */
function scrapHtml(word, k) {
  const h = hash(`${word}#${k}`);
  const look = SCRAP_LOOKS[h % 8];
  const rot = ((h >>> 6) % 90) / 10 - 4.5;
  const lift = (((h >>> 10) % 13) - 6) * 0.39;
  const size = 0.86 + ((h >>> 14) % 40) / 100;
  return `<span class="tf-scw vw" style="font-size:${(27 * size).toFixed(1)}px;rotate:${rot.toFixed(1)}deg;translate:0 ${lift.toFixed(1)}px"><span class="tf-scrap ${look}" style="clip-path:polygon(${TEARS[(h >>> 3) % 5]})">${word}</span></span>`;
}
/** The swirl of light on a Particles card: where each mote starts, how big, which colour. */
const MOTES = Array.from({ length: 170 }, (_, i) => {
  const h = hash(`mote${i}`);
  return { a: ((h % 3600) / 3600) * Math.PI * 2, r: 0.12 + ((h >>> 12) % 1000) / 1000, s: (2 + ((h >>> 3) % 7)) / 3, c: (h >>> 9) % 3, v: 0.05 + ((h >>> 5) % 100) / 900, tw: ((h >>> 7) % 100) / 100 };
});
function placeMotes(t) {
  E.motes.forEach((el, i) => {
    const m = MOTES[i];
    const ang = m.a + (t ?? 0) * m.v * (m.r < 0.5 ? 1.6 : 1);
    const tw = t == null ? 0.75 : 0.45 + 0.55 * Math.abs(Math.sin(t * 2 + m.tw * 6));
    el.style.transform = `translate(${(180 + Math.cos(ang) * 223 * m.r).toFixed(1)}px, ${(192 + Math.sin(ang) * 223 * m.r * 0.8).toFixed(1)}px)`;
    el.style.opacity = (0.55 * tw + 0.2).toFixed(2);
  });
}

/** One message in Lucid's Texts style: the line's words, and its ad-libs as little replies on the corner. */
function txMsg(text, cur) {
  const ads = [...text.matchAll(/\(([^)]*)\)/g)];
  const main = text.replace(/\s*\([^)]*\)\s*/g, " ").trim().split(" ");
  const words = main.map((w) => `<span class="w">${w}</span>`).join(" ");
  const corner = ads.length ? `<span class="tx-corner">${ads.map((m) => `<span class="tx-react" data-at="${((m.index / text.length) * LDUR * 0.78).toFixed(2)}">${m[1]}</span>`).join("")}</span>` : "";
  return `<div class="tx-msg${cur ? " cur" : ""}"><span class="tx-av">${cur ? QMARK : ""}</span><span class="tx-bub">${words}${corner}</span></div>`;
}

// ── The scenes: what each scroll step shows, and the options you can press ──
// `cam` is what the picture looks at: [centre x, centre y, width in view], in the app's own
// 1280 × 800. `camM` is the same for tall, narrow screens, where only part of the app fits.
const LUCID = [
  ["cover", "3D cover", "disc", [380, 400, 640]],
  ["particles", "Particles", "sparkle", [520, 400, 640]],
  ["waveform", "Waveform", "wave", [520, 420, 640]],
  ["poster", "Poster", "image", [640, 400, 640]],
  ["newspaper", "Cut-out", "brush", [640, 400, 640]],
  ["texts", "Texts", "chat", [640, 400, 640]],
  ["glass", "Glass", "tree", [640, 380, 640]],
];
const LOOKS = ["Glow", "3D cover", "Poster", "Cut-out", "Texts", "Waveform", "Particles", "Glass"];
const COLOURS = {
  theme: ["#ff4fa3", "Tune! pink"],
  cover: ["#a46bff", "From the cover"],
  cyan: ["#22e4ff", "Cyan"],
  green: ["#3dffa8", "Green"],
  gold: ["#ffd23f", "Gold"],
};
const RANGES = {
  day: { tab: "Daily", when: "Today", mins: 272, sub: "listened today", card: "MY DAY ON TUNE!", songs: 61, artists: 14, bars: 24, cap: "Most around 9 pm", top: [1, 2, 4] },
  week: { tab: "This week", when: "This week", mins: 1406, sub: "listened this week", card: "MY WEEK ON TUNE!", songs: 312, artists: 41, bars: 7, cap: "Most on Saturday", top: [2, 1, 3] },
  month: { tab: "This month", when: "December", mins: 5820, sub: "listened this month", card: "MY MONTH ON TUNE!", songs: 1184, artists: 96, bars: 30, cap: "Most at the weekend", top: [1, 4, 7] },
  year: { tab: "This year", when: "2026", mins: 61400, sub: "listened this year", card: "MY YEAR ON TUNE!", songs: 9870, artists: 412, bars: 12, cap: "Most in July", top: [4, 1, 8] },
};
// The party's eight reactions, as the app has them: the colour each bursts in, the moves it can
// pull (one is picked at random), its biggest move (a combo of five brings it out), and a word.
const REACTIONS = [
  ["🔥", "#ff7a1a", ["rise", "sweep", "orbit"], "sweep"],
  ["🎶", "#22e4ff", ["wave", "orbit", "conga"], "conga"],
  ["💥", "#ffd23f", ["blast", "shake", "ripple"], "shake"],
  ["🙌", "#b8ff3c", ["confetti", "stadium"], "stadium", "ENCORE"],
  ["🎤", "#a46bff", ["ripple", "slam", "shake"], "slam", "BARS"],
  ["🕺", "#ff2e88", ["confetti", "conga", "stadium"], "conga"],
  ["💜", "#c86bff", ["wave", "beat", "orbit"], "beat"],
  ["🤯", "#ff4d4d", ["blast", "zoom", "shake"], "zoom", "WOW"],
];
const REACTS = REACTIONS.map((r) => r[0]);
/** The songs the phone lists, as indexes into SONGS. */
const SONG_SET = [1, 2, 3, 4, 5, 7, 6, 8, 9];
/** A few lines of each of the phone's songs (the first is the song the rest of the tour plays). */
const PH_LINES = [
  LINES,
  ["Two grey ticks since yesterday", "Typed it out, then put it down", "You're online and I'm wide awake", "Guess I'll hear it from the group chat"],
  ["Shoes off in your mum's backseat", "Singing words we never learned", "Streetlights counting us to sleep", "Don't take the short way home"],
  ["Dancing on the kitchen floor", "Socks on tiles at two a.m.", "Your neighbours hate this song", "Turn it up and play it again"],
  ["Half past two and the kettle's on", "Nobody's texting, nothing's wrong", "Lie here till the day is gone", "Sing it wrong and carry on"],
  ["Slow mornings, cold toast", "You stole the covers and most of the bed", "No plans is the plan today", "Stay till the coffee's gone cold"],
  ["Take the back roads, take your time", "Petrol light's been on for miles", "Nowhere's got a better view", "Wrong turn, still the right way"],
  ["Run it back, one more time", "Same four chords and a borrowed amp", "We were bad and we were loud", "Best night of the whole year"],
  ["Living on borrowed time and tea", "Your jumper still smells like the sea", "Give it back or keep it, please", "Just don't give it back to me"],
];
const secs = (t) => Number(t.split(":")[0]) * 60 + Number(t.split(":")[1]);
/** The Remote page's own play and pause shapes. */
const RM_PLAY = '<path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>';
const RM_PAUSE = '<rect fill="currentColor" x="6.5" y="5" width="4" height="14" rx="1.2"/><rect fill="currentColor" x="13.5" y="5" width="4" height="14" rx="1.2"/>';

const SCENES = [
  {
    id: "library",
    name: "Library",
    a: "#8d5cff",
    b: "#3a64ff",
    steps: [
      { label: "Home", len: 0.75, view: { page: "home", cam: [640, 400, 1280], camM: [588, 320, 640] } },
      { label: "Search", len: 0.7, view: { page: "songs", cam: [724, 316, 1000], camM: [550, 300, 640] } },
      { label: "Artist page", len: 0.7, view: { page: "artist", cam: [732, 336, 1040], camM: [560, 270, 640] } },
    ],
    opts: [{ key: "q", kind: "field", label: "Try it", hint: "Filter songs", when: [1] }],
  },
  {
    id: "lyrics",
    name: "Lyrics",
    a: "#22e4ff",
    b: "#2f7bf7",
    steps: [
      { label: "Word by word", len: 0.7, view: { page: "home", lucid: "cover", cam: [640, 400, 1280], camM: [900, 370, 640] } },
      { label: "Duets", len: 0.65, view: { page: "home", lucid: "cover", duet: true, cam: [840, 380, 1020], camM: [900, 370, 640] } },
      { label: "Sources", len: 0.65, view: { page: "home", lucid: "cover", menu: true, cam: [840, 380, 1020], camM: [900, 400, 640] } },
    ],
    opts: [{ key: "colour", kind: "swatch", label: "Colour", values: Object.entries(COLOURS).map(([k, [c, n]]) => [k, n, c]) }],
  },
  {
    id: "lucid",
    name: "Lucid",
    a: "#c06bff",
    b: "#7a1fd0",
    steps: LUCID.map(([id, label, , camM], i) => ({ label, len: i === 0 ? 0.6 : 0.34, view: { page: "home", lucid: id, cam: [640, 400, 1280], camM } })),
    opts: [
      {
        key: "bg",
        kind: "seg",
        label: "Background",
        values: [
          ["tune", "Tune! glow"],
          ["cover", "Song cover"],
        ],
      },
    ],
  },
  {
    id: "cards",
    name: "Lyric cards",
    a: "#ff6fae",
    b: "#ff8a3d",
    steps: LOOKS.map((label, i) => ({ label, len: i === 0 ? 0.6 : 0.3, view: { page: "home", lucid: "cover", dlg: true, look: i, cam: [640, 400, 1240], camM: [446, 372, 640] } })),
    opts: [
      {
        key: "kind",
        kind: "seg",
        label: "Make a",
        values: [
          ["pic", "Picture"],
          ["vid", "Video"],
        ],
      },
    ],
  },
  {
    id: "party",
    name: "Listening Parties",
    a: "#ff2e88",
    b: "#7b2ff7",
    steps: [
      { label: "Join by code", len: 0.75, view: { page: "party", cam: [748, 330, 1056], camM: [540, 310, 640] } },
      { label: "Chat and reactions", len: 0.75, view: { page: "party", cam: [748, 470, 1056], camM: [1040, 410, 640] } },
      { label: "Guess the Song", len: 0.8, view: { page: "party", game: true, cam: [640, 400, 1280], camM: [470, 400, 640] } },
    ],
    opts: [
      { key: "react", kind: "emoji", label: "Send one", values: REACTS.map((e) => [e, e]), when: [0, 1] },
      {
        key: "game",
        kind: "seg",
        label: "Game",
        when: [2],
        values: [
          ["song", "Guess the Song"],
          ["lyric", "Fill the Gap"],
        ],
      },
    ],
  },
  {
    id: "stories",
    name: "Stories",
    a: "#22e4ff",
    b: "#7b2ff7",
    steps: [
      { label: "Poll two songs", len: 0.75, view: { page: "home", story: "poll", cam: [640, 400, 1040], camM: [640, 400, 760] } },
      { label: "Guess the song", len: 0.75, view: { page: "home", story: "guess", cam: [640, 400, 1040], camM: [640, 400, 760] } },
      { label: "Moments", len: 0.8, view: { page: "home", moments: true, cam: [640, 400, 1280], camM: [640, 400, 1000] } },
    ],
  },
  {
    id: "remote",
    name: "Remote",
    a: "#3dffa8",
    b: "#14b8a0",
    steps: [
      { label: "Pair it", len: 0.8, view: { page: "home", phone: "pair", cam: [756, 386, 1048], camM: [932, 400, 640] } },
      { label: "On this phone", len: 0.7, view: { page: "home", phone: "here", cam: [756, 386, 1048], camM: [1075, 400, 640] } },
      { label: "Four looks", len: 0.8, view: { page: "home", phone: "sheet", cam: [756, 386, 1048], camM: [1075, 400, 640] } },
      { label: "Control PC", len: 0.8, view: { page: "home", phone: "pc", cam: [756, 386, 1048], camM: [1075, 400, 640] } },
    ],
    opts: [{ key: "look", kind: "seg", label: "Look", when: [2], values: ["Classic", "Glow", "Glass", "Poster"].map((l) => [l.toLowerCase(), l]) }],
  },
  {
    id: "recap",
    name: "Recap",
    a: "#ffd23f",
    b: "#ff8a3d",
    steps: [
      { label: "On this day", len: 0.75, view: { page: "home", otd: true, cam: [600, 520, 920], camM: [588, 560, 700] } },
      { label: "Your numbers", len: 0.75, view: { page: "home", recap: 1, cam: [704, 380, 940], camM: [588, 380, 640] } },
      { label: "Share card", len: 0.7, view: { page: "home", recap: 2, cam: [640, 400, 1280], camM: [640, 392, 640] } },
      { label: "On your story", len: 0.8, view: { page: "home", recap: 3, cam: [520, 325, 1040], camM: [520, 290, 640] } },
    ],
    opts: [{ key: "range", kind: "seg", label: "Show", values: Object.keys(RANGES).map((k) => [k, k[0].toUpperCase() + k.slice(1)]) }],
  },
];

// ── State ──
let E = {};
let P = {};
/** Where the scroll has got to: scene, step, and when that step began (on the clock). */
const S = { scene: -1, step: -1, t0: 0, fired: -1, gg: "", ask: "" };
/** What you've chosen with the buttons. It stays as you scroll on. */
const opt = { colour: "theme", bg: "tune", kind: "pic", game: "song", look: "classic", range: "day", q: null, line: 4, paused: false, song: 0 };
let reduce = false;
let now = 0; // seconds since the page loaded
let lt = 12; // the song's own clock: it stops while paused
let rangeT0 = 0;
let lastLine = {};

const show = (el, o) => {
  if (!el) return;
  el.style.opacity = String(o);
  el.style.visibility = o <= 0.001 ? "hidden" : "visible";
};
const style = (el, s) => Object.assign(el.style, s);
const flag = (el, on) => el.classList.toggle("on", !!on);
const num = (n) => Math.round(n).toLocaleString("en-GB");

/** Where the song's lyrics are at t seconds on its clock. */
function lyricAt(t) {
  const i = Math.floor(t / LDUR);
  const local = t - i * LDUR;
  const li = ((i % LINES.length) + LINES.length) % LINES.length;
  const ws = LINES[li].split(" ");
  const words = Math.min(ws.length, Math.floor((local / (LDUR * 0.78)) * ws.length) + 1);
  return { i, li, local, ws, words };
}
const matches = (q) => {
  const qs = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return SONGS.map((s, i) => [`${s[0]} ${s[1]} ${s[2]}`.toLowerCase().split(/[^a-z0-9]+/), i])
    .filter(([ws]) => qs.every((qw) => ws.some((w) => w.startsWith(qw))))
    .map(([, i]) => i);
};
const wordsHtml = (text, cls = "vw") => text.split(" ").map((w) => `<span class="${cls}">${w}</span>`).join(" ");

// ── Setting the app up for the page ──
function prepare() {
  // Something is always playing.
  E.pbPh.style.display = "none";
  E.pbCover.querySelector(".cv").style.display = "";
  E.pbPlay.classList.add("on");
  E.pbLen.textContent = "3:32";
  show(E.npEmpty, 0);
  show(E.npFull, 1);

  // Recap: every range open, and its bars rebuilt for each.
  E.rtabs = E.pHome.querySelector(".tf-ptabs");
  E.rtabs.innerHTML = Object.entries(RANGES).map(([k, r]) => `<span data-r="${k}">${r.tab}</span>`).join("");
  E.rwhen = E.pHome.querySelector(".tf-today b");
  E.rsub = E.bigTime.nextElementSibling;
  E.rtop = E.pHome.querySelector(".tf-top");
  E.hours = E.pHome.querySelector(".tf-hours");
  E.rcap = E.hours.nextElementSibling;
  E.rcardTitle = E.rcard.querySelector("small");
  E.rcardBoxes = E.rcard.querySelectorAll(".boxes b");
  E.rcardTops = E.rcard.querySelector(".tops");

  // Lucid: the song's cover as a background, the two drawn styles, and who's singing.
  const ly = Array.from({ length: 24 }, (_, k) => `<p>${lineHtml(LINES[k % LINES.length])}</p>`).join("");
  E.lucid.insertAdjacentHTML("afterbegin", `<div class="tf-lbg">${cover(0)}</div>`);
  E.ls4.insertAdjacentHTML(
    "afterend",
    `<div class="tf-lstyle tf-lc tf-lf"><canvas width="1280" height="800"></canvas>${cover(0, "cover3d")}
      <div class="info"><h2>Call Me Back</h2><p class="ar">Jonah Reyes</p><p class="al">Side B</p><div class="ly">${ly}</div><small class="src">Lyrics from LRCLIB</small>
      <div class="tf-bar wide"><span class="t">0:12</span><span class="track"><span class="fill"></span></span><span class="t">3:32</span></div>
      <div class="tf-btns lucidbtns"><span>${icon("shuffle", 18)}</span><span>${solid("prev", 18)}</span><span class="tf-playbtn on big">${solid("pause", 20)}</span><span>${solid("next", 18)}</span><span>${icon("repeat", 18)}</span></div></div></div>`,
  );
  E.lsF = E.lucid.querySelector(".tf-lf");
  E.canvas = E.lsF.querySelector("canvas");
  E.lyA = Array.from({ length: 24 }, (_, k) => E[`ly${k}`]);
  E.lyB = [...E.lsF.querySelectorAll(".ly p")];
  for (const list of [E.lyA, E.lyB])
    list.forEach((p, k) => {
      if (k % 4 >= 2) p.classList.add("sb");
      if (k % 2 === 0) {
        p.classList.add("turn");
        p.insertAdjacentHTML("beforeend", `<span class="who">${k % 4 === 0 ? "Jonah Reyes" : "Tess Monroe"}</span>`);
      }
    });
  E.lyBars = [E.ls0, E.lsF].map((el) => [el.querySelector(".tf-bar .t"), el.querySelector(".tf-bar .fill")]);
  E.cover3d = E.ls0.querySelector(".cover3d");
  E.ringBars = Array.from({ length: 96 }, (_, i) => E[`rb${i}`]);
  E.ringBars.forEach((b, i) => (b.style.transform = `rotate(${(i / 96) * 360}deg) translateY(-188px)`));
  E.trees.innerHTML = treesSvg();
  E.treeEls = [...E.trees.querySelectorAll("[data-tree]")];
  E.lLyr.classList.add("on");
  E.srcLabel = E.ls0.querySelector(".src");
  E.mLyr.innerHTML = `<span class="dim">${icon("lyrics", 16)}Lyrics from</span>${[
    ["LRCLIB", "42 lines · timed"],
    ["NetEase", "42 lines · timed"],
    ["Genius", "40 lines"],
  ]
    .map(([n, d], i) => `<span data-src="${n}" class="${i === 0 ? "hot" : ""}">${n} · ${d}</span>`)
    .join("")}<hr/><span>${icon("quote", 16)}Make a lyric card</span>`;

  // Lyric cards: the five looks the film never showed, and a strip for videos.
  const dots = MOTES.map((m) => `<i class="c${m.c}" style="--d:${(m.s * 2).toFixed(1)}px"></i>`).join("");
  E.lcard.querySelector(".songrow").insertAdjacentHTML(
    "beforebegin",
    `<div class="lay c3d" data-k="cvC">${cover(0, "tilt")}<div class="lyric"></div></div>
     <div class="lay cpo" data-k="cvP"><div class="giant">CALL ME BACK</div>${cover(0, "fr")}<div class="lyric"></div></div>
     <div class="lay ccu" data-k="cvX"><div class="sheet"></div><div class="scr"></div></div>
     <div class="lay cwa" data-k="cvW"><svg viewBox="0 0 360 450" preserveAspectRatio="none"><path d="M0 300 C60 240 120 360 180 300 S300 240 360 300"/><path class="w2" d="M0 310 C50 360 110 250 180 312 S310 370 360 300"/><path class="w3" d="M0 296 C80 270 100 330 180 292 S280 262 360 304"/></svg><div class="lyric"></div></div>
     <div class="lay cpa" data-k="cvD"><div class="dots">${dots}</div><div class="lyric"></div></div>`,
  );
  E.lcard.insertAdjacentHTML("beforeend", `<i class="vprog"><b></b></i>`);
  for (const k of ["cvC", "cvP", "cvX", "cvW", "cvD"]) E[k] = E.lcard.querySelector(`[data-k="${k}"]`);
  E.cardLays = [E.cv0, E.cvC, E.cvP, E.cvX, E.cv1, E.cvW, E.cvD, E.cv2];
  E.vprog = E.lcard.querySelector(".vprog b");
  E.motes = [...E.cvD.querySelectorAll(".dots i")];
  E.cardTrees = [...E.ctrees.querySelectorAll("[data-tree]")];
  placeMotes(null);
  E.lineEls = [...E.dlg.querySelectorAll(".tf-lines span")];
  E.kindSeg = [...E.dlg.querySelectorAll("header .tf-seg span")];
  setCardLine(opt.line);

  E.deck = REACTS.map((_, i) => E[`deck${i}`]);
  E.ppIcons = [...E.phone.querySelectorAll(".pp")];
  setSong(0);
  E.rows = Array.from({ length: SONGS.length }, (_, i) => E[`row${i}`]);

  E.ggGrooves = E.ggDisc.querySelector(".grooves");
  setRange("day", true);
  setQuery("", false);
  setSong(0);
}

/** The line on the lyric card, in every look. */
function setCardLine(i) {
  opt.line = i;
  const text = LINES[i];
  const prev = LINES[(i + 7) % 8];
  E.lineEls.forEach((el, j) => el.classList.toggle("on", j === i));
  E.dlg.querySelector(".tf-lineshead .cnt").textContent = `1 of ${E.lineEls.length}`;
  for (const lay of E.cardLays) {
    const ly = lay.querySelector(".lyric");
    if (ly) ly.innerHTML = wordsHtml(lay === E.cvP ? text.toUpperCase() : text);
  }
  const bubs = E.cv1.querySelectorAll(".tf-cbub");
  bubs[0].textContent = prev;
  bubs[1].innerHTML = wordsHtml(text);
  E.cvX.querySelector(".scr").innerHTML = text.split(" ").map(scrapHtml).join("");
}

/** The filter box on Songs: what's typed, and the rows that match sliding into place. */
function setQuery(q, focused) {
  const list = matches(q);
  E.typed.textContent = q;
  E.ph.style.display = q ? "none" : "";
  E.filter.classList.toggle("on", !!focused);
  E.songsSub.textContent = q ? `${list.length} of 600 songs · 34 hours` : "600 songs · 34 hours";
  E.rows.forEach((el, i) => {
    const at = list.indexOf(i);
    if (at >= 0) el.style.transform = `translateY(${at * 56}px)`;
    el.classList.toggle("gone", at < 0);
  });
}

/** What's playing: on the player bar, the panel and the phone. */
function setSong(n) {
  opt.song = ((n % SONG_SET.length) + SONG_SET.length) % SONG_SET.length;
  const s = SONGS[SONG_SET[opt.song]];
  const [a, b] = PAL[s[6] % 8];
  for (const cv of [E.pbCover.querySelector(".cv"), E.npFull.querySelector(".cv")]) {
    cv.style.setProperty("--a", a);
    cv.style.setProperty("--b", b);
  }
  E.pbTitle.textContent = E.phTitle.textContent = E.phSTitle.textContent = E.phMiniT.textContent = s[0];
  E.pbArtist.textContent = E.phMiniA.textContent = s[1];
  E.phArtist.textContent = E.phSArtist.textContent = [s[1], s[2]].filter(Boolean).join(" · ");
  E.npFull.querySelector(".tf-np-title").textContent = s[0];
  E.npFull.querySelector(".meta").innerHTML = `<b>${s[1]}</b><br/>${s[2]}`;
  E.pbLen.textContent = E.phLen.textContent = E.phSLen.textContent = s[5];
  SONG_SET.forEach((_, i) => E[`phRow${i}`].classList.toggle("now", i === opt.song));
  E.phone.style.setProperty("--tint", a);
  E.phUp.innerHTML = [1, 2, 3]
    .map((d) => {
      const u = SONGS[SONG_SET[(opt.song + d) % SONG_SET.length]];
      return `<span class="row" data-k="phUpRow${d}"><b>${u[0]}</b><span>${u[1]}</span></span>`;
    })
    .join("");
  lastLine.phone = "";
}
function setPaused(p) {
  opt.paused = p;
  E.app.classList.toggle("paused", p);
  E.pbIcoPlay.style.display = p ? "" : "none";
  E.pbIcoPause.style.display = p ? "none" : "";
  E.phone.classList.toggle("paused", p);
  for (const el of E.ppIcons) el.innerHTML = p ? RM_PLAY : RM_PAUSE;
}

/** Recap: the day, week, month or year. */
function setRange(key, quiet) {
  if (!quiet && key === opt.range) return;
  opt.range = key;
  const r = RANGES[key];
  rangeT0 = quiet ? -9 : now;
  [...E.rtabs.children].forEach((el) => el.classList.toggle("on", el.dataset.r === key));
  E.rwhen.textContent = r.when;
  E.rsub.textContent = r.sub;
  E.rcap.textContent = r.cap;
  const rand = rng(key.length * 97 + r.bars);
  E.hours.innerHTML = Array.from({ length: r.bars }, (_, i) => {
    const day = key === "day" ? [0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 2, 4, 6, 3, 9, 7, 5, 8, 12, 10, 14, 11, 6][i] / 14 : 0.25 + rand() * 0.75;
    return `<i style="height:${Math.max(4, day * 84).toFixed(0)}px"></i>`;
  }).join("");
  E.hourEls = [...E.hours.children];
  const tops = (rank) => r.top.map((s, n) => `<div class="tf-row-mini">${rank(n)}${cover(SONGS[s][6])}<span><b>${SONGS[s][0]}</b><small>${SONGS[s][1]}</small></span></div>`).join("");
  E.rtop.innerHTML = tops((n) => `<span class="n">${n + 1}</span>`);
  E.rcardTops.innerHTML = tops((n) => `<b class="rk">${n + 1}</b>`);
  E.rcardTitle.textContent = r.card;
  E.rcardBoxes[0].textContent = num(r.songs);
  E.rcardBoxes[1].textContent = num(r.artists);
  // A long number gets smaller type, so a year's minutes still fit the card.
  E.rNum.style.fontSize = `${[92, 92, 92, 92, 92, 78, 64][Math.min(6, num(r.mins).length)]}px`;
  E.bigTime.style.fontSize = r.mins >= 6000 ? "29px" : "";
}

/** The middle of something in the app, in the app's own pixels (whatever the camera's doing). */
function centre(el) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let n = el; n && n !== E.app; n = n.offsetParent) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return [x, y];
}

// ── The camera ──
function setCam(v, instant) {
  const bw = E.tf.clientWidth;
  const bh = E.tf.clientHeight;
  if (!bw || !bh) return;
  const tall = bw / bh < 1.4;
  const [x, y, w] = (tall && v.camM) || v.cam;
  // Never smaller than fills the frame, on either side.
  const s = Math.max(bw / w, bh / H, bw / W);
  const tx = clamp(bw / 2 - x * s, bw - W * s, 0);
  const ty = clamp(bh / 2 - y * s, bh - H * s, 0);
  // What the camera shows, in the app's own pixels (reactions land inside it).
  S.vis = [-tx / s, -ty / s, bw / s, bh / s];
  E.cam.classList.toggle("snap", !!instant);
  E.cam.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
}

// ── Making the app match the step you're on ──
const PAGES = { home: "pHome", songs: "pSongs", artist: "pArtist", party: "pParty" };
const NAV_OF = { home: "navHome", songs: "navSongs", artist: "navSongs", party: "navParty" };
function apply(instant) {
  const sc = SCENES[S.scene];
  const v = sc.steps[S.step].view;
  for (const k in PAGES) flag(E[PAGES[k]], v.page === k);
  for (const k of ["navHome", "navSongs", "navAlbums", "navParty"]) flag(E[k], NAV_OF[v.page] === k);
  E.app.classList.toggle("wide", v.page === "party");
  E.pbPanel.classList.toggle("hot", v.page !== "party");

  // Lucid
  const flat = v.lucid === "particles" || v.lucid === "waveform";
  flag(E.lucid, v.lucid);
  flag(E.ls0, v.lucid === "cover");
  flag(E.ls1, v.lucid === "poster");
  flag(E.ls2, v.lucid === "newspaper");
  flag(E.ls3, v.lucid === "texts");
  flag(E.ls4, v.lucid === "glass");
  flag(E.lsF, flat);
  if (v.lucid) {
    const n = LUCID.findIndex((s) => s[0] === v.lucid);
    E.lchipIco.innerHTML = icon(LUCID[n][2], 17);
    E.lchipName.innerHTML = `${LUCID[n][1]} <small>${n + 1}/7</small>`;
  }
  E.lucid.classList.toggle("duet", !!v.duet);
  S.duet = !!v.duet;
  E.lucid.classList.toggle("coverbg", sc.id === "lucid" && opt.bg === "cover");
  E.lucid.classList.toggle("quiet", sc.id === "cards");
  E.lucid.style.setProperty("--acc", COLOURS[opt.colour][0]);
  E.lucid.style.setProperty("--sb", opt.colour === "cyan" ? "#ff4fa3" : "#22e4ff");
  flag(E.mLyr, v.menu);

  // The lyric card maker
  flag(E.dlg, v.dlg);
  if (v.dlg) {
    E.cardLays.forEach((el, i) => flag(el, i === v.look));
    LOOKS.forEach((_, i) => E[`look${i}`].classList.toggle("on", i === v.look));
    E.lcard.classList.toggle("nosong", v.look === 4);
    const vid = opt.kind === "vid";
    E.lcard.classList.toggle("video", vid);
    E.kindSeg[0].classList.toggle("on", !vid);
    E.kindSeg[1].classList.toggle("on", vid);
    if (!E.dnote.classList.contains("done")) E.dnote.textContent = vid ? "8 seconds, with the song" : "1080 × 1350, for posts";
    E.dSave.textContent = vid ? "Save video" : "Save picture";
  } else E.dnote.classList.remove("done");

  // The party's game, and the phone
  flag(E.gg, v.game);
  E.gg.dataset.kind = opt.game;
  flag(E.phone, v.phone);
  flag(E.pairc, v.phone === "pair");
  if (v.phone !== "pair") flag(E.allow, false);
  if (E.phone.dataset.look !== opt.look) lastLine.phone = "";
  E.phone.dataset.look = opt.look;
  [...E.phLooks.children].forEach((el) => el.classList.toggle("on", el.dataset.look === opt.look));
  if (!v.phone && opt.paused) setPaused(false);
  if (!v.phone && opt.song) setSong(0);

  // Recap
  // (Past the new releases shelf, the Recap starts further down.)
  E.homeScroll.style.transform = v.recap === 1 || v.recap === 2 ? `translateY(${-(330 + E.otd.offsetHeight + 18 + E.newRel.offsetHeight + 22)}px)` : "";
  // On this day: the card lights up and its covers fan out.
  E.otd.classList.toggle("lit", !!v.otd);
  flag(E.rcard, v.recap >= 2);
  if (v.recap === 3) P.myRing = centre(E.myRing);
  E.rcard.style.transform = v.recap === 3 ? `translate(${(P.myRing[0] - 640).toFixed(1)}px, ${(P.myRing[1] - 392).toFixed(1)}px) scale(0.06)` : "";
  E.rcard.classList.toggle("flown", v.recap === 3);
  flag(E.rPost, v.recap === 2);
  flag(E.posted, v.recap === 3);
  E.myRing.classList.toggle("seen", v.recap !== 3);
  E.myRing.classList.toggle("fresh", v.recap === 3);

  // Stories: a friend's story with its sticker, then moments on the song that's playing
  flag(E.sv, v.story);
  if (v.story) E.sv.dataset.kind = v.story;
  E.app.classList.toggle("moments", !!v.moments);
  if (!v.moments) flag(E.moment, false);

  flag(E.dim, v.dlg || v.game || v.recap === 2 || v.phone === "pair" || v.story);
  if (sc.id !== "party") E.rxLayer.replaceChildren();
  if (!(sc.id === "library" && S.step === 1)) setQuery("", false);
  setCam(v, instant);
}

// ── Every frame: what moves by itself ──
function renderLyrics(els, L) {
  // In a duet each singer's turn (two lines) has their name over it, so turns sit a little apart.
  const gap = S.duet ? 18 : 0;
  const yOf = (n) => n * 38 + Math.floor(n / 2) * gap;
  const e = EASE.out(seg(L.local, 0, 0.45));
  const at = lerp(yOf(L.i - 1), yOf(L.i), e) - 3 * 38 - gap;
  for (const el of els) el.style.opacity = "0";
  for (let n = L.i - 3; n <= L.i + 2; n++) {
    const el = els[((n % 24) + 24) % 24];
    el.style.transform = `translateY(${(yOf(n) - at).toFixed(1)}px)`;
    const on = n === L.i;
    el.classList.toggle("on", on);
    if (on) el.style.setProperty("--p", `${(clamp(L.local / (LDUR * 0.82)) * 100).toFixed(1)}%`);
    el.style.opacity = n < L.i ? String(0.55 - (L.i - n) * 0.12) : n > L.i ? "0.5" : "1";
  }
}

// Lucid's two drawn styles, as in the app, to a made-up spectrum that follows the beat.
const DRAW = { ps: null, sparks: null };
function spectrum() {
  const beat = Math.exp(-((lt * 2.05) % 1) * 5);
  return { beat, bass: 0.22 + beat * 0.5, level: 0.4 + 0.15 * Math.sin(lt * 0.7), band: (i) => 0.28 + 0.3 * (0.5 + 0.5 * Math.sin(i * 0.45 + lt * 3.1)) * (0.6 + beat * 0.6) };
}
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const COL_A = rgbOf("#ff4fa3");
const COL_B = rgbOf("#8d5cff");
function drawWaves(ctx) {
  const { bass, level, band } = spectrum();
  const cx = 290;
  const cy = 400;
  const cr = 135;
  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";
  const low = band(2);
  const mid = band(14);
  const high = band(36);
  const base = Math.min(H - 90, cy + cr * 0.92);
  const span = 170;
  const calmFrom = (cx + cr * 1.25) / W;
  const shape = (u) => {
    const edge = Math.sin(Math.PI * u) ** 1.4;
    const k = clamp((u - calmFrom) / 0.14);
    return edge * (1 - 0.45 * k * k * (3 - 2 * k));
  };
  const layers = [
    { amp: 0.22 + low * 0.6, k: 1.6, sp: 0.55, ph: 0, tone: 0, width: 3.2, alpha: 0.95 },
    { amp: 0.15 + mid * 0.55, k: 2.7, sp: -0.8, ph: 1.7, tone: 0.35, width: 2.2, alpha: 0.75 },
    { amp: 0.1 + high * 0.75, k: 4.3, sp: 1.25, ph: 3.1, tone: 0.7, width: 1.6, alpha: 0.6 },
    { amp: 0.08 + low * 0.35, k: 1.1, sp: -0.35, ph: 4.4, tone: 1, width: 1.4, alpha: 0.5 },
    { amp: 0.06 + mid * 0.3, k: 6.2, sp: 1.9, ph: 5.2, tone: 0.5, width: 1, alpha: 0.4 },
  ];
  const pts = 120;
  layers.forEach((L, li) => {
    const c = mix(COL_A, COL_B, L.tone);
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, rgba(c, 0));
    grad.addColorStop(0.12, rgba(c, L.alpha));
    grad.addColorStop(0.55, rgba(c, L.alpha));
    grad.addColorStop(1, rgba(c, L.alpha * 0.22));
    ctx.strokeStyle = grad;
    ctx.lineWidth = L.width * (1 + bass * 0.6);
    ctx.shadowColor = rgba(c, 0.9);
    ctx.shadowBlur = li === 0 ? 18 : 8;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const u = i / pts;
      const y = base + span * shape(u) * (L.amp * Math.sin(u * Math.PI * 2 * L.k + lt * L.sp * 3 + L.ph) + band(Math.floor(Math.abs(u - 0.5) * 80)) * 0.22 * Math.sin(u * 40 + lt * 5 + li) * (li === 0 ? 1 : 0.4));
      if (i === 0) ctx.moveTo(u * W, y);
      else ctx.lineTo(u * W, y);
    }
    ctx.stroke();
    if (li === 0) {
      ctx.shadowBlur = 0;
      ctx.lineTo(W, base);
      ctx.lineTo(0, base);
      ctx.closePath();
      const fill = ctx.createLinearGradient(0, base - span, 0, base + span);
      fill.addColorStop(0, rgba(c, 0));
      fill.addColorStop(0.5, rgba(c, 0.08 + bass * 0.08));
      fill.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = fill;
      ctx.fill();
    }
  });
  ctx.shadowBlur = 0;
  const n = Math.round(level * 24);
  for (let i = 0; i < n; i++) {
    const u = (i / n + lt * 0.07) % 1;
    const L = layers[0];
    const y = base + span * shape(u) * L.amp * Math.sin(u * Math.PI * 2 * L.k + lt * L.sp * 3 + L.ph);
    ctx.fillStyle = rgba(mix(COL_A, [255, 255, 255], 0.5), 0.6 * shape(u));
    ctx.beginPath();
    ctx.arc(u * W, y, 1.5 + bass * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
}
const hash3 = (x, y, z) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
};
function noise(x, y, z) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const sm = (t) => t * t * (3 - 2 * t);
  const xf = sm(x - xi);
  const yf = sm(y - yi);
  const zf = sm(z - zi);
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return lerp(lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf), lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf), zf);
}
function drawParticles(ctx) {
  const { beat, bass, level } = spectrum();
  const cx = 290;
  const cy = 400;
  const cr = 135;
  const TONES = 5;
  const GLOWS = 3;
  const spawn = (p, anywhere) => {
    if (anywhere || Math.random() < 0.55) {
      p.x = Math.random() * W;
      p.y = Math.random() * H;
    } else {
      const a = Math.random() * Math.PI * 2;
      const r = cr * (1.05 + Math.random() * 0.35);
      p.x = cx + Math.cos(a) * r;
      p.y = cy + Math.sin(a) * r;
    }
    p.px = p.x;
    p.py = p.y;
    p.life = 0;
    p.max = 90 + Math.random() * 260;
    p.tone = Math.floor(Math.random() * TONES);
    p.sp = 0.6 + Math.random() * 0.9;
  };
  if (!DRAW.ps) {
    DRAW.ps = Array.from({ length: 1100 }, () => {
      const p = {};
      spawn(p, true);
      p.life = Math.random() * p.max;
      return p;
    });
    DRAW.sparks = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), ph: Math.random() * 6.28, sp: 0.5 + Math.random() * 2 }));
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0,0,0,0.045)";
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";
  const flare = beat > 0.75 ? beat : beat * 0.4;
  const z = lt * 0.06;
  const speed = 0.9 + level * 2.2 + bass * 3.2 + flare * 2;
  const calmFrom = Math.min(0.85, (cx + cr * 1.25) / W) * W;
  const calm = (x) => {
    const k = clamp((x - (calmFrom - 160)) / 420);
    return 1 - 0.72 * k * k * (3 - 2 * k);
  };
  const paths = Array.from({ length: TONES * GLOWS }, () => new Path2D());
  for (const p of DRAW.ps) {
    p.px = p.x;
    p.py = p.y;
    const n = noise(p.x * 0.0021, p.y * 0.0021, z) * 0.75 + noise(p.x * 0.006, p.y * 0.006, z * 2) * 0.25;
    const ang = n * Math.PI * 4;
    const dx = p.x - cx;
    const dy = p.y - cy;
    const d = Math.hypot(dx, dy) || 1;
    const pull = Math.exp(-Math.max(0, d - cr) / (cr * 1.1));
    const vx = Math.cos(ang) * (1 - pull) + (-dy / d) * pull * 1.4 + (dx / d) * pull * 0.35;
    const vy = Math.sin(ang) * (1 - pull) + (dx / d) * pull * 1.4 + (dy / d) * pull * 0.35;
    p.x += vx * speed * p.sp;
    p.y += vy * speed * p.sp;
    p.life++;
    if (p.life > p.max || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
      spawn(p, false);
      continue;
    }
    const glow = Math.sin((Math.PI * p.life) / p.max) * calm(p.x);
    const path = paths[p.tone * GLOWS + (glow > 0.66 ? 2 : glow > 0.33 ? 1 : 0)];
    path.moveTo(p.px, p.py);
    path.lineTo(p.x, p.y);
  }
  ctx.lineCap = "round";
  for (let tone = 0; tone < TONES; tone++) {
    const c = mix(mix(COL_A, COL_B, tone / (TONES - 1)), [255, 255, 255], flare * 0.35);
    const boost = 0.75 + level * 0.5 + flare * 0.6;
    ctx.lineWidth = 4 + bass * 3;
    ctx.strokeStyle = rgba(c, 0.025 * boost);
    ctx.stroke(paths[tone * GLOWS + GLOWS - 1]);
    ctx.lineWidth = 1.1 + bass * 0.7;
    for (let g = 0; g < GLOWS; g++) {
      ctx.strokeStyle = rgba(c, (0.06 + g * 0.085) * boost);
      ctx.stroke(paths[tone * GLOWS + g]);
    }
  }
  for (const sp of DRAW.sparks) {
    const a = Math.max(0, Math.sin(lt * 2 * sp.sp + sp.ph)) * 0.55;
    if (a < 0.04) continue;
    const x = sp.x * W;
    const y = sp.y * H;
    ctx.fillStyle = rgba(mix(COL_A, [255, 255, 255], 0.6), Math.min(0.8, a) * calm(x));
    const r = 0.8 + a * 1.6;
    ctx.fillRect(x - r, y - r * 0.2, r * 2, r * 0.4);
    ctx.fillRect(x - r * 0.2, y - r, r * 0.4, r * 2);
  }
  ctx.globalCompositeOperation = "source-over";
}

function tickLucid(v) {
  const L = lyricAt(lt);
  const beat = Math.exp(-((lt * 2.05) % 1) * 5);
  const pos = lt % 212;
  if (v.lucid === "cover" || v.lucid === "particles" || v.lucid === "waveform") {
    const [tEl, fEl] = E.lyBars[v.lucid === "cover" ? 0 : 1];
    tEl.textContent = mmss(pos);
    fEl.style.width = `${((pos / 212) * 100).toFixed(2)}%`;
  }
  if (v.lucid === "cover") {
    E.cover3d.style.transform = `perspective(900px) rotateY(${(Math.sin(lt * 0.9) * 10).toFixed(2)}deg) rotateX(${(Math.cos(lt * 0.7) * 5).toFixed(2)}deg) scale(${1 + beat * 0.03})`;
    if (!v.dlg)
      for (let i = 0; i < 96; i++) {
        const h = 14 + 70 * (0.5 + 0.5 * Math.sin(i * 0.37 + lt * 5)) * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.11 - lt * 1.7))) * (0.75 + beat * 0.5);
        E.ringBars[i].style.height = `${h.toFixed(1)}px`;
      }
    renderLyrics(E.lyA, L);
  } else if (v.lucid === "particles" || v.lucid === "waveform") {
    const ctx = E.canvas.getContext("2d");
    if (lastLine.canvas !== v.lucid) {
      lastLine.canvas = v.lucid;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
    }
    if (v.lucid === "particles") drawParticles(ctx);
    else drawWaves(ctx);
    renderLyrics(E.lyB, L);
  } else if (v.lucid === "poster") {
    E.gA.style.transform = `translateX(${(-lt * 22) % 400}px)`;
    E.gB.style.transform = `translateX(${-400 + ((lt * 18) % 400)}px)`;
    if (lastLine.poster !== L.i) {
      lastLine.poster = L.i;
      E.pPrev.textContent = LINES[(L.li + 7) % 8];
      E.pNext.textContent = LINES[(L.li + 1) % 8];
      E.pLine.innerHTML = wordsHtml(LINES[L.li], "w");
    }
    E.pLine.querySelectorAll(".w").forEach((w, j) => w.classList.toggle("on", j < L.words));
  } else if (v.lucid === "newspaper") {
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
      const tilt = ((L.li * 7 + j * 13) % 9) - 4;
      const u = EASE.out(clamp(k / 0.6));
      const sc = k < 0.6 ? lerp(1.9, 0.94, u) : lerp(0.94, 1, (k - 0.6) / 0.4);
      el.style.opacity = String(clamp(k / 0.25));
      el.style.transform = `rotate(${(tilt + 14 * (1 - u)).toFixed(1)}deg) translateY(${(-30 * (1 - u)).toFixed(1)}px) scale(${sc.toFixed(3)})`;
    });
  } else if (v.lucid === "texts") {
    // The last few lines stay in the chat; the one being sung arrives a word at a time.
    if (lastLine.msgs !== L.i) {
      lastLine.msgs = L.i;
      let rows = "";
      for (let n = L.i - 8; n <= L.i; n++) rows += txMsg(LINES[((n % 8) + 8) % 8], n === L.i);
      E.msgs.innerHTML = `<p class="tx-stamp">Call Me Back · now playing</p>${rows}<div class="tx-msg typing"><span class="tx-av">${QMARK}</span><span class="tx-bub"><i></i><i></i><i></i></span></div>`;
      E.txCur = E.msgs.querySelector(".tx-msg.cur");
      E.txBub = E.txCur.querySelector(".tx-bub");
      E.txWords = [...E.txBub.querySelectorAll(".w")];
      E.txPills = [...E.txBub.querySelectorAll(".tx-react")];
      E.txTyping = E.msgs.lastElementChild;
    }
    const come = EASE.out(seg(L.local, 0, 0.34));
    E.txBub.style.transform = `translateY(${((1 - come) * 14).toFixed(1)}px) scale(${lerp(0.6, 1, come).toFixed(3)})`;
    E.txBub.style.opacity = String(clamp(come * 2));
    E.txWords.forEach((w, j) => {
      const st = wordStart(j, E.txWords.length);
      w.style.display = L.local >= st ? "" : "none";
      const on = seg(L.local, st, st + 0.22);
      w.style.opacity = String(on);
      w.style.filter = on < 1 ? `blur(${((1 - on) * 3).toFixed(1)}px)` : "none";
    });
    for (const pill of E.txPills) {
      const on = EASE.back(seg(L.local, Number(pill.dataset.at), Number(pill.dataset.at) + 0.3));
      pill.style.display = on > 0 ? "" : "none";
      pill.style.transform = `scale(${on.toFixed(3)})`;
    }
    // The next line is on its way: three dots, a moment before it lands.
    const dots = EASE.out(seg(L.local, LDUR - 0.75, LDUR - 0.5));
    E.msgs.classList.toggle("typing", dots > 0);
    E.txTyping.style.height = `${(dots * 41).toFixed(1)}px`;
    E.txTyping.lastElementChild.style.transform = `scale(${lerp(0.6, 1, dots).toFixed(3)})`;
  } else if (v.lucid === "glass") {
    for (const el of E.treeEls) {
      const tr = TREES[Number(el.dataset.tree)];
      const amp = [0.8, 1.6, 2.6][tr.layer];
      const g = Math.exp(-(((lt - (tr.x / 1600) * 0.3) * 2.05) % 1) * 3);
      el.setAttribute("transform", `rotate(${(Math.sin(lt * 0.9 + tr.phase) * amp * 0.7 + g * amp * 1.1).toFixed(2)} ${tr.x.toFixed(1)} ${tr.base.toFixed(1)})`);
    }
    E.lamp.style.opacity = String(0.55 + Math.exp(-((lt * 2.05) % 1) * 3) * 0.3);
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

function tickCards(v, local) {
  const vid = opt.kind === "vid";
  const lay = E.cardLays[v.look];
  const ws = lay.querySelectorAll(".vw");
  const p = vid ? seg(local % 5, 0.4, 3.4) : 1;
  ws.forEach((w, j) => w.classList.toggle("on", !vid || j < Math.ceil(p * ws.length)));
  E.vprog.style.width = `${(vid ? seg(local % 5, 0, 4.6) * 100 : 0).toFixed(1)}%`;
  // In a video the motes drift round the words, and the trees sway.
  if (v.look === 6 && (vid || S.motes !== "still")) {
    placeMotes(vid ? local : null);
    S.motes = vid ? "moving" : "still";
  }
  if (v.look === 7 && (vid || S.sway !== "still")) {
    const AMP = [0.7, 1.4, 2.4];
    for (const el of E.cardTrees) {
      const tr = TREES[Number(el.dataset.tree)];
      const a = vid ? Math.sin(local * 0.9 * (1 + tr.layer * 0.15) + tr.phase) * AMP[tr.layer] * 0.8 : Math.sin(tr.phase) * AMP[tr.layer] * 0.4;
      el.setAttribute("transform", `rotate(${a.toFixed(2)} ${tr.x.toFixed(1)} ${tr.base.toFixed(1)})`);
    }
    S.sway = vid ? "moving" : "still";
  }
}

// ── Party reactions, as the app throws them: a burst for everyone, a different move each time ──
const rand = (a, b) => a + Math.random() * (b - a);
const pickOf = (list) => list[Math.floor(Math.random() * list.length)];
const CONFETTI = ["#ff2e88", "#22e4ff", "#ffd23f", "#b8ff3c", "#a46bff", "#ff7a1a"];
const GOLD = "#ffcf4a";
const bit = (b) => ({ dx: 0, dy: 0, sx: 0, sy: 0, rot: 0, size: 1, delay: 0, dur: 1500, wob: 0, ...b });
function bitsFor(move, combo) {
  const more = 1 + Math.min(combo, 8) * 0.12;
  const count = (k) => Math.round(k * more);
  const w = S.vis ? S.vis[2] : W;
  switch (move) {
    case "rise":
      return Array.from({ length: count(14) }, () => bit({ dx: rand(-90, 90), dy: rand(-420, -260), rot: rand(-25, 25), size: rand(0.55, 1.2), delay: rand(0, 380), dur: rand(1300, 1800), wob: rand(18, 40) }));
    case "wave":
      return Array.from({ length: count(12) }, () => bit({ dx: rand(-160, 160), dy: rand(-380, -220), rot: rand(-30, 30), size: rand(0.6, 1.15), delay: rand(0, 500), dur: rand(1600, 2100), wob: rand(30, 60) }));
    case "confetti":
      return Array.from({ length: count(34) }, () => {
        const a = -Math.PI / 2 + rand(-1.1, 1.1);
        const d = rand(180, 420);
        return bit({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, rot: rand(-900, 900), size: rand(0.6, 1.3), delay: rand(0, 120), dur: rand(1500, 2100), color: pickOf(CONFETTI) });
      });
    case "ripple":
      return Array.from({ length: 6 }, () => {
        const a = rand(0, Math.PI * 2);
        return bit({ dx: Math.cos(a) * 180, dy: Math.sin(a) * 140, rot: rand(-20, 20), size: rand(0.6, 0.9), delay: rand(150, 500), dur: 1300 });
      });
    case "blast":
    case "shake":
    case "zoom":
      return Array.from({ length: count(move === "zoom" ? 16 : 22) }, () => {
        const a = rand(0, Math.PI * 2);
        const d = rand(200, 460) * (move === "shake" ? 1.3 : 1);
        return bit({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, rot: rand(-720, 720), size: rand(0.5, 1.2), delay: rand(0, 60), dur: rand(1000, 1400) });
      });
    case "sweep": // a wall of them racing across the floor, left to right
      return Array.from({ length: count(16) }, (_, i) => bit({ sx: -w * 0.6 - rand(0, 120), dx: w * 0.6 + rand(0, 120), sy: rand(-30, 30), dy: rand(-140, -40), rot: rand(-40, 40), size: rand(0.7, 1.3), delay: i * 45 + rand(0, 60), dur: rand(1300, 1700) }));
    case "orbit": // circling the big one
      return Array.from({ length: count(8) }, (_, i) => bit({ rot: (360 / Math.max(1, count(8))) * i, dx: rand(110, 150), size: rand(0.5, 0.85), dur: 1800, delay: rand(0, 80) }));
    case "stadium": {
      // a crowd across the bottom, jumping
      const crowd = count(22);
      return Array.from({ length: crowd }, (_, i) => bit({ sx: (i / Math.max(1, crowd - 1) - 0.5) * w * 0.95, dy: -rand(70, 170), size: rand(0.7, 1.2), delay: rand(0, 400), dur: rand(1600, 2000) }));
    }
    case "conga": // a line hopping across, in step
      return Array.from({ length: count(7) }, (_, i) => bit({ sx: -w * 0.55 - i * 70, dx: w * 0.55 + 400, dy: -30, size: 1, delay: i * 90, dur: 2300 }));
    case "beat": // a few hearts on each beat
      return Array.from({ length: count(8) }, (_, i) => bit({ dx: rand(-200, 200), dy: rand(-260, -120), rot: rand(-30, 30), size: rand(0.5, 0.9), delay: (i % 2) * 520 + rand(0, 80), dur: 1300 }));
    case "slam":
      return Array.from({ length: count(10) }, () => {
        const a = rand(0, Math.PI * 2);
        return bit({ dx: Math.cos(a) * rand(160, 280), dy: Math.sin(a) * rand(100, 200), rot: rand(-180, 180), size: rand(0.5, 0.9), delay: 260, dur: 1000 });
      });
  }
  return [];
}
/** Where each move plays: some across the floor of the window, the rest anywhere. */
function placeFor(move) {
  if (move === "sweep" || move === "stadium" || move === "conga") return [50, move === "stadium" ? 94 : 84];
  if (move === "slam" || move === "zoom") return [rand(35, 65), rand(40, 55)];
  return [rand(20, 80), rand(45, 72)];
}
const RX = { last: "", at: 0, combo: 0, mine: 0, timer: 0 };
/** Someone in the party reacts. The same one again within a moment builds a combo. */
function fire(emoji, who = "You") {
  const r = REACTIONS.find((x) => x[0] === emoji);
  if (!r) return;
  const t = performance.now();
  RX.combo = emoji === RX.last && t - RX.at < 1600 ? RX.combo + 1 : 1;
  RX.last = emoji;
  RX.at = t;
  const combo = RX.combo;
  const rare = Math.random() < 1 / 14 || (combo > 1 && combo % 10 === 0);
  const move = combo >= 5 ? r[3] : pickOf(r[2]);
  const [x, y] = placeFor(move);
  // The window everyone sees is the part of the app the camera is on.
  if (S.vis) E.rxLayer.style.cssText = `inset:auto;left:${S.vis[0].toFixed(1)}px;top:${S.vis[1].toFixed(1)}px;width:${S.vis[2].toFixed(1)}px;height:${S.vis[3].toFixed(1)}px`;
  const bits = reduce ? [] : bitsFor(move, combo);
  if (rare && !reduce) for (let i = 0; i < 18; i++) bits.push(bit({ dx: rand(-260, 260), dy: rand(-300, 120), rot: rand(-600, 600), size: rand(0.5, 1), delay: rand(0, 300), dur: rand(1300, 1900), color: GOLD }));
  if (!reduce && move === "shake")
    E.rxLayer.animate([{ translate: "0 0" }, { translate: "-9px 3px" }, { translate: "9px -3px" }, { translate: "-7px 2px" }, { translate: "6px -2px" }, { translate: "-3px 1px" }, { translate: "0 0" }], { duration: 480, easing: "cubic-bezier(0.36, 0.07, 0.19, 0.97)" });
  if (!reduce && (move === "shake" || move === "zoom" || rare)) {
    const fl = document.createElement("span");
    fl.className = "flash";
    E.rxLayer.append(fl);
    setTimeout(() => fl.remove(), 460);
  }
  const floor = move === "sweep" || move === "stadium" || move === "conga";
  const el = document.createElement("div");
  el.className = `burst ${move}${rare ? " rare" : ""}`;
  el.style.cssText = `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--c:${rare ? GOLD : r[1]};--grow:${1 + Math.min(combo - 1, 8) * 0.07}`;
  el.innerHTML =
    `<span class="glow"></span><span class="ring"></span>` +
    (["ripple", "blast", "shake", "beat"].includes(move) ? `<span class="ring r2"></span>` : "") +
    (move === "ripple" || move === "beat" ? `<span class="ring r3"></span>` : "") +
    bits
      .map(
        (p) =>
          `<span class="bit${p.color ? " paper" : ""}" style="--dx:${p.dx.toFixed(0)}px;--dy:${p.dy.toFixed(0)}px;--sx:${p.sx.toFixed(0)}px;--sy:${p.sy.toFixed(0)}px;--rot:${p.rot.toFixed(0)}deg;--s:${p.size.toFixed(2)};--wob:${p.wob.toFixed(0)}px;${p.color ? `--paper:${p.color};` : ""}animation-delay:${p.delay.toFixed(0)}ms;animation-duration:${p.dur.toFixed(0)}ms">${p.color ? "" : emoji}</span>`,
      )
      .join("") +
    (move === "slam" && r[4] ? `<span class="word">${r[4]}</span>` : "") +
    (floor ? "" : `<span class="rx-big">${emoji}</span>`) +
    `<span class="who">${rare ? `<b class="tag">Rare</b>` : ""}${who}${combo > 1 ? `<b class="combo">×${combo}</b>` : ""}</span>`;
  E.rxLayer.append(el);
  while (E.rxLayer.children.length > 8) E.rxLayer.firstElementChild.remove();
  setTimeout(() => el.remove(), 2900);
  // Your own pad: a squash and a jump on each press, and your combo on its corner.
  if (who !== "You") return;
  const i = REACTS.indexOf(emoji);
  const d = E.deck[i];
  RX.mine = RX.pad === i && t - RX.padAt < 1600 ? RX.mine + 1 : 1;
  RX.pad = i;
  RX.padAt = t;
  E.deck.forEach((o) => {
    o.classList.remove("hot");
    o.querySelector(".rx-combo")?.remove();
  });
  const em = d.firstElementChild;
  em.classList.remove("pop");
  void em.offsetWidth;
  em.classList.add("pop");
  if (RX.mine > 1) {
    d.classList.add("hot");
    d.insertAdjacentHTML("beforeend", `<span class="rx-combo">×${RX.mine}</span>`);
  }
  clearTimeout(RX.timer);
  RX.timer = setTimeout(() => {
    d.classList.remove("hot");
    d.querySelector(".rx-combo")?.remove();
  }, 1600);
}
const GG_SONGS = [1, 2, 3];
const GG_PTS = [
  [840, 4.5],
  [620, 5.3],
  [0, 99],
  [480, 5.8],
];
const GG_LEN = 10.5;
function tickGame(local) {
  const r = Math.max(0, Math.floor(local / GG_LEN));
  const g = Math.max(0, local - r * GG_LEN);
  const s = SONGS[GG_SONGS[r % 3]];
  const lyric = opt.game === "lyric";
  const answer = lyric ? "not" : s[0];
  const key = `${r}:${opt.game}`;
  if (S.gg !== key) {
    S.gg = key;
    E.ggRound.textContent = `Round ${(r % 5) + 1} of 5`;
    E.ggAnsT.textContent = s[0];
    E.ggAnsA.textContent = `${s[1]} · ${s[2]}`;
    const [a, b] = PAL[s[6] % 8];
    const cv = E.ggArt.querySelector(".cv");
    cv.style.setProperty("--a", a);
    cv.style.setProperty("--b", b);
    E.ggLine.innerHTML = `<p class="b">Phone face down on the table</p><p class="l">Said you're fine, I know you're <span class="gap"></span></p>`;
    E.ggGap = E.ggLine.querySelector(".gap");
    E.ggPts.textContent = `+${GG_PTS[0][0]}`;
  }
  const playing = g >= 0.8 && g < 6.2;
  const reveal = g >= 6.2;
  const got = g >= GG_PTS[0][1];
  E.gg.classList.toggle("playing", playing);
  E.gg.classList.toggle("reveal", reveal);
  E.gg.classList.toggle("got", got && !reveal);
  E.ggRing.style.strokeDashoffset = String(g < 0.8 ? 0 : (seg(g, 0.8, 6.2) * 0.62).toFixed(3));
  E.ggTimer.textContent = g < 0.8 ? "Get ready" : reveal ? "" : `${Math.ceil(20 - seg(g, 0.8, 6.2) * 12.4)}s`;
  E.ggGrooves.style.transform = `rotate(${((lt * 120) % 360).toFixed(1)}deg)`;
  const typed = answer.slice(0, Math.floor(seg(g, 2.2, 4.1) * answer.length + 0.001));
  if (lyric) {
    E.ggIn.textContent = got ? "" : typed;
    E.ggIn.dataset.ph = got ? "Waiting for the others…" : "Type the missing word";
    E.ggGap.textContent = got || reveal ? "not" : "";
    E.ggGap.classList.toggle("won", got || reveal);
  } else {
    E.ggIn.textContent = got ? "" : typed;
    E.ggIn.dataset.ph = got ? "Waiting for the others…" : "Name that song";
  }
  const gp = seg(g, GG_PTS[0][1], GG_PTS[0][1] + 1.1);
  style(E.ggGain, { opacity: String(gp > 0 && gp < 1 ? Math.min(1, (1 - gp) * 3) : 0), transform: `translateY(${(-60 * EASE.out(gp)).toFixed(1)}px)` });
  const totals = GG_PTS.map(([pts, at], i) => (r % 5) * [760, 540, 610, 390][i] + (g >= at ? pts : 0));
  const order = totals.map((t, i) => [t, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  order.forEach(([t, i], rank) => {
    E[`ggP${i}`].style.transform = `translateY(${rank * 52}px)`;
    E[`ggS${i}`].textContent = num(t);
    E[`ggP${i}`].classList.toggle("in", g >= GG_PTS[i][1] && !reveal);
  });
}
function tickParty(v, local) {
  E.disc.style.transform = `rotate(${((lt * 90) % 360).toFixed(1)}deg)`;
  const j = S.step === 0 ? local : 99;
  for (let i = 0; i < 6; i++) {
    const p = EASE.back(seg(j, 0.3 + i * 0.12, 0.65 + i * 0.12));
    style(E[`cd${i}`], { transform: `translateY(${((1 - p) * 12).toFixed(1)}px)`, opacity: String(clamp(p)) });
  }
  let count = 0;
  [0, 1.3, 2.1, 2.9].forEach((jt, i) => {
    const p = EASE.back(seg(j, jt, jt + 0.45));
    if (j >= jt) count++;
    style(E[`per${i}`], { opacity: String(clamp(p)), transform: `scale(${lerp(0.7, 1, clamp(p, 0, 1.1)).toFixed(3)})` });
  });
  E.pCount.textContent = `${count}/4`;
  const m = S.step === 0 ? -1 : S.step === 1 ? local : 99;
  [0.5, 1.4, 2.3, 3.4].forEach((mt, i) => {
    const p = EASE.back(seg(m, mt, mt + 0.35));
    style(E[`msg${i}`], { opacity: String(clamp(p)), transform: `translateY(${((1 - clamp(p)) * 14).toFixed(1)}px)` });
  });
  // On its own, the party sends a run of reactions now and then.
  if (S.step === 1 && !reduce) {
    const n = Math.floor((local - 3.9) / 0.5);
    if (n > S.fired) {
      S.fired = n;
      // Three of the crew pile onto one (a combo), then someone throws in another.
      const round = Math.floor(n / 9);
      if (n % 9 < 3) fire(REACTS[[0, 6, 1, 3][round % 4]], ["Hazey", "Jay", "Ginge"][n % 9]);
      else if (n % 9 === 6) fire(REACTS[[2, 5, 7, 4][round % 4]], ["Jay", "Ginge", "Hazey"][round % 3]);
    }
  }
  if (v.game) tickGame(local);
}

const PAIR_CODE = "K7PQ2M";
function tickRemote(v, local) {
  let screen = "lib";
  let status = "Connected";
  if (v.phone === "pair") {
    const typed = PAIR_CODE.slice(0, Math.floor(seg(local, 0.9, 2.5) * 6 + 0.001));
    E.phCode.textContent = typed.length > 3 ? `${typed.slice(0, 3)}-${typed.slice(3)}` : typed;
    const asked = local >= 3.1;
    const allowed = local >= 4.7;
    flag(E.allow, asked && !allowed);
    E.allowYes.classList.toggle("press", local >= 4.4);
    E.phGo.classList.toggle("press", local >= 2.8 && local < 3.1);
    screen = allowed ? "lib" : asked ? "wait" : "ask";
    status = allowed ? "Connected" : asked ? "Waiting for your PC" : "Connecting…";
  } else if (v.phone === "sheet") screen = "sheet";
  else if (v.phone === "pc") screen = "pc";
  if (S.ask !== screen + status) {
    S.ask = screen + status;
    E.phone.dataset.screen = screen;
    E.phStatus.textContent = status;
    E.phPill.classList.toggle("off", status !== "Connected");
    flag(E.phHere, screen !== "pc");
    flag(E.phPc, screen === "pc");
  }
  // Control PC is a longer page than the screen: it scrolls on down to the lyric and what's next.
  const over = screen === "pc" ? Math.max(0, E.rmMain.offsetHeight - 874) : 0;
  const sy = Math.round(over * EASE.io(seg(local, 2.2, 3.5)));
  if (S.rmY !== sy) {
    S.rmY = sy;
    E.rmMain.style.transform = sy ? `translateY(${-sy}px)` : "";
  }

  // The song: where it is, and the line being sung (the phone's own lines for it).
  const len = secs(SONGS[SONG_SET[opt.song]][5]);
  const pos = lt % len;
  E.phFill.style.width = E.phSFill.style.width = E.phMiniProg.style.width = `${((pos / len) * 100).toFixed(2)}%`;
  E.phPos.textContent = E.phSPos.textContent = mmss(pos);
  const lines = PH_LINES[opt.song];
  const i = Math.floor(pos / LDUR);
  const key = `${opt.song}:${i}`;
  if (lastLine.phone !== key) {
    const fresh = !lastLine.phone || !lastLine.phone.startsWith(`${opt.song}:`);
    lastLine.phone = key;
    const text = lines[i % lines.length];
    const next = lines[(i + 1) % lines.length];
    E.phLine.textContent = E.phBig.textContent = text;
    E.phNextLine.textContent = E.phBigNext.textContent = next;
    E.phBig.classList.remove("in");
    void E.phBig.offsetWidth;
    E.phBig.classList.add("in");
    // Classic: every line of the song in a list, the one being sung held just above the middle.
    if (fresh) E.phLyIn.innerHTML = Array.from({ length: Math.ceil(len / LDUR) }, (_, k) => `<p>${lines[k % lines.length]}</p>`).join("");
    const ps = E.phLyIn.children;
    for (let k = 0; k < ps.length; k++) {
      ps[k].classList.toggle("now", k === i);
      ps[k].classList.toggle("past", k < i);
    }
    S.phNow = ps[i] ?? null;
    if (S.phNow) {
      E.phLyIn.classList.toggle("snap", fresh);
      E.phLyIn.style.transform = `translateY(${(E.phLyrics.clientHeight * 0.4 - S.phNow.offsetTop - S.phNow.offsetHeight / 2).toFixed(1)}px)`;
    }
  }
  const p = `${(clamp((pos - i * LDUR) / LDUR) * 100).toFixed(1)}%`;
  E.phBig.style.setProperty("--p", p);
  if (S.phNow) S.phNow.style.setProperty("--p", p);
}

function tickRecap(v, local) {
  const r = RANGES[opt.range];
  const since = Math.min(local, now - rangeT0);
  const grow = v.recap === 1 ? since : 99;
  E.hourEls.forEach((el, i) => (el.style.transform = `scaleY(${clamp(EASE.back(seg(grow, 0.5 + i * (0.9 / r.bars), 1.0 + i * (0.9 / r.bars))), 0, 1.2).toFixed(3)})`));
  const mins = Math.round(r.mins * EASE.out(seg(grow, 0.5, 1.9)));
  E.bigTime.textContent = `${num(Math.floor(mins / 60))} hr ${mins % 60} min`;
  if (v.recap >= 2) E.rNum.textContent = num(r.mins * EASE.out(seg(v.recap === 2 ? since : 99, 0.2, 1.3)));
}

function tickStories(v, local) {
  if (v.story) {
    // The story's own clock along the top: the poll is the first of two.
    const first = v.story === "poll";
    E.svBar0.style.width = `${first ? (seg(local, 0, 7) * 100).toFixed(1) : 100}%`;
    E.svBar1.style.width = `${first ? 0 : (seg(local, 0, 7) * 100).toFixed(1)}%`;
  }
  if (v.story === "poll") {
    // You vote for the first; the results fill in.
    const p = EASE.out(seg(local, 1.1, 2.3));
    E.po0.classList.toggle("mine", local >= 0.9);
    POLL.forEach(([, pct], i) => {
      E[`pf${i}`].style.width = `${(pct * p).toFixed(1)}%`;
      E[`pp${i}`].textContent = local >= 1.1 ? `${Math.round(pct * p)}%` : "";
    });
  } else if (v.story === "guess") {
    const typed = GUESS.typed.slice(0, Math.floor(seg(local, 0.8, 2.2) * GUESS.typed.length + 0.001));
    if (E.gIn.textContent !== typed) E.gIn.textContent = typed;
    E.sv.classList.toggle("got", local >= 2.6);
  }
  if (v.moments) {
    // The song plays on from just before Hazey's moment; it pops up as the playhead gets there.
    const pos = Math.min(211, MOMENT_AT - 3 + local);
    E.pbPos.textContent = mmss(pos);
    E.pbFill.style.width = `${((pos / 212) * 100).toFixed(2)}%`;
    flag(E.moment, pos >= MOMENT_AT);
    E.mf1.classList.toggle("hit", pos >= MOMENT_AT && pos < MOMENT_AT + 2.5);
  }
}

function tick(local) {
  const sc = SCENES[S.scene];
  const v = sc.steps[S.step].view;
  // The player bar and the panel beside it
  const pos = lt % 212;
  E.pbPos.textContent = mmss(pos);
  E.pbFill.style.width = `${((pos / 212) * 100).toFixed(2)}%`;
  if (!v.lucid && v.page !== "party" && !opt.paused)
    for (let i = 0; i < 48; i++) E[`wv${i}`].style.height = `${(8 + 34 * (0.5 + 0.5 * Math.sin(i * 0.55 + lt * 4)) * (0.55 + 0.45 * Math.sin(i * 1.7 - lt * 2.3))).toFixed(1)}px`;

  // The library's numbers count up on the first look, and are whole everywhere else.
  const c = sc.id === "library" && S.step === 0 ? EASE.out(seg(local, 0.2, 1.8)) : 1;
  if (c !== S.count) {
    S.count = c;
    E.c1.textContent = String(Math.round(600 * c));
    E.c2.textContent = String(Math.round(50 * c));
    E.c3.textContent = String(Math.round(34 * c));
  }
  if (sc.id === "library") {
    if (S.step === 1) {
      const q = opt.q ?? "back".slice(0, Math.floor(seg(local, 0.7, 1.7) * 4 + 0.001));
      if (q !== S.q) {
        S.q = q;
        setQuery(q, true);
      }
      E.caret.style.opacity = (now * 2) % 1 < 0.6 ? "1" : "0";
    }
  }
  if (v.lucid && !(v.dlg && S.still)) {
    tickLucid(v);
    S.still = true;
  }
  if (v.dlg) tickCards(v, local);
  if (sc.id === "party") tickParty(v, local);
  if (v.phone) tickRemote(v, local);
  if (v.recap) tickRecap(v, local);
  if (sc.id === "stories") tickStories(v, local);
}

// ── The page around the app: the words, the buttons, the scroll ──
function mount(root) {
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("ready");
  const host = root.querySelector("[data-stage]");
  host.innerHTML = `<div class="tf-stage">${buildApp()}</div>`;
  root.querySelectorAll("[data-k]").forEach((el) => (E[el.dataset.k] = el));
  E.tf = host;
  prepare();

  const pin = root.querySelector(".tour-pin");
  const shell = root.querySelector(".tf-shell");
  const copies = SCENES.map((sc) => root.querySelector(`.tc[data-scene="${sc.id}"]`));

  // The words: each one rises into place when its scene arrives.
  copies.forEach((tc) => {
    let i = 0;
    const split = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part.trim()) return frag.append(part);
            const w = document.createElement("span");
            w.className = "w";
            w.innerHTML = `<span style="--i:${i++}">${part}</span>`;
            frag.append(w);
          });
          child.replaceWith(frag);
        } else split(child);
      }
    };
    split(tc.querySelector("h2"));
  });

  // The buttons under them: the steps, then the options.
  const btn = (attrs, label) => `<button type="button" ${attrs}>${label}</button>`;
  SCENES.forEach((sc, si) => {
    const tc = copies[si];
    let html = `<div class="t-steps" role="group" aria-label="${sc.name}: what to show">${sc.steps.map((st, k) => btn(`data-step="${k}"`, st.label)).join("")}</div>`;
    for (const o of sc.opts ?? []) {
      const when = o.when ? ` data-when="${o.when.join(" ")}"` : "";
      if (o.kind === "field")
        html += `<label class="t-opt t-field"${when}><span>${o.label}</span><span class="box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" data-opt="${o.key}" placeholder="${o.hint}" maxlength="18" autocomplete="off" spellcheck="false" enterkeyhint="search" /></span></label>`;
      else
        html += `<div class="t-opt t-${o.kind}"${when} role="group" aria-label="${o.label}"><span>${o.label}</span><div>${o.values
          .map(([val, label, colour]) => btn(`data-opt="${o.key}" data-val="${val}"${colour ? ` style="--c:${colour}" aria-label="${label}" title="${label}"` : ""}`, colour ? "" : label))
          .join("")}</div></div>`;
    }
    tc.querySelector(".t-ui").innerHTML = html;
  });

  // The rail: one dot per scene.
  const rail = root.querySelector(".tour-rail");
  rail.innerHTML = SCENES.map((sc, i) => `<button type="button" data-scene="${i}" aria-label="${sc.name}"><i></i><span>${sc.name}</span></button>`).join("");
  const worlds = root.querySelector(".tour-worlds");
  worlds.innerHTML = SCENES.map((sc) => `<i style="--a:${sc.a};--b:${sc.b}"></i>`).join("");

  // How far down the page each step starts, in screens.
  const marks = [];
  let total = 0;
  SCENES.forEach((sc, si) =>
    sc.steps.forEach((st, k) => {
      marks.push({ si, k, at: total });
      total += st.len;
    }),
  );
  let vh = 1;
  const measure = () => {
    vh = window.innerHeight;
    root.style.height = `${Math.round((total + 1) * vh)}px`;
  };
  const topOf = () => root.getBoundingClientRect().top + window.scrollY;
  const scrollToStep = (si, k) => {
    const m = marks.find((x) => x.si === si && x.k === k);
    window.scrollTo({ top: topOf() + (m.at + 0.02) * vh + 1, behavior: reduce ? "auto" : "smooth" });
  };

  const paint = () => {
    const sc = SCENES[S.scene];
    root.dataset.scene = sc.id;
    root.style.setProperty("--wa", sc.a);
    root.style.setProperty("--wb", sc.b);
    copies.forEach((tc, i) => {
      flag(tc, i === S.scene);
      tc.inert = i !== S.scene;
    });
    [...worlds.children].forEach((el, i) => flag(el, i === S.scene));
    [...rail.children].forEach((el, i) => {
      flag(el, i === S.scene);
      el.setAttribute("aria-current", i === S.scene ? "true" : "false");
    });
    const tc = copies[S.scene];
    tc.querySelectorAll("[data-step]").forEach((b) => {
      const on = Number(b.dataset.step) === S.step;
      flag(b, on);
      b.setAttribute("aria-pressed", String(on));
      const row = b.parentElement;
      if (on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    });
    tc.querySelectorAll("[data-when]").forEach((el) => (el.hidden = !el.dataset.when.split(" ").includes(String(S.step))));
    tc.querySelectorAll("button[data-opt]").forEach((b) => {
      const on = opt[b.dataset.opt] === b.dataset.val;
      flag(b, on);
      b.setAttribute("aria-pressed", String(on));
    });
  };
  const go = (si, k, instant) => {
    if (si === S.scene && k === S.step) return;
    S.scene = si;
    S.step = k;
    S.t0 = now;
    S.fired = -1;
    S.gg = S.ask = "";
    S.q = null;
    S.still = false;
    lastLine = {};
    apply(instant);
    paint();
    // With less motion the clock isn't running, so draw the step as it ends up.
    if (reduce) tick(99);
  };
  const change = () => {
    apply();
    paint();
  };

  // Scrolling: which step, and how far the app has risen into place.
  let rise = -1;
  const onScroll = () => {
    const top = root.getBoundingClientRect().top;
    const y = clamp(-top / vh, 0, total - 0.001);
    let m = marks[0];
    for (const x of marks) if (y >= x.at) m = x;
    go(m.si, m.k, S.scene < 0);
    const r = reduce ? 1 : clamp(1 - top / vh);
    if (r !== rise) {
      rise = r;
      shell.style.setProperty("--rise", r.toFixed(3));
    }
    document.body.classList.toggle("scrolled", window.scrollY > 24);
    document.body.classList.toggle("in-tour", top < vh * 0.5 && top > -(total + 0.4) * vh);
  };

  // Pressing things.
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-step],[data-opt],[data-scene],[data-k],[data-r],[data-src],[data-look]");
    if (!t || !root.contains(t)) return;
    const sc = SCENES[S.scene];
    if (t.dataset.step != null && t.closest(".tc")) return scrollToStep(S.scene, Number(t.dataset.step));
    if (t.closest(".tour-rail")) return scrollToStep(Number(t.dataset.scene), 0);
    if (t.matches("button[data-opt]")) {
      if (t.dataset.opt === "react") return fire(t.dataset.val);
      opt[t.dataset.opt] = t.dataset.val;
      if (t.dataset.opt === "range") {
        opt.range = "";
        setRange(t.dataset.val);
      }
      S.gg = "";
      return change();
    }
    // Inside the app itself.
    if (t.dataset.r) {
      setRange(t.dataset.r);
      return paint();
    }
    if (t.dataset.src) {
      E.mLyr.querySelectorAll("[data-src]").forEach((el) => el.classList.toggle("hot", el === t));
      E.srcLabel.textContent = `Lyrics from ${t.dataset.src}`;
      return;
    }
    if (t.dataset.look && t.closest(".tf-phone")) {
      opt.look = t.dataset.look;
      return change();
    }
    const k = t.dataset.k ?? "";
    const stepOf = (id, n) => scrollToStep(SCENES.findIndex((x) => x.id === id), n);
    if (k === "navHome") return stepOf("library", 0);
    if (k === "navSongs") return stepOf("library", 1);
    if (k === "navParty") return stepOf("party", 0);
    if (k === "lchip" || k === "lchipName" || k === "lchipIco") {
      const n = sc.id === "lucid" ? (S.step + 1) % 7 : 1;
      return stepOf("lucid", n);
    }
    if (k.startsWith("look")) return stepOf("cards", Number(k.slice(4)));
    if (k.startsWith("deck")) return fire(REACTS[Number(k.slice(4))]);
    if (k.startsWith("sh_")) {
      const name = { ig: "Instagram", tt: "TikTok", sc: "Snapchat", x: "X" }[k.slice(3)];
      E.dnote.classList.add("done");
      E.dnote.innerHTML = `${icon("check", 15)} Copied and saved. Paste it into ${name}.`;
      return;
    }
    if (k === "otd" || k === "otdPlay") return stepOf("recap", 0);
    if (k === "shareRecap") return stepOf("recap", 2);
    if (k === "rPost") return stepOf("recap", 3);
    if (k === "phHere" || k === "phDown") return stepOf("remote", 1);
    if (k === "phMini" || k === "phMiniT" || k === "phMiniA") return stepOf("remote", 2);
    if (k === "phPc") return stepOf("remote", 3);
    if (k === "phPlay" || k === "phSPlay" || k === "phMiniPlay" || k === "pbPlay") return setPaused(!opt.paused);
    if (k === "phNext" || k === "phSNext") return setSong(opt.song + 1);
    if (k === "phPrev" || k === "phSPrev") return setSong(opt.song - 1);
    if (k === "phShuf" || k === "phSShuf" || k === "phRep") return t.classList.toggle("on");
    if (k.startsWith("phUpRow")) {
      setSong(opt.song + Number(k.slice(7)));
      return setPaused(false);
    }
    if (k.startsWith("phRow")) {
      setSong(Number(k.slice(5)));
      return setPaused(false);
    }
  });
  E.dlg.querySelector(".tf-lines").addEventListener("click", (e) => {
    const i = E.lineEls.indexOf(e.target.closest("span"));
    if (i >= 0) setCardLine(i);
  });
  E.kindSeg.forEach((el, i) =>
    el.addEventListener("click", () => {
      opt.kind = i ? "vid" : "pic";
      change();
    }),
  );
  E.pSongs.querySelector(".tf-artists").addEventListener("click", () => scrollToStep(0, 2));
  E.pParty.querySelector(".tf-game").addEventListener("click", () => scrollToStep(4, 2));
  root.addEventListener("input", (e) => {
    if (e.target.dataset.opt !== "q") return;
    opt.q = e.target.value;
    S.q = null;
  });

  // The clock: runs only while the app is on screen.
  let raf = 0;
  let last = 0;
  let seen = false;
  const frame = (ms) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (ms - last) / 1000);
    last = ms;
    now += dt;
    if (!opt.paused) lt += dt;
    tick(reduce ? 99 : now - S.t0);
  };
  const run = (on) => {
    cancelAnimationFrame(raf);
    if (!on || document.hidden) return;
    if (reduce) return tick(99);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([en]) => {
    seen = en.isIntersecting;
    run(seen);
  }).observe(pin);
  document.addEventListener("visibilitychange", () => run(seen));
  new ResizeObserver(() => {
    measure();
    onScroll();
    if (S.scene >= 0) setCam(SCENES[S.scene].steps[S.step].view, true);
    if (reduce) tick(99);
  }).observe(host);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    onScroll();
  });

  const start = () => {
    measure();
    onScroll();
    // Draw every scene once while it's still below the fold, so none stalls when it first shows.
    if (!reduce && root.getBoundingClientRect().top > vh * 0.8) {
      const here = [S.scene, S.step];
      const q = marks.slice();
      const warm = () => {
        const m = q.shift();
        if (!m || root.getBoundingClientRect().top < vh * 0.8) return go(here[0], here[1], true);
        go(m.si, m.k, true);
        tick(1);
        requestAnimationFrame(warm);
      };
      requestAnimationFrame(warm);
    } else if (reduce) tick(99);
  };
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else start();

  // For checking a scene by hand: element.tourGo("party", 2).
  root.tourGo = (id, k = 0) => scrollToStep(SCENES.findIndex((x) => x.id === id), k);
}

// ── The rest of the page: the top bar, Remote's code box, and the small demos ──
function page() {
  document.documentElement.classList.add("js");
  // The row of bars along the floor of the opening.
  const sky = document.querySelector("[data-sky]");
  if (sky) {
    const r = rng(41);
    const n = window.innerWidth < 700 ? 26 : 54;
    sky.innerHTML = Array.from({ length: n }, (_, i) => {
      const hill = 0.45 + 0.55 * Math.abs(Math.sin((i / n) * Math.PI * 2.5 + 0.6));
      return `<i style="--h:${(22 + 78 * hill * (0.55 + r() * 0.45)).toFixed(0)};--d:${(0.55 + r() * 0.9).toFixed(2)}s;--dl:${(-r() * 2).toFixed(2)}s"></i>`;
    }).join("");
  }
  const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Things further down rise in as they arrive (and the ones that move start moving).
  const io = new IntersectionObserver(
    (ens) => {
      for (const en of ens)
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
    },
    { threshold: 0.2 },
  );
  document.querySelectorAll("[data-rise]").forEach((el) => io.observe(el));

  // The equalizer tile: press a preset and the curve moves.
  const eq = document.querySelector("[data-eq]");
  if (eq) {
    const PRESETS = {
      "Bass boost": [8, 7, 5, 2, 0, 0, 0, 1, 1, 1],
      Rock: [5, 4, 2, -1, -2, 0, 2, 4, 5, 5],
      Vocal: [-3, -2, 0, 2, 5, 5, 4, 2, 0, -1],
      "Lo-fi": [4, 3, 1, 0, -1, -1, -3, -5, -6, -7],
      Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    };
    const bars = eq.querySelector(".bands");
    bars.innerHTML = PRESETS.Flat.map(() => "<i><b></b></i>").join("");
    const chips = eq.querySelector(".presets");
    chips.innerHTML = Object.keys(PRESETS)
      .map((n) => `<button type="button" aria-pressed="false">${n}</button>`)
      .join("");
    let auto = 0;
    const pick = (name) => {
      [...chips.children].forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === name)));
      [...bars.children].forEach((el, i) => el.style.setProperty("--g", String(PRESETS[name][i])));
    };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      clearInterval(auto);
      pick(b.textContent);
    });
    const names = Object.keys(PRESETS);
    let n = 0;
    pick(names[0]);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto = setInterval(() => pick(names[++n % 4]), 2600);
  }

  // Remote: type your code here and go straight in (or just open it, if you're signed in).
  const form = document.querySelector("[data-pair]");
  if (form) {
    let signedIn = false;
    try {
      signedIn = Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k));
    } catch {
      /* private window: ask for the code */
    }
    const input = form.querySelector("input");
    const open = form.parentElement.querySelector("[data-open-remote]");
    const err = form.querySelector(".err");
    if (signedIn) {
      form.hidden = true;
      open.textContent = "Open your Remote";
      open.classList.remove("ghost");
      open.classList.add("only");
    }
    const clean = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    input.addEventListener("input", () => {
      const c = clean(input.value);
      input.value = c.length > 3 ? `${c.slice(0, 3)}-${c.slice(3)}` : c;
      form.classList.remove("bad");
      err.hidden = true;
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const c = clean(input.value);
      if (c.length !== 6) {
        form.classList.remove("bad");
        void form.offsetWidth;
        form.classList.add("bad");
        err.hidden = false;
        return input.focus();
      }
      // Handed over in this tab's own storage, so the code is never in an address.
      try {
        sessionStorage.setItem("tune.pairCode", c);
      } catch {
        /* the remote page will ask again */
      }
      location.href = "/remote";
    });
  }
}

const root = document.querySelector("[data-tour]");
if (root) mount(root);
page();
