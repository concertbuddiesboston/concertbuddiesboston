// Each MODULES.push block is one section of the page. Order here = order on the page.

const KINDS = { orchestra: "Orchestra", chamber: "Chamber", recital: "Recitals", early: "Early music", voice: "Opera and choral", jazz: "Jazz", dance: "Dance", pop: "Folk, pop and words" };
const matchWhy = e => (WHY.find(([k]) => (e.title + " " + e.who).includes(k)) || [])[1];
const dealsFor = e => DEALS.filter(([p]) => plain(e.presenter).startsWith(plain(p)));
// "Libraries" is a pseudo-neighborhood: every library branch, wherever it is.
const inHood = (e, h) => h === "Libraries" ? /Library/.test(e.venue) : venueOf(e).hood === h;
// Neighborhood buttons, neighborhood stages first. Others with concerts are added after these.
const HOOD_ORDER = ["Roxbury", "Dorchester", "Jamaica Plain", "Libraries", "Cambridge", "Somerville", "Allston-Brighton", "Brookline"];
const sortDay = e => state.view === "date" && state.day ? state.day : nextDate(e);

// The listing: every browse choice applies only while its tab is open,
// so switching tabs never leaves you stuck behind a filter you can't see.
const refined = e =>
  (!state.kinds.size || state.kinds.has(e.kind)) &&
  [...state.tags].every(t => TAGS.find(([l]) => l === t)[1](e)) &&
  (!state.q || plain(e.title + " " + e.who + " " + e.presenter + " " + e.venue).includes(plain(state.q))) &&
  (!state.savedOnly || state.saved.has(e.id));
const shown = () => EVENTS.filter(e => upcoming(e) && refined(e) &&
  (state.view !== "date" || !state.day || e.dates.includes(state.day)) &&
  (state.view === "date" || !state.venues.size || state.venues.has(e.venue)) &&
  (state.view !== "map" || state.venues.size || !state.hoods.size || [...state.hoods].some(h => inHood(e, h)))
).sort((a, b) => toDate(sortDay(a)) - toDate(sortDay(b)));

// For a concert on several days with times like "Thu 7:30, Fri 1:30, Sat 8:00",
// the time on one picked day ("Fri 1:30" gives "1:30"); otherwise the full time text.
function timeOn(e, md) {
  if (!md || e.dates.length < 2) return e.time;
  const wd = toDate(md).toLocaleDateString("en-US", { weekday: "short" });
  const part = e.time.split(",").map(p => p.trim()).find(p => p.startsWith(wd + " "));
  return part ? part.slice(wd.length + 1) : e.time;
}

function card(parent, e) {
  const el = add("article", parent, "", state.saved.has(e.id) ? "saved" : "");
  add("time", el, timeOn(e, state.view === "date" ? state.day : null));
  const body = add("div", el);
  add("h3", body, e.title);
  const v = venueOf(e);
  add("p", body, e.who + " · " + e.venue + (v.hood && v.hood !== "Beyond Boston" ? " (" + v.hood + ")" : "") + (e.price ? " · " + e.price : ""));
  if (v.t) add("p", body, "T: " + v.t, "tstop");
  const why = matchWhy(e);
  if (why) add("p", body, "Why go: " + why, "why");
  const left = e.dates.filter(d => toDate(d) >= today);
  if (left.length > 4) add("p", body, "Also " + left.slice(1, 4).map(fmt).join("; ") + " and " + (left.length - 4) + " more dates");
  else if (e.dates.length > 1) add("p", body, "Dates: " + e.dates.map(fmt).join("; "));
  const tags = tagsOf(e).filter(t => !(t === "$40 or less" && tagsOf(e).includes("Free")));
  if (tags.length) { const t = add("p", body, "", "chips"); tags.forEach(x => add("span", t, x)); }
  const url = e.url || e.site;
  const a = add("a", body, e.url ? "Event page and tickets" : e.presenter + " calendar");
  Object.assign(a, { href: url, target: "_blank", rel: "noopener" });
  add("span", body, "via " + e.presenter, "via");
  if (dealsFor(e).length) {
    const d = add("a", body, "Discounted tickets", "deal");
    d.href = "#deals";
    d.onclick = () => { const f = document.querySelector("#deals details"); if (f) f.open = true; };
    d.title = dealsFor(e).map(([, text]) => text).join(" ");
  }
  const row = add("div", body, "", "actions");
  const copy = add("button", row, "Copy link");
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(url); copy.textContent = "Copied"; }
    catch { copy.replaceWith(Object.assign(document.createElement("p"), { textContent: url })); }
  };
  const b = add("button", row, state.saved.has(e.id) ? "Erase pencil" : "Pencil in");
  b.onclick = () => { state.saved.has(e.id) ? state.saved.delete(e.id) : state.saved.add(e.id); set({}); };
}

