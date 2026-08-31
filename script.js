/* ==========================================================================
   EMAD AL-SHEHAT — ZERO X5 — "TOWER" SYSTEM
   All editable content lives in CONTENT below. See README.md.
   ========================================================================== */

const CONTENT = {

  foundation: {
    identity: {
      title: "الهوية",
      body: "عماد شحت — ZERO X5. أعمل عند تقاطع الذكاء الاصطناعي والتصميم والصورة، وأبني هذا الموقع كنظام حي بدل أن يكون صفحة ساكنة."
    },
    philosophy: {
      title: "طريقة التفكير",
      body: "أبدأ من السؤال قبل الأداة، أجرّب بسرعة، وأُعيد البناء حتى يتطابق الشكل مع المضمون."
    },
    status: {
      title: "الحالة الآن",
      items: [
        { label: "يعمل على", value: "— يُضاف لاحقًا —" },
        { label: "يتعلم", value: "— يُضاف لاحقًا —" },
        { label: "متاح لـ", value: "— يُضاف لاحقًا —" }
      ]
    }
  },

  mind: [
    {
      name: "الذكاء الاصطناعي", en: "ARTIFICIAL INTELLIGENCE",
      description: "استكشاف النماذج اللغوية وأنظمة الذكاء الاصطناعي التوليدي، وكيف توجَّه لإنتاج نتائج موثوقة.",
      tools: ["LLMs", "Automation", "Evaluation"]
    },
    {
      name: "هندسة الأوامر", en: "PROMPT ENGINEERING",
      description: "تصميم أوامر دقيقة ومركّبة توجّه النماذج نحو نتائج محددة، مع اختبار وتحسين مستمر.",
      tools: ["System Prompts", "Chain-of-Thought", "Testing"]
    },
    {
      name: "التقنية الإبداعية", en: "CREATIVE TECHNOLOGY",
      description: "الجمع بين البرمجة والتصميم لإنتاج تجارب تفاعلية تُترجم الأفكار إلى أدوات فعلية.",
      tools: ["JavaScript", "Prototyping", "Interaction"]
    }
  ],

  design: [
    { title: "نظام التصميم", body: "تصميم واجهات تعتمد على التسلسل الهرمي والمساحة كأدوات تواصل أساسية." },
    { title: "الهوية البصرية", body: "بناء هويات متماسكة تجمع اللون والطباعة والحركة في نظام واحد." },
    { title: "تجربة الاستخدام", body: "الاهتمام بسلوك كل عنصر تفاعلي: حالته، واستجابته، ومعناه." }
  ],

  photography: [
    { image: "assets/images/photo-placeholder-1.svg", caption: "— عنوان الصورة — / ٢٠٢٦", size: "span-2 tall" },
    { image: "assets/images/photo-placeholder-2.svg", caption: "— عنوان الصورة —", size: "" },
    { image: "assets/images/photo-placeholder-3.svg", caption: "— عنوان الصورة —", size: "" },
    { image: "assets/images/photo-placeholder-4.svg", caption: "— عنوان الصورة —", size: "span-2" },
    { image: "assets/images/photo-placeholder-5.svg", caption: "— عنوان الصورة —", size: "span-2" },
    { image: "assets/images/photo-placeholder-6.svg", caption: "— عنوان الصورة —", size: "" }
  ],

  lab: [
    { tag: "تجربة AI", title: "— عنوان التجربة —", description: "وصف مختصر لتجربة قيد الفحص — يُستبدل عند توفر محتوى حقيقي." },
    { tag: "تجربة بصرية", title: "— عنوان التجربة —", description: "مساحة جاهزة لتوثيق تجربة تصميم صغيرة." },
    { tag: "فكرة قادمة", title: "— عنوان الفكرة —", description: "فكرة أولية لم تُنفذ بعد، موثّقة هنا للمتابعة." }
  ],

  work: [
    {
      category: "مشروع مميز", year: "٢٠٢٦", title: "— عنوان المشروع —",
      description: "وصف مختصر وصادق للمشروع: الفكرة وسبب بنائه — يُستبدل بمحتوى حقيقي عند توفره.",
      tools: ["— أداة —", "— أداة —"], image: "assets/images/work-placeholder-1.svg",
      case_study: {
        overview: "نظرة عامة على المشروع — محتوى تجريبي قابل للاستبدال.",
        objective: "الهدف من المشروع — محتوى تجريبي قابل للاستبدال.",
        process: "وصف لمراحل العمل — محتوى تجريبي قابل للاستبدال.",
        result: "النتيجة النهائية — محتوى تجريبي قابل للاستبدال."
      }
    },
    {
      category: "مشروع", year: "— —", title: "— عنوان المشروع الثاني —",
      description: "مساحة معدّة لمشروع قادم — بيانات حقيقية تُضاف هنا لاحقًا.",
      tools: ["— أداة —"], image: "assets/images/work-placeholder-2.svg", case_study: null
    }
  ],

  journal: [
    { date: "— يُضاف لاحقًا —", title: "— عنوان تدوينة —", excerpt: "مقتطف مختصر من تدوينة أو مقال — يُستبدل عند توفر محتوى حقيقي." },
    { date: "— يُضاف لاحقًا —", title: "— عنوان تدوينة أخرى —", excerpt: "مساحة جاهزة لمقال قادم دون تعديل بنية الصفحة." }
  ],

  journey: [
    { date: "— يُضاف لاحقًا —", title: "— محطة في المسار —", description: "وصف مختصر لمحطة حقيقية — يُستبدل عند توفر التفاصيل.", future: false },
    { date: "— يُضاف لاحقًا —", title: "— محطة قادمة —", description: "مساحة مفتوحة لمحطة مستقبلية.", future: true }
  ],

  presence: [
    { name: "Instagram", handle: "— يُضاف لاحقًا —", url: "#" },
    { name: "GitHub", handle: "— يُضاف لاحقًا —", url: "#" },
    { name: "LinkedIn", handle: "— يُضاف لاحقًا —", url: "#" },
    { name: "Facebook", handle: "— يُضاف لاحقًا —", url: "#" }
  ],

  contactEmail: "hello@example.com"
};

