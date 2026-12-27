/* Farani & Farani Law Associates
   EDIT FIRM_DATA ONLY to change names, bios, photos, phone numbers and addresses.
   Anything left as "" is hidden on the page. */
const FIRM_DATA = {
  name: "Farani & Farani Law Associates",
  subtitle: "Attorneys at Law · Advocates · Legal Consultants",
  tagline: "A Legacy of Law. A Commitment to Justice.",
  email: "faranilawassociates.business@gmail.com",
  phone: "",      // e.g. "+92 300 0000000"
  whatsapp: "",   // e.g. "+92 300 0000000"
  hours: "",      // e.g. "Mon to Sat, 4 pm to 8 pm"

  shortDescription: "Farani & Farani is a Bahawalpur law firm of attorneys, advocates and legal consultants, handling civil, criminal, constitutional, revenue and family matters. Built on the legacy of (Late) M. Mukhtar Ahmad Farani, Advocate of Supreme Court of Pakistan and led by Abdul Mughni Farani, Advocate High Court of Pakistan.",

  fullDescription: [
    "Farani & Farani Attorneys At Law – Advocates – Legal Consultants, is a Bahawalpur law firm built on the legacy of (Late) M. Mukhtar Ahmad Farani, Advocate Supreme Court of Pakistan, and led by his son, Abdul Mughni Farani, Advocate High Court of Pakistan.",
    "Drawing on decades of courtroom experience and active membership of the Bahawalpur Bar Association, we provide legal consultation, drafting and representation in civil, criminal, constitutional, revenue and family matters before the District Courts and the Lahore High Court, including its Bahawalpur Bench.",
    "We are committed to integrity, client confidentiality and diligent advocacy."
  ],

  /* Photos: each person lists the file names to try, in order. File names are case-sensitive once hosted. */
  founder: {
    name: "(Late) M. Mukhtar Ahmad Farani",
    title: "Advocate Supreme Court of Pakistan",
    image: ["assets/founder.jpeg", "assets/founder.jpg"],
    initials: "MF",
    bio: "(Late) M. Mukhtar Ahmad Farani was a respected advocate of Bahawalpur with decades of courtroom experience. His dedication to the law remains the foundation of Farani & Farani Law Associates, where his legacy is carried forward by his son, Abdul Mughni Farani."
  },

  members: [
    {
      name: "Adv. Abdul Mughni Farani",
      title: "Advocate High Court of Pakistan",
      image: ["assets/mughni.jpeg", "assets/mughni.png"],
      initials: "AF",
      bio: "Abdul Mughni Farani is an Advocate of the High Court based in Bahawalpur and a member of the Bahawalpur Bar Association. He leads Farani & Farani Law Associates, providing legal consultation, drafting and representation in civil, criminal, constitutional, revenue and family matters, with a commitment to integrity and client confidentiality."
    },
    {
      name: "Adv. Usman Sultan",
      title: "Advocate High Court of Pakistan",
      image: ["assets/usman.jpeg", "assets/usman.png"],
      initials: "US",
      bio: "Usman Sultan is an Advocate of the High Court based in Bahawalpur and assists Abdul Mughni Farani at Farani & Farani Law Associates, supporting day-to-day office work, case files and client coordination. He is also associated with an Islamic Mission at Bahawalpur."
    },
    {
      name: "Adv. Rana Hassan Khalil",
      title: "Advocate High Court",
      image: ["assets/hassan.jpeg", "assets/hassan.png"],
      initials: "HK",
      bio: "Rana Hassan Khalil is associated with Farani & Farani Law Associates, Bahawalpur. His practice covers civil, criminal, family, property, corporate, tax and cybercrime matters before the High Court and district courts. He is also the founder of Jurisprudentia Legal Consultants and a faculty member at Best Law College, Bahawalpur. He is committed to giving clients clear advice and diligent representation."
    }
  ],

  gallery: [
    { image: "assets/image1.jpeg", alt: "Four advocates presenting a bouquet at the Bahawalpur Bar Association" },
    { image: "assets/image3.jpeg", alt: "A group of eight men standing together in a hall" }
  ],

  offices: [
    {
      id: "hc", toggle: "High Court BWP", formName: "Bahawalpur High Court",
      kind: "Principal Litigation Chambers", name: "High Court Bahawalpur",
      lines: ["Chamber No. 55, High Court Bahawalpur", "Lahore High Court, Bahawalpur Bench"],
      city: "Bahawalpur",
      image: ""   // e.g. "assets/office-bwp-hc.jpg"
    },
    {
      id: "dc", toggle: "District Court BWP", formName: "Bahawalpur District Court",
      kind: "Founding Seat", name: "District Court Bahawalpur",
      chamberNo: "",   // add the chamber number here; it appears automatically
      lines: ["District Court Bahawalpur"],
      city: "Bahawalpur",
      image: ""   // "assets/office-bwp-dc.jpg"
    },
    {
      id: "lhr", toggle: "Lahore Office", formName: "Lahore Office",
      kind: "Lahore", name: "High Court Lahore Office",
      lines: ["Atif Centre, Opposite High Court Gate No. 01", "Office No. 6 (Ground Floor), Turner Road, Lahore"],
      city: "Lahore",
      image: ""   // "assets/office-lhr.jpg"
    }
  ],

  practices: [
    { id: "civil", tag: "Civil", title: "Civil Litigation & Property",
      scope: "Suits for declaration, specific performance, permanent and temporary injunctions, possession, partition, recovery, succession certificates, civil revisions, Regular First and Second Appeals (RFA/RSA), execution petitions, and pleadings.",
      forums: "Civil Courts, District Courts, Lahore High Court", keywords: "property suit stay order RFA RSA" },
    { id: "criminal", tag: "Criminal", title: "Criminal Defence & Appeals",
      scope: "Pre-arrest and post-arrest bail petitions, trial representation before Magisterial and Sessions Courts, criminal appeals, revisions, quashment petitions, and private complaints.",
      forums: "Magistrate Courts, Sessions Courts, Lahore High Court", keywords: "bail FIR quashment trial" },
    { id: "constitutional", tag: "Constitutional", title: "Constitutional & Writ Jurisdiction",
      scope: "Writ petitions under Article 199 of the Constitution of Pakistan before the Lahore High Court (Principal Seat and Bahawalpur Bench): enforcement of fundamental rights, judicial review of executive and administrative orders, mandamus, certiorari, prohibition, habeas corpus, quo warranto, and service matters.",
      forums: "Lahore High Court: Principal Seat and Bahawalpur Bench", keywords: "writ Article 199 service" },
    { id: "revenue", tag: "Revenue", title: "Revenue & Land Law",
      scope: "Challenges to mutations (intiqal), correction of record-of-rights (jamabandi / khasra girdawari), agricultural land partition, demarcation, pre-emption, tenancy disputes, and appearances before Revenue Officers, Commissioners, and the Board of Revenue.",
      forums: "Revenue Officers, Commissioners, Board of Revenue", keywords: "intiqal mutation land jamabandi" },
    { id: "family", tag: "Family", title: "Family & Guardianship Matters",
      scope: "Dissolution of marriage (khula), recovery of dower (haq mehr), maintenance, dowry articles, child custody and guardianship petitions, restitution of conjugal rights, and family appellate proceedings.",
      forums: "Family Courts, Guardian Courts, appellate courts", keywords: "khula divorce custody maintenance mehr" },
    { id: "drafting", tag: "Drafting", title: "Consultation, Drafting & Legal Opinions",
      scope: "Written legal opinions, property title verification, legal notices, agreements, deeds, plaints, written statements, Vakalatnama-backed briefs, constitutional petitions, and appellate memoranda.",
      forums: "Chambers consultation, and filings before any of the above", keywords: "legal notice agreement deed opinion" }
  ],

  matterOptions: ["Civil", "Criminal", "Constitutional/Writ", "Revenue & Land", "Family & Guardianship", "Drafting/Legal Opinion"]
};