// A dropdown of tick boxes: tick several at once. render() refreshes the options and ticks.
function tickMenu(parent, label, noneText, onToggle, onClear) {
  const d = add("details", parent, "", "ticks");
  const sum = add("summary", d);
  const menu = add("div", d, "", "menu");
  return {
    el: d,
    render(options, chosen) {
      const names = options.filter(([v]) => chosen.has(v)).map(([, t]) => t.replace(/ \(\d+\)$/, ""));
      sum.replaceChildren();
      add("span", sum, label + ": ", "ticklabel");
      add("span", sum, names.length ? names[0] + (names.length > 1 ? " +" + (names.length - 1) : "") : noneText, "tickvalue");
      const focused = document.activeElement?.dataset?.value;
      menu.replaceChildren();
      options.forEach(([v, t]) => {
        const l = add("label", menu);
      l.title = t;
        const box = add("input", l);
        Object.assign(box, { type: "checkbox", checked: chosen.has(v) });
        box.dataset.value = v;
        box.onchange = () => onToggle(v);
        l.append(" " + t);
        if (v === focused) setTimeout(() => box.focus());
      });
      if (chosen.size) add("button", menu, "Clear").onclick = onClear;
    }
  };
}
// Clicking anywhere else closes an open tick-box dropdown.
document.addEventListener("click", ev => document.querySelectorAll("details.ticks[open]").forEach(d => d.contains(ev.target) || d.removeAttribute("open")));
const toggled = (set, v) => { const s = new Set(set); s.has(v) ? s.delete(v) : s.add(v); return s; };

function toggles(parent, labels, isOn, onClick) {
  return labels.map(l => {
    const b = add("button", parent, l);
    b.onclick = () => onClick(l, b);
    b.sync = () => b.setAttribute("aria-pressed", !!isOn(l));
    return b;
  });
}

// A fold-away panel (an accordion): click its heading to close or open it.
// With a `key`, the open/closed choice is remembered in this browser; with key null,
// it starts the same way on every visit. Returns the element to fill.
// `intro`, if given, stays visible under the heading even when the panel is closed.
function fold(parent, key, heading, startOpen = true, intro = "") {
  const d = add("details", parent, "", "fold");
  const saved = key && localStorage.getItem(key);
  d.open = saved ? saved === "open" : startOpen;
  if (key) d.ontoggle = () => { try { localStorage.setItem(key, d.open ? "open" : "closed"); } catch {} };
  const sum = add("summary", d);
  add("h2", sum, heading);
  if (intro) add("p", sum, intro, "hint");
  return add("div", d, "", "fold-body");
}

MODULES.push({ // this week I'd go to…: a playbill of the editor's picks (THIS_WEEK in curation.js), at the top
  mount(el) {
    el.className = "playbill";
    document.getElementById("front-picks").append(el);
    add("p", el, "Playbill", "pb-kicker");
    this.el = fold(el, null, "This week I’d go to…"); // open on every visit
  },
  update() {
    this.el.replaceChildren();
    const find = words => EVENTS.find(e => upcoming(e) && (e.title + " " + e.who).includes(words));
    let picks = THIS_WEEK.picks.map(([words, note]) => [find(words), note]).filter(([e]) => e);
    let heading = THIS_WEEK.heading;
    if (!picks.length) { // stale picks: fall back to the next concerts with a "Why go" note
      heading = "Coming up";
      picks = EVENTS.filter(e => upcoming(e) && matchWhy(e)).sort((a, b) => toDate(nextDate(a)) - toDate(nextDate(b))).slice(0, 3).map(e => [e, matchWhy(e)]);
    }
    add("p", this.el, heading, "pb-week");
    const list = add("ol", this.el);
    picks.forEach(([e, note]) => {
      const li = add("li", list);
      add("p", li, fmt(nextDate(e)) + " · " + e.time, "pb-when");
      const t = add("a", li, e.title, "pb-title");
      Object.assign(t, { href: e.url || e.site, target: "_blank", rel: "noopener" });
      add("p", li, e.who + ", " + e.venue + (e.price ? ". " + e.price : ""), "pb-who");
      add("p", li, note, "why");
      const b = add("button", li, state.saved.has(e.id) ? "Erase pencil" : "Pencil in");
      b.onclick = () => { state.saved.has(e.id) ? state.saved.delete(e.id) : state.saved.add(e.id); set({}); };
    });
    add("p", this.el, "A few personal recommendations for the week. Browse the full listing to see the rest.", "pb-note");
  }
});