/* ==========================================================================
   AUDIO ARCHITECTURE
   Small, synthesized UI sounds via Web Audio API — no audio files needed.
   Off by default (browser autoplay rules + user choice). The AudioContext
   is only created after a real user gesture. Every call is wrapped so a
   failure here can never break navigation or the UI.
   ========================================================================== */
function createAudioEngine(){
  let ctx = null;
  let master = null;
  let enabled = false;
  const STORAGE_KEY = "zerox5-audio-enabled";

  function ensureContext(){
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    } catch (e) { console.error("audio init failed:", e); ctx = null; }
    return ctx;
  }

  function tone({ freq = 440, type = "sine", dur = 0.14, gain = 0.06, glideTo = null, delay = 0 }){
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    if (c.state === "suspended") c.resume().catch(() => {});
    try {
      const osc = c.createOscillator();
      const env = c.createGain();
      const t0 = c.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(env); env.connect(master);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    } catch (e) { console.error("tone failed:", e); }
  }

  // Coherent sonic vocabulary: short, precise, non-repetitive across contexts.
  const voices = {
    hover:   () => tone({ freq: 1100, type: "sine",   dur: 0.05, gain: 0.02 }),
    click:   () => tone({ freq: 620,  type: "triangle", dur: 0.09, gain: 0.05 }),
    nav:     () => { tone({ freq: 340, type: "sine", dur: 0.18, gain: 0.045, glideTo: 520 }); },
    unitOpen:() => { tone({ freq: 260, type: "sine", dur: 0.16, gain: 0.05, glideTo: 440 }); tone({ freq: 880, type: "sine", dur: 0.12, gain: 0.02, delay: 0.05 }); },
    open:    () => tone({ freq: 720, type: "sine", dur: 0.12, gain: 0.045, glideTo: 900 }),
    close:   () => tone({ freq: 500, type: "sine", dur: 0.1, gain: 0.035, glideTo: 300 }),
    entry:   () => { tone({ freq: 220, type: "sine", dur: 0.5, gain: 0.05, glideTo: 660 }); tone({ freq: 880, type: "sine", dur: 0.35, gain: 0.03, delay: 0.15 }); },
    exit:    () => { tone({ freq: 640, type: "sine", dur: 0.4, gain: 0.045, glideTo: 180 }); },
    confirm: () => { tone({ freq: 520, type: "sine", dur: 0.12, gain: 0.05 }); tone({ freq: 780, type: "sine", dur: 0.16, gain: 0.045, delay: 0.09 }); }
  };

  function play(name){
    const fn = voices[name];
    if (fn) { try { fn(); } catch (e) { console.error("play failed:", e); } }
  }

  function setEnabled(next){
    enabled = next;
    try { localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0"); } catch (e) {}
    if (enabled) ensureContext();
  }

  function restorePreference(){
    try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch (e) { return false; }
  }

  return { play, setEnabled, isEnabled: () => enabled, restorePreference };
}
const audioEngine = createAudioEngine();

