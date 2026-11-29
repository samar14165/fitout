"use strict";

/* ---------- settings ---------- */
const params = new URLSearchParams(location.search);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};
let lang = params.get("lang") || store.get("lang") || "ar";
if (!TEXT[lang]) lang = "ar";

// ?static turns animations off (for screenshots), and so does "reduce motion" in the OS
const STATIC = params.has("static");
const NO_MOTION = STATIC || matchMedia("(prefers-reduced-motion: reduce)").matches;
if (STATIC) document.documentElement.classList.add("static");

let filter = -1; // -1 = all projects
let sweepDone = false;
let msgTimer;

const $ = (id) => document.getElementById(id);
const locale = () => (lang === "ar" ? "ar-EG" : "en-US");
const fmt = (n, suffix = "") => n.toLocaleString(locale()) + suffix;

/* ---------- reusable markup ---------- */
function cardHTML(p, i, t, arrow) {
  return `
    <a class="card" style="--i:${i}" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="ph-wrap"><div class="ph" style="--c:${p.color};--img:url('${p.img}')" role="img" aria-label="${p[lang].title}"></div></div>
      <div class="card-body">
        <span class="tag">${t.types[p.type]}</span>
        <h3>${p[lang].title}</h3>
        <p>${p[lang].place} · ${fmt(p.area)} ${t.sqm}</p>
        <span class="go">${t.viewDetails} <i aria-hidden="true">${arrow}</i></span>
      </div>
    </a>`;
}

/* ---------- main render (runs again when the language or filter changes) ---------- */
function render() {
  const t = TEXT[lang];
  const arrow = lang === "ar" ? "←" : "→";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  store.set("lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (t[el.dataset.i18n] !== undefined) el.textContent = t[el.dataset.i18n];
  });
  const langBtn = $("lang");
  langBtn.textContent = t.langBtn;
  langBtn.setAttribute("aria-label", t.langLabel);
  document.title = t.brand + " | Demo";

  // keep already-animated numbers in the right digits after a language switch
  document.querySelectorAll(".stats .count[data-done]").forEach((el) => {
    el.textContent = fmt(+el.dataset.count, el.dataset.suffix || "");
  });

  // project filter buttons
  const filters = $("filters");
  if (filters) {
    const labels = [t.filterAll, ...t.types];
    filters.innerHTML = labels.map((l, i) =>
      `<button type="button" class="chip${i - 1 === filter ? " on" : ""}" aria-pressed="${i - 1 === filter}" data-f="${i - 1}">${l}</button>`).join("");
    filters.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => { filter = +b.dataset.f; render(); }));
  }

  // project cards
  const cards = $("cards");
  if (cards) {
    cards.innerHTML = PROJECTS.filter((p) => filter === -1 || p.type === filter)
      .map((p, i) => cardHTML(p, i, t, arrow)).join("");
  }

  // work steps
  const steps = $("steps");
  if (steps) {
    steps.innerHTML = t.steps.map((s, i) =>
      `<li class="step" style="--i:${i}"><h3>${s.t}</h3><p>${s.d}</p></li>`).join("");
  }

  // quote form: keep the user's choice when the page re-renders
  const type = $("type");
  if (type) {
    const keep = type.value;
    type.innerHTML = t.types.map((x, i) => `<option value="${i}">${x}</option>`).join("");
    if (keep) type.value = keep;
    updateEstimate();
  }

  renderDetail(t, arrow);
  renderDashboard(t);
}

/* ---------- project page ---------- */
function renderDetail(t, arrow) {
  const detail = $("detail");
  if (!detail) return;
  const p = PROJECTS.find((x) => x.id === params.get("id")) || PROJECTS[0];
  document.title = `${p[lang].title} | ${t.brand}`;
  const others = PROJECTS.filter((x) => x.id !== p.id);

  detail.innerHTML = `
    <section class="proj">
      <a class="back" href="index.html#projects"><i aria-hidden="true">${lang === "ar" ? "→" : "←"}</i> ${t.allProjects}</a>
      <div class="ba" dir="ltr">
        <div class="ba-layer ba-after" style="--c:${p.color};--img:url('${p.img}')"></div>
        <div class="ba-layer ba-before" style="--c:${p.before};--img:url('${p.imgBefore}')"></div>
        <span class="ba-tag ba-tag-before">${t.before}</span>
        <span class="ba-tag ba-tag-after">${t.after}</span>
        <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="${t.before} / ${t.after}">
        <div class="ba-handle"></div>
      </div>
      <p class="ba-hint">${t.baHint}</p>
      <h1>${p[lang].title}</h1>
      <ul class="facts">
        <li><b>${t.place}:</b> ${p[lang].place}</li>
        <li><b>${t.area}:</b> ${fmt(p.area)} ${t.sqm}</li>
        <li><b>${t.duration}:</b> ${fmt(p.weeks)} ${t.weeks}</li>
      </ul>
      <p class="desc">${p[lang].desc}</p>
      <a class="btn" href="index.html#quote">${t.similar}</a>
    </section>
    <section class="related">
      <h2>${t.moreProjects}</h2>
      <div class="cards">${others.map((o, i) => cardHTML(o, i, t, arrow)).join("")}</div>
    </section>`;

  const range = detail.querySelector(".ba-range");
  const before = detail.querySelector(".ba-before");
  const handle = detail.querySelector(".ba-handle");
  const sync = () => {
    before.style.clipPath = `inset(0 ${100 - range.value}% 0 0)`;
    handle.style.left = range.value + "%";
  };
  range.addEventListener("input", sync);
  sync();
  if (!sweepDone) { sweepDone = true; introSweep(range, sync); }
}