MODULES.push({ // my notebook: the concerts you pencilled in (saved in this browser only), in a pull-out drawer
  mount(el) {
    const drawer = document.getElementById("drawer");
    this.tab = add("button", drawer, "", "drawer-tab");
    this.tab.setAttribute("aria-expanded", false);
    this.panel = add("div", drawer, "", "drawer-panel notebook");
    el.remove();
    const openIt = open => { drawer.classList.toggle("open", open); this.tab.setAttribute("aria-expanded", open); };
    this.tab.onclick = () => openIt(!drawer.classList.contains("open"));
    this.close = () => openIt(false);
    addEventListener("keydown", ev => ev.key === "Escape" && this.close());
    document.addEventListener("click", ev => drawer.contains(ev.target) || !ev.target.isConnected || this.close());
    this.count = state.saved.size;
  },
  update() {
    const mine = EVENTS.filter(e => state.saved.has(e.id) && upcoming(e)).sort((a, b) => toDate(nextDate(a)) - toDate(nextDate(b)));
    this.tab.textContent = "My notebook" + (mine.length ? " (" + mine.length + ")" : "");
    if (mine.length > this.count) { // a nudge so you see where a pencilled-in concert went
      this.tab.classList.remove("bump"); void this.tab.offsetWidth; this.tab.classList.add("bump");
    }
    this.count = mine.length;
    const el = this.panel;
    el.replaceChildren();
    const x = add("button", el, "×", "drawer-close");
    x.ariaLabel = "Close the notebook"; x.onclick = () => this.close();
    add("h2", el, "My notebook");
    if (!mine.length) { add("p", el, "Nothing pencilled in yet. Press “Pencil in” on any concert to jot it down here.", "nb-empty"); return; }
    const list = add("ul", el);
    mine.forEach(e => {
      const li = add("li", list);
      add("span", li, fmt(nextDate(e)) + ", " + e.time + " ", "nb-when");
      Object.assign(add("a", li, e.title), { href: e.url || e.site, target: "_blank", rel: "noopener" });
      add("span", li, " · " + e.venue, "nb-where");
      const x = add("button", li, "×", "nb-erase");
      x.title = "Erase"; x.ariaLabel = "Erase " + e.title;
      x.onclick = () => { state.saved.delete(e.id); set({}); };
    });
    const b = add("button", el, state.savedOnly ? "Show the full listing" : "Show only these in the listing", "nb-toggle");
    b.onclick = () => set({ savedOnly: !state.savedOnly });
  }
});

MODULES.push({ // spin: standalone, never touched by the browse tabs or filters below
  mount(el) {
    el.className = "spin";
    document.getElementById("front-spin").append(el);
    el = fold(el, null, "Can’t decide? Spin me a concert"); // open on every visit
    add("p", el, "Picks from every upcoming concert, filtered by whatever you’ve chosen below.", "hint");
    const wheel = add("div", el, "", "wheel");
    this.want = new Set();
    const wants = add("div", el, "", "spin-opts");
    this.wantButtons = toggles(wants, ["Free", "Good first concert", "Under an hour", "T accessible"], l => this.want.has(l), (l, b) => {
      this.want.has(l) ? this.want.delete(l) : this.want.add(l); b.sync();
    });
    this.wantButtons.forEach(b => b.sync());
    this.within = add("select", wants);
    this.within.ariaLabel = "How soon";
    [["", "Any time"], ["7", "Within a week"], ["31", "Within a month"]].forEach(([v, t]) => this.within.add(new Option(t, v)));
    const button = add("button", el, "Spin", "spin-go");
    this.out = add("div", el);
    let turns = 0;
    button.onclick = () => {
      const horizon = this.within.value ? today + this.within.value * 864e5 : Infinity;
      const pool = EVENTS.filter(e => upcoming(e) && toDate(nextDate(e)) <= horizon &&
        [...this.want].every(w => TAGS.find(([l]) => l === w)[1](e)));
      const fresh = pool.length > 1 ? pool.filter(e => e !== this.pick) : pool;
      turns += 1080 + Math.random() * 360;
      wheel.style.transform = "rotate(" + turns + "deg)";
      this.pick = fresh[Math.floor(Math.random() * fresh.length)];
      this.spun = true;
      button.disabled = true;
      setTimeout(() => { button.disabled = false; button.textContent = "Spin again"; this.update(); },
        matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1600);
    };
  },
  update() {
    this.out.replaceChildren();
    if (this.pick) {
      add("h3", this.out, fmt(nextDate(this.pick)), "pickday");
      card(this.out, this.pick);
      add("button", this.out, "Put it away", "spin-close").onclick = () => { this.pick = null; this.spun = false; this.update(); };
    }
    else if (this.spun) add("p", this.out, "Nothing upcoming fits all of those. Turn one off and spin again.");
  }
});

