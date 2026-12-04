// Tune! on your phone: your PC's library, played here, or Tune! on the PC controlled from here.
//
// Nothing is stored online. The page finds Tune! on your PC through a channel named from the
// link in Tune!'s QR code (a hash of it, so the secret itself never leaves this phone), they
// agree a direct connection (WebRTC), and from then on everything goes straight between this
// phone and the PC: the library, covers, lyrics and the songs themselves. Tune! has to be
// running on the PC (the tray is fine).
//
// Three ways in: the QR code (the link, let in at once); signing in (Tune! keeps the link with
// your account, so it's looked up); or typing the short code, which Tune! on the PC asks you to
// allow, and then hands this phone the link to keep.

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

// ── The link: from the QR code (after the #), or kept from before ──
const SAVED = "tune.remoteCode";
const store = {
  get: () => {
    try {
      return localStorage.getItem(SAVED) || "";
    } catch (e) {
      return "";
    }
  },
  set: (k) => {
    try {
      if (k) localStorage.setItem(SAVED, k);
      else localStorage.removeItem(SAVED);
    } catch (e) {}
  },
};
function readKey() {
  const fromLink = new URLSearchParams(location.hash.slice(1)).get("k") || new URLSearchParams(location.search).get("k") || "";
  const key = fromLink.replace(/\s+/g, "");
  if (key) store.set(key);
  // Out of the address bar, so it isn't shared by accident with the page link.
  if (fromLink) history.replaceState(null, "", location.pathname);
  return key || store.get();
}

/** The short code as typed ("k7p q2m", "K7P-Q2M"): 6 capitals and digits. */
const pairCode = (typed) => typed.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** A computer, not a phone or tablet (an iPad can say it's a Mac, but it has a touch screen). */
const ua0 = navigator.userAgent;
const desktop = !/Android|iPhone|iPad|iPod|Mobile/i.test(ua0) && !(/Macintosh/.test(ua0) && navigator.maxTouchPoints > 1);
/** What the page calls where it's open: "phone" in "on this phone", "let this phone in". */
const here = desktop ? "device" : "phone";
if (desktop) {
  document.title = "Tune! Remote";
  document.querySelector(".modes").setAttribute("aria-label", "Remote");
  document.querySelector('.modes [data-mode="here"]').textContent = "On this device";
  document.querySelector("#ask h1 em").textContent = "on this device";
  document.querySelector("#wait p").innerHTML = "Tune! on your PC is asking whether to let this device in. Press <b>Allow</b> there, and you won't need the code again.";
}

/** What this phone calls itself on the PC's "allow?" question. */
function deviceName() {
  const ua = navigator.userAgent;
  if (/iPhone/.test(ua)) return "An iPhone";
  if (/iPad/.test(ua)) return "An iPad";
  if (/Android/.test(ua)) return /Mobile/.test(ua) ? "An Android phone" : "An Android tablet";
  return "A browser";
}

// One Supabase client: for finding the PC, and for your Tune! sign-in (the same one as the rest
// of the site, so signing in on tunetheapp.co.uk counts here too).
let sbPromise;
function sb() {
  sbPromise ??= import(LIB).then(({ createClient }) => createClient(SUPABASE, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }));
  return sbPromise;
}
/** Signed in: the link Tune! keeps with your account (null if there isn't one). */
async function accountKey() {
  try {
    const c = await sb();
    const { data } = await c.auth.getSession();
    if (!data.session) return { signedIn: false, key: null };
    const { data: row } = await c.from("remote_links").select("key").maybeSingle();
    return { signedIn: true, key: row?.key || null };
  } catch (e) {
    return { signedIn: false, key: null };
  }
}