// One gentle sweep so visitors notice the slider can be dragged. Stops as soon as they touch it.
function introSweep(range, sync) {
  if (NO_MOTION) return;
  let stop = false;
  const halt = () => { stop = true; };
  range.addEventListener("pointerdown", halt, { once: true });
  range.addEventListener("keydown", halt, { once: true });
  setTimeout(() => {
    const t0 = performance.now(), dur = 2600;
    const tick = (now) => {
      if (stop) return;
      const k = Math.min((now - t0) / dur, 1);
      range.value = 50 + 38 * Math.sin(k * 2 * Math.PI) * (1 - k);
      sync();
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, 700);
}

/* ---------- dashboard page ---------- */
function renderDashboard(t) {
  const dash = $("dash");
  if (!dash) return;
  document.title = `${t.dashTitle} | ${t.brand}`;
  const avg = Math.round(PROJECTS.reduce((s, p) => s + p.progress, 0) / PROJECTS.length);
  const max = Math.max(...CHART);
  dash.classList.remove("in");
  dash.innerHTML = `
    <section>
      <h2>${t.dashTitle}</h2>
      <div class="dash-cards">
        <div class="dash-card" style="--i:0"><b class="count" data-count="7">0</b><span>${t.dashActive}</span></div>
        <div class="dash-card" style="--i:1"><b class="count" data-count="23">0</b><span>${t.dashQuotes}</span></div>
        <div class="dash-card" style="--i:2"><b class="count" data-count="1250000">0</b><span>${t.dashRevenue}</span></div>
        <div class="dash-card" style="--i:3"><b class="count" data-count="${avg}" data-suffix="%">0</b><span>${t.dashDone}</span></div>
      </div>
      <div class="panel">
        <h3>${t.chartTitle}</h3>
        <div class="chart" role="img" aria-label="${t.chartTitle}">${CHART.map((v, i) => `
          <div class="bar" style="--h:${Math.round(v / max * 100)}%;--i:${i}"><em>${fmt(v)}</em><i></i><small>${t.months[i]}</small></div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <h3>${t.tableTitle}</h3>
        <table>
          <thead><tr><th>${t.colProject}</th><th>${t.colType}</th><th>${t.colStatus}</th><th>${t.colProgress}</th></tr></thead>
          <tbody>${PROJECTS.map((p, i) => `
            <tr style="--i:${i}">
              <td>${p[lang].title}</td>
              <td>${t.types[p.type]}</td>
              <td><span class="status s${p.status}">${t.statuses[p.status]}</span></td>
              <td><div class="progress" role="img" aria-label="${p.progress}%"><i style="--w:${p.progress}%"></i></div></td>
            </tr>`).join("")}
          </tbody>
        </table>
        <p class="dash-note">${t.dashNote}</p>
      </div>
    </section>`;
  // two frames later so the bars and progress lines animate from zero
  requestAnimationFrame(() => requestAnimationFrame(() => dash.classList.add("in")));
  dash.querySelectorAll(".count").forEach(runCount);
}

/* ---------- animated numbers ---------- */
function runCount(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  const done = () => { el.textContent = fmt(target, suffix); el.dataset.done = "1"; };
  if (NO_MOTION) return done();
  const start = performance.now(), dur = 1400;
  const tick = (now) => {
    const k = Math.min((now - start) / dur, 1);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - k, 3))), suffix);
    if (k < 1) requestAnimationFrame(tick); else done();
  };
  requestAnimationFrame(tick);
}

function setupCounters() {
  const nums = document.querySelectorAll(".stats .count");
  if (!nums.length) return;
  if (NO_MOTION || !("IntersectionObserver" in window)) { nums.forEach(runCount); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { runCount(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.4 });
  nums.forEach((n) => io.observe(n));
}

/* ---------- live estimate ---------- */
function updateEstimate() {
  const type = $("type"), area = $("area"), box = $("estimate");
  if (!type || !area || !box) return;
  const a = +area.value;
  if (a >= 10) {
    const est = Math.round(a * RATES[+type.value || 0] / 1000) * 1000;
    $("est-value").textContent = fmt(est) + " " + TEXT[lang].currency;
    box.hidden = false;
  } else {
    box.hidden = true;
  }
}

/* ---------- hero photo slideshow ---------- */
function setupHero() {
  const bg = $("hero-bg");
  if (!bg) return;
  bg.innerHTML = PROJECTS.map((p) => `<div class="slide" style="background-image:url('${p.img}')"></div>`).join("");
}

/* ---------- scroll reveal ---------- */
function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (NO_MOTION || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  els.forEach((e) => io.observe(e));
}

/* ---------- header shadow, scroll progress, back to top ---------- */
function setupScroll() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);
  const header = document.querySelector(".top");
  const toTop = $("to-top");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle("scrolled", scrollY > 20);
    if (toTop) toTop.hidden = scrollY < 500;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: NO_MOTION ? "auto" : "smooth" }));
}

/* ---------- events ---------- */
$("lang").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; render(); });

const form = $("quote-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // nothing is really sent
    const msg = $("msg");
    msg.hidden = false;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(() => { msg.hidden = true; }, 6000);
    form.reset();
    updateEstimate();
  });
  form.addEventListener("input", updateEstimate);
  $("type").addEventListener("change", updateEstimate);
}

setupHero();
render();
setupReveal();
setupCounters();
setupScroll();