MODULES.push({ // browse tabs: by date, by venue, on the map
  mount(el) {
    el.className = "browse";
    add("h2", el, "Browse");
    const bar = add("div", el, "", "tabs");
    bar.setAttribute("role", "tablist");
    const panels = {};
    this.tabs = [["map", "By neighborhood"], ["date", "By date"], ["venue", "By venue"]].map(([k, label]) => {
      const t = add("button", bar, label);
      t.setAttribute("role", "tab");
      t.onclick = () => set({ view: k });
      const p = add("div", el, "", "panel");
      p.setAttribute("role", "tabpanel");
      panels[k] = p;
      return [k, t];
    });
    this.panels = panels;
    this.mountDate(panels.date);
    this.mountVenue(panels.venue);
    this.mountMap(panels.map);
  },
  update() {
    this.tabs.forEach(([k, t]) => t.setAttribute("aria-selected", state.view === k));
    Object.entries(this.panels).forEach(([k, p]) => p.hidden = state.view !== k);
    this.updateDate(); this.updateVenue(); this.updateMap();
  },

  mountDate(el) {
    el.classList.add("dial");
    this.dayOut = add("output", el);
    const last = Math.max(...EVENTS.map(e => +toDate(e.dates[e.dates.length - 1])));
    this.dayInput = add("input", el);
    Object.assign(this.dayInput, { type: "range", min: 0, max: Math.max(0, Math.round((last - today) / 864e5)), value: 0, ariaLabel: "Pick a date" });
    const pick = n => {
      const d = new Date(today + n * 864e5 + 432e5);
      set({ day: String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") });
    };
    this.dayInput.oninput = () => pick(+this.dayInput.value);
    const nav = add("div", el);
    add("button", nav, "‹ Day before").onclick = () => { this.dayInput.value = Math.max(0, +this.dayInput.value - 1); pick(+this.dayInput.value); };
    add("button", nav, "All dates").onclick = () => { this.dayInput.value = 0; set({ day: null }); };
    add("button", nav, "Day after ›").onclick = () => { this.dayInput.value = +this.dayInput.value + 1; pick(+this.dayInput.value); };
    add("button", nav, "Next night with music »").onclick = () => {
      const from = state.day ? +toDate(state.day) : today - 1;
      const days = EVENTS.filter(e => upcoming(e) && refined(e)).flatMap(e => e.dates).map(toDate).filter(d => +d > from).sort((a, b) => a - b);
      if (days.length) { this.dayInput.value = Math.round((days[0] - today) / 864e5); pick(+this.dayInput.value); }
    };
  },
  updateDate() { this.dayOut.textContent = state.day ? fmt(state.day) : "Turn the dial to pick a night, or see all dates"; },

  mountVenue(el) {
    const row = add("div", el, "", "venuepick");
    const search = add("input", row, "", "venue-search");
    Object.assign(search, { type: "search", placeholder: "Find a venue, neighborhood or T stop", ariaLabel: "Find a venue" });
    search.oninput = () => { this.updateVenue(); this.venueMenu.el.open = !!search.value; };
    this.venueSearch = search;
    this.venueMenu = tickMenu(row, "Venue", "All venues",
      v => set({ venues: toggled(state.venues, v) }), () => set({ venues: new Set() }));
  },
  updateVenue() {
    const q = plain(this.venueSearch.value);
    const counts = {};
    EVENTS.filter(e => upcoming(e) && refined(e)).forEach(e => counts[e.venue] = (counts[e.venue] || 0) + 1);
    const names = [...new Set([...Object.keys(counts), ...state.venues])].sort().filter(name => {
      const v = VENUES[name] || {};
      return state.venues.has(name) || !q || plain(name + " " + (v.hood || "") + " " + (v.t || "")).includes(q);
    });
    this.venueMenu.render(names.map(name => [name, name + " · " + ((VENUES[name] || {}).hood || "") + " (" + (counts[name] || 0) + ")"]), state.venues);
    if (!names.length) add("p", this.venueMenu.el.querySelector(".menu"), "No venue matches that.");
  },

  // The map tab. A real street map (Leaflet with muted CARTO tiles) when it can load;
  // otherwise, or with ?map=schematic in the address, the hand-drawn schematic.
  mountMap(el) {
    const hoodLine = add("div", el, "", "hoodpick");
    this.hoodMenu = tickMenu(hoodLine, "Neighborhood", "Everywhere",
      h => set({ hoods: toggled(state.hoods, h), venues: new Set() }), () => set({ hoods: new Set(), venues: new Set() }));
    const fig = add("figure", el, "", "map");
    this.box = add("div", fig, "", "mapbox");
    const legend = add("figcaption", fig);
    add("span", legend, "Concert hall", "key hall");
    add("span", legend, "Neighborhood stage", "key community");
    this.legendText = add("span", legend);
    this.offMap = add("p", el, "", "offmap");
    this.mapOut = add("p", el, "", "mapsel");
    const wantSchematic = new URLSearchParams(location.search).get("map") === "schematic";
    if (window.L && !wantSchematic) this.mountReal(); else this.mountSchematic();
  },

  mountReal() {
    this.mode = "real";
    this.legendText.textContent = "Click a dot for its concerts, or a neighborhood name for everything there. Zoom with + and −, a pinch or a double-click; click the map once to zoom with your scroll wheel.";
    const div = add("div", this.box, "", "realmap");
    const m = this.leaf = L.map(div, { scrollWheelZoom: false, zoomSnap: 0.5 });
    m.fitBounds([[MAP_BOUNDS[1], MAP_BOUNDS[2]], [MAP_BOUNDS[0], MAP_BOUNDS[3]]]);
    this.home = m.getBounds();
    m.on("focus", () => m.scrollWheelZoom.enable());
    m.on("blur", () => m.scrollWheelZoom.disable());
    // OpenStreetMap's own tiles: free with this credit line, meant for light use (see README).
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(m);
    // If the map pictures can't load (offline, blocked), fall back to the drawn map.
    let loaded = false, errors = 0;
    tiles.on("tileload", () => loaded = true);
    tiles.on("tileerror", () => { if (!loaded && ++errors >= 4) this.fallBack(); });
    setTimeout(() => loaded || this.fallBack(), 10000);
    this.pins = L.layerGroup().addTo(m);
    this.hoodMarks = Object.entries(HOODS).map(([name, at]) => {
      const mk = L.marker(at, { icon: L.divIcon({ className: "hoodlabel", html: "<span>" + name + "</span>", iconSize: null }), keyboard: true, title: "Show " + name });
      mk.on("click", () => set({ hoods: toggled(state.hoods, name), venues: new Set() }));
      return [name, mk.addTo(m)];
    });
  },

  fallBack() {
    if (this.mode !== "real") return;
    this.leaf.remove(); this.leaf = null;
    this.box.replaceChildren();
    this.mountSchematic();
    this.updateMap();
  },

  mountSchematic() {
    this.mode = "schematic";
    this.legendText.textContent = "Click a dot for its concerts, or a neighborhood name for everything there. Zoom with + and −, a pinch, or a double-click; drag to move around. Schematic, not for navigation.";
    const box = this.box;
    const W = 640, H = 540, [n, s, w, e] = MAP_BOUNDS;
    this.proj = ([lat, lon]) => [(lon - w) / (e - w) * W, (n - lat) / (n - s) * H];
    const NS = "http://www.w3.org/2000/svg";
    const svg = (tag, parent, attrs) => {
      const x = document.createElementNS(NS, tag);
      Object.entries(attrs || {}).forEach(([k, v]) => x.setAttribute(k, v));
      parent.append(x); return x;
    };
    const map = svg("svg", box, { viewBox: `0 0 ${W} ${H}`, role: "group", "aria-label": "Schematic map of venues", class: "schematic" });
    const path = pts => pts.map((p, i) => (i ? "L" : "M") + this.proj(p).map(v => v.toFixed(1)).join(",")).join("");
    WATER.forEach(pts => svg("path", map, { d: path(pts) + "Z", class: "water" }));
    svg("path", map, { d: path(RIVER), class: "river" });
    this.hoodLabels = Object.entries(HOODS).map(([name, at]) => {
      const [x, y] = this.proj(at);
      const t = svg("text", map, { x, y, class: "hood", "text-anchor": "middle", tabindex: 0, role: "button" });
      t.textContent = name;
      const go = () => set({ hoods: toggled(state.hoods, name), venues: new Set() });
      t.onclick = go; t.onkeydown = ev => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), go());
      return [name, t];
    });
    this.pinLayer = svg("g", map);
    this.svg = svg;

    // Zoom and pan by moving the SVG viewBox. Dots and labels keep their on-screen size.
    this.W = W; this.H = H; this.map = map; this.view = { x: 0, y: 0, w: W, h: H };
    const clamp = () => {
      const v = this.view;
      v.x = Math.max(0, Math.min(W - v.w, v.x)); v.y = Math.max(0, Math.min(H - v.h, v.y));
    };
    const zoomAt = (f, cx, cy) => {
      const v = this.view, w = Math.min(W, Math.max(W / 8, v.w * f)), h = w * H / W;
      v.x = cx - (cx - v.x) * w / v.w; v.y = cy - (cy - v.y) * h / v.h; v.w = w; v.h = h;
      clamp(); this.updateMap();
    };
    const center = () => [this.view.x + this.view.w / 2, this.view.y + this.view.h / 2];
    const toMap = ev => {
      const r = map.getBoundingClientRect(), v = this.view;
      return [v.x + (ev.clientX - r.left) / r.width * v.w, v.y + (ev.clientY - r.top) / r.height * v.h];
    };
    const ctl = add("div", box, "", "mapctl");
    add("button", ctl, "+").onclick = () => zoomAt(1 / 1.6, ...center());
    add("button", ctl, "−").onclick = () => zoomAt(1.6, ...center());
    add("button", ctl, "Reset").onclick = () => { this.view = { x: 0, y: 0, w: W, h: H }; this.updateMap(); };
    ctl.children[0].ariaLabel = "Zoom in"; ctl.children[1].ariaLabel = "Zoom out";
    // Pinch on a trackpad, or Ctrl/Cmd + scroll; plain scrolling still scrolls the page.
    map.addEventListener("wheel", ev => {
      if (!ev.ctrlKey && !ev.metaKey) return;
      ev.preventDefault();
      zoomAt(Math.exp(ev.deltaY * 0.01), ...toMap(ev));
    }, { passive: false });
    map.ondblclick = ev => zoomAt(1 / 1.6, ...toMap(ev));
    // Drag to move around once zoomed in. A drag never counts as a click on a dot.
    let drag = null, moved = false;
    map.onpointerdown = ev => { if (this.view.w < W) drag = { x: ev.clientX, y: ev.clientY, vx: this.view.x, vy: this.view.y }; moved = false; };
    addEventListener("pointermove", ev => {
      if (!drag) return;
      const per = this.view.w / map.getBoundingClientRect().width, dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (!moved) return;
      this.view.x = drag.vx - dx * per; this.view.y = drag.vy - dy * per;
      clamp(); this.updateMap();
    });
    addEventListener("pointerup", () => drag = null);
    map.addEventListener("click", ev => { if (moved) { ev.stopPropagation(); moved = false; } }, true);

  },

  drawSchematic(counts) {
    const v0 = this.view, k = v0.w / this.W; // k < 1 when zoomed in
    this.map.setAttribute("viewBox", [v0.x, v0.y, v0.w, v0.h].map(n => n.toFixed(1)).join(" "));
    this.map.classList.toggle("zoomed", k < 1);
    this.hoodLabels.forEach(([, t]) => t.style.fontSize = 13 * k + "px");
    this.pinLayer.replaceChildren();
    Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([name, c]) => {
      const v = VENUES[name] || {};
      if (!v.at || !inBounds(v.at)) return;
      const [x, y] = this.proj(v.at);
      const g = this.svg("g", this.pinLayer, { tabindex: 0, role: "button", class: "pin" + (v.community ? " community" : "") + (state.venues.has(name) ? " on" : ""), "aria-label": name + ", " + c + " upcoming" });
      this.svg("circle", g, { cx: x, cy: y, r: (5 + 2.2 * Math.sqrt(c)) * k });
      this.svg("title", g).textContent = name + " (" + c + ")";
      // Name the picked venues, and every venue once you're zoomed in far enough to read them.
      if (state.venues.has(name) || k <= 0.4) {
        const t = this.svg("text", g, { x: x + 10 * k, y: y - 8 * k, class: "pinlabel" + (state.venues.has(name) ? "" : " small") });
        t.style.fontSize = (state.venues.has(name) ? 14 : 11) * k + "px";
        t.textContent = name;
      }
      const go = () => set({ venues: toggled(state.venues, name), hoods: new Set() });
      g.onclick = go; g.onkeydown = ev => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), go());
    });
    this.hoodLabels.forEach(([n, t]) => t.classList.toggle("on", state.hoods.has(n)));
  },

  drawReal(counts) {
    const css = getComputedStyle(document.documentElement), color = k => css.getPropertyValue("--" + k).trim();
    this.pins.clearLayers();
    Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([name, c]) => {
      const v = VENUES[name] || {};
      if (!v.at) return;
      const on = state.venues.has(name);
      const dot = L.circleMarker(v.at, {
        radius: 5 + 2.2 * Math.sqrt(c), weight: on ? 3 : 1.5, color: on ? color("ink") : "#ffffff",
        fillColor: v.community ? color("brass") : color("red"), fillOpacity: on ? 1 : 0.85
      });
      dot.bindTooltip("<strong>" + name + "</strong> (" + c + ")" + (v.t ? "<br>T: " + v.t : ""), { direction: "top", offset: [0, -4], permanent: on });
      dot.on("click", () => set({ venues: toggled(state.venues, name), hoods: new Set() }));
      this.pins.addLayer(dot);
    });
    this.hoodMarks.forEach(([n, mk]) => mk.getElement()?.classList.toggle("on", state.hoods.has(n)));
    if (state.view === "map") setTimeout(() => this.leaf && this.leaf.invalidateSize()); // the tab may have just been shown
  },

  updateMap() {
    const counts = {};
    EVENTS.filter(e => upcoming(e) && refined(e)).forEach(e => counts[e.venue] = (counts[e.venue] || 0) + 1);
    // "Beyond the map": venues outside the map's starting view (or with no position).
    const visible = at => this.mode === "real" ? this.home.contains(at) : inBounds(at);
    const off = Object.entries(counts).filter(([name]) => { const v = VENUES[name] || {}; return !v.at || !visible(v.at); });
    if (this.mode === "real") this.drawReal(counts); else this.drawSchematic(counts);
    const live = EVENTS.filter(e => upcoming(e) && refined(e));
    const others = [...new Set(live.map(e => venueOf(e).hood))].filter(h => !HOOD_ORDER.includes(h)).sort();
    this.hoodMenu.render([...HOOD_ORDER, ...others].map(h => [h, h + " (" + live.filter(e => inHood(e, h)).length + ")"])
      .filter(([h, t]) => !t.endsWith("(0)") || state.hoods.has(h)), state.venues.size ? new Set() : state.hoods);
    this.offMap.replaceChildren();
    if (off.length) {
      add("span", this.offMap, "Beyond the map: ");
      off.forEach(([name, c]) => {
        const b = add("button", this.offMap, name + " (" + c + ")");
        b.setAttribute("aria-pressed", state.venues.has(name));
        b.onclick = () => set({ venues: toggled(state.venues, name), hoods: new Set() });
      });
    }
    this.mapOut.textContent = state.venues.size ? "Showing " + [...state.venues].join(", ") + "." : state.hoods.size ? "Showing " + [...state.hoods].join(", ") + "." : "";
  }
});

