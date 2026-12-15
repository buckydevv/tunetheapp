// The download buttons, on every page.
//   On a Windows PC they point straight at the newest installer.
//   Anywhere else (a phone, a Mac) they go to /download, which says Tune! is for Windows and
//   offers to send the link to a PC, instead of handing over a file that can't run there.
(() => {
  const API = "https://api.github.com/repos/buckydevv/tunetheapp/releases/latest";
  const KEY = "tune.latest";
  const PAGE = "https://tunetheapp.co.uk/download";

  const hints = navigator.userAgentData;
  const windows = hints?.platform ? hints.platform === "Windows" : /Windows NT/.test(navigator.userAgent);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // data-direct: a link that is always the installer itself (the download page's own button).
  const links = [...document.querySelectorAll("a.download")];
  if (!windows) for (const a of links) if (!a.hasAttribute("data-direct")) a.href = "/download";

  // ── Not on Windows: send the link to your PC ──
  const elsewhere = document.querySelector("[data-elsewhere]");
  if (elsewhere && !windows) {
    elsewhere.hidden = false;
    const share = elsewhere.querySelector("[data-share]");
    const copy = elsewhere.querySelector("[data-copy]");
    if (share) {
      if (navigator.share) {
        share.addEventListener("click", () => {
          navigator.share({ title: "Tune!", text: "Tune!, a free music player for Windows", url: PAGE }).catch(() => {});
        });
      } else share.hidden = true;
    }
    const said = elsewhere.querySelector("[data-copied]");
    const label = copy?.textContent;
    let back;
    copy?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PAGE);
        copy.textContent = "Copied";
        if (said) said.textContent = "Link copied";
      } catch {
        copy.textContent = "tunetheapp.co.uk/download";
      }
      clearTimeout(back);
      back = setTimeout(() => {
        copy.textContent = label;
        if (said) said.textContent = "";
      }, 2400);
    });
  }

  // ── The newest installer ──
  function show(latest) {
    if (!latest?.url) return;
    for (const a of links) if (windows || a.hasAttribute("data-direct")) a.href = latest.url;
    const size = latest.size ? ` · ${Math.round(latest.size / 1e6)} MB` : "";
    for (const el of document.querySelectorAll("[data-latest]")) {
      if (latest.version) el.textContent = `Version ${latest.version}${size}`;
    }
  }

  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (kept?.url) return show(kept);
  } catch {
    /* nothing kept */
  }

  fetch(API)
    .then((r) => (r.ok ? r.json() : null))
    .then((rel) => {
      const assets = rel?.assets ?? [];
      // The website's installer is "Tune-<version>-setup.exe"; anything else on a release
      // (a Store build, say) is never picked ahead of it.
      const exe =
        assets.find((a) => /^Tune-[\d.]+-setup\.exe$/i.test(a.name)) ??
        assets.find((a) => /setup\.exe$/i.test(a.name)) ??
        assets.find((a) => /\.exe$/i.test(a.name));
      if (!exe) return;
      const latest = { url: exe.browser_download_url, size: exe.size, version: String(rel.tag_name || "").replace(/^v/i, "") };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(latest));
      } catch {
        /* not kept */
      }
      show(latest);
    })
    .catch(() => {});
})();