/* ================= Utilities ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => reducedMQ.matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* storage unavailable */ } }
};
const announce = msg => { $("#announce").textContent = msg; };
const goTo = id => document.getElementById(id).scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
const TICK = '<svg class="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8"/></svg>';

/* ================= 9. Velocity tilt ================= */
/* sample() returns a position in px. The lean opposes the direction of travel. */
function velocityTilt(sample, apply, { max = 7, sens = 6 } = {}) {
  let raf = 0, last = 0, lastT = 0, tilt = 0, until = 0;
  function frame(t) {
    const pos = sample();
    const dt = Math.max(8, t - lastT);
    const v = lastT ? (pos - last) / dt : 0;
    last = pos; lastT = t;
    tilt += (clamp(-v * sens, -max, max) - tilt) * 0.22;
    if (t > until && Math.abs(tilt) < 0.05) { apply(0); raf = 0; return; }
    apply(tilt);
    raf = requestAnimationFrame(frame);
  }
  return function kick(ms = 500) {
    if (reduced()) return;
    until = performance.now() + ms;
    if (!raf) { lastT = 0; raf = requestAnimationFrame(frame); }
  };
}

/* ================= 4. Gliding pill: front edge first ================= */
function glidePill(box) {
  const pill = $(".glide-pill", box), skin = $("i", pill);
  let current = null, index = -1;
  const kick = velocityTilt(() => { const r = pill.getBoundingClientRect(); return r.left + r.width / 2; },
    d => { skin.style.transform = d ? `skewX(${d}deg)` : ""; });
  function to(target, i, instant) {
    if (!target) { pill.classList.remove("on"); current = null; return; }
    const left = target.offsetLeft, right = box.offsetWidth - left - target.offsetWidth;
    const first = current === null || instant || reduced();
    const movingRight = i > index;
    const lead = "180ms cubic-bezier(0.22,1,0.36,1)", trail = "340ms cubic-bezier(0.22,1,0.36,1) 70ms";
    pill.style.transition = first ? "opacity .2s" : `opacity .2s, left ${movingRight ? trail : lead}, right ${movingRight ? lead : trail}`;
    Object.assign(pill.style, { left: left + "px", right: right + "px", top: target.offsetTop + "px", height: target.offsetHeight + "px", bottom: "auto" });
    pill.classList.add("on");
    current = target; index = i;
    if (!first) kick(500);
  }
  addEventListener("resize", () => current && to(current, index, true));
  return to;
}

/* ================= 1. Toggle squash ================= */
function squashToggle(box, onChange) {
  const thumb = $(".thumb", box), skin = $("i", thumb), buttons = $$("button", box);
  let active = 0, anim;
  const kick = velocityTilt(() => { const r = thumb.getBoundingClientRect(); return r.left + r.width / 2; },
    d => { skin.style.transform = d ? `skewX(${d}deg)` : ""; });
  const geo = b => ({ x: b.offsetLeft, w: b.offsetWidth, y: b.offsetTop, h: b.offsetHeight });
  function place(g) { Object.assign(thumb.style, { left: g.x + "px", width: g.w + "px", top: g.y + "px", height: g.h + "px", bottom: "auto" }); }
  function select(i, instant) {
    const from = { x: thumb.offsetLeft, w: thumb.offsetWidth }, to = geo(buttons[i]);
    const changed = i !== active;
    active = i;
    buttons.forEach((b, n) => { b.setAttribute("aria-checked", n === i); b.tabIndex = n === i ? 0 : -1; });
    anim?.cancel();
    place(to);
    if (changed && !instant && !reduced() && thumb.animate) {
      const gap = Math.abs(to.x - from.x), stretch = Math.min(from.w * 1.35, from.w + gap);
      const midX = to.x > from.x ? from.x : from.x - (stretch - from.w);
      anim = thumb.animate([
        { left: from.x + "px", width: from.w + "px", transform: "scaleY(1)", easing: "cubic-bezier(0.4,0,1,1)" },
        { left: midX + "px", width: stretch + "px", transform: "scaleY(0.92)", offset: 110 / 340, easing: "cubic-bezier(0.22,1,0.36,1)" },
        { left: to.x + "px", width: to.w + "px", transform: "scaleY(1)" }
      ], { duration: 340 });
      kick(450);
    }
    if (changed) onChange(i);
  }
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault(); e.stopPropagation();
      const n = (i + step + buttons.length) % buttons.length;
      buttons[n].focus(); select(n);
    });
  });
  const resync = () => select(active, true);
  new ResizeObserver(resync).observe(box);
  document.fonts?.ready.then(resync);
  return select;
}

/* ================= 2. Hold to confirm ================= */
function holdToConfirm(button, action, { ms = 1000, idle, holding, done }) {
  const fill = $(".hold-fill", button), text = $(".hold-text", button);
  let raf = 0, start = 0, progress = 0, active = false, restore = 0;
  const paint = () => { fill.style.transform = `scaleX(${progress})`; };
  function tick(t) {
    progress = Math.min(1, (t - start) / ms); paint();
    if (progress < 1) { raf = requestAnimationFrame(tick); return; }
    active = false;
    button.classList.remove("holding"); button.classList.add("done");
    action();
    text.innerHTML = TICK + " " + done;
    restore = setTimeout(() => { button.classList.remove("done"); text.textContent = idle; progress = 0; paint(); }, 1800);
  }
  function begin() {
    if (active) return;
    clearTimeout(restore); cancelAnimationFrame(raf);
    button.classList.remove("done");
    active = true; start = performance.now(); progress = 0;
    button.classList.add("holding"); text.textContent = holding;
    raf = requestAnimationFrame(tick);
  }
  function cancel() {
    if (!active) return;
    active = false; cancelAnimationFrame(raf);
    button.classList.remove("holding"); text.textContent = idle;
    const from = progress, t0 = performance.now();
    const rewind = t => {
      progress = from * (1 - Math.min(1, (t - t0) / 220)); paint();
      if (progress > 0) raf = requestAnimationFrame(rewind);
    };
    raf = requestAnimationFrame(rewind);
  }
  button.addEventListener("pointerdown", e => { if (e.button === 0) begin(); });
  ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(n => button.addEventListener(n, cancel));
  button.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) begin(); } });
  button.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); cancel(); } });
  button.addEventListener("contextmenu", e => e.preventDefault());
}

