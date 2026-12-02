// Tune! on your phone: your PC's library, played here, or Tune! on the PC controlled from here.
//
// Nothing is stored online. The page finds Tune! on your PC through a channel named from the
// code in Tune!'s QR code (a hash of it, so the code itself never leaves this phone), they
// agree a direct connection (WebRTC), and from then on everything goes straight between this
// phone and the PC: the library, covers, lyrics and the songs themselves. Tune! has to be
// running on the PC (the tray is fine).

const SUPABASE = "https://dhawbwlaiypaddpnjaav.supabase.co";
const KEY = "sb_publishable_j261GWZGiPVW8MXbR-1nXQ_Q0VWXuym";
const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/+esm";
const ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] }];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const time = (t) => {
  if (!isFinite(t) || t < 0) t = 0;
  return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
};
const PLAY = '<path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>';
const PAUSE = '<rect fill="currentColor" x="6.5" y="5" width="4" height="14" rx="1.2"/><rect fill="currentColor" x="13.5" y="5" width="4" height="14" rx="1.2"/>';

// ── The code: from the QR code's link (after the #), or typed in once and remembered ──
function readKey() {
  const fromLink = new URLSearchParams(location.hash.slice(1)).get("k") || new URLSearchParams(location.search).get("k") || "";
  let key = fromLink.replace(/\s+/g, "");
  try {
    if (key) localStorage.setItem("tune.remoteCode", key);
    else key = localStorage.getItem("tune.remoteCode") || "";
  } catch (e) {}
  // Out of the address bar, so it isn't shared by accident with the page link.
  if (fromLink) history.replaceState(null, "", location.pathname);
  return key;
}

function ask(why) {
  $("app").classList.add("asking");
  $("ask").hidden = false;
  $("note").hidden = true;
  $("status").textContent = "Not connected";
  document.body.classList.add("off");
  if (why) $("askwhy").textContent = why;
}
$("ask").onsubmit = (e) => {
  e.preventDefault();
  const c = $("code").value.replace(/\s+/g, "");
  if (!c) return;
  try {
    localStorage.setItem("tune.remoteCode", c);
  } catch (e) {}
  location.reload();
};