MODULES.push({ // filter bar: one compact row of dropdowns, search and pencilled-in
  mount(el) {
    el.className = "refine";
    const bar = add("div", el, "", "filterbar");
    this.kindMenu = tickMenu(bar, "Genre", "All genres", k => set({ kinds: toggled(state.kinds, k) }), () => set({ kinds: new Set() }));
    this.tagMenu = tickMenu(bar, "Show me", "All concerts", t => set({ tags: toggled(state.tags, t) }), () => set({ tags: new Set() }));
    const q = add("input", bar);
    Object.assign(q, { type: "search", placeholder: "Search composers, performers, presenters", ariaLabel: "Search concerts" });
    q.oninput = () => set({ q: q.value.trim() });
    this.q = q;
    this.status = add("p", el, "", "status");
  },
  update() {
    this.kindMenu.render(Object.entries(KINDS), state.kinds);
    this.tagMenu.render(TAGS.map(([l]) => [l, l]), state.tags);
    if (document.activeElement !== this.q) this.q.value = state.q;
    const n = shown().length;
    const bits = [
      state.view === "date" && state.day && fmt(state.day),
      ...(state.view !== "date" ? state.venues : []),
      ...(state.view === "map" && !state.venues.size ? state.hoods : []),
      ...[...state.kinds].map(k => KINDS[k]), ...state.tags,
      state.q && "“" + state.q + "”", state.savedOnly && "my notebook"
    ].filter(Boolean);
    this.status.replaceChildren();
    add("span", this.status, n + (n === 1 ? " concert" : " concerts") + (bits.length ? ": " + bits.join(" · ") : ""));
    if (bits.length) add("button", this.status, "Clear all").onclick = () =>
      set({ day: null, venues: new Set(), hoods: new Set(), kinds: new Set(), tags: new Set(), q: "", savedOnly: false });
  }
});

