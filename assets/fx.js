/* Motion layer: page transitions, cursor, parallax, glowing lanterns, reveals.
   Everything here is decoration. It switches itself off when the visitor asks for reduced motion,
   and the site works the same without it. Loaded after site.js. */
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lang = (window.SITE && window.SITE.lang) || "en";
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  root.classList.add("fx", FINE ? "fx-fine" : "fx-touch");

  const TXT = {
    en:{ places:["Da Nang","Hoi An","Hue","Ba Na Hills","Son Tra","My Khe","Hai Van","Marble Mountains"],
         stats:["Founded in Da Nang","Day and private tours","Private car routes","Vehicle sizes, 4 to 16 seats"] },
    vi:{ places:["Đà Nẵng","Hội An","Huế","Bà Nà Hills","Sơn Trà","Mỹ Khê","Hải Vân","Ngũ Hành Sơn"],
         stats:["Thành lập tại Đà Nẵng","Tour trong ngày và tour riêng","Tuyến xe riêng","Loại xe, từ 4 đến 16 chỗ"] },
    zh:{ places:["岘港","会安","顺化","巴拿山","山茶半岛","美溪海滩","海云岭","五行山"],
         stats:["创立于岘港","一日游与私人游","私人包车线路","车型，4 至 16 座"] },
    ru:{ places:["Дананг","Хойан","Хюэ","Ба На Хиллз","Шонча","Микхе","Хайван","Мраморные горы"],
         stats:["Основана в Дананге","Однодневных и частных туров","Маршрутов на машине","Размера машин, от 4 до 16 мест"] },
    ko:{ places:["다낭","호이안","후에","바나힐","선짜","미케","하이반","오행산"],
         stats:["다낭에서 설립","데이·프라이빗 투어","전용 차량 노선","차량 크기, 4~16인승"] }
  }[lang] || null;

  /* ---------- page transitions: the photo you click grows into the next page's header ---------- */
  try {
    const want = sessionStorage.getItem("fxHero");
    sessionStorage.removeItem("fxHero");
    const dh = $(".d-hero");
    if (want && dh && want === location.pathname){ dh.style.viewTransitionName = "fx-hero"; setTimeout(() => dh.style.viewTransitionName = "", 1600); }
  } catch(e){}
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a.tour, .routes a, a.path, .tt a"); if (!a || a.target === "_blank") return;
    const url = new URL(a.href, location.href); if (url.origin !== location.origin || url.pathname === location.pathname) return;
    const pic = a.querySelector(".img, .thumb") || (a.matches(".path") ? a : null); if (!pic) return;
    $$("[style*='view-transition-name']").forEach(x => x.style.viewTransitionName = "");
    pic.style.viewTransitionName = "fx-hero";
    try { sessionStorage.setItem("fxHero", url.pathname); } catch(err){}
  });
  addEventListener("pageshow", () => $$(".img, .thumb, a.path").forEach(x => x.style.viewTransitionName = ""));

  /* ---------- split headings into words that rise into place ---------- */
  function split(el, cls){
    if (!el || el.dataset.fxSplit) return;
    const txt = el.textContent.replace(/\s+/g, " ").trim(); if (!txt || el.children.length) return;
    el.dataset.fxSplit = "1"; el.setAttribute("aria-label", txt);
    const cjk = /[぀-ヿ㐀-鿿]/.test(txt);
    const parts = cjk ? txt.split(/(\s+)/).flatMap(p => /\s/.test(p) ? [p] : (p.match(/.{1,2}/gu) || [])) : txt.split(/(\s+)/);
    let i = 0;
    el.innerHTML = parts.map(p => /^\s+$/.test(p) ? " " : `<span class="fx-w" aria-hidden="true"><span class="fx-wi" style="--i:${i++}">${esc(p)}</span></span>`).join("");
    if (cls) el.classList.add(cls);
  }
  const splitAll = () => {
    $$(".head h2, .ex-head h2").forEach(h => split(h));
    $$(".d-hero h1, .list-hero h1").forEach(h => split(h, "fx-split-now"));
  };
  splitAll();
  let sq = 0; new MutationObserver(() => { if (!sq) sq = requestAnimationFrame(() => { sq = 0; splitAll(); }); }).observe(document.body, { childList:true, subtree:true });

  /* ---------- the home hero ---------- */
  const hero = $(".hero");
  if (hero){
    split($("h1", hero), "fx-split-hero");
    // start the entrance once the welcome animation has finished
    const go = () => root.classList.add("fx-go");
    if (root.classList.contains("intro-on")){
      const mo = new MutationObserver(() => { if (!root.classList.contains("intro-on")){ mo.disconnect(); setTimeout(go, 60); } });
      mo.observe(root, { attributes:true, attributeFilter:["class"] });
      setTimeout(go, 14000);
    } else requestAnimationFrame(() => requestAnimationFrame(go));

    const spot = mk("div", "fx-spot"), cv = mk("canvas", "fx-embers");
    cv.setAttribute("aria-hidden", "true"); hero.prepend(spot, cv);
    let tx = 0, ty = 0, mx = 0, my = 0, px = -1e4, py = -1e4, heroOn = true;
    if (FINE) hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      tx = px / r.width - .5; ty = py / r.height - .5;
      hero.style.setProperty("--px", px + "px"); hero.style.setProperty("--py", py + "px");
    });
    hero.addEventListener("pointerleave", () => { tx = ty = 0; px = py = -1e4; });
    new IntersectionObserver(es => { heroOn = es[0].isIntersecting; if (heroOn) requestAnimationFrame(tick); }).observe(hero);

    // glowing lantern embers drifting up through the evening sky
    const ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
    const sprite = document.createElement("canvas"); sprite.width = sprite.height = 64;
    const sg = sprite.getContext("2d"), rg = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, "rgba(255,236,190,1)"); rg.addColorStop(.18, "rgba(250,200,120,.75)"); rg.addColorStop(.5, "rgba(220,150,70,.18)"); rg.addColorStop(1, "rgba(201,161,91,0)");
    sg.fillStyle = rg; sg.fillRect(0, 0, 64, 64);
    let W = 0, H = 0; const P = [], N = FINE ? 60 : 26;
    const size = () => { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const spawn = (p, first) => { const z = Math.random();
      Object.assign(p, { z, x: Math.random() * W, y: first ? Math.random() * H : H + 30, r: 1.2 + z * z * z * 16, vy: .12 + z * .5, ph: Math.random() * 6.28, sw: .4 + Math.random(), a: .18 + (1 - z * z) * .55, vx: 0 }); return p; };
    size(); for (let i = 0; i < N; i++) P.push(spawn({}, true));
    addEventListener("resize", () => { const w = W; size(); if (Math.abs(W - w) > 40) P.forEach(p => spawn(p, true)); });

    let last = 0;
    function tick(now){
      if (!heroOn) return;
      const dt = Math.min(now - (last || now), 50); last = now;
      mx += (tx - mx) * .06; my += (ty - my) * .06;
      hero.style.setProperty("--mx", mx.toFixed(4)); hero.style.setProperty("--my", my.toFixed(4));
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      for (const p of P){
        p.y -= p.vy * dt * .06;
        p.x += Math.sin(now * .0005 * p.sw + p.ph) * .18 * p.sw + p.vx;
        p.vx *= .94;
        const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 22000){ const d = Math.sqrt(d2) || 1; p.vx += dx / d * .5 * (1 - d / 148); p.y -= .4; }
        if (p.y < -40 || p.x < -60 || p.x > W + 60) spawn(p);
        const fade = Math.min(1, p.y / (H * .35)) * Math.min(1, (H + 30 - p.y) / 120);
        const al = p.a * fade * (.7 + .3 * Math.sin(now * .004 * p.sw + p.ph));
        if (al <= 0) continue;
        ctx.globalAlpha = al;
        const s = p.r * 4 + mx * p.z * 0;
        ctx.drawImage(sprite, p.x - s / 2 + mx * p.z * 40, p.y - s / 2 + my * p.z * 30, s, s);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- moving band of place names, and numbers that count up (home only) ---------- */
  const paths = $("#main > .paths");
  if (paths && TXT){
    const words = TXT.places.flatMap((w, i) => [`<span class="${i % 2 ? "o" : ""}">${esc(w)}</span>`, `<span class="s">✦</span>`]).join("");
    const band = mk("div", "fx-marquee", `<div class="track">${words}${words}</div>`); band.setAttribute("aria-hidden", "true");
    const T = window.TOURS ? window.TOURS.length : (typeof TOURS !== "undefined" ? TOURS.length : 10);
    const R = typeof ROUTES !== "undefined" ? ROUTES.length : 10;
    const nums = [[2015, 1990], [T, 0], [R, 0], [3, 0]];
    const stats = mk("section", "fx-stats", `<div class="wrap">${nums.map(([n], i) => `<div><b data-to="${n}" data-from="${nums[i][1]}">${n}</b><span>${esc(TXT.stats[i])}</span></div>`).join("")}</div>`);
    stats.setAttribute("aria-label", TXT.stats.join(", "));
    paths.after(band, stats);
    const track = $(".track", band); let off = 0, lastT = 0, vel = 0, lastY = scrollY, bandOn = false;
    new IntersectionObserver(es => { bandOn = es[0].isIntersecting; if (bandOn) requestAnimationFrame(run); }).observe(band);
    function run(now){
      if (!bandOn) return;
      const dt = Math.min(now - (lastT || now), 50); lastT = now;
      const y = scrollY; vel += ((y - lastY) - vel) * .1; lastY = y;
      off -= (.045 + Math.abs(vel) * .02) * dt * (vel < -0.5 ? -1 : 1);
      const half = track.scrollWidth / 2; if (off < -half) off += half; if (off > 0) off -= half;
      track.style.transform = `translate3d(${off}px,0,0) skewX(${clamp(-vel * .25, -8, 8)}deg)`;
      requestAnimationFrame(run);
    }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.disconnect();
      $$("b[data-to]", stats).forEach((b, i) => {
        const to = +b.dataset.to, from = +b.dataset.from, t0 = performance.now() + i * 120, dur = 1800;
        const step = now => { const k = clamp((now - t0) / dur, 0, 1), e2 = 1 - Math.pow(1 - k, 4); b.textContent = Math.round(from + (to - from) * e2); if (k < 1) requestAnimationFrame(step); };
        b.textContent = from; requestAnimationFrame(step);
      });
    }), { threshold:.4 });
    io.observe(stats);
  }

  /* ---------- giant wordmark at the foot of the page ---------- */
  const foot = $("footer");
  if (foot){
    const m = mk("div", "fx-mark", "Sơn Trà"); m.setAttribute("aria-hidden", "true"); foot.append(m);
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting){ m.classList.add("in"); o.disconnect(); } }, { threshold:.2 }).observe(m);
  }

  /* ---------- scroll: progress bar, header, parallax panels ---------- */
  const bar = mk("div", "fx-progress"); document.body.append(bar, mk("div", "fx-grain"));
  const hdr = $("header");
  const par = new Set(), parIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? par.add(e.target) : par.delete(e.target)), { rootMargin:"100px 0px" });
  const markPar = () => $$(".head.cover, .d-hero, .list-hero").forEach(el => { if (!el.classList.contains("fx-par")){ el.classList.add("fx-par"); parIO.observe(el); } });
  markPar(); new MutationObserver(() => requestAnimationFrame(markPar)).observe(document.body, { childList:true, subtree:true });
  let prevY = scrollY, sTick = 0;
  function onScroll(){
    sTick = 0;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    if (hdr && !hdr.classList.contains("open")){
      if (y > prevY + 6 && y > 480) hdr.classList.add("fx-hide");
      else if (y < prevY - 6 || y < 480) hdr.classList.remove("fx-hide");
    }
    prevY = y;
    if (hero && y < innerHeight * 1.2) hero.style.setProperty("--sy", y.toFixed(1));
    const vh = innerHeight;
    par.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty("--pp", clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1).toFixed(3)); });
  }
  addEventListener("scroll", () => { if (!sTick) sTick = requestAnimationFrame(onScroll); }, { passive:true });
  addEventListener("focusin", e => { if (hdr && hdr.contains(e.target)) hdr.classList.remove("fx-hide"); });
  onScroll();

  if (!FINE) return;

  /* ---------- 3D tilt with a sheen that follows the pointer ---------- */
  const TILT = ".path, .tour .img, .fl-main, .love, .app, .bk-type";
  const prep = el => { if (el.dataset.fxTilt) return; el.dataset.fxTilt = "1"; el.classList.add("fx-tiltable"); el.append(mk("span", "fx-glare")); };
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(TILT); if (!el) return;
    prep(el);
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const k = el.matches(".love") ? 3 : 7;
    el.style.setProperty("--ry", ((x - .5) * k).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - y) * k).toFixed(2) + "deg");
    el.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    el.classList.add("fx-tilt");
  }, { passive:true });
  document.addEventListener("pointerout", e => {
    const el = e.target.closest && e.target.closest(TILT); if (!el || el.contains(e.relatedTarget)) return;
    el.classList.remove("fx-tilt"); el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
  });

  /* ---------- magnetic buttons ---------- */
  const MAG = ".btn, .hdr-book, .call, .menu-btn";
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(MAG); if (!el) return;
    el.classList.add("fx-mag");
    const r = el.getBoundingClientRect();
    el.style.translate = `${((e.clientX - r.left) / r.width - .5) * Math.min(18, r.width * .12)}px ${((e.clientY - r.top) / r.height - .5) * 10}px`;
  }, { passive:true });
  document.addEventListener("pointerout", e => {
    const el = e.target.closest && e.target.closest(MAG); if (!el || el.contains(e.relatedTarget)) return;
    el.style.translate = "";
  });

  /* ---------- cursor: a gold ring that trails the pointer ---------- */
  const ring = mk("div", "fx-ring off"), dot = mk("div", "fx-dot");
  ring.setAttribute("aria-hidden", "true"); dot.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot); root.classList.add("fx-cur");
  let cx = -100, cy = -100, rx = -100, ry = -100, moving = false;
  const NATIVE = "input, textarea, select, .ex-map, .mapbox, .leaflet-container, .maplibregl-map, iframe, .bk-text";
  function cursorAt(t){
    if (!t || !t.closest) return;
    const native = t.closest(NATIVE);
    ring.classList.toggle("off", !!native); dot.style.opacity = native ? 0 : "";
    const view = !native && t.closest("a.tour, a.path, a.love, .fl-main, .routes a, .mem-grid a, .mem-grid button");
    ring.classList.toggle("view", !!view);
    ring.classList.toggle("hov", !view && !native && !!t.closest("a, button, label, summary, [role=button]"));
  }
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    cx = e.clientX; cy = e.clientY;
    dot.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    cursorAt(e.target);
    if (!moving){ moving = true; requestAnimationFrame(follow); }
  }, { passive:true });
  // the page can scroll under a still mouse: look again at what is under it
  let cq = 0; addEventListener("scroll", () => { if (cq || cx < 0) return; cq = setTimeout(() => { cq = 0; cursorAt(document.elementFromPoint(cx, cy)); }, 90); }, { passive:true });
  document.addEventListener("pointerleave", () => ring.classList.add("off"));
  document.documentElement.addEventListener("mouseleave", () => ring.classList.add("off"));
  function follow(){
    rx += (cx - rx) * .18; ry += (cy - ry) * .18;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    if (Math.abs(cx - rx) + Math.abs(cy - ry) > .2) requestAnimationFrame(follow); else moving = false;
  }
  document.addEventListener("pointerdown", () => ring.animate([{ scale:1 }, { scale:.82 }, { scale:1 }], { duration:350, easing:"cubic-bezier(.16,1,.3,1)" }));
})();