/* ---------------------------------------------------------------------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  // The entry/init sequence must run first and must be isolated from
  // everything else: if any later render/init call throws, the entry
  // screen must still be dismissed (see initEntry + the failsafe
  // inline script in index.html for the hard fallback timeout).
  try { initEntry(); }
  catch (e) { console.error("initEntry failed:", e); if (window.__enterSite) window.__enterSite(); }

  try { initEntryCanvas(); }
  catch (e) { console.error("initEntryCanvas failed:", e); }

  // Everything below is non-critical to entering the site, so each
  // piece is isolated: one failing renderer/component can never take
  // down the rest of the page (and, per the above, can never re-trap
  // the visitor on the initialization screen either).
  const tasks = [
    renderFoundation, renderMind, renderDesign, renderPhotography,
    renderLab, renderWork, renderJournal, renderJourney, renderPresence,
    initRail, initMobileBar, initReveal, initLightbox, initModal,
    initContactForm, initBackgroundCanvas, initPeakCanvas,
    initAudioToggle, initExitSignal
  ];
  tasks.forEach(fn => {
    try { fn(); }
    catch (e) { console.error((fn && fn.name) + " failed:", e); }
  });

  try { document.getElementById("footerYear").textContent = new Date().getFullYear(); }
  catch (e) { console.error(e); }

  try {
    const emailEl = document.getElementById("peakEmail");
    if (emailEl) {
      emailEl.textContent = CONTENT.contactEmail;
      emailEl.href = "mailto:" + CONTENT.contactEmail;
    }
  } catch (e) { console.error(e); }
});

/* ---------- FLOOR 01 — FOUNDATION ---------- */
function renderFoundation(){
  const wrap = document.getElementById("unitsFloor01");
  const f = CONTENT.foundation;
  wrap.innerHTML = `
    <div class="f01-identity reveal">
      <div>
        <span class="unit-tag">وحدة 01</span>
        <h4>${f.identity.title}</h4>
        <p>${f.identity.body}</p>
      </div>
    </div>
    <div class="f01-philosophy reveal">
      <span class="unit-tag">وحدة 02</span>
      <h4>${f.philosophy.title}</h4>
      <p>${f.philosophy.body}</p>
    </div>
    <div class="f01-status reveal">
      <span class="unit-tag">وحدة 03</span>
      <h4>${f.status.title}</h4>
      ${f.status.items.map(it => `<div class="status-row"><span>${it.label}</span><span>${it.value}</span></div>`).join("")}
    </div>`;
}

/* ---------- FLOOR 02 — MIND (accordion) ---------- */
function renderMind(){
  const wrap = document.getElementById("unitsFloor02");
  CONTENT.mind.forEach((m, i) => {
    const item = document.createElement("div");
    item.className = "mind-item reveal";
    item.innerHTML = `
      <button class="mind-trigger" aria-expanded="false">
        <span class="mind-index">${String(i+1).padStart(2,"0")}</span>
        <span class="mind-name">${m.name}</span>
        <span class="mind-en">${m.en}</span>
        <span class="mind-plus">+</span>
      </button>
      <div class="mind-panel">
        <div class="mind-panel-inner">
          <p>${m.description}</p>
          <div class="mind-tools">${m.tools.map(t => `<span>${t}</span>`).join("")}</div>
        </div>
      </div>`;
    const trigger = item.querySelector(".mind-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      wrap.querySelectorAll(".mind-item").forEach(x => { x.classList.remove("is-open"); x.querySelector(".mind-trigger").setAttribute("aria-expanded","false"); });
      if (!isOpen){
        item.classList.add("is-open"); trigger.setAttribute("aria-expanded","true");
        if (audioEngine.isEnabled()) audioEngine.play("unitOpen"); // unit opening: local illumination + sound together
      }
    });
    wrap.appendChild(item);
  });
  if (wrap.firstElementChild) wrap.firstElementChild.querySelector(".mind-trigger").click();
}