/* ================= 3. Magnetic buttons ================= */
function magnetism() {
  const state = new Map();
  let px = -999, py = -999, raf = 0;
  function frame() {
    let moving = false;
    $$(".magnetic").forEach(btn => {
      const s = state.get(btn) || { x: 0, y: 0, lx: 0, ly: 0 };
      const r = btn.getBoundingClientRect();
      const left = r.left - s.x, top = r.top - s.y;   // resting position
      let tx = 0, ty = 0, lx = 0, ly = 0;
      const pad = 24;
      if (r.width && !btn.classList.contains("is-running") && px > left - pad && px < left + r.width + pad && py > top - pad && py < top + r.height + pad) {
        const nx = clamp((px - (left + r.width / 2)) / (r.width / 2 + pad), -1, 1);
        const ny = clamp((py - (top + r.height / 2)) / (r.height / 2 + pad), -1, 1);
        tx = nx * 7; ty = ny * 5; lx = nx * 3.5; ly = ny * 2.5;
      }
      s.x += (tx - s.x) * .16; s.y += (ty - s.y) * .16; s.lx += (lx - s.lx) * .16; s.ly += (ly - s.ly) * .16;
      const still = Math.abs(tx - s.x) + Math.abs(ty - s.y) < .05;
      if (still) { s.x = tx; s.y = ty; s.lx = lx; s.ly = ly; } else moving = true;
      state.set(btn, s);
      btn.style.translate = s.x || s.y ? `${s.x}px ${s.y}px` : "";
      const label = $(".m-label", btn);
      if (label) label.style.translate = s.lx || s.ly ? `${s.lx}px ${s.ly}px` : "";
    });
    raf = moving ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || !finePointer.matches || reduced()) return;
    px = e.clientX; py = e.clientY; wake();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { px = py = -999; wake(); });
}

/* ================= 5. Skeleton handoff ================= */
function photoFrame(src, alt, initials, extra = "") {
  const frame = el("span", "frame " + extra);
  const mono = el("span", "monogram", initials); mono.setAttribute("aria-hidden", "true");
  const skeleton = el("span", "skeleton");
  const img = el("img", "photo"); img.alt = alt; img.decoding = "async";
  const fail = () => { frame.classList.add("failed"); img.remove(); };
  const sources = [].concat(src).filter(Boolean);
  img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => frame.classList.add("loaded"));
  img.onerror = () => sources.length ? (img.src = sources.shift()) : fail();
  frame.append(mono, img, skeleton);
  if (sources.length) img.src = sources.shift(); else fail();
  return frame;
}

/* ================= 6. Button to progress ================= */
function setupProgress(btn, label) {
  btn.classList.add("btn--progress");
  btn.innerHTML = `<span class="b-rest m-label">${label}</span><span class="b-run" aria-hidden="true"></span><span class="b-track" aria-hidden="true"><span class="b-fill"></span></span>`;
}
/* stages: [{label, run}] - each run() does real work; returning false aborts. */
async function runProgress(btn, stages, doneLabel) {
  if (btn.classList.contains("is-running")) return;
  const run = $(".b-run", btn), fill = $(".b-fill", btn);
  btn.classList.add("is-running"); btn.setAttribute("aria-busy", "true"); btn.style.translate = "";
  let pct = 0;
  const show = (p, label) => { fill.style.transform = `scaleX(${p / 100})`; run.textContent = `${Math.round(p)}% · ${label}`; };
  const climb = (to, label) => new Promise(res => {
    const from = pct, t0 = performance.now(), dur = 300;
    const step = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / dur));
      pct = from + (to - from) * k; show(pct, label);
      k < 1 ? requestAnimationFrame(step) : res();
    };
    requestAnimationFrame(step);
  });
  const reset = () => { btn.classList.remove("is-running"); btn.removeAttribute("aria-busy"); fill.style.transform = "scaleX(0)"; run.textContent = ""; };
  for (let i = 0; i < stages.length; i++) {
    if (stages[i].run() === false) { reset(); return false; }
    await climb(Math.round((i + 1) / stages.length * 100), stages[i].label);
  }
  show(100, "Ready");
  await new Promise(r => setTimeout(r, 250));
  run.innerHTML = TICK + " " + doneLabel;
  announce(doneLabel);
  setTimeout(reset, 2600);
  return true;
}

/* ================= 7. Origin-aware menus ================= */
const menuAnim = new WeakMap();
/* Grows the panel out of the exact label that opened it. */
function openFrom(panel, anchor, { place = true } = {}) {
  menuAnim.get(panel)?.cancel();
  panel.hidden = false;
  const a = anchor.getBoundingClientRect();
  let up = false;
  if (place) {
    const w = panel.offsetWidth, h = panel.offsetHeight;
    up = a.bottom + h + 14 > innerHeight && a.top > h + 14;
    panel.style.left = clamp(a.left + a.width / 2 - w / 2, 12, innerWidth - w - 12) + "px";
    panel.style.top = (up ? a.top - h - 10 : a.bottom + 10) + "px";
  } else {
    up = panel.classList.contains("up");
  }
  const p = panel.getBoundingClientRect();
  panel.style.transformOrigin = `${a.left + a.width / 2 - p.left}px ${up ? "100%" : "0px"}`;
  panel.dataset.up = up ? "1" : "";
  const from = reduced() ? { opacity: 0 } : { opacity: 0, transform: `translateY(${up ? 6 : -6}px) scale(0.92)` };
  menuAnim.set(panel, panel.animate([from, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22,1,0.36,1)" }));
}
function closeInto(panel) {
  if (panel.hidden) return;
  menuAnim.get(panel)?.cancel();
  const to = reduced() ? { opacity: 0 } : { opacity: 0, transform: `translateY(${panel.dataset.up ? 6 : -6}px) scale(0.92)` };
  const anim = panel.animate([{ opacity: 1, transform: "none" }, to], { duration: 180, easing: "ease-in" });
  menuAnim.set(panel, anim);
  anim.onfinish = () => { panel.hidden = true; };
}

function listbox(host, name, options, onPick) {
  const labelId = "l-" + name;
  const btn = el("button", "select-btn"); btn.type = "button"; btn.id = "b-" + name;
  const value = el("span", "", "Select");
  btn.append(value);
  btn.setAttribute("aria-haspopup", "listbox");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-labelledby", `${labelId} ${btn.id}`);
  btn.setAttribute("aria-describedby", "e-" + name);
  const list = el("ul", "pop listbox"); list.id = "list-" + name; list.hidden = true; list.tabIndex = -1;
  list.setAttribute("role", "listbox"); list.setAttribute("aria-labelledby", labelId);
  btn.setAttribute("aria-controls", list.id);
  const items = options.map((o, i) => {
    const li = el("li", "opt", o); li.id = `${list.id}-${i}`; li.setAttribute("role", "option"); li.setAttribute("aria-selected", "false");
    li.addEventListener("click", () => { pick(i); close(true); });
    li.addEventListener("pointermove", () => mark(i));
    list.append(li); return li;
  });
  host.append(btn, list);
  let selected = -1, active = 0;
  const isOpen = () => btn.getAttribute("aria-expanded") === "true";
  function mark(i) {
    active = (i + items.length) % items.length;
    items.forEach((li, n) => li.classList.toggle("active", n === active));
    list.setAttribute("aria-activedescendant", items[active].id);
  }
  function pick(i) {
    selected = i; value.textContent = i < 0 ? "Select" : options[i];
    items.forEach((li, n) => li.setAttribute("aria-selected", n === i));
    onPick();
  }
  function open() {
    const r = btn.getBoundingClientRect();
    list.hidden = false;
    const up = r.bottom + list.offsetHeight + 12 > innerHeight && r.top > list.offsetHeight + 12;
    list.classList.toggle("up", up); list.classList.toggle("down", !up);
    openFrom(list, value, { place: false });
    btn.setAttribute("aria-expanded", "true");
    mark(Math.max(0, selected));
    list.focus({ preventScroll: true });
  }
  function close(refocus) {
    if (!isOpen()) return;
    btn.setAttribute("aria-expanded", "false");
    closeInto(list);
    if (refocus) btn.focus({ preventScroll: true });
  }
  btn.addEventListener("click", () => isOpen() ? close() : open());
  btn.addEventListener("keydown", e => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); } });
  list.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") mark(active + 1);
    else if (e.key === "ArrowUp") mark(active - 1);
    else if (e.key === "Home") mark(0);
    else if (e.key === "End") mark(items.length - 1);
    else if (e.key === "Enter" || e.key === " ") { pick(active); close(true); }
    else if (e.key === "Escape") close(true);
    else if (e.key === "Tab") { close(true); return; }
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  document.addEventListener("pointerdown", e => { if (!host.contains(e.target)) close(); });
  return {
    button: btn,
    get value() { return selected < 0 ? "" : options[selected]; },
    set value(v) { pick(options.indexOf(v)); }
  };
}

