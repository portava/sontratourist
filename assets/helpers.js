/* Two helpers: (1) live fare on the home page request form, (2) address suggestions on the booking form. */
(function(){
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const lang = () => (typeof current === "string" && current) || (window.SITE && window.SITE.lang) || "en";
  const vn = n => n.toLocaleString("en-US") + "₫";

  /* ---------- 1. live fare on the home form ---------- */
  const T = {
    en:{ h:"Estimated fare", per:"per vehicle", q:"Fare by quote. We confirm the price with you.", same:"Choose two different places." },
    vi:{ h:"Giá ước tính", per:"mỗi xe", q:"Giá theo báo giá. Chúng tôi sẽ xác nhận với bạn.", same:"Hãy chọn hai điểm khác nhau." },
    zh:{ h:"预估车费", per:"每辆车", q:"需报价，我们会与您确认价格。", same:"请选择两个不同的地点。" },
    ru:{ h:"Ориентировочная цена", per:"за машину", q:"Цена по запросу. Мы подтвердим её с вами.", same:"Выберите два разных места." },
    ko:{ h:"예상 요금", per:"차량당", q:"견적 요금입니다. 가격은 확인해 드립니다.", same:"서로 다른 두 장소를 선택하세요." }
  };
  // place order: 0 airport, 1 Hoi An, 2 Da Nang, 3 Ba Na, 4 Hue
  const PAIR = { "0-1":"hoian1", "0-2":"airport", "1-2":"hoian1", "2-3":"bana1", "2-4":"hue" };
  function homeFare(){
    const from = document.getElementById("from"), to = document.getElementById("to");
    if (!from || !to || typeof RATES === "undefined") return;
    const veh = document.querySelector(".seats");
    if (!veh) return;
    let box = document.getElementById("fare");
    if (!box){ box = document.createElement("p"); box.id = "fare"; box.className = "t-fare"; box.setAttribute("aria-live", "polite"); veh.after(box); }
    const render = () => {
      const x = T[lang()] || T.en, a = from.selectedIndex, b = to.selectedIndex;
      const seat = document.querySelector('input[name="seats"]:checked'), si = seat ? ["s4", "s7", "s16"].indexOf(seat.id) : 0;
      const online = document.querySelector(".t-online a");
      if (a === b){ box.innerHTML = `<span>${esc(x.same)}</span>`; box.className = "t-fare off"; return; }
      const id = PAIR[Math.min(a, b) + "-" + Math.max(a, b)], rate = id && RATES.find(r => r.id === id);
      box.className = "t-fare";
      if (rate){
        box.innerHTML = `<span>${esc(x.h)}</span><b>${vn(rate.p[si])}</b><small>${esc(x.per)}</small>`;
        if (online) online.href = online.href.replace(/\?.*$/, "") + "?type=car&rate=" + id;
      } else {
        box.innerHTML = `<span>${esc(x.q)}</span>`;
        if (online) online.href = online.href.replace(/\?.*$/, "") + "?type=car";
      }
    };
    [from, to].forEach(e => e.addEventListener("change", render));
    document.querySelectorAll('input[name="seats"]').forEach(e => e.addEventListener("change", render));
    const pick = document.getElementById("lang"); if (pick) pick.addEventListener("change", () => setTimeout(render, 80));
    render();
  }

  /* ---------- 2. address suggestions ---------- */
  // a few well-known places answer instantly; everything else (hotels, restaurants, shops) comes from OpenStreetMap
  const KNOWN = [
    ["Da Nang International Airport (DAD)","Airport"],["Phu Bai International Airport (HUI), Hue","Airport"],["Chu Lai Airport (VCL)","Airport"],
    ["Hoi An Ancient Town","Attraction"],["Ba Na Hills, Hoa Vang, Da Nang","Attraction"],["My Khe Beach, Da Nang","Beach"],["Marble Mountains, Ngu Hanh Son","Attraction"],
    ["Linh Ung Pagoda, Son Tra Peninsula","Attraction"],["Han Market, Da Nang","Market"],["Dragon Bridge, Da Nang","Attraction"],["Hai Van Pass","Attraction"],
    ["Imperial City, Hue","Attraction"],["Thien Mu Pagoda, Hue","Attraction"],["Khai Dinh Tomb, Hue","Attraction"],["An Bang Beach, Hoi An","Beach"],
    ["Cam Thanh Coconut Village, Hoi An","Attraction"],["Nui Than Tai Hot Springs, Da Nang","Attraction"],["My Son Sanctuary","Attraction"],
    ["Da Nang Railway Station","Station"],["Da Nang Cruise Port (Tien Sa)","Port"]
  ];
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  let timer = 0, ctl = null, box = null, cur = null, items = [], idx = -1;

  function close(){ if (box){ box.remove(); box = null; } if (cur){ cur.setAttribute("aria-expanded", "false"); cur.removeAttribute("aria-activedescendant"); } items = []; idx = -1; }
  function open(inp){
    cur = inp;
    if (!box){
      box = document.createElement("ul"); box.className = "ac"; box.id = "ac-list"; box.setAttribute("role", "listbox");
      inp.parentNode.style.position = "relative"; inp.after(box);
      inp.setAttribute("aria-controls", "ac-list");
      box.addEventListener("mousedown", e => { const li = e.target.closest("li[data-v]"); if (li){ e.preventDefault(); choose(li.dataset.v); } });
    }
    inp.setAttribute("aria-expanded", "true");
  }
  function paint(list, inp){
    if (!list.length){ close(); return; }
    open(inp); items = list; idx = -1;
    box.innerHTML = list.map((o, i) => `<li role="option" id="ac-${i}" data-v="${esc(o.v)}"><b>${esc(o.a)}</b>${o.b ? `<small>${esc(o.b)}</small>` : ""}</li>`).join("");
  }
  function choose(v){
    if (!cur) return;
    cur.value = v; cur.dispatchEvent(new Event("input", { bubbles: true })); cur.dispatchEvent(new Event("change", { bubbles: true }));
    const i = cur; close(); i.focus();
  }
  function mark(i){
    [...(box ? box.children : [])].forEach((li, k) => li.setAttribute("aria-selected", k === i ? "true" : "false"));
    idx = i; if (cur && i >= 0) cur.setAttribute("aria-activedescendant", "ac-" + i);
  }
  function fmt(p){
    const name = p.name || [p.street, p.housenumber].filter(Boolean).join(" ");
    const area = [p.street && p.name ? p.street : "", p.district || p.locality || "", p.city || p.county || "", p.state || ""].filter(Boolean);
    return { a: name, b: [...new Set(area)].join(", "), v: [name, ...[...new Set(area)].slice(0, 3)].filter(Boolean).join(", ") };
  }
  function search(inp){
    const q = inp.value.trim();
    if (q.length < 2){ close(); return; }
    const nq = norm(q);
    const local = KNOWN.filter(k => norm(k[0]).includes(nq)).slice(0, 4).map(k => ({ a: k[0], b: k[1], v: k[0] }));
    paint(local, inp);
    clearTimeout(timer);
    if (q.length < 3) return;
    timer = setTimeout(() => {
      if (ctl) ctl.abort(); ctl = new AbortController();
      const l = ["en", "de", "fr", "it"].includes(lang()) ? lang() : "en";
      const url = "https://photon.komoot.io/api/?limit=7&lang=" + l + "&lat=16.06&lon=108.22&location_bias_scale=0.6&bbox=107.3,15.6,108.8,16.8&q=" + encodeURIComponent(q);
      fetch(url, { signal: ctl.signal }).then(r => r.ok ? r.json() : null).then(j => {
        if (!j || document.activeElement !== inp) return;
        const seen = new Set(local.map(o => o.v)), more = [];
        (j.features || []).forEach(f => { const o = fmt(f.properties || {}); if (o.a && !seen.has(o.v)){ seen.add(o.v); more.push(o); } });
        paint(local.concat(more).slice(0, 8), inp);
      }).catch(() => {});
    }, 320);
  }
  const FIELDS = ["c_pickup", "c_dropoff", "d_hotel", "p_arrive"];
  document.addEventListener("focusin", e => {
    const i = e.target;
    if (i && i.tagName === "INPUT" && FIELDS.includes(i.name) && !i.dataset.ac){
      i.dataset.ac = "1"; i.setAttribute("role", "combobox"); i.setAttribute("aria-autocomplete", "list"); i.setAttribute("aria-expanded", "false"); i.autocomplete = "off";
      i.addEventListener("input", () => search(i));
      i.addEventListener("blur", () => setTimeout(close, 120));
      i.addEventListener("keydown", ev => {
        if (!box) return;
        if (ev.key === "ArrowDown"){ ev.preventDefault(); mark(Math.min(idx + 1, items.length - 1)); }
        else if (ev.key === "ArrowUp"){ ev.preventDefault(); mark(Math.max(idx - 1, 0)); }
        else if (ev.key === "Enter" && idx >= 0){ ev.preventDefault(); choose(items[idx].v); }
        else if (ev.key === "Escape"){ close(); }
      });
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", homeFare); else homeFare();
})();