/* ---------- FLOOR 03 — DESIGN ---------- */
function renderDesign(){
  const wrap = document.getElementById("unitDesign");
  wrap.innerHTML = `
    <div class="unit-label"><span class="unit-tag">وحدة 01</span><h3>التصميم</h3></div>
    <div class="unit-design">
      ${CONTENT.design.map(d => `<div class="design-card reveal"><h4>${d.title}</h4><p>${d.body}</p></div>`).join("")}
    </div>`;
}

/* ---------- PHOTOGRAPHY + LIGHTBOX ---------- */
let lightboxIndex = 0;
function renderPhotography(){
  const gallery = document.getElementById("photoGallery");
  CONTENT.photography.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = `photo-item reveal ${p.size}`.trim();
    fig.innerHTML = `<img src="${p.image}" alt="${p.caption}" loading="lazy"><figcaption class="photo-cap">${p.caption}</figcaption>`;
    fig.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(fig);
  });
}
function openLightbox(i){
  lightboxIndex = i; updateLightbox();
  const lb = document.getElementById("lightbox");
  lb.classList.add("is-open"); lb.setAttribute("aria-hidden","false");
  if (audioEngine.isEnabled()) audioEngine.play("open"); // gallery interaction
}
function updateLightbox(){
  const p = CONTENT.photography[lightboxIndex];
  document.getElementById("lightboxImg").src = p.image;
  document.getElementById("lightboxImg").alt = p.caption;
  document.getElementById("lightboxCaption").textContent = p.caption;
}
function initLightbox(){
  const lb = document.getElementById("lightbox");
  lb.querySelectorAll("[data-close-lightbox]").forEach(el => el.addEventListener("click", () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden","true"); if (audioEngine.isEnabled()) audioEngine.play("close"); }));
  document.getElementById("lightboxPrev").addEventListener("click", () => { lightboxIndex = (lightboxIndex - 1 + CONTENT.photography.length) % CONTENT.photography.length; updateLightbox(); if (audioEngine.isEnabled()) audioEngine.play("hover"); });
  document.getElementById("lightboxNext").addEventListener("click", () => { lightboxIndex = (lightboxIndex + 1) % CONTENT.photography.length; updateLightbox(); if (audioEngine.isEnabled()) audioEngine.play("hover"); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape"){ lb.classList.remove("is-open"); lb.setAttribute("aria-hidden","true"); }
    if (e.key === "ArrowLeft") document.getElementById("lightboxPrev").click();
    if (e.key === "ArrowRight") document.getElementById("lightboxNext").click();
  });
}

/* ---------- LAB ---------- */
function renderLab(){
  const wrap = document.getElementById("labList");
  CONTENT.lab.forEach(l => {
    const row = document.createElement("div");
    row.className = "lab-row reveal";
    row.innerHTML = `<span class="lab-row-tag">${l.tag}</span><span class="lab-row-title">${l.title}</span><span class="lab-row-desc">${l.description}</span>`;
    wrap.appendChild(row);
  });
}

/* ---------- WORK + CASE MODAL ---------- */
function renderWork(){
  const wrap = document.getElementById("workList");
  CONTENT.work.forEach(w => {
    const item = document.createElement("article");
    item.className = "work-item reveal";
    item.innerHTML = `
      <div class="work-visual"><img src="${w.image}" alt="${w.title}" loading="lazy"></div>
      <div>
        <div class="work-meta-row"><span>${w.category}</span><span>${w.year}</span></div>
        <h4 class="work-title">${w.title}</h4>
        <p class="work-desc">${w.description}</p>
        <span class="work-link">${w.case_study ? "عرض دراسة الحالة ←" : "تفاصيل قريبًا"}</span>
      </div>`;
    if (w.case_study) item.addEventListener("click", () => { if (audioEngine.isEnabled()) audioEngine.play("unitOpen"); openCaseStudy(w); });
    wrap.appendChild(item);
  });
}
function openCaseStudy(w){
  const modal = document.getElementById("caseModal");
  document.getElementById("caseModalContent").innerHTML = `
    <div class="work-meta-row"><span>${w.category}</span><span>${w.year}</span></div>
    <h3 class="work-title" id="caseModalTitle">${w.title}</h3>
    <div class="case-block"><h5>نظرة عامة</h5><p>${w.case_study.overview}</p></div>
    <div class="case-block"><h5>الهدف</h5><p>${w.case_study.objective}</p></div>
    <div class="case-block"><h5>العملية</h5><p>${w.case_study.process}</p></div>
    <div class="case-block"><h5>النتيجة</h5><p>${w.case_study.result}</p></div>`;
  modal.classList.add("is-open"); modal.setAttribute("aria-hidden","false");
}
function initModal(){
  const modal = document.getElementById("caseModal");
  modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", () => { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden","true"); if (audioEngine.isEnabled()) audioEngine.play("close"); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape"){ modal.classList.remove("is-open"); modal.setAttribute("aria-hidden","true"); } });
}

/* ---------- JOURNAL ---------- */
function renderJournal(){
  const wrap = document.getElementById("journalList");
  CONTENT.journal.forEach(j => {
    const item = document.createElement("div");
    item.className = "journal-item reveal";
    item.innerHTML = `<span class="journal-date">${j.date}</span><h4 class="journal-title">${j.title}</h4><p class="journal-excerpt">${j.excerpt}</p>`;
    wrap.appendChild(item);
  });
}

/* ---------- JOURNEY ---------- */
function renderJourney(){
  const wrap = document.getElementById("timeline");
  CONTENT.journey.forEach(j => {
    const item = document.createElement("div");
    item.className = `timeline-item reveal ${j.future ? "is-future" : ""}`.trim();
    item.innerHTML = `<span class="timeline-date">${j.date}</span><h4 class="timeline-title">${j.title}</h4><p class="timeline-desc">${j.description}</p>`;
    wrap.appendChild(item);
  });
}

/* ---------- PRESENCE ---------- */
function renderPresence(){
  const wrap = document.getElementById("presenceGrid");
  CONTENT.presence.forEach(p => {
    const a = document.createElement("a");
    a.className = "presence-item reveal";
    a.href = p.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.innerHTML = `<div class="presence-top"><span class="presence-name">${p.name}</span><span class="presence-arrow">↗</span></div><span class="presence-handle">${p.handle}</span>`;
    a.addEventListener("mouseenter", () => { if (audioEngine.isEnabled()) audioEngine.play("hover"); });
    wrap.appendChild(a);
  });
}

/* ---------- ENTRY SEQUENCE ---------- */
function initEntry(){
  const entry = document.getElementById("entry");
  const fill = document.getElementById("entryBarFill");
  const status = document.getElementById("entryStatus");
  const skip = document.getElementById("entrySkip");
  if (!entry) return;

  document.body.style.overflow = "hidden";

  // Prefer the shared failsafe finisher (defined inline in index.html,
  // runs independently of this file) so there is exactly one source of
  // truth for "the entry screen is done" and it can never be blocked
  // by an error anywhere else in this function.
  const sharedFinish = typeof window.__enterSite === "function" ? window.__enterSite : null;

  let interval = null;
  let autoTimer = null;
  let done = false;

  function finish(){
    if (done) return;
    done = true;
    if (interval) clearInterval(interval);
    if (autoTimer) clearTimeout(autoTimer);
    document.body.style.overflow = "";
    if (audioEngine.isEnabled()) audioEngine.play("confirm"); // system active — arrival chime
    entry.classList.add("is-leaving"); // brief visual resolve, choreographed with the confirm tone
    if (sharedFinish){
      sharedFinish();
    } else {
      entry.classList.add("is-hidden");
      entry.setAttribute("aria-hidden","true");
    }
  }

  // ENTRY audio+visual sync: the system "wakes" — sound begins the moment
  // illumination begins, resolving together when entry completes.
  if (audioEngine.isEnabled()) audioEngine.play("entry");

  if (reduceMotion){
    // Preserve the moment without a real animation loop.
    finish();
    return;
  }

  if (fill) requestAnimationFrame(() => { fill.style.width = "100%"; });

  const messages = ["تهيئة النظام", "الاتصال بالطوابق", "مزامنة الإشارة"];
  let mi = 0;
  interval = setInterval(() => {
    mi = (mi + 1) % messages.length;
    if (status) status.textContent = messages[mi];
  }, 420);

  // Short, reliable automatic transition — never depends on any asset
  // (fonts, images, canvas) having finished loading.
  autoTimer = setTimeout(finish, 1500);

  if (skip){
    skip.addEventListener("click", finish);
    skip.addEventListener("touchend", (e) => { e.preventDefault(); finish(); }, { passive: false });
  }
  document.addEventListener("keydown", function onKey(e){
    if (e.key === "Enter" || e.key === "Escape" || e.key === " "){
      finish();
      document.removeEventListener("keydown", onKey);
    }
  });
}

/* ---------- MASTER AUDIO TOGGLE ---------- */
function initAudioToggle(){
  const btn = document.getElementById("audioToggle");
  if (!btn) return;
  // Restore prior choice, but never autoplay: enabling still requires
  // this click to itself count as the unlocking gesture on some browsers,
  // so state is set true immediately and the context is created lazily.
  if (audioEngine.restorePreference()){
    audioEngine.setEnabled(true);
    btn.classList.add("is-on");
    btn.setAttribute("aria-pressed","true");
  }
  btn.addEventListener("click", () => {
    const next = !audioEngine.isEnabled();
    audioEngine.setEnabled(next);
    btn.classList.toggle("is-on", next);
    btn.setAttribute("aria-pressed", next ? "true" : "false");
    btn.setAttribute("aria-label", next ? "إيقاف صوت النظام" : "تفعيل صوت النظام");
    if (next) audioEngine.play("confirm");
  });
}

/* ---------- EXIT SIGNAL ----------
   Fires on links that leave the site (new tab or mailto). Purely additive
   visual+sound feedback — never delays or blocks the browser's own
   navigation, and never intercepts same-site links or form actions. */
function initExitSignal(){
  const flash = document.getElementById("exitFlash");
  function pulse(){
    if (audioEngine.isEnabled()) audioEngine.play("exit");
    if (!flash || reduceMotion) return;
    flash.classList.add("is-active");
    setTimeout(() => flash.classList.remove("is-active"), 500);
  }
  document.querySelectorAll('a[target="_blank"], a[href^="mailto:"]').forEach(a => {
    a.addEventListener("click", pulse);
  });
}

/* ---------- SPATIAL NAV RAIL ---------- */
function initRail(){
  const nodes = document.querySelectorAll("[data-rail]");
  const railFill = document.getElementById("railFill");
  const railNodes = document.querySelectorAll(".rail-node");
  const targets = ["base","floor-01","floor-02","floor-03","floor-04","peak"];
  const sections = targets.map(id => document.getElementById(id)).filter(Boolean);

  // NAVIGATION MOTION: traveling between floors is a distinct choreography —
  // a directional light sweep (CSS) synced with the nav tone, then the
  // destination's floor-number briefly illuminates on arrival. This never
  // blocks or delays the actual scroll; it layers on top of it.
  const navTransition = document.getElementById("navTransition");
  let navTransitionTimer = null;
  nodes.forEach(n => n.addEventListener("click", (e) => {
    if (audioEngine.isEnabled()) audioEngine.play("nav");
    const targetId = n.dataset.target;
    const targetSection = targetId ? document.getElementById(targetId) : null;
    if (!navTransition || reduceMotion || !targetSection) return; // let default anchor jump handle it
    navTransition.classList.remove("is-active");
    // restart the animation even if triggered again mid-sweep
    void navTransition.offsetWidth;
    navTransition.classList.add("is-active");
    if (navTransitionTimer) clearTimeout(navTransitionTimer);
    navTransitionTimer = setTimeout(() => navTransition.classList.remove("is-active"), 1100);
    const numEl = targetSection.querySelector(".floor-num, .peak-num") || (targetSection.classList.contains("peak") ? targetSection.querySelector(".peak-num") : null);
    if (numEl){
      setTimeout(() => {
        numEl.classList.remove("is-arriving");
        void numEl.offsetWidth;
        numEl.classList.add("is-arriving");
      }, 260); // fires as the sweep passes, not on click itself — feels like arrival, not a click reaction
    }
  }));
  document.querySelectorAll(".rail-node, .mind-trigger").forEach(el => {
    el.addEventListener("mouseenter", () => { if (audioEngine.isEnabled()) audioEngine.play("hover"); });
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.id;
        const idx = targets.indexOf(id);
        railNodes.forEach(n => n.classList.toggle("is-active", n.dataset.target === id));
        if (railFill) railFill.style.height = `${(idx / (targets.length - 1)) * 100}%`;
        const mbarCurrent = document.getElementById("mbarCurrent");
        const labelMap = { "base":"القاعدة", "floor-01":"01 — الأساس", "floor-02":"02 — العقل", "floor-03":"03 — الشكل والعدسة", "floor-04":"04 — الأرشيف", "peak":"القمة — الإشارة" };
        if (mbarCurrent) mbarCurrent.textContent = labelMap[id] || "";
        document.querySelectorAll(".mbar-sheet a").forEach(a => a.classList.toggle("is-active", a.dataset.target === id));
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px" });
  sections.forEach(s => obs.observe(s));
}

/* ---------- MOBILE ORIENTATION BAR ---------- */
function initMobileBar(){
  const toggle = document.getElementById("mbarToggle");
  const sheet = document.getElementById("mbarSheet");
  toggle.addEventListener("click", () => {
    const open = sheet.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    sheet.setAttribute("aria-hidden", open ? "false" : "true");
  });
  sheet.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    sheet.classList.remove("is-open");
    toggle.setAttribute("aria-expanded","false");
    sheet.setAttribute("aria-hidden","true");
  }));
}