// ── The connection to Tune! ──
async function channelName(key) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`tune-remote:${key}`));
  return `remote-${[...new Uint8Array(d)].slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

class Link {
  constructor(key) {
    this.key = key;
    this.me = crypto.getRandomValues(new Uint32Array(2)).join("-");
    this.pending = new Map();
    this.files = new Map();
    this.nextId = 1;
    this.dc = null;
    this.pc = null;
    this.onState = () => {};
    this.onStatus = () => {};
    this.readyWaiters = [];
  }

  async start() {
    const { createClient } = await import(LIB);
    this.sb = createClient(SUPABASE, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    this.ch = this.sb.channel(await channelName(this.key), { config: { broadcast: { self: false } } });
    this.ch.on("broadcast", { event: "signal" }, ({ payload }) => this.signal(payload));
    await new Promise((ok) => this.ch.subscribe((s) => s === "SUBSCRIBED" && ok()));
    this.dial();
  }

  send(sig) {
    this.ch?.send({ type: "broadcast", event: "signal", payload: sig });
  }

  // A fresh connection: offer it, and keep offering until Tune! answers (it may not be open).
  async dial() {
    clearTimeout(this.retry);
    this.pc?.close();
    this.answered = false;
    this.onStatus("connecting");
    const pc = new RTCPeerConnection({ iceServers: ICE });
    this.pc = pc;
    const dc = pc.createDataChannel("tune", { ordered: true });
    dc.binaryType = "arraybuffer";
    this.dc = dc;
    dc.onopen = () => {
      clearTimeout(this.retry);
      this.onStatus("connected");
      for (const w of this.readyWaiters.splice(0)) w();
    };
    dc.onclose = () => {
      if (this.pc !== pc) return;
      this.onStatus("lost");
      this.retry = setTimeout(() => this.dial(), 2000);
    };
    dc.onmessage = (m) => this.message(m.data);
    pc.onconnectionstatechange = () => {
      if (this.pc === pc && pc.connectionState === "failed") {
        this.onStatus("lost");
        this.retry = setTimeout(() => this.dial(), 2000);
      }
    };
    await pc.setLocalDescription(await pc.createOffer());
    // All of this phone's addresses go in the offer (no trickling them one by one).
    await new Promise((ok) => {
      if (pc.iceGatheringState === "complete") return ok();
      pc.addEventListener("icegatheringstatechange", () => pc.iceGatheringState === "complete" && ok());
      setTimeout(ok, 2500);
    });
    if (this.pc !== pc) return;
    const sdp = pc.localDescription.sdp;
    let tries = 0;
    const knock = () => {
      if (this.pc !== pc || this.answered) return;
      this.send({ t: "offer", from: this.me, sdp });
      if (++tries === 4) this.onStatus("away");
      this.retry = setTimeout(knock, tries < 4 ? 2500 : 5000);
    };
    knock();
  }

  async signal(sig) {
    if (!this.pc || sig.to !== this.me) return;
    if (sig.t === "answer" && !this.answered) {
      this.answered = true;
      clearTimeout(this.retry);
      await this.pc.setRemoteDescription({ type: "answer", sdp: sig.sdp }).catch(() => {});
      // Not open within a while (a network that blocks direct connections): try again.
      const pc = this.pc;
      this.retry = setTimeout(() => {
        if (this.pc === pc && this.dc?.readyState !== "open") {
          this.onStatus("away");
          this.dial();
        }
      }, 12000);
    }
  }

  ready() {
    if (this.dc?.readyState === "open") return Promise.resolve();
    return new Promise((ok) => this.readyWaiters.push(ok));
  }

  message(data) {
    if (typeof data !== "string") {
      const id = new DataView(data).getUint32(0, true);
      this.files.get(id)?.parts.push(data.slice(4));
      return;
    }
    let m;
    try {
      m = JSON.parse(data);
    } catch (e) {
      return;
    }
    if (m.push === "state") return this.onState(m.state);
    const p = this.pending.get(m.id);
    if (!p) return;
    if (m.head) {
      this.files.set(m.id, { parts: [], type: m.head.type });
      return;
    }
    this.pending.delete(m.id);
    if (m.error) return p.no(new Error(m.error));
    if (m.end) {
      const f = this.files.get(m.id);
      this.files.delete(m.id);
      return p.ok(new Blob(f ? f.parts : [], { type: f?.type || "" }));
    }
    p.ok(m.data);
  }

  /** Asks Tune! for something; waits for the connection first. */
  async request(op, args = {}) {
    await this.ready();
    const id = this.nextId++;
    return new Promise((ok, no) => {
      this.pending.set(id, { ok, no });
      this.dc.send(JSON.stringify({ id, op, ...args }));
    });
  }
}

const key = readKey();
const link = key ? new Link(key) : null;

// Covers and songs arrive as files over the connection; kept as blob URLs (a few songs, many covers).
const covers = new Map();
function coverUrl(c, small) {
  if (!c || !link) return Promise.resolve("");
  const k = `${c}${small ? "_s" : ""}`;
  if (!covers.has(k))
    covers.set(
      k,
      link
        .request("file", { what: "cover", key: c, small: !!small })
        .then((b) => URL.createObjectURL(b))
        .catch(() => ""),
    );
  return covers.get(k);
}
const songs = new Map();
function songUrl(id) {
  if (!songs.has(id)) {
    songs.set(
      id,
      link.request("file", { what: "song", songId: id }).then((b) => URL.createObjectURL(b)),
    );
    // Only the last few kept (songs are big).
    while (songs.size > 4) {
      const [old, p] = songs.entries().next().value;
      songs.delete(old);
      p.then((u) => URL.revokeObjectURL(u)).catch(() => {});
    }
  }
  return songs.get(id);
}
/** Fills in the covers of images drawn with data-c (a few at a time). */
function hydrate(root) {
  for (const img of root.querySelectorAll("img[data-c]:not([src])")) {
    coverUrl(img.dataset.c, img.dataset.s === "1").then((u) => {
      if (u) img.src = u;
    });
  }
}

if (!link) ask();
else {
  link.onStatus = (s) => {
    const text = { connecting: "Connecting…", connected: "Connected", lost: "Reconnecting…", away: "Can't reach Tune!" }[s];
    $("status").textContent = text;
    document.body.classList.toggle("off", s !== "connected");
    if (s === "away" && !songsList) $("list").innerHTML = `<p class="empty">Can't reach Tune! on your PC. Make sure it's open (the tray is fine) and that “Your library on your phone” is on in Settings → You and friends.</p>`;
  };
  link.start().catch(() => ask("Couldn't connect. Check your internet connection and try again."));
}

// ════════ Controlling Tune! on the PC ════════
let s = null;
let gotAt = 0;
let artKey;
let dragging = false;
let volBusyUntil = 0;

function send(cmd, arg) {
  if (navigator.vibrate) navigator.vibrate(8);
  link?.request("cmd", { cmd, arg }).catch(() => {});
}
function position() {
  if (!s) return 0;
  const p = s.position + (s.playing ? (Date.now() - gotAt) / 1000 : 0);
  return Math.min(p, s.duration || p);
}
function renderPc() {
  $("app").classList.toggle("locked", !!s?.locked);
  $("note").hidden = !s?.locked;
  $("note").textContent = s?.locked ? "You're a guest in a Listening Party, so only the host can change what's playing." : "";
  $("title").textContent = s?.title || "Nothing playing";
  $("artist").textContent = s?.title ? [s.artist, s.album].filter(Boolean).join(" · ") || "Unknown artist" : "Pick something in Tune!";
  if (document.body.dataset.mode === "pc") document.title = s?.title ? `${s.title} · Tune!` : "Tune!";
  $("playicon").innerHTML = s?.playing ? PAUSE : PLAY;
  $("shuffle").classList.toggle("on", !!s?.shuffle);
  $("repeat").classList.toggle("on", s?.repeat && s.repeat !== "off");
  if (s?.tint) document.documentElement.style.setProperty("--tint", s.tint);
  if ((s?.art ?? null) !== artKey) {
    artKey = s?.art ?? null;
    const img = $("art");
    if (artKey) {
      coverUrl(artKey, false).then((u) => {
        if (u) {
          img.src = u;
          img.hidden = false;
          $("noart").hidden = true;
        }
      });
    } else {
      img.hidden = true;
      $("noart").hidden = false;
    }
  }
  if (Date.now() > volBusyUntil && s) $("vol").value = Math.round((s.volume ?? 0.8) * 100);
  const hasLyric = !!(s?.line || s?.nextLine);
  $("lyric").hidden = !hasLyric;
  $("line").textContent = s?.line || "♪";
  $("nextline").textContent = s?.nextLine || "";
  const up = $("up");
  up.textContent = "";
  for (const e of s?.upNext ?? []) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    const t = document.createElement("b");
    t.textContent = e.title;
    const a = document.createElement("span");
    a.textContent = e.artist || "";
    b.append(t, a);
    b.onclick = () => send("jump", e.uid);
    li.append(b);
    up.append(li);
  }
  $("uptitle").hidden = !s?.upNext?.length;
}
function tick() {
  if (s && !dragging) {
    const p = position();
    $("fill").style.width = s.duration ? `${Math.min(100, (p / s.duration) * 100)}%` : "0";
    $("pos").textContent = time(p);
    $("dur").textContent = time(s.duration || 0);
  }
  requestAnimationFrame(tick);
}
if (link) {
  link.onState = (state) => {
    s = state;
    gotAt = Date.now();
    renderPc();
  };
}
$("toggle").onclick = () => {
  if (s) {
    s.position = position();
    gotAt = Date.now();
    s.playing = !s.playing;
    renderPc();
  }
  send("toggle");
};
$("next").onclick = () => send("next");
$("prev").onclick = () => send("prev");
$("shuffle").onclick = () => send("shuffle");
$("repeat").onclick = () => send("repeat");
$("vol").oninput = (e) => {
  volBusyUntil = Date.now() + 1500;
  send("volume", Number(e.target.value) / 100);
};
{
  const bar = $("bar");
  const at = (e) => {
    const r = bar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  };
  bar.onpointerdown = (e) => {
    if (!s?.duration) return;
    dragging = true;
    bar.setPointerCapture(e.pointerId);
    $("fill").style.width = `${at(e) * 100}%`;
    $("pos").textContent = time(at(e) * s.duration);
  };
  bar.onpointermove = (e) => {
    if (!dragging) return;
    $("fill").style.width = `${at(e) * 100}%`;
    $("pos").textContent = time(at(e) * s.duration);
  };
  bar.onpointerup = (e) => {
    if (!dragging) return;
    dragging = false;
    const t = at(e) * s.duration;
    s.position = t;
    gotAt = Date.now();
    send("seek", t);
  };
}
tick();

// ════════ On this phone: the PC's library, played here ════════
const audio = $("audio");
const thumb = (c, small = true) => `<span class="thumb">${c ? `<img loading="lazy" decoding="async" alt="" data-c="${esc(c)}" data-s="${small ? 1 : 0}">` : ""}</span>`;

function setMode(m) {
  document.body.dataset.mode = m;
  for (const b of document.querySelectorAll(".modes button")) b.classList.toggle("on", b.dataset.mode === m);
  try {
    localStorage.setItem("tune.remoteMode", m);
  } catch (e) {}
  if (m === "pc") renderPc();
  else load();
}
for (const b of document.querySelectorAll(".modes button")) b.onclick = () => setMode(b.dataset.mode);

let songsList = null;
let byId = new Map();
let playlists = null;
let tab = "songs";
let open = null;
let shown = [];
let limit = 0;
async function load() {
  if (!link || songsList) return render();
  $("list").innerHTML = `<p class="empty">Getting your library…</p>`;
  try {
    songsList = await link.request("library");
    byId = new Map(songsList.map((x) => [x.id, x]));
    render();
    restore();
  } catch (e) {
    $("list").innerHTML = `<p class="empty">Couldn't get your library from Tune!.</p>`;
  }
}
async function loadPlaylists() {
  if (playlists) return;
  try {
    playlists = await link.request("playlists");
  } catch (e) {
    playlists = [];
  }
}
const words = (x) => x.toLowerCase();
function matches(x, text) {
  if (!text) return true;
  const hay = words(`${x.t} ${x.a ?? ""} ${x.al ?? ""}`);
  return text.split(/\s+/).every((w) => hay.includes(w));
}
function albums() {
  const map = new Map();
  for (const x of songsList) {
    if (!x.al) continue;
    const k = `${x.al}|${x.aa || x.a || ""}`.toLowerCase();
    if (!map.has(k)) map.set(k, { title: x.al, artist: x.aa || x.a, c: x.c, list: [] });
    const a = map.get(k);
    a.list.push(x);
    if (!a.c && x.c) a.c = x.c;
  }
  return [...map.values()].sort((a, b) => (a.artist || "").localeCompare(b.artist || "") || a.title.localeCompare(b.title));
}
function songRow(x, i) {
  return `<button class="song${current && current.id === x.id ? " now" : ""}" data-i="${i}">${thumb(x.c)}<span class="txt"><b>${esc(x.t)}</b><span>${esc(x.a || "Unknown artist")}</span></span><span class="len">${x.d ? time(x.d) : ""}</span></button>`;
}
async function render() {
  if (!songsList) return;
  const text = $("q").value.trim().toLowerCase();
  for (const b of document.querySelectorAll(".tabs button")) b.classList.toggle("on", b.dataset.tab === tab);
  $("back").hidden = !open;
  $("tabs").hidden = !!open;
  $("gtitle").hidden = !open;
  if (open) $("gtitle").textContent = open.title;
  if (open || tab === "songs") {
    shown = (open ? open.list : songsList).filter((x) => matches(x, text));
    limit = 80;
    drawSongs();
  } else if (tab === "albums") {
    const list = albums().filter((a) => !text || words(`${a.title} ${a.artist ?? ""}`).includes(text));
    $("list").innerHTML = list.length
      ? `<div class="albums">${list.map((a, i) => `<button class="album" data-a="${i}">${thumb(a.c, false)}<b>${esc(a.title)}</b><span>${esc(a.artist || "Various artists")}</span></button>`).join("")}</div>`
      : `<p class="empty">No albums.</p>`;
    for (const b of $("list").querySelectorAll(".album")) b.onclick = () => openGroup(list[+b.dataset.a].title, list[+b.dataset.a].list);
    hydrate($("list"));
  } else {
    await loadPlaylists();
    const list = playlists.filter((p) => !text || words(p.name).includes(text));
    $("list").innerHTML = list.length
      ? `<div class="rows">${list
          .map((p, i) => {
            const first = p.ids.map((id) => byId.get(id)).find((x) => x && x.c);
            return `<button class="song" data-p="${i}">${thumb(first && first.c)}<span class="txt"><b>${esc(p.name)}</b><span>${p.ids.length} songs</span></span><span></span></button>`;
          })
          .join("")}</div>`
      : `<p class="empty">No playlists yet.</p>`;
    for (const b of $("list").querySelectorAll("[data-p]")) {
      const p = list[+b.dataset.p];
      b.onclick = () => openGroup(p.name, p.ids.map((id) => byId.get(id)).filter(Boolean));
    }
    hydrate($("list"));
  }
}
function drawSongs() {
  const part = shown.slice(0, limit);
  $("list").innerHTML = part.length ? `<div class="rows">${part.map(songRow).join("")}</div>` : `<p class="empty">Nothing here.</p>`;
  for (const b of $("list").querySelectorAll(".song")) b.onclick = () => playList(shown, +b.dataset.i);
  hydrate($("list"));
}
new IntersectionObserver((e) => {
  if (e[0].isIntersecting && (open || tab === "songs") && limit < shown.length) {
    limit += 120;
    drawSongs();
  }
}).observe($("more"));
function openGroup(title, list) {
  open = { title, list };
  $("q").value = "";
  render();
  scrollTo({ top: 0 });
}
$("back").onclick = () => {
  open = null;
  render();
};
for (const b of document.querySelectorAll(".tabs button")) {
  b.onclick = () => {
    tab = b.dataset.tab;
    render();
  };
}
$("q").oninput = () => render();