function screen(which) {
  $("app").classList.toggle("asking", which === "ask");
  $("app").classList.toggle("waiting", which === "wait");
  $("ask").hidden = which !== "ask";
  $("wait").hidden = which !== "wait";
}
function ask(why, signedIn) {
  screen("ask");
  $("note").hidden = true;
  $("status").textContent = "Not connected";
  document.body.classList.add("off");
  $("askwhy").textContent = why || "Type the code from Tune! on your PC: Settings → You and friends.";
  $("signin").hidden = !!signedIn;
}
$("codeform").onsubmit = (e) => {
  e.preventDefault();
  const typed = $("code").value.trim();
  const code = pairCode(typed);
  // The short code; or (from before) a whole link typed out, which goes straight in.
  if (code.length === 6) return connect(code, false);
  if (typed.replace(/\s+/g, "").length >= 10) {
    store.set(typed.replace(/\s+/g, ""));
    return location.reload();
  }
  const f = $("codeform");
  f.classList.remove("shake");
  void f.offsetWidth;
  f.classList.add("shake");
  $("askwhy").textContent = "The code is 6 letters and numbers, like K7P-Q2M.";
};
// Typing: capitals, with the dash put in for you.
$("code").oninput = (e) => {
  const raw = e.target.value.replace(/[\s-]/g, "");
  if (raw.length > 6) return; // a whole link from before: left as typed
  const c = pairCode(raw);
  e.target.value = c.length > 3 ? `${c.slice(0, 3)}-${c.slice(3)}` : c;
};
$("waitback").onclick = () => {
  link?.close();
  link = null;
  ask();
};