/* ---------- REVEAL ON SCROLL ---------- */
function initReveal(){
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("is-visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
  // catch elements injected after this runs (none currently, all rendered before initReveal call)
}

/* ---------- CONTACT FORM (static — no backend wired up) ---------- */
function initContactForm(){
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    note.textContent = "هذا النموذج غير متصل بخدمة إرسال حاليًا — يرجى المراسلة عبر البريد الإلكتروني أعلاه.";
    if (audioEngine.isEnabled()) audioEngine.play("confirm");
  });
}

/* ---------- LIVING BACKGROUND: signal-node network ---------- */
function initBackgroundCanvas(){
  const canvas = document.getElementById("bgCanvas");
  if (reduceMotion){ canvas.style.display = "none"; return; }
  runNodeNetwork(canvas, { count: 42, color: "91,76,255", speed: 0.15 });
}
function initEntryCanvas(){
  const canvas = document.getElementById("entryCanvas");
  if (reduceMotion){ canvas.style.display = "none"; return; }
  runNodeNetwork(canvas, { count: 30, color: "18,201,183", speed: 0.25 });
}
function initPeakCanvas(){
  const canvas = document.getElementById("peakCanvas");
  if (reduceMotion){ canvas.style.display = "none"; return; }
  runNodeNetwork(canvas, { count: 26, color: "18,201,183", speed: 0.2 });
}

function runNodeNetwork(canvas, opts){
  const ctx = canvas.getContext("2d");
  let w, h, nodes, running = true;

  function resize(){
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
  }
  function makeNodes(){
    nodes = Array.from({ length: opts.count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * opts.speed * devicePixelRatio,
      vy: (Math.random() - 0.5) * opts.speed * devicePixelRatio
    }));
  }
  function step(){
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    const maxDist = 160 * devicePixelRatio;
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    });
    for (let i = 0; i < nodes.length; i++){
      for (let j = i + 1; j < nodes.length; j++){
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < maxDist){
          ctx.strokeStyle = `rgba(${opts.color},${0.14 * (1 - dist / maxDist)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${opts.color},0.5)`;
      ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.6 * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(step);
  }

  resize(); makeNodes(); requestAnimationFrame(step);
  window.addEventListener("resize", () => { resize(); makeNodes(); });
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(step); });
}
