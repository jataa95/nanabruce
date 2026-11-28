// ---------- Works data (from the artist's posts and Maison Marios) ----------
const WORKS = [
  { file: "the-day-dreamer", title: "The Day Dreamer", size: "60 × 60 in", year: "2026", group: "studio",
    alt: "A woman in a yellow vest sits on a bed holding a standing fan, her shadow on the grey wall" },
  { file: "inquisition", title: "Inquisition", size: "59 × 52 in", year: "2026", group: "studio",
    alt: "A woman in a blue bonnet and wrapper peers through red curtains beside a wooden door" },
  { file: "walking-under-the-lights", title: "Walking Under the Lights", size: "54 × 41.5 in", year: "2026", group: "studio",
    alt: "Four overlapping grey shadows of walking figures above a person in a white jacket" },
  { file: "where-are-you", title: "Where Are You?", size: "60 × 60 in", year: "2026", group: "studio",
    note: "When one chooses a person over the person’s shadow, both the person and their shadow belong to that one.",
    alt: "A man in red shorts sits on a patterned bed hugging a blue cloth" },
  { file: "we-are-enough", title: "We Are Enough", size: "", year: "", series: "In The Name Of Love: Introspection", group: "studio",
    note: "In what we are and what we are not, we are enough… At the end of the day, all that matters is that… we matter!",
    alt: "A woman in a red dress looks at her reflection in a bathroom mirror" },
  { file: "at-the-beach", title: "At the Beach", size: "100 × 90 cm", year: "2026", group: "studio",
    alt: "A woman in a yellow top holding a phone, the ocean and green coast behind her" },
  { file: "blue-pool", title: "Blue Pool", size: "100 × 90 cm", year: "2026", group: "studio",
    note: "… and a time to relax.",
    alt: "Legs dangling into bright blue pool water beside blue mosaic tiles" },
  { file: "hope-in-love", title: "Hope in Love", size: "72 × 60 in", year: "2026", group: "studio",
    alt: "A man in an orange T-shirt; his shadow on the wall holds a rose" },
  { file: "pursuit-of-love", title: "Pursuit of Love", size: "72 × 60 in", year: "2026", group: "studio",
    note: "As the artist seeks inspiration and reasoning, so does the heart seek affection and warmth.",
    alt: "A man holds paintbrushes behind his back while his shadow holds a bouquet of flowers" },
  { file: "something-smells-good", title: "Something Smells Good.", size: "54 × 48 in", year: "2026", group: "studio",
    note: "Hopefully, they are done cooking.",
    alt: "A couple embraces at a kitchen counter against a teal wall" },
  { file: "lady-in-red", title: "There’s a Lady in Red in My Bed", size: "72 × 60 in", year: "2026", group: "studio",
    alt: "A woman in a red dress lies on a navy bed taking a selfie" },
  { file: "take-my-hand", title: "Take My Hand", size: "60 × 60 in", year: "2026", group: "studio",
    alt: "A man and a woman sit on a wicker sofa, their shadows leaning together on the wall" },
  { file: "favourite-show", title: "Untitled (Favourite Show)", size: "60 × 60 in", year: "2026", group: "studio",
    note: "Way to start 2026. A couple watching their favourite show. Let this year be a good one.",
    alt: "A couple lounges on a brown sofa watching television" },

  { file: "shadow-red-rose", title: "Untitled", group: "shadow",
    alt: "A kneeling woman holds a red rose while her shadow reaches over her" },
  { file: "shadow-red-sofa", title: "Untitled", group: "shadow",
    alt: "A man and woman sit apart on a red sofa with a rose between them" },
  { file: "shadow-ochre-sofa", title: "Untitled", group: "shadow",
    alt: "A man holding a phone and clothes stands in front of an ochre sofa" },
  { file: "shadow-crown", title: "Untitled", group: "shadow",
    alt: "A seated woman on a teal sofa whose orange shadow wears a crown" },
  { file: "shadow-headphones", title: "Untitled", group: "shadow",
    alt: "A woman in headphones on a green rug with pizza and a soda, seen from above" },
  { file: "shadow-white-sheets", title: "Untitled", group: "shadow",
    alt: "A man reclines on white sheets as shadows of a couple embrace above him" },
  { file: "shadow-the-desk", title: "Untitled", group: "shadow",
    alt: "A man writes at a desk with a laptop while shadows of a family gather behind him" },
  { file: "shadow-white-tee", title: "Untitled", group: "shadow",
    alt: "A smiling figure in a white T-shirt with a hand in their locs" },
  { file: "shadow-silhouettes", title: "Untitled", group: "shadow",
    alt: "A couple on a golden sofa beneath a row of dark profile silhouettes" },
];