// ── The connection to Tune! ──
async function channelName(key) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`tune-remote:${key}`));
  return `remote-${[...new Uint8Array(d)].slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

class Link {
  /** `trusted`: the link itself (straight in); otherwise the short code (the PC asks first). */
  constructor(key, trusted = true) {
    this.key = key;
    this.trusted = trusted;
    this.onAsk = () => {};
    this.onAllowed = () => {};
    this.onDenied = () => {};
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
    this.sb = await sb();
    await this.useChannel();
    this.dial();
  }

  /** Listens on the channel for the current secret (after being allowed in, that's the link). */
  async useChannel() {
    if (this.ch && this.chKey === this.key) return;
    if (this.ch) this.sb.removeChannel(this.ch);
    this.chKey = this.key;
    this.ch = this.sb.channel(await channelName(this.key), { config: { broadcast: { self: false } } });
    this.ch.on("broadcast", { event: "signal" }, ({ payload }) => this.signal(payload));
    await new Promise((ok) => this.ch.subscribe((s) => s === "SUBSCRIBED" && ok()));
  }

  close() {
    this.closed = true;
    clearTimeout(this.retry);
    this.send({ t: "bye", from: this.me });
    this.pc?.close();
    if (this.ch) this.sb?.removeChannel(this.ch);
    this.ch = null;
  }

  send(sig) {
    this.ch?.send({ type: "broadcast", event: "signal", payload: sig });
  }

  // A fresh connection: offer it, and keep offering until Tune! answers (it may not be open).
  async dial() {
    clearTimeout(this.retry);
    if (this.closed) return;
    await this.useChannel();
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
      if (!this.trusted) return; // waiting for a yes on the PC ("ask" comes next)
      this.onStatus("connected");
      for (const w of this.readyWaiters.splice(0)) w();
    };
    dc.onclose = () => {
      if (this.pc !== pc || this.closed) return;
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
      this.send({ t: "offer", from: this.me, sdp, name: deviceName() });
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
    if (this.trusted && this.dc?.readyState === "open") return Promise.resolve();
    return new Promise((ok) => this.readyWaiters.push(ok));
  }

  message(data) {
    if (typeof data !== "string") {
      const id = new DataView(data).getUint32(0, true);
      const f = this.files.get(id);
      if (!f) return;
      f.parts.push(data.slice(4));
      f.got += data.byteLength - 4;
      this.pending.get(id)?.part?.(f.size ? Math.min(1, f.got / f.size) : 0);
      return;
    }
    let m;
    try {
      m = JSON.parse(data);
    } catch (e) {
      return;
    }
    if (m.push === "state") return this.onState(m.state);
    if (m.push === "ask") return this.onAsk();
    if (m.push === "denied") {
      this.close();
      return this.onDenied();
    }
    if (m.push === "allowed" && typeof m.key === "string" && m.key.length >= 10) {
      // Let in: from now on this phone has the link (the next reconnect uses it).
      this.key = m.key;
      this.trusted = true;
      store.set(m.key);
      this.onStatus("connected");
      this.onAllowed();
      for (const w of this.readyWaiters.splice(0)) w();
      return;
    }
    const p = this.pending.get(m.id);
    if (!p) return;
    if (m.head) {
      this.files.set(m.id, { parts: [], type: m.head.type, size: Number(m.head.size) || 0, got: 0 });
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

  /** Asks Tune! for something; waits for the connection first. `part` hears how much of a file has arrived (0–1). */
  async request(op, args = {}, part) {
    await this.ready();
    const id = this.nextId++;
    return new Promise((ok, no) => {
      this.pending.set(id, { ok, no, part });
      this.dc.send(JSON.stringify({ id, op, ...args }));
    });
  }
}

let link = null;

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

/** Connects with the link (`trusted`) or a typed short code (the PC asks first). */
function connect(secret, trusted) {
  link?.close();
  const l = new Link(secret, trusted);
  link = l;
  let checked = false;
  l.onStatus = (st) => {
    if (link !== l) return;
    const text = { connecting: "Connecting…", connected: "Connected", lost: "Reconnecting…", away: "Can't reach Tune!" }[st];
    $("status").textContent = text;
    document.body.classList.toggle("off", st !== "connected");
    if (st === "away" && !songsList && l.trusted) $("list").innerHTML = `<p class="empty">Can't reach Tune! on your PC. Make sure it's open (the tray is fine) and that “Your library on your phone” is on in Settings → You and friends.</p>`;
    // Not there: if the link has changed on the PC (a new code), your account has the new one.
    if (st === "away" && l.trusted && !checked) {
      checked = true;
      accountKey().then(({ key }) => {
        if (key && key !== l.key && link === l) {
          store.set(key);
          connect(key, true);
        }
      });
    }
    if (st === "away" && !l.trusted) {
      l.close();
      link = null;
      ask("Tune! didn't answer that code. Check it's the code showing in Tune! now, and that Tune! is open.");
    }
  };
  l.onState = onPcState;
  l.onAsk = () => {
    if (link !== l) return;
    screen("wait");
    $("status").textContent = "Waiting for your PC";
  };
  l.onAllowed = () => {
    if (link !== l) return;
    screen(null);
    begin();
  };
  l.onDenied = () => {
    if (link !== l) return;
    link = null;
    ask(`Tune! on your PC said no to this ${here}.`);
  };
  if (trusted) {
    screen(null);
    begin();
  } else {
    $("status").textContent = "Connecting…";
    $("askwhy").textContent = "Finding your PC…";
  }
  l.start().catch(() => ask("Couldn't connect. Check your internet connection and try again."));
}

/** Connected (or allowed in): on to the library, or the PC's controls. */
let begun = false;
function begin() {
  if (begun) return;
  begun = true;
  let mode = "here";
  try {
    mode = localStorage.getItem("tune.remoteMode") || "here";
  } catch (e) {}
  setMode(mode === "pc" ? "pc" : "here");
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
  if (document.body.dataset.mode === "pc") document.body.classList.toggle("playing", !!s?.playing);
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
          $("artglow").src = u;
          $("artglow").hidden = false;
        }
      });
    } else {
      img.hidden = true;
      $("artglow").hidden = true;
      $("noart").hidden = false;
    }
  }
  if (Date.now() > volBusyUntil && s) $("vol").value = Math.round((s.volume ?? 0.8) * 100);
  pcLyricsFor();
  pcLine();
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
// The line being sung on the PC. Tune! keeps a song's lyrics loaded only while they're on screen
// there, so the lines it sends along can be an earlier song's. So the phone finds the PC's song
// in the library, asks for that song's lyrics itself, and keeps time from the position. A newer
// Tune! says when its own lines belong to the playing song (lyricsOk): those are used for a
// song the phone can't find, or has no timed lyrics for yet.
let pcLy = { key: "", song: null, lyrics: undefined, asked: false, none: false, retry: 0 };
let pcShown = null;
let libRetry = 0;
const sameText = (a, b) => (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();
function pcKey() {
  return s?.title ? [s.trackId ?? "", s.title, s.artist || "", s.album || "", Math.round(s.duration || 0)].join("\n") : "";
}
/** Which of the library's songs the PC is playing. */
function pcSong() {
  if (!songsList || !s?.title) return null;
  if (s.trackId != null) return byId.get(s.trackId) ?? null;
  let hits = songsList.filter((x) => sameText(x.t, s.title) && sameText(x.a, s.artist));
  const narrow = (test) => {
    const h = hits.filter(test);
    if (h.length) hits = h;
  };
  if (hits.length > 1 && s.album) narrow((x) => sameText(x.al, s.album));
  if (hits.length > 1 && s.duration) narrow((x) => Math.abs((x.d || 0) - s.duration) < 2);
  return hits[0] ?? null;
}
function pcLyricsFor() {
  const key = pcKey();
  if (key !== pcLy.key) pcLy = { key, song: null, lyrics: undefined, asked: false, none: false, retry: 0 };
  if (!key || !link || pcLy.asked || pcLy.none) return;
  if (!songsList) {
    if (Date.now() < libRetry) return;
    libRetry = Date.now() + 5000;
    library().then(
      () => {
        pcLyricsFor();
        pcLine();
      },
      () => {},
    );
    return;
  }
  if (Date.now() < pcLy.retry) return;
  pcLy.song ??= pcSong();
  if (!pcLy.song) {
    pcLy.none = true;
    return;
  }
  const mine = pcLy;
  mine.asked = true;
  link.request("lyrics", { songId: mine.song.id }).then(
    (l) => {
      if (pcLy !== mine) return;
      mine.lyrics = l ?? null;
      // None kept on the PC yet (they're fetched the first time something there shows them): ask again in a while.
      if (!l) {
        mine.asked = false;
        mine.retry = Date.now() + 10000;
      }
      pcLine();
    },
    () => {
      if (pcLy !== mine) return;
      mine.asked = false;
      mine.retry = Date.now() + 4000;
    },
  );
}
function pcLine() {
  let line = "";
  let next = "";
  const l = pcLy.key && pcLy.key === pcKey() ? pcLy.lyrics : null;
  if (l && l.synced && l.lines && l.lines.length) {
    const off = l.offset || 0;
    const pos = position() + 0.2;
    let i = -1;
    for (let k = 0; k < l.lines.length; k++) {
      const lt = l.lines[k].time;
      if (lt != null && lt + off <= pos) i = k;
      else if (lt != null) break;
    }
    line = i >= 0 ? l.lines[i].text || "" : "";
    next = l.lines.slice(i + 1).find((x) => x.text)?.text ?? "";
  } else if (s?.lyricsOk) {
    line = s.line || "";
    next = s.nextLine || "";
  }
  const shown = `${line}\n${next}`;
  if (shown === pcShown) return;
  pcShown = shown;
  $("lyric").hidden = !(line || next);
  $("line").textContent = line || "♪";
  $("nextline").textContent = next;
}
function tick() {
  if (document.body.dataset.mode === "pc") pcLine();
  if (s && !dragging) {
    const p = position();
    $("fill").style.width = s.duration ? `${Math.min(100, (p / s.duration) * 100)}%` : "0";
    $("pos").textContent = time(p);
    $("dur").textContent = time(s.duration || 0);
  }
  requestAnimationFrame(tick);
}
function onPcState(state) {
  s = state;
  gotAt = Date.now();
  renderPc();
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
  document.body.classList.toggle("playing", m === "pc" ? !!s?.playing : !audio.paused);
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
let libraryAsked = null;
/** Every song on the PC, asked for once (this phone's list and the PC's lyric line both use it). */
function library() {
  libraryAsked ??= link.request("library").then(
    (list) => {
      songsList = list;
      byId = new Map(list.map((x) => [x.id, x]));
      return list;
    },
    (e) => {
      libraryAsked = null;
      throw e;
    },
  );
  return libraryAsked;
}
let restored = false;
async function load() {
  if (!link) return render();
  if (!songsList) {
    $("list").innerHTML = `<p class="empty">Getting your library…</p>`;
    try {
      await library();
    } catch (e) {
      $("list").innerHTML = `<p class="empty">Couldn't get your library from Tune!.</p>`;
      return;
    }
  }
  render();
  if (!restored) {
    restored = true;
    restore();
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
  return `<div class="srow"><button class="song${current && current.id === x.id ? " now" : ""}" data-i="${i}">${thumb(x.c)}<span class="txt"><b>${esc(x.t)}</b><span>${esc(x.a || "Unknown artist")}</span></span><span class="len">${x.d ? time(x.d) : ""}</span></button>${dlButton(x)}</div>`;
}
// ── Saving a song from the PC onto this phone ──
const DL_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5V15m0 0-4.5-4.5M12 15l4.5-4.5M5.5 19.5h13"/></svg>';
const DL_ICON = {
  idle: DL_ARROW,
  busy: DL_ARROW,
  ready: `${DL_ARROW}<span>Save</span>`,
  done: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  error: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5v7m0 3.6v.4"/></svg>',
};
const DL_EXT = { "audio/mpeg": "mp3", "audio/flac": "flac", "audio/wav": "wav", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/webm": "webm" };
/** Song id → where its download is: { state: busy | ready | done | error, p (0–1), url, name }. */
const downloads = new Map();
function dlLabel(x, state) {
  const t = x?.t || "this song";
  if (state === "busy") return `Getting ${t} from your PC`;
  if (state === "ready") return `Save ${t} to this ${here}`;
  if (state === "done") return `${t} saved`;
  if (state === "error") return `Couldn't download ${t}. Try again`;
  return `Download ${t} to this ${here}`;
}
function dlButton(x) {
  const d = downloads.get(x.id);
  const state = d?.state || "idle";
  return `<button class="dl" data-id="${x.id}" data-state="${state}" style="--p:${d?.p || 0}" aria-label="${esc(dlLabel(x, state))}">${DL_ICON[state]}</button>`;
}
/** Brings the song's button (wherever the list shows it) up to date. */
function dlDraw(id) {
  const d = downloads.get(id);
  const state = d?.state || "idle";
  for (const b of document.querySelectorAll(`.dl[data-id="${id}"]`)) {
    b.style.setProperty("--p", d?.p || 0);
    if (b.dataset.state === state) continue;
    b.dataset.state = state;
    b.innerHTML = DL_ICON[state];
    b.setAttribute("aria-label", dlLabel(byId?.get(id), state));
  }
}
function dlName(x, type) {
  const clean = (s) =>
    String(s || "")
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const name = [clean(x.a), clean(x.t)].filter(Boolean).join(" - ") || "Song";
  return `${name.slice(0, 120)}.${DL_EXT[String(type).split(";")[0].trim()] || "mp3"}`;
}
function dlForget(id, d, after) {
  setTimeout(() => {
    if (d.url) URL.revokeObjectURL(d.url);
    if (downloads.get(id) !== d) return;
    downloads.delete(id);
    dlDraw(id);
  }, after);
}
function dlSave(id, d) {
  const a = document.createElement("a");
  a.href = d.url;
  a.download = d.name;
  a.hidden = true;
  document.body.append(a);
  a.click();
  a.remove();
  d.state = "done";
  dlDraw(id);
  // The browser needs the file for a moment after the tap; then it's let go.
  dlForget(id, d, 20000);
}
async function download(id) {
  const x = byId?.get(id);
  if (!x || !link) return;
  let d = downloads.get(id);
  if (d?.state === "busy" || d?.state === "done") return;
  if (d?.state === "ready") return dlSave(id, d);
  d = { state: "busy", p: 0 };
  downloads.set(id, d);
  dlDraw(id);
  const fail = () => {
    if (d.state !== "busy") return;
    d.state = "error";
    dlDraw(id);
    dlForget(id, d, 4000);
  };
  // Nothing arriving for a while means the PC went away: give up instead of spinning forever.
  let heard = Date.now();
  const watch = setInterval(() => Date.now() - heard > 25000 && fail(), 2000);
  try {
    const blob = await link.request("file", { what: "song", songId: id }, (p) => {
      heard = Date.now();
      if (p - d.p < 0.01 && p < 1) return;
      d.p = p;
      dlDraw(id);
    });
    if (d.state !== "busy") return;
    d.p = 1;
    d.url = URL.createObjectURL(blob);
    d.name = dlName(x, blob.type);
    // A browser only saves a file straight after a tap. A big song takes longer than that to
    // arrive, so then the button turns into Save and waits for one more tap.
    if (navigator.userActivation && !navigator.userActivation.isActive) {
      d.state = "ready";
      dlDraw(id);
    } else dlSave(id, d);
  } catch (e) {
    fail();
  } finally {
    clearInterval(watch);
  }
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
  for (const b of $("list").querySelectorAll(".dl")) b.onclick = () => download(+b.dataset.id);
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
  $("sbg").hidden = true;
  if (c) {
    coverUrl(c, true).then((u) => u && current?.c === c && ($("mthumb").innerHTML = `<img alt="" src="${u}">`));
    coverUrl(c, false).then((u) => {
      if (!u || current?.c !== c) return;
      $("scover").innerHTML = `<img alt="" src="${u}">`;
      $("sbg").src = u;
      $("sbg").hidden = false;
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
  if (document.body.dataset.mode === "here") document.body.classList.toggle("playing", on);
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
  $("sa").textContent = desktop ? "This song can't play in this browser." : "This song can't play in your phone's browser.";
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

// ── Looks for the full player, after Tune!'s Lucid modes ──
function setLook(look) {
  if (!["classic", "glow", "glass", "poster"].includes(look)) look = "classic";
  $("sheet").dataset.look = look;
  for (const b of $("looks").querySelectorAll("button")) {
    b.classList.toggle("on", b.dataset.look === look);
    b.setAttribute("aria-checked", String(b.dataset.look === look));
  }
  try {
    localStorage.setItem("tune.remoteLook", look);
  } catch (e) {}
  bigAt = -3;
  centreLyric(true);
}
for (const b of $("looks").querySelectorAll("button")) b.onclick = () => setLook(b.dataset.look);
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
  bigAt = -3;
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
  bigAt = -3;
}
let lastLine = -2;
/** The line showing big (Glow, Glass, Poster). */
let bigAt = -3;
function bigLine(i) {
  if (i === bigAt) return;
  bigAt = i;
  const timed = lyrics && lyrics.synced;
  $("sheet").dataset.timed = timed ? "1" : "0";
  const text = timed && i >= 0 ? lyrics.lines[i].text : "";
  const nextText = timed ? (lyrics.lines.slice(i + 1).find((x) => x.text)?.text ?? "") : "";
  const el = $("bigline");
  el.textContent = text || (timed && i < 0 ? "…" : current ? current.t : "♪");
  el.style.setProperty("--p", timed && text ? "0%" : "100%");
  el.classList.remove("in");
  void el.offsetWidth;
  el.classList.add("in");
  $("bignext").textContent = nextText || (!timed && current ? current.a || "" : "");
}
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
  if (!lyrics || !lyrics.synced) return bigLine(-1);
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
  bigLine(i);
  if (i >= 0) {
    const start0 = lyrics.lines[i].time + off;
    const nextT = lyrics.lines.slice(i + 1).find((x) => x.time != null);
    const end = nextT ? nextT.time + off : start0 + 4;
    $("bigline").style.setProperty("--p", `${(Math.max(0, Math.min(1, (pos - start0) / Math.max(0.3, end - start0))) * 100).toFixed(1)}%`);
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

// ── Off we go: the QR code's link (or the one kept from before), your account's, or ask ──
try {
  setLook(localStorage.getItem("tune.remoteLook") || "classic");
} catch (e) {
  setLook("classic");
}
(async () => {
  // A code typed on the home page comes over in this tab's own storage: used once, then forgotten.
  let handed = "";
  try {
    handed = pairCode(sessionStorage.getItem("tune.pairCode") || "");
    sessionStorage.removeItem("tune.pairCode");
  } catch (e) {}
  if (handed.length === 6) {
    ask();
    $("code").value = `${handed.slice(0, 3)}-${handed.slice(3)}`;
    return connect(handed, false);
  }
  const key = readKey();
  if (key) return connect(key, true);
  $("status").textContent = "Looking for your PC…";
  const acc = await accountKey();
  if (acc.key) {
    store.set(acc.key);
    return connect(acc.key, true);
  }
  ask(acc.signedIn ? "You're signed in, but Tune! on your PC hasn't linked your account yet. Turn on “Your library on your phone” in Tune! while signed in, or type the code." : null, acc.signedIn);
})();