/* ================= 8. Expanding search ================= */
function expandingSearch(host, { label, placeholder, onInput, onClose, onKey }) {
  const field = el("div", "xs-field");
  const input = el("input"); input.type = "search"; input.placeholder = placeholder; input.setAttribute("aria-label", label); input.autocomplete = "off"; input.tabIndex = -1;
  const clear = el("button", "xs-clear", "×"); clear.type = "button"; clear.setAttribute("aria-label", "Close search"); clear.tabIndex = -1;
  const btn = el("button", "xs-btn"); btn.type = "button"; btn.setAttribute("aria-label", label); btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M12.7 12.7L17 17"/></svg>';
  field.append(input, clear); host.append(field, btn);
  const isOpen = () => host.classList.contains("open");
  function open() {
    host.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    input.tabIndex = 0; clear.tabIndex = 0;
    field.style.visibility = "visible";
    input.focus({ preventScroll: true });
    onInput(input.value);
  }
  function close(refocus) {
    if (!isOpen()) return;
    host.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
    field.style.visibility = "";
    input.value = ""; input.tabIndex = -1; clear.tabIndex = -1;
    onClose();
    if (refocus) btn.focus({ preventScroll: true }); else input.blur();
  }
  btn.addEventListener("click", () => isOpen() ? input.focus() : open());
  clear.addEventListener("click", () => close(true));
  input.addEventListener("input", () => onInput(input.value));
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); close(true); }
    else onKey?.(e);
  });
  host.addEventListener("focusout", () => setTimeout(() => { if (!input.value.trim() && !host.contains(document.activeElement)) close(false); }, 120));
  return { input, close };
}

/* ================= Page content ================= */
function renderText() {
  $('[data-fill="shortDescription"]').textContent = FIRM_DATA.shortDescription;
  FIRM_DATA.fullDescription.forEach(p => $("#full-description").append(el("p", "", p)));
  const list = $("#contact-list");
  [["Email", FIRM_DATA.email, "mailto:" + FIRM_DATA.email],
   ["Phone", FIRM_DATA.phone, "tel:" + FIRM_DATA.phone.replace(/[^+\d]/g, "")],
   ["WhatsApp", FIRM_DATA.whatsapp, "https://wa.me/" + FIRM_DATA.whatsapp.replace(/\D/g, "")],
   ["Hours", FIRM_DATA.hours, ""]].forEach(([k, v, href]) => {
    if (!v) return;
    const row = el("div"), dd = el("dd");
    if (href) { const a = el("a", "", v); a.href = href; dd.append(a); } else dd.textContent = v;
    row.append(el("dt", "", k), dd); list.append(row);
  });
}

function gallery() {
  FIRM_DATA.gallery.forEach(g => $("#gallery").append(photoFrame(g.image, g.alt, "F&F", "gallery-photo")));
}

