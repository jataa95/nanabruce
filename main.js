(() => {
  "use strict";
  const root = document.documentElement;
  root.classList.add("js");

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const WORKS = window.WORKS || [];
  const bySlug = (s) => WORKS.find((w) => w.slug === s);
  const img = (w) => `assets/works/${w.slug}.jpg`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page;

  // Optional: set an email address to send enquiries by email instead of Instagram.
  const EMAIL = "";
  const IG = "artbynanabruce";

  // ---------- Nav ----------
  const nav = $(".nav");
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 20);
    const hide = y > 500 && y > lastY + 4 && !document.body.classList.contains("menu-open");
    if (hide) nav.classList.add("hidden");
    else if (y < lastY - 4 || y < 500) nav.classList.remove("hidden");
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $(".nav-toggle");
  const menu = $(".menu");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", !open);
    if (open) nav.classList.remove("hidden");
  };
  toggle && toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });

  // ---------- Card builder ----------
  const card = (w, i, opts = {}) => `
    <a class="card reveal" href="work.html?w=${w.slug}" data-group="${w.group}" style="--d:${opts.delay || 0}s">
      <div class="card-media"><div class="clip">
        <img loading="lazy" src="${img(w)}" alt="${w.alt}" width="${w.w}" height="${w.h}" />
        <span class="view">View work</span>
      </div></div>
      <div class="card-info">
        <span class="card-idx">${String(i + 1).padStart(2, "0")}</span>
        <h3>${w.title}</h3>
        <p>${w.group === "shadow" ? "Acrylic on canvas · Shadow works" : workMeta(w) || w.series}</p>
      </div>
    </a>`;

  // ---------- Home ----------
  if (page === "home") {
    // Hero slideshow
    const slides = $("#heroSlides");
    const prog = $("#heroProgress");
    const cap = $("#heroCaption");
    const list = (window.HERO || []).map(bySlug).filter(Boolean);
    const MS = 6500;
    prog.style.setProperty("--slide-ms", MS + "ms");
    list.forEach((w, i) => {
      if (i > 0) {
        const im = new Image();
        im.src = img(w); im.alt = ""; im.decoding = "async";
        slides.appendChild(im);
      }
      const b = document.createElement("button");
      b.setAttribute("aria-label", `Show ${w.title}`);
      b.innerHTML = "<i></i>";
      b.addEventListener("click", () => { go(i); restart(); });
      prog.appendChild(b);
    });
    const imgs = $$("img", slides);
    const bars = $$("button", prog);
    let cur = 0, timer;
    const go = (i) => {
      cur = i;
      imgs.forEach((el, k) => el.classList.toggle("active", k === i));
      bars.forEach((b, k) => {
        b.classList.remove("active", "done");
        void b.offsetWidth;
        if (k < i) b.classList.add("done");
        if (k === i) b.classList.add("active");
      });
      const w = list[i];
      cap.innerHTML = `<span class="hc-num">${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}</span><a href="work.html?w=${w.slug}">${w.title}</a>`;
    };
    const restart = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => go((cur + 1) % list.length), MS); };
    go(0); restart();
    document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : restart()));

    // Featured (three works only)
    const feat = $("#featured");
    feat.innerHTML = (window.FEATURED || []).map(bySlug).filter(Boolean).map((w, i) => card(w, i, { delay: i * 0.12 })).join("");
  }

  // ---------- Works archive ----------
  if (page === "works") {
    const masonry = $("#masonry");
    const listEl = $("#list");
    const archive = $(".archive");
    // interleave studio + shadow works
    const s = WORKS.filter((w) => w.group === "studio"), d = WORKS.filter((w) => w.group === "shadow");
    const ordered = [];
    while (s.length || d.length) ordered.push(...s.splice(0, 3), ...d.splice(0, 2));
    masonry.innerHTML = ordered.map((w, i) => card(w, i)).join("");
    listEl.innerHTML = ordered.map((w, i) => `
      <a class="list-row" href="work.html?w=${w.slug}" data-group="${w.group}">
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <img loading="lazy" src="${img(w)}" alt="" />
        <h3>${w.title}</h3>
        <span class="g">${groupLabel(w.group)}</span>
        <span class="s">${w.size || (w.group === "shadow" ? "Acrylic on canvas" : w.series || "")}</span>
        <span class="y">${w.year || "—"}</span>
        <span class="go">→</span>
      </a>`).join("");

    const counts = { all: WORKS.length, studio: WORKS.filter((w) => w.group === "studio").length, shadow: WORKS.filter((w) => w.group === "shadow").length };
    $$(".filters .chip").forEach((c) => (c.querySelector("sup").textContent = counts[c.dataset.filter]));

    const apply = (f) => {
      $$(".filters .chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.filter === f));
      $$(".card, .list-row", archive).forEach((el) => el.classList.toggle("hide", f !== "all" && el.dataset.group !== f));
      $$(".card", archive).forEach((el) => el.classList.add("in"));
      const url = new URL(location); f === "all" ? url.searchParams.delete("filter") : url.searchParams.set("filter", f);
      history.replaceState(null, "", url);
    };
    $$(".filters .chip").forEach((c) => c.addEventListener("click", () => apply(c.dataset.filter)));
    const initial = new URLSearchParams(location.search).get("filter");
    if (initial && counts[initial] !== undefined) apply(initial);

    const setView = (v) => {
      archive.classList.toggle("as-list", v === "list");
      $$(".views .chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.view === v));
      try { localStorage.setItem("nb-view", v); } catch (e) {}
    };
    $$(".views .chip").forEach((c) => c.addEventListener("click", () => setView(c.dataset.view)));
    try { if (localStorage.getItem("nb-view") === "list") setView("list"); } catch (e) {}
  }

  // ---------- Work detail ----------
  if (page === "work") {
    const slug = new URLSearchParams(location.search).get("w");
    const w = bySlug(slug) || WORKS[0];
    const idx = WORKS.indexOf(w);
    const prev = WORKS[(idx - 1 + WORKS.length) % WORKS.length];
    const next = WORKS[(idx + 1) % WORKS.length];
    document.title = `${w.title} — Nana Bruce`;
    $("#crumbTitle").textContent = w.title;
    $("#dImg").src = img(w); $("#dImg").alt = w.alt; $("#dImg").width = w.w; $("#dImg").height = w.h;
    $("#dTag").textContent = groupLabel(w.group);
    $("#dTitle").textContent = w.title;
    const rows = [
      ["Artist", "Nana Bruce"],
      ["Medium", "Acrylic on canvas"],
      w.size && ["Dimensions", w.size],
      w.year && ["Year", w.year],
      w.series && ["Series", w.series],
      w.group === "shadow" && ["Courtesy", "Maison Marios"],
      w.exhibited && ["Exhibited", "Meet Your Shadows, Gallery 1957, Accra"],
    ].filter(Boolean);
    $("#dSpec").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    const note = $("#dNote");
    if (w.note) note.innerHTML = `${w.note}<small>— Nana Bruce</small>`; else note.remove();
    $("#dEnquire").href = `contact.html?work=${w.slug}`;
    $("#dShare").addEventListener("click", async () => {
      const data = { title: `${w.title} — Nana Bruce`, url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
      } catch (e) {}
    });
    const pg = (x, label) => `<img src="${img(x)}" alt="" /><div><small>${label}</small><strong>${x.title}</strong></div>`;
    $("#prev").href = `work.html?w=${prev.slug}`; $("#prev").innerHTML = pg(prev, "← Previous");
    $("#next").href = `work.html?w=${next.slug}`; $("#next").innerHTML = `<div><small>Next →</small><strong>${next.title}</strong></div><img src="${img(next)}" alt="" />`;
    const rel = WORKS.filter((x) => x.group === w.group && x !== w);
    const start = rel.length ? idx % rel.length : 0;
    const picks = [0, 1, 2].map((k) => rel[(start + k) % rel.length]).filter((x, i, a) => x && a.indexOf(x) === i);
    $("#related").innerHTML = picks.map((x, i) => card(x, WORKS.indexOf(x))).join("");
    $("#dImg").addEventListener("click", () => openLightbox([{ src: img(w), alt: w.alt, cap: w.title }], 0));
  }

  // ---------- Exhibition ----------
  if (page === "exhibition") {
    const figs = $$(".mosaic figure");
    const items = figs.map((f) => ({ src: $("img", f).src, alt: $("img", f).alt, cap: $("figcaption", f).textContent }));
    figs.forEach((f, i) => {
      f.tabIndex = 0;
      f.setAttribute("role", "button");
      f.addEventListener("click", () => openLightbox(items, i));
      f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(items, i); } });
    });
    $("#exhWorks").innerHTML = WORKS.filter((w) => w.exhibited).map((w, i) => card(w, WORKS.indexOf(w), { delay: (i % 3) * 0.1 })).join("");
  }

  // ---------- Contact ----------
  if (page === "contact") {
    const sel = $("#work");
    sel.innerHTML = `<option value="">— Not a specific work —</option>` + WORKS.map((w) => `<option value="${w.slug}">${w.title}</option>`).join("");
    const pre = new URLSearchParams(location.search).get("work");
    if (pre && bySlug(pre)) { sel.value = pre; $("#interest").value = "Acquiring a work"; }
    $("#submitLabel").textContent = EMAIL ? "Send email" : "Send via Instagram";
    $("#enquiry").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const w = bySlug(f.get("work"));
      const msg = [
        `Hello Nana, my name is ${f.get("name")}.`,
        `I'm getting in touch about: ${f.get("interest")}${w ? ` — “${w.title}”` : ""}.`,
        "", f.get("message"),
        f.get("reply") ? `\nYou can reach me at: ${f.get("reply")}` : "",
      ].join("\n").trim();
      if (EMAIL) {
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: " + f.get("interest"))}&body=${encodeURIComponent(msg)}`;
        return;
      }
      try { await navigator.clipboard.writeText(msg); toast("Message copied — paste it into the Instagram chat that just opened."); }
      catch (err) { toast("Opening Instagram — please paste or retype your message there."); }
      window.open(`https://ig.me/m/${IG}`, "_blank", "noopener");
    });
  }

  // ---------- Quotes rotator ----------
  $$(".quotes").forEach((wrap) => {
    const qs = $$(".quote", wrap);
    const dotsEl = wrap.parentElement.querySelector(".quote-dots");
    let q = 0, t;
    const show = (i) => {
      q = i;
      qs.forEach((el, k) => el.classList.toggle("active", k === i));
      $$("button", dotsEl).forEach((d, k) => d.setAttribute("aria-selected", k === i));
    };
    qs.forEach((_, i) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", `Quote ${i + 1}`);
      b.addEventListener("click", () => { show(i); run(); });
      dotsEl.appendChild(b);
    });
    const run = () => { clearInterval(t); if (!reduced) t = setInterval(() => show((q + 1) % qs.length), 7000); };
    show(0); run();
  });

  // ---------- Lightbox ----------
  let lbItems = [], lbIdx = 0, lbLast;
  const lb = $("#lightbox");
  function renderLb() {
    const it = lbItems[lbIdx];
    $("img", lb).src = it.src; $("img", lb).alt = it.alt; $("p", lb).textContent = it.cap || "";
    $$(".lb-prev, .lb-next", lb).forEach((b) => (b.hidden = lbItems.length < 2));
  }
  function openLightbox(items, i) {
    if (!lb) return;
    lbItems = items; lbIdx = i; lbLast = document.activeElement;
    renderLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close", lb).focus();
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; lbLast && lbLast.focus(); }
  const stepLb = (d) => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; renderLb(); };
  if (lb) {
    $(".lb-close", lb).addEventListener("click", closeLb);
    $(".lb-prev", lb).addEventListener("click", () => stepLb(-1));
    $(".lb-next", lb).addEventListener("click", () => stepLb(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") stepLb(1);
      if (e.key === "ArrowLeft") stepLb(-1);
    });
    let tx = null;
    lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (tx === null) return;
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 50 && lbItems.length > 1) stepLb(dx < 0 ? 1 : -1);
      tx = null;
    });
  }

  // ---------- Toast ----------
  function toast(text) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = text; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 4200);
  }

  // ---------- Reveal ----------
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" })
    : null;
  $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  $$("[data-count]").forEach((el) => (el.textContent = WORKS.length));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