// ── Playing ──
let queue = [];
let at = -1;
let current = null;
let shuffle = false;
let lyrics = null;
function playList(list, i) {
  queue = list.slice();
  at = i;
  if (shuffle) shuffleRest();
  start();
}
function shuffleRest() {
  const rest = queue.slice(at + 1);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  queue = queue.slice(0, at + 1).concat(rest);
}
// Counting what's listened to here, for Tune!'s history on the PC (Recap, streaks, play counts).
let session = null;
let lastT = null;
function beginSession() {
  session = current ? { id: current.id, at: Math.floor(Date.now() / 1000), secs: 0, dur: current.d || 0 } : null;
  lastT = null;
}
function countListening() {
  if (!session || audio.paused) {
    lastT = null;
    return;
  }
  const t = audio.currentTime;
  if (lastT != null && t > lastT && t - lastT < 2) session.secs += t - lastT;
  lastT = t;
}
function endSession(why) {
  countListening();
  const x = session;
  session = null;
  lastT = null;
  if (!x) return;
  const completed = why === "ended" || (x.dur > 0 && x.secs >= x.dur * 0.9);
  const skipped = why === "user" && !completed && x.secs < 30;
  if (!completed && !skipped && x.secs < 5) return;
  link?.request("played", { play: { id: x.id, at: x.at, secs: Math.round(x.secs * 10) / 10, completed, skipped } }).catch(() => {});
}
window.addEventListener("pagehide", () => endSession("away"));