document.documentElement.classList.remove("no-js");

// ---------- Build grid ----------
const grid = document.getElementById("grid");
const metaLine = (w) => {
  if (w.group === "shadow") return "Acrylic on canvas · shadow works";
  return [w.size, "Acrylic on canvas", w.year].filter(Boolean).join(" · ");
};

// Interleave studio and shadow works so the grid mixes both bodies of work
const studioIdx = WORKS.map((w, i) => i).filter((i) => WORKS[i].group === "studio");
const shadowIdx = WORKS.map((w, i) => i).filter((i) => WORKS[i].group === "shadow");
const ORDER = [];
while (studioIdx.length || shadowIdx.length) {
  ORDER.push(...studioIdx.splice(0, 3));
  ORDER.push(...shadowIdx.splice(0, 2));
}

ORDER.forEach((i) => {
  const w = WORKS[i];
  const btn = document.createElement("button");
  btn.className = "work reveal";
  btn.dataset.group = w.group;
  btn.dataset.index = i;
  btn.setAttribute("aria-label", `Open ${w.title}`);
  btn.innerHTML = `
    <div class="work-frame"><img loading="lazy" src="assets/works/${w.file}.jpg" alt="${w.alt}" /></div>
    <div class="work-cap">
      <h3>${w.title}</h3>
      <span>${w.group === "shadow" ? "Shadow works" : (w.size || w.series || "")}</span>
    </div>`;
  btn.addEventListener("click", () => openLightbox(i));
  grid.appendChild(btn);
});

const count = (g) => WORKS.filter((w) => g === "all" || w.group === g).length;
document.getElementById("countAll").textContent = count("all");
document.getElementById("countStudio").textContent = count("studio");
document.getElementById("countShadow").textContent = count("shadow");

// ---------- Filters ----------
let activeFilter = "all";
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll(".chip").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-selected", on);
    });
    grid.querySelectorAll(".work").forEach((el) => {
      el.classList.toggle("hide", activeFilter !== "all" && el.dataset.group !== activeFilter);
    });
  });
});

// ---------- Lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
let current = 0;
let lastFocus = null;

function visibleIndexes() {
  return ORDER.filter((i) => activeFilter === "all" || WORKS[i].group === activeFilter);
}
function render(i) {
  const w = WORKS[i];
  current = i;
  lbImg.src = `assets/works/${w.file}.jpg`;
  lbImg.alt = w.alt;
  document.getElementById("lbTitle").textContent = w.title;
  const lines = [w.size, "Acrylic on canvas", w.year, w.series ? `From the series “${w.series}”` : "", w.group === "shadow" ? "From the shadow works · courtesy Maison Marios" : ""].filter(Boolean);
  document.getElementById("lbMeta").textContent = lines.join("\n");
  document.getElementById("lbNote").textContent = w.note || "";
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  render(i);
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLightbox() {
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
function step(d) {
  const list = visibleIndexes();
  const pos = list.indexOf(current);
  render(list[(pos + d + list.length) % list.length]);
}
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => step(-1));
document.getElementById("lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
let touchX = null;
lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  touchX = null;
});

// ---------- Exhibition rail ----------
const rail = document.getElementById("rail");
document.querySelectorAll(".rail-btn").forEach((b) =>
  b.addEventListener("click", () => {
    const fig = rail.querySelector("figure");
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 20;
    rail.scrollBy({ left: Number(b.dataset.dir) * (fig.offsetWidth + gap), behavior: "smooth" });
  })
);

// ---------- Quotes ----------
const quotes = [...document.querySelectorAll(".quote")];
const dotsWrap = document.getElementById("quoteDots");
let q = 0, qTimer;
quotes.forEach((_, i) => {
  const d = document.createElement("button");
  d.setAttribute("role", "tab");
  d.setAttribute("aria-label", `Quote ${i + 1}`);
  d.addEventListener("click", () => { showQuote(i); restart(); });
  dotsWrap.appendChild(d);
});
const dots = [...dotsWrap.children];
function showQuote(i) {
  q = i;
  quotes.forEach((el, k) => el.classList.toggle("is-active", k === i));
  dots.forEach((d, k) => d.setAttribute("aria-selected", k === i));
}
function restart() {
  clearInterval(qTimer);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    qTimer = setInterval(() => showQuote((q + 1) % quotes.length), 7000);
}
showQuote(0);
restart();

// ---------- Nav ----------
const nav = document.querySelector(".nav");
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  links.classList.toggle("open", open);
});
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", "false");
  links.classList.remove("open");
}));
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

// ---------- Reveal on scroll ----------
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" })
  : null;
document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

document.getElementById("year").textContent = new Date().getFullYear();