/* ================= Team and spotlight ================= */
function team() {
  const stage = $("#spotlight-stage"), backdrop = $("#spotlight-backdrop"), portrait = $(".sp-portrait", stage), bio = $(".sp-bio", stage), closeBtn = $(".sp-close", stage);
  let open = null, exitTimer = 0, intent = 0, bioTimer = 0, finishTimer = 0, locked = null, closing = null;
  const hoverMode = () => finePointer.matches && innerWidth >= 900;

  const cards = [FIRM_DATA.founder, ...FIRM_DATA.members].map((person, i) => {
    const card = el("button", "person"); card.type = "button"; card.setAttribute("aria-haspopup", "dialog");
    card.id = "person-" + i;
    card.append(photoFrame(person.image, "Portrait of " + person.name, person.initials),
      el("span", "p-title", person.title), el("span", "p-name", person.name));
    (i === 0 ? $("#founder-row") : $("#member-row")).append(card);

    card.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || !hoverMode() || open || locked === card || intent) return;
      intent = setTimeout(() => { intent = 0; show(card, person, "hover"); }, 70);
    });
    card.addEventListener("pointerleave", () => { clearTimeout(intent); intent = 0; });
    card.addEventListener("click", e => {
      clearTimeout(intent); intent = 0;
      if (open) return;
      show(card, person, e.detail === 0 ? "keyboard" : "click");
    });
    return card;
  });

  function fillBio(p) {
    bio.textContent = "";
    bio.append(el("p", "p-title", p.title));
    const h = el("h3", "", p.name); h.id = "sp-name"; bio.append(h);
    if (p.bio) bio.append(el("p", "bio", p.bio));
  }

  function finish() {
    clearTimeout(finishTimer);
    if (!closing) return;
    closing.classList.remove("is-source");
    closing = null;
    stage.hidden = true;
    $(".frame", portrait)?.remove();
  }

  function show(card, person, mode) {
    finish();
    const rest = $(".frame", card).getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    open = { card, mode };
    $(".frame", portrait)?.remove();
    portrait.prepend(photoFrame(person.image, "Portrait of " + person.name, person.initials));
    fillBio(person);
    bio.classList.remove("on");
    stage.classList.toggle("hover-mode", mode === "hover");
    stage.hidden = false;

    const beside = vw >= 700, gap = 20;
    stage.classList.toggle("beside", beside);
    let size, bioW, bioH, stageW, left, pLeft, top, pTop, bioTop;
    if (beside) {
      size = Math.min(Math.max(rest.width * 2.5, 360), vw * .44, vh * .72);
      bioW = Math.min(400, vw - size - gap - 40);
      bio.style.width = bioW + "px";
      bioH = bio.offsetHeight;
      const height = Math.max(size, bioH);
      stageW = size + gap + bioW;
      left = pLeft = (vw - stageW) / 2;
      top = Math.max(16, (vh - height) / 2);
      pTop = top + (height - size) / 2;
      bioTop = top + (height - bioH) / 2;
      Object.assign(stage.style, { left: left + "px", top: top + "px", width: stageW + "px", height: height + "px" });
      Object.assign(portrait.style, { width: size + "px", height: size + "px", margin: `${pTop - top}px 0 0` });
      Object.assign(bio.style, { left: size + gap + "px", top: bioTop - top + "px" });
      open.stage = { left, top, right: left + stageW, bottom: top + height };
    } else {
      /* Phones are too narrow for two columns, so the text sits underneath */
      bioW = Math.min(vw - 24, 420);
      bio.style.width = bioW + "px";
      Object.assign(bio.style, { left: "", top: "" });
      bioH = bio.offsetHeight + 10;
      size = Math.max(150, Math.min(vw - 40, vh * .46, vh - bioH - 32));
      stageW = bioW;
      left = (vw - stageW) / 2; pLeft = (vw - size) / 2;
      top = pTop = Math.max(12, (vh - size - bioH) / 2);
      Object.assign(stage.style, { left: left + "px", top: top + "px", width: stageW + "px", height: "" });
      Object.assign(portrait.style, { width: size + "px", height: size + "px", margin: `0 0 0 ${pLeft - left}px` });
      open.stage = { left, top, right: left + stageW, bottom: top + size + bioH };
    }
    open.rect = { left: pLeft, top: pTop };
    open.size = size;

    card.classList.add("is-source");
    backdrop.classList.add("on");
    portrait.style.transition = "none";
    if (reduced()) {
      portrait.style.transform = "none";
      stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    } else {
      const s = rest.width / size;
      portrait.style.transform = `translate(${rest.left - pLeft}px, ${rest.top - pTop}px) scale(${s})`;
      portrait.style.borderRadius = 16 / s + "px";
      portrait.getBoundingClientRect();   // commit the start frame
      requestAnimationFrame(() => {
        portrait.style.transition = "";
        portrait.style.transform = "none";
        portrait.style.borderRadius = "16px";
      });
    }
    bioTimer = setTimeout(() => bio.classList.add("on"), reduced() ? 0 : 150);
    if (mode !== "hover") setTimeout(() => closeBtn.focus({ preventScroll: true }), 30);
  }

  function hide({ lock = false, refocus = false } = {}) {
    if (!open) return;
    const { card, size, rect } = open;
    clearTimeout(exitTimer); exitTimer = 0; clearTimeout(bioTimer);
    if (lock) locked = card;
    open = null; closing = card;
    bio.classList.remove("on");
    backdrop.classList.remove("on");
    backdrop.style.transitionDuration = ".34s";
    if (refocus || stage.contains(document.activeElement)) card.focus({ preventScroll: true });
    if (reduced()) {
      stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" }).onfinish = e => { e.target.cancel(); if (closing === card) finish(); };
    } else {
      const rest = $(".frame", card).getBoundingClientRect(), s = rest.width / size;
      portrait.style.transition = "transform .42s var(--ease), border-radius .42s var(--ease)";
      portrait.style.transform = `translate(${rest.left - rect.left}px, ${rest.top - rect.top}px) scale(${s})`;
      portrait.style.borderRadius = 16 / s + "px";
      portrait.addEventListener("transitionend", function end(e) {
        if (e.target !== portrait || e.propertyName !== "transform") return;
        portrait.removeEventListener("transitionend", end);
        if (closing === card && !open) finish();
      });
    }
    finishTimer = setTimeout(finish, 520);
  }

  /* Hover zone: resting card, enlarged profile, and the corridor between them */
  const corners = r => [[r.left, r.top], [r.right, r.top], [r.right, r.bottom], [r.left, r.bottom]];
  function hull(pts) {
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = list => { const h = []; for (const p of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
    return half(pts).concat(half([...pts].reverse()));
  }
  const inside = (p, poly) => poly.every((a, i) => { const b = poly[(i + 1) % poly.length]; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0; });

  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    if (locked) {
      const r = locked.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) locked = null;
    }
    if (!open || open.mode !== "hover") return;
    const zone = hull([...corners($(".frame", open.card).getBoundingClientRect()), ...corners(open.stage)]);
    if (inside([e.clientX, e.clientY], zone)) { clearTimeout(exitTimer); exitTimer = 0; }
    else if (!exitTimer) exitTimer = setTimeout(() => hide(), 90);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { if (open?.mode === "hover") hide(); });

  backdrop.addEventListener("click", () => hide({ lock: true }));
  closeBtn.addEventListener("click", () => hide({ lock: true, refocus: true }));
  document.addEventListener("keydown", e => {
    if (!open) return;
    if (e.key === "Escape") { e.preventDefault(); hide({ lock: true, refocus: open.mode !== "hover" }); }
    else if (e.key === "Tab" && open.mode !== "hover") { e.preventDefault(); closeBtn.focus(); }
  });
  const collapse = () => { clearTimeout(intent); intent = 0; if (open) hide({ lock: true }); };
  addEventListener("wheel", collapse, { passive: true });
  addEventListener("scroll", () => { clearTimeout(intent); intent = 0; if (open && Math.abs(scrollY - (open.y ??= scrollY)) > 40) collapse(); }, { passive: true });
  addEventListener("resize", collapse);

  return { isOpen: () => !!open, cards };
}