let loadingFor = null;
async function start(resumeAt) {
  endSession("user");
  current = queue[at];
  if (!current) return;
  const mine = current;
  beginSession();
  show();
  $("sa").textContent = "Loading from your PC…";
  $("mt").textContent = current.t;
  loadingFor = mine.id;
  audio.pause();
  loadLyrics(current.id);
  save();
  for (const b of $("list").querySelectorAll(".song")) b.classList.remove("now");
  const row = $("list").querySelector(`.song[data-i="${shown.indexOf(current)}"]`);
  if (row) row.classList.add("now");
  try {
    const url = await songUrl(mine.id);
    if (current !== mine) return;
    audio.src = url;
    if (resumeAt) audio.currentTime = resumeAt;
    await audio.play().catch(() => {});
    show();
    // The next one is fetched while this plays, so it starts straight away.
    const nextSong = queue[at + 1];
    if (nextSong) songUrl(nextSong.id).catch(() => {});
  } catch (e) {
    if (current === mine) {
      $("sa").textContent = "Couldn't get this song from your PC.";
      setTimeout(next, 1500);
    }
  } finally {
    if (loadingFor === mine.id) loadingFor = null;
  }
}
function next() {
  if (at < queue.length - 1) {
    at++;
    start();
  } else audio.pause();
}
function prev() {
  if (audio.currentTime > 3 || at <= 0) audio.currentTime = 0;
  else {
    at--;
    start();
  }
}
function show() {
  if (!current) return;
  $("mini").hidden = false;
  $("mt").textContent = current.t;
  $("ma").textContent = current.a || "Unknown artist";
  $("st").textContent = current.t;
  $("sa").textContent = [current.a, current.al].filter(Boolean).join(" · ") || "Unknown artist";
  document.title = `${current.t} · Tune!`;
  const c = current.c;
  $("mthumb").innerHTML = "";
  $("scover").innerHTML = `<span class="none">♪</span>`;
  if (c) {
    coverUrl(c, true).then((u) => u && current?.c === c && ($("mthumb").innerHTML = `<img alt="" src="${u}">`));
    coverUrl(c, false).then((u) => {
      if (!u || current?.c !== c) return;
      $("scover").innerHTML = `<img alt="" src="${u}">`;
      if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: current.t, artist: current.a || "", album: current.al || "", artwork: [{ src: u, sizes: "512x512" }] });
    });
  }
  if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: current.t, artist: current.a || "", album: current.al || "" });
}
function playing() {
  const on = !audio.paused;
  $("mplay").innerHTML = `<svg viewBox="0 0 24 24">${on ? PAUSE : PLAY}</svg>`;
  $("splay").innerHTML = `<svg viewBox="0 0 24 24">${on ? PAUSE : PLAY}</svg>`;
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = on ? "playing" : "paused";
}
const toggle = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
audio.onplay = playing;
audio.onpause = playing;
audio.onended = () => {
  endSession("ended");
  next();
};
audio.onerror = () => {
  if (!audio.src) return;
  $("sa").textContent = "This song can't play in your phone's browser.";
  setTimeout(next, 1500);
};
$("mplay").onclick = toggle;
$("splay").onclick = toggle;
$("snext").onclick = next;
$("sprev").onclick = prev;
$("sshuffle").onclick = () => {
  shuffle = !shuffle;
  $("sshuffle").classList.toggle("on", shuffle);
  if (shuffle) shuffleRest();
};
if ("mediaSession" in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler("play", () => audio.play());
  ms.setActionHandler("pause", () => audio.pause());
  ms.setActionHandler("nexttrack", next);
  ms.setActionHandler("previoustrack", prev);
  try {
    ms.setActionHandler("seekto", (d) => (audio.currentTime = d.seekTime));
  } catch (e) {}
}
$("mopen").onclick = () => {
  $("sheet").hidden = false;
  centreLyric(true);
};
$("mthumb").onclick = $("mopen").onclick;
$("sdown").onclick = () => ($("sheet").hidden = true);
let seeking = false;
{
  const bar = $("sbar");
  const share = (e) => {
    const r = bar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  };
  bar.onpointerdown = (e) => {
    if (!audio.duration) return;
    seeking = true;
    bar.setPointerCapture(e.pointerId);
    $("sfill").style.width = `${share(e) * 100}%`;
  };
  bar.onpointermove = (e) => seeking && ($("sfill").style.width = `${share(e) * 100}%`);
  bar.onpointerup = (e) => {
    if (!seeking) return;
    seeking = false;
    audio.currentTime = share(e) * audio.duration;
  };
}