const PER_PAGE = 15; // listings per page

MODULES.push({ // the listing: one date-ordered list in numbered pages
  mount(el) { this.el = el; el.className = "listing"; this.page = 1; },
  update() {
    // Back to page 1 whenever the choices change (but not when you pencil something in).
    const key = JSON.stringify([state.view, state.day, [...state.venues], [...state.hoods], [...state.kinds], [...state.tags], state.q, state.savedOnly]);
    if (key !== this.key) { this.key = key; this.page = 1; }
    this.el.replaceChildren();
    const list = shown();
    const head = this.el;
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const page = Math.min(this.page, pages);
    const go = n => { this.page = n; this.update(); head.scrollIntoView({ block: "start" }); };
    if (pages > 1) pager(this.el, page, pages, go, true);
    let last = "", grid;
    list.slice((page - 1) * PER_PAGE, page * PER_PAGE).forEach(e => {
      const d = sortDay(e);
      if (d !== last) { add("h3", this.el, fmt(last = d), "day"); grid = add("div", this.el, "", "daygrid"); }
      card(grid, e);
    });
    if (pages > 1) pager(this.el, page, pages, go);
    if (!list.length) add("p", this.el, "Nothing for this choice. Try All dates, or turn off a filter.", "empty");
  }
});

function pager(parent, page, pages, go, label) {
  const nav = add("nav", parent, "", "pager");
  nav.ariaLabel = "Pages";
  if (label) add("span", nav, "Page " + page + " of " + pages, "count");
  const btn = (label, n, current) => {
    const b = add("button", nav, label);
    if (current) b.setAttribute("aria-current", "page");
    if (n < 1 || n > pages) b.disabled = true; else b.onclick = () => go(n);
  };
  btn("‹ Earlier", page - 1);
  // First, last, and the pages next to the current one; "…" for the gaps.
  let gap = false;
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - page) <= 1) { btn(String(n), n, n === page); gap = false; }
    else if (!gap) { add("span", nav, "…", "gap"); gap = true; }
  }
  btn("Later ›", page + 1);
}

MODULES.push({ // ways in for less: presenters' standing discount programs (deals.js)
  mount(el) {
    el.id = "deals";
    el.className = "deals-box";
    el = fold(el, "dealsFold", "Ways in for less", false, // starts closed
      "Standing discount programs (student, under 35 or 40, rush, EBT and Card to Culture), as each presenter describes them on its own site.");
    const list = add("dl", el, "", "deals");
    DEALS.forEach(([name, text, url]) => {
      add("dt", list, name);
      const dd = add("dd", list, text + " ");
      Object.assign(add("a", dd, "Details"), { href: url, target: "_blank", rel: "noopener" });
    });
  }
});

MODULES.push({ // where the listings come from (one line per presenter() block in events.js)
  mount(el) {
    el.className = "deals-box";
    el = fold(el, "presentersFold", "Straight from the presenters", false,
      "Every listing is curated directly from the presenter’s or artist’s own site. Check there before you go.");
    const list = add("ul", el, "", "sources");
    PRESENTERS.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(({ name, site }) => {
      const a = add("a", add("li", list), name);
      Object.assign(a, { href: site, target: "_blank", rel: "noopener" });
    });
  }
});