/* ================= Practice areas ================= */
function practiceArea() {
  const list = $("#practice-list"), count = $("#practice-count"), box = $("#pills");
  const filters = ["All", ...FIRM_DATA.practices.map(p => p.tag)];
  let filter = "All", query = "", timer = 0;
  const openSet = new Set();
  const move = glidePill(box);
  const pills = filters.map((f, i) => {
    const b = el("button", "", f); b.type = "button"; b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => setFilter(f));
    box.append(b); return b;
  });

  function setFilter(f, { openId } = {}) {
    filter = f;
    const i = filters.indexOf(f);
    pills.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    move(pills[i], i);
    if (openId) openSet.add(openId);
    render(true);
  }

  /* Highlight matches without injecting HTML */
  function marked(node, text) {
    if (!query) { node.textContent = text; return node; }
    const re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    text.split(re).forEach((part, i) => node.append(i % 2 ? el("mark", "", part) : part));
    return node;
  }
  const matches = p => !query || [p.title, p.scope, p.forums, p.keywords, p.tag].join(" ").toLowerCase().includes(query.toLowerCase());

  function render(skeleton) {
    clearTimeout(timer);
    list.textContent = "";
    const shown = FIRM_DATA.practices.map((p, i) => [p, i]).filter(([p]) => (filter === "All" || p.tag === filter) && matches(p));
    count.textContent = query || filter !== "All" ? `${shown.length} of ${FIRM_DATA.practices.length} practice areas${query ? ` matching “${query}”` : ""}` : "";
    if (!shown.length) {
      const li = el("li", "p-item"); li.append(el("p", "", "No practice area matches. Try a term such as bail, khula or intiqal, or clear the filter.")); list.append(li); return;
    }
    shown.forEach(([p, i]) => {
      const li = el("li", "p-item"); li.id = "area-" + p.id;
      const head = el("button", "p-head"); head.type = "button";
      const expanded = !!query || openSet.has(p.id);
      head.setAttribute("aria-expanded", expanded);
      head.setAttribute("aria-controls", "body-" + p.id);
      const sign = el("span", "p-sign", "+"); sign.setAttribute("aria-hidden", "true");
      head.append(el("span", "p-num", String(i + 1).padStart(2, "0")), marked(el("span", "p-h"), p.title), sign);
      const body = el("div", "p-body"); body.id = "body-" + p.id; body.hidden = !expanded;
      const forums = el("div"); forums.append(el("h4", "", "Typical forums"), marked(el("p"), p.forums));
      body.append(marked(el("p"), p.scope), forums);
      head.addEventListener("click", () => {
        const now = head.getAttribute("aria-expanded") !== "true";
        head.setAttribute("aria-expanded", now); body.hidden = !now;
        now ? openSet.add(p.id) : openSet.delete(p.id);
      });
      li.append(head, body); list.append(li);
    });
    if (skeleton) {
      $$(".p-item", list).forEach(li => { li.classList.add("loading"); li.append(el("span", "p-skel")); });
      timer = setTimeout(() => {
        $$(".p-item", list).forEach(li => { li.classList.remove("loading"); $(".p-skel", li)?.classList.add("done"); });
        timer = setTimeout(() => $$(".p-skel", list).forEach(s => s.remove()), 380);
      }, 180);
    }
  }

  expandingSearch($("#practice-search"), {
    label: "Search practice areas and legal terms",
    placeholder: "Article 199, khula, bail…",
    onInput: v => { query = v.trim(); render(false); },
    onClose: () => { query = ""; render(false); }
  });

  render(true);
  requestAnimationFrame(() => move(pills[0], 0, true));
  document.fonts?.ready.then(() => { const i = filters.indexOf(filter); move(pills[i], i, true); });

  return {
    reveal(id) {
      const p = FIRM_DATA.practices.find(x => x.id === id);
      setFilter("All", { openId: id });
      requestAnimationFrame(() => {
        const node = $("#area-" + p.id);
        node.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
        $(".p-head", node).focus({ preventScroll: true });
      });
    }
  };
}

/* ================= Chambers ================= */
function chambers() {
  const wrap = $("#offices"), toggle = $("#chamber-toggle");
  const address = o => {
    const lines = [...o.lines];
    if (o.chamberNo) lines[0] = `Chamber No. ${o.chamberNo}, ${lines[0]}`;
    return lines;
  };
  const vcard = o => {
    const esc = s => s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;");
    return ["BEGIN:VCARD", "VERSION:3.0",
      "FN:" + esc(`${FIRM_DATA.name} (${o.name})`), "N:;;;;", "ORG:" + esc(FIRM_DATA.name),
      "ADR;TYPE=WORK:;;" + esc(address(o).join(", ")) + ";" + o.city + ";Punjab;;Pakistan",
      "EMAIL;TYPE=INTERNET:" + FIRM_DATA.email,
      FIRM_DATA.phone && "TEL;TYPE=WORK:" + FIRM_DATA.phone,
      "END:VCARD"].filter(Boolean).join("\r\n");
  };

  const cards = FIRM_DATA.offices.map(o => {
    const card = el("article", "office"); card.id = "office-" + o.id;
    if (o.image) card.append(photoFrame(o.image, o.name, "F&F", "office-photo"));
    const addr = el("address");
    address(o).forEach(l => addr.append(el("div", "", l)));
    const actions = el("div", "office-actions");
    const copy = el("button", "btn btn--line btn--sm magnetic"); copy.type = "button"; copy.innerHTML = '<span class="m-label">Copy Address</span>';
    copy.addEventListener("click", async () => {
      const text = address(o).join(", ");
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch { ok = fallbackCopy(text); }
      copy.firstChild.textContent = ok ? "Address Copied" : "Select the address to copy";
      announce(copy.firstChild.textContent);
      setTimeout(() => { copy.firstChild.textContent = "Copy Address"; }, 2200);
    });
    const map = el("a", "btn btn--line btn--sm magnetic"); map.innerHTML = '<span class="m-label">Open in Google Maps ↗</span>';
    map.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address(o).join(", "));
    map.target = "_blank"; map.rel = "noopener";
    const save = el("button", "btn btn--line btn--sm"); save.type = "button";
    setupProgress(save, "Save Contact (.vcf)");
    save.addEventListener("click", () => {
      let data, blob;
      runProgress(save, [
        { label: "Validating", run: () => !!(o.name && o.lines.length) },
        { label: "Formatting", run: () => { data = vcard(o); } },
        { label: "Generating .vcf", run: () => { blob = new Blob([data], { type: "text/vcard;charset=utf-8" }); } }
      ], "Saved · vCard Downloaded").then(ok => {
        if (!ok) return;
        const a = el("a"); a.href = URL.createObjectURL(blob); a.download = `farani-and-farani-${o.id}.vcf`;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      });
    });
    actions.append(copy, map, save);
    card.append(el("p", "o-kind", o.kind), el("h3", "", o.name), addr, actions);
    wrap.append(card);
    return card;
  });

  ["All Chambers", ...FIRM_DATA.offices.map(o => o.toggle)].forEach((t, i) => {
    const b = el("button", "", t); b.type = "button"; b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", i === 0); b.tabIndex = i === 0 ? 0 : -1;
    toggle.append(b);
  });
  const select = squashToggle(toggle, i => {
    wrap.classList.toggle("single", i > 0);
    cards.forEach((c, n) => { c.hidden = i > 0 && n !== i - 1; });
    wrap.scrollLeft = 0;
  });
  select(0, true);

  /* Draggable strip on narrow screens, leaning against the drag */
  const kick = velocityTilt(() => -wrap.scrollLeft, d => cards.forEach(c => { c.style.transform = d ? `skewX(${d}deg)` : ""; }), { max: 3, sens: 2.4 });
  wrap.addEventListener("scroll", () => kick(160), { passive: true });
  let drag = null;
  wrap.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.target.closest("a,button") || wrap.scrollWidth <= wrap.clientWidth) return;
    drag = { x: e.clientX, s: wrap.scrollLeft };
    wrap.setPointerCapture(e.pointerId); wrap.style.scrollSnapType = "none"; wrap.style.cursor = "grabbing";
  });
  wrap.addEventListener("pointermove", e => { if (drag) wrap.scrollLeft = drag.s - (e.clientX - drag.x); });
  const end = () => { drag = null; wrap.style.scrollSnapType = ""; wrap.style.cursor = ""; };
  wrap.addEventListener("pointerup", end); wrap.addEventListener("pointercancel", end);

  return { show: i => select(i + 1) };
}