// ── Lyrics, in time with the song ──
async function loadLyrics(id) {
  lyrics = null;
  $("lyrics").innerHTML = `<p class="none">Finding the lyrics…</p>`;
  try {
    const l = await link.request("lyrics", { songId: id });
    if (!current || current.id !== id) return;
    lyrics = l;
  } catch (e) {}
  if (!lyrics || !lyrics.lines || !lyrics.lines.length) {
    $("lyrics").innerHTML = `<p class="none">No lyrics for this one.</p>`;
    return;
  }
  if (!lyrics.synced) {
    $("lyrics").innerHTML = `<p class="plain">${esc(lyrics.lines.map((x) => x.text).join("\n"))}</p>`;
    return;
  }
  $("lyrics").innerHTML = lyrics.lines.map((x, i) => `<p data-l="${i}">${esc(x.text) || "♪"}</p>`).join("");
  lastLine = -2;
}
let lastLine = -2;
let lastCheck = 0;
let touchedAt = -Infinity;
for (const ev of ["touchmove", "wheel"]) $("lyrics").addEventListener(ev, () => (touchedAt = performance.now()), { passive: true });
function centreLyric(now) {
  const el = $("lyrics").querySelector(".now");
  if (!el || $("sheet").hidden) return;
  if (!now && performance.now() - touchedAt < 3000) return;
  const box = $("lyrics");
  const br = box.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  const top = box.scrollTop + (er.top - br.top) + er.height / 2 - box.clientHeight * 0.4;
  box.scrollTo({ top: Math.max(0, top), behavior: now ? "auto" : "smooth" });
}
new ResizeObserver(() => centreLyric(true)).observe($("lyrics"));
let lastFrame = 0;
function follow() {
  requestAnimationFrame(follow);
  lastFrame = performance.now();
  step();
}
setInterval(() => {
  if (performance.now() - lastFrame > 400) step();
}, 250);
function step() {
  const t = audio.currentTime || 0;
  const d = audio.duration || current?.d || 0;
  if (!seeking) {
    $("sfill").style.width = d ? `${(t / d) * 100}%` : "0";
    $("mprog").style.width = d ? `${(t / d) * 100}%` : "0";
  }
  $("spos").textContent = time(t);
  $("sdur").textContent = time(d);
  if (!lyrics || !lyrics.synced) return;
  const off = lyrics.offset || 0;
  const pos = t + 0.2;
  let i = -1;
  for (let k = 0; k < lyrics.lines.length; k++) {
    const lt = lyrics.lines[k].time;
    if (lt != null && lt + off <= pos) i = k;
    else if (lt != null) break;
  }
  if (i !== lastLine) {
    for (const p of $("lyrics").querySelectorAll("p")) {
      const k = +p.dataset.l;
      p.classList.toggle("now", k === i);
      p.classList.toggle("past", k < i);
    }
    centreLyric(lastLine < -1);
    lastLine = i;
  } else if (performance.now() - touchedAt > 3000 && i >= 0 && performance.now() - lastCheck > 1000) {
    lastCheck = performance.now();
    const box = $("lyrics");
    const el = box.querySelector(".now");
    if (el) {
      const br = box.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      const mid = er.top - br.top + er.height / 2;
      if (Math.abs(mid - box.clientHeight * 0.4) > 60) centreLyric(false);
    }
  }
  if (i >= 0) {
    const start0 = lyrics.lines[i].time + off;
    const nextT = lyrics.lines.slice(i + 1).find((x) => x.time != null);
    const end = nextT ? nextT.time + off : start0 + 4;
    const p = Math.max(0, Math.min(1, (pos - start0) / Math.max(0.3, end - start0)));
    const el = $("lyrics").querySelector(".now");
    if (el) el.style.setProperty("--p", `${(p * 100).toFixed(1)}%`);
  }
}
requestAnimationFrame(follow);
audio.ontimeupdate = () => {
  if ("mediaSession" in navigator && audio.duration && navigator.mediaSession.setPositionState) {
    try {
      navigator.mediaSession.setPositionState({ duration: audio.duration, position: Math.min(audio.currentTime, audio.duration), playbackRate: 1 });
    } catch (e) {}
  }
  if (Math.floor(audio.currentTime) % 5 === 0) save();
  countListening();
};

// ── Picking up where you left off (paused, until you press play) ──
function save() {
  if (!current) return;
  try {
    localStorage.setItem("tune.phoneNow", JSON.stringify({ ids: queue.map((x) => x.id), at, t: audio.currentTime || 0 }));
  } catch (e) {}
}
function restore() {
  if (current) return;
  try {
    const was = JSON.parse(localStorage.getItem("tune.phoneNow") || "null");
    if (!was) return;
    queue = was.ids.map((id) => byId.get(id)).filter(Boolean);
    at = Math.min(was.at, queue.length - 1);
    current = queue[at];
    if (!current) return;
    beginSession();
    show();
    playing();
    loadLyrics(current.id);
    const mine = current;
    songUrl(mine.id)
      .then((u) => {
        if (current !== mine) return;
        audio.src = u;
        audio.addEventListener("loadedmetadata", () => (audio.currentTime = was.t || 0), { once: true });
      })
      .catch(() => {});
  } catch (e) {}
}

let mode = "here";
try {
  mode = localStorage.getItem("tune.remoteMode") || "here";
} catch (e) {}
if (link) setMode(mode === "pc" ? "pc" : "here");