function fallbackCopy(text) {
  const t = el("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
  document.body.append(t); t.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { /* not supported */ }
  t.remove(); return ok;
}

/* ================= Consultation form ================= */
function consultation() {
  const form = $("#inquiry"), confirm = $("#confirm"), KEY = "farani-inquiry-draft";
  const inputs = { name: $("#f-name"), contact: $("#f-contact"), summary: $("#f-summary") };
  let restoring = true, brief = "";
  const save = () => {
    if (restoring) return;
    const d = read();
    Object.values(d).some(Boolean) ? store.set(KEY, JSON.stringify(d)) : store.del(KEY);
  };
  const clearError = n => { $("#e-" + n).textContent = ""; (inputs[n] || selects[n].button).removeAttribute("aria-invalid"); };
  const selects = {};
  selects.matter = listbox($('.select[data-name="matter"]'), "matter", FIRM_DATA.matterOptions, () => { if (!restoring) { clearError("matter"); save(); } });
  selects.chamber = listbox($('.select[data-name="chamber"]'), "chamber", FIRM_DATA.offices.map(o => o.formName), () => { if (!restoring) { clearError("chamber"); save(); } });
  const read = () => ({
    name: inputs.name.value.trim(), contact: inputs.contact.value.trim(),
    matter: selects.matter.value, chamber: selects.chamber.value, summary: inputs.summary.value.trim()
  });
  Object.entries(inputs).forEach(([n, i]) => {
    i.setAttribute("aria-describedby", "e-" + n);
    i.addEventListener("input", () => { clearError(n); confirm.hidden = true; save(); });
  });
  try {
    const d = JSON.parse(store.get(KEY) || "{}");
    Object.entries(inputs).forEach(([n, i]) => { i.value = d[n] || ""; });
    if (d.matter) selects.matter.value = d.matter;
    if (d.chamber) selects.chamber.value = d.chamber;
  } catch { store.del(KEY); }
  restoring = false;

  function validate() {
    const d = read(), errors = {};
    if (d.name.length < 2) errors.name = "Enter your full name.";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contact);
    const isPhone = /^\+?[\d\s()-]+$/.test(d.contact) && d.contact.replace(/\D/g, "").length >= 7;
    if (!isEmail && !isPhone) errors.contact = "Enter a phone number or an email address.";
    if (!d.matter) errors.matter = "Choose a matter category.";
    if (!d.chamber) errors.chamber = "Choose a chamber.";
    if (d.summary.length < 10) errors.summary = "Add a short summary (at least 10 characters).";
    ["name", "contact", "matter", "chamber", "summary"].forEach(n => {
      clearError(n);
      if (errors[n]) { $("#e-" + n).textContent = errors[n]; (inputs[n] || selects[n].button).setAttribute("aria-invalid", "true"); }
    });
    const first = Object.keys(errors)[0];
    if (first) { (inputs[first] || selects[first].button).focus(); return false; }
    return true;
  }

  const submit = $("#prepare");
  setupProgress(submit, "Prepare Inquiry");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let data, url;
    confirm.hidden = true;
    if (submit.classList.contains("is-running") || !validate()) return;
    runProgress(submit, [
      { label: "Validating", run: () => { data = read(); } },
      { label: "Formatting brief", run: () => {
        brief = `Consultation inquiry\n\nName: ${data.name}\nPhone or email: ${data.contact}\nMatter: ${data.matter}\nPreferred chamber: ${data.chamber}\n\nSummary (non-confidential):\n${data.summary}\n`;
      } },
      { label: "Preparing email", run: () => {
        url = `mailto:${FIRM_DATA.email}?subject=${encodeURIComponent("Consultation inquiry: " + data.matter)}&body=${encodeURIComponent(brief.replace(/\n/g, "\r\n"))}`;
      } }
    ], "Ready · Opening Email").then(ok => {
      if (!ok) return;
      $("#mail-again").href = url;
      confirm.hidden = false;
      location.href = url;
    });
  });

  $("#copy-brief").addEventListener("click", async e => {
    const b = e.currentTarget;
    let ok = false;
    try { await navigator.clipboard.writeText(`To: ${FIRM_DATA.email}\n\n${brief}`); ok = true; } catch { ok = fallbackCopy(`To: ${FIRM_DATA.email}\n\n${brief}`); }
    b.textContent = ok ? "Copied" : "Copy failed";
    setTimeout(() => { b.textContent = "Copy the text"; }, 2000);
  });

  holdToConfirm($("#hold-clear"), () => {
    restoring = true;
    form.reset(); selects.matter.value = ""; selects.chamber.value = "";
    ["name", "contact", "matter", "chamber", "summary"].forEach(clearError);
    confirm.hidden = true; brief = "";
    store.del(KEY);
    restoring = false;
    announce("Draft cleared");
  }, { idle: "Hold to Clear Draft", holding: "Keep holding…", done: "Draft cleared" });
}

/* ================= Moving seams between sections ================= */
function seams() {
  const slides = $$(".slide");
  /* [colour layer, depth, wave height, wave length, phase]. Lengths divide 1200 so the loop has no jump. */
  const waves = [["w-mid", 62, 16, 600, 0], ["w-brass", 42, 13, 400, 2], ["w-from", 36, 13, 400, 2.25]];
  slides.slice(1).forEach((slide, i) => {
    const seam = el("div", "seam"); seam.setAttribute("aria-hidden", "true");
    seam.style.setProperty("--from", getComputedStyle(slides[i]).getPropertyValue("--bg"));
    seam.innerHTML = waves.map(([cls, depth, amp, len, phase]) => {
      let d = "M0 0H2400";
      for (let x = 2400; x >= 0; x -= 20) d += `L${x} ${(depth + amp * Math.sin(x / len * 2 * Math.PI + phase)).toFixed(1)}`;
      return `<svg viewBox="0 0 2400 100" preserveAspectRatio="none"><path class="${cls}" d="${d}Z"/></svg>`;
    }).join("");
    slide.prepend(seam);
  });
}

/* ================= Slides, header, rail ================= */
function navigation(spotlight) {
  const slides = $$(".slide"), rail = $(".rail"), bar = $(".rail-bar"), nav = $("#nav");
  const names = ["Home", "Legacy", "Advocates", "Practice", "Chambers", "Consultation"];
  const move = glidePill(nav);
  const navItems = $$("[data-nav]", nav);
  let current = 0;

  const ticks = slides.map((s, i) => {
    const b = el("button", "", String(i + 1).padStart(2, "0")); b.type = "button";
    b.setAttribute("aria-label", `Go to ${names[i]}`);
    b.addEventListener("click", () => goTo(s.id));
    rail.append(b); return b;
  });
  const skin = $("i", bar);
  const kickRail = velocityTilt(() => scrollY, d => { skin.style.transform = d ? `skewY(${d * 2.5}deg)` : ""; }, { max: 7, sens: 3 });

  function activate(i) {
    current = i;
    const s = slides[i];
    rail.dataset.slide = s.id;
    ticks.forEach((t, n) => t.setAttribute("aria-current", n === i));
    bar.style.transform = `translateY(${ticks[i].offsetTop}px)`;
    const n = navItems.findIndex(x => x.dataset.nav === s.id);
    navItems.forEach((x, k) => k === n ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current"));
    move(navItems[n], n);
  }
  /* A thin band near the middle of the screen, so tall slides still register */
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) activate(slides.indexOf(e.target)); }),
    { rootMargin: "-45% 0px -54% 0px" });
  slides.forEach(s => io.observe(s));
  activate(0);

  /* The header takes the colour of whichever section sits under it */
  function headerTheme() {
    const under = [...slides].reverse().find(s => s.getBoundingClientRect().top <= 40) || slides[0];
    if (document.body.dataset.slide !== under.id) Object.assign(document.body.dataset, { slide: under.id, theme: under.dataset.theme });
  }
  addEventListener("scroll", headerTheme, { passive: true });
  addEventListener("resize", headerTheme);
  headerTheme();

  const fill = $(".read-fill"), head = $(".read-head"), headSkin = $("i", head);
  const kickHead = velocityTilt(() => head.getBoundingClientRect().left, d => { headSkin.style.transform = d ? `skewX(${d}deg)` : ""; }, { max: 8, sens: 14 });
  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    fill.style.transform = `scaleX(${p})`;
    head.style.transform = `translateX(${p * head.parentNode.offsetWidth}px)`;
  }
  addEventListener("scroll", () => { progress(); kickRail(160); kickHead(160); }, { passive: true });
  addEventListener("resize", progress);
  progress();

  addEventListener("keydown", e => {
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!dir || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || spotlight.isOpen()) return;
    if (e.target.closest?.("input, textarea, select, [role=listbox], [role=radiogroup], .pop")) return;
    /* Tall slides scroll normally until their edge is on screen */
    const r = slides[current].getBoundingClientRect();
    if ((dir > 0 && r.bottom > innerHeight + 4) || (dir < 0 && r.top < -4)) return;
    const next = slides[current + dir];
    if (next) { e.preventDefault(); goTo(next.id); }
  });
}

function headerMenus(practice, offices, spotlight) {
  const pop = $("#practice-pop"), trigger = $("#practice-trigger"), label = $(".t-label", trigger);
  const menu = $("#mobile-menu"), menuBtn = $("#menu-btn");

  FIRM_DATA.practices.forEach((p, i) => {
    const b = el("button"); b.type = "button";
    b.append(el("span", "", String(i + 1).padStart(2, "0")), p.title);
    b.addEventListener("click", () => { closePop(); practice.reveal(p.id); });
    pop.append(b);
  });

  function setup(btn, panel, anchor) {
    const close = refocus => {
      if (btn.getAttribute("aria-expanded") !== "true") return;
      btn.setAttribute("aria-expanded", "false"); closeInto(panel);
      if (refocus) btn.focus();
    };
    const open = () => { btn.setAttribute("aria-expanded", "true"); openFrom(panel, anchor); };
    const items = () => $$("a, button", panel);
    btn.addEventListener("click", () => btn.getAttribute("aria-expanded") === "true" ? close() : open());
    btn.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); open(); items()[0].focus(); } });
    panel.addEventListener("keydown", e => {
      const list = items(), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") list[(i + 1) % list.length].focus();
      else if (e.key === "ArrowUp") list[(i - 1 + list.length) % list.length].focus();
      else if (e.key === "Escape") close(true);
      else if (e.key === "Tab") { close(true); return; }
      else return;
      e.preventDefault(); e.stopPropagation();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(true); });
    document.addEventListener("pointerdown", e => { if (!panel.contains(e.target) && !btn.contains(e.target)) close(); });
    return close;
  }
  const closePop = setup(trigger, pop, label);
  const closeMenu = setup(menuBtn, menu, menuBtn);
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  addEventListener("scroll", () => { closePop(); closeMenu(); }, { passive: true });

  /* Header search with quick results */
  const tray = $("#search-tray");
  const entries = [
    ...FIRM_DATA.practices.map(p => ({ kind: "Practice", title: p.title, text: [p.title, p.scope, p.forums, p.keywords].join(" "), go: () => practice.reveal(p.id) })),
    ...[FIRM_DATA.founder, ...FIRM_DATA.members].map((m, i) => ({ kind: "Advocate", title: m.name, text: [m.name, m.title, m.bio].join(" "), go: () => { goTo("advocates"); setTimeout(() => spotlight.cards[i].focus({ preventScroll: true }), 600); } })),
    ...FIRM_DATA.offices.map((o, i) => ({ kind: "Chamber", title: o.name, text: [o.name, o.kind, ...o.lines].join(" "), go: () => { offices.show(i); goTo("chambers"); } }))
  ];
  let results = [], active = -1, search;
  const mark = i => {
    active = results.length ? (i + results.length) % results.length : -1;
    $$(".tray-item", tray).forEach((n, k) => { n.classList.toggle("active", k === active); n.setAttribute("aria-selected", k === active); if (k === active) n.scrollIntoView({ block: "nearest" }); });
  };
  const choose = r => { search.close(false); r.go(); };
  const hideTray = () => closeInto(tray);
  search = expandingSearch($("#header-search"), {
    label: "Search the site",
    placeholder: "Practice, advocate, chamber",
    onClose: hideTray,
    onInput: value => {
      const q = value.trim().toLowerCase();
      if (!q) { hideTray(); return; }
      results = entries.filter(e => e.text.toLowerCase().includes(q)).slice(0, 8);
      tray.textContent = "";
      results.forEach(r => {
        const b = el("button", "tray-item"); b.type = "button"; b.setAttribute("role", "option");
        b.append(el("span", "tray-kind", r.kind), r.title);
        b.addEventListener("pointerdown", e => e.preventDefault());
        b.addEventListener("click", () => choose(r));
        tray.append(b);
      });
      if (!results.length) tray.append(el("p", "tray-empty", "No matches."));
      const wasHidden = tray.hidden;
      tray.hidden = false;
      const anchor = $("#header-search .xs-btn"), field = $("#header-search .xs-field").getBoundingClientRect();
      const w = tray.offsetWidth;
      tray.style.left = clamp(field.right - w, 12, innerWidth - w - 12) + "px";
      tray.style.top = field.bottom + 8 + "px";
      menuAnim.get(tray)?.cancel();
      if (wasHidden) openFrom(tray, anchor, { place: false });
      mark(0);
    },
    onKey: e => {
      if (e.key === "ArrowDown") { e.preventDefault(); mark(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); mark(active - 1); }
      else if (e.key === "Enter" && results[active]) { e.preventDefault(); choose(results[active]); }
    }
  });
  document.addEventListener("pointerdown", e => { if (!tray.contains(e.target) && !$("#header-search").contains(e.target)) search.close(false); });
}

/* ================= Start ================= */
renderText();
seams();
gallery();
const spotlight = team();
const practice = practiceArea();
const offices = chambers();
consultation();
navigation(spotlight);
headerMenus(practice, offices, spotlight);
magnetism();