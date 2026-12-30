// Shared state, helpers and the module registry. A module is {mount(el), update()}.
// Load order (index.html): core.js, venues.js, events.js, curation.js, modules.js.

const MODULES = [];
const EVENTS = [];      // filled by presenter() calls in events.js
const PRESENTERS = [];  // one entry per presenter() call: {name, site}

// One block per presenter in events.js. Rows are:
// [dates, time, title, performers, venue, kind, price, event page url]
//   dates: "MM-DD", or several separated by spaces ("03-13 03-14")
//   venue: must match a name in venues.js (unknown venues are listed in the console)
//   url:   the event's own page on the presenter's site. Leave "" if none; the card
//          then links to the presenter's calendar (the `site` argument).
function presenter(name, site, rows) {
  PRESENTERS.push({ name, site });
  rows.forEach(([dates, time, title, who, venue, kind, price = "", url = ""]) => EVENTS.push({
    dates: dates.trim().split(/\s+/), time, title, who, venue, kind, price, url,
    presenter: name, site, id: dates + "|" + title
  }));
}

const state = {
  view: "map",         // which browse tab: map (neighborhoods) | date | venue
  day: null,           // "MM-DD" picked on the dial (date tab only)
  venues: new Set(),   // ticked venues (venue and map tabs); a concert at any of them shows
  hoods: new Set(),    // ticked neighborhoods (map tab); a concert in any of them shows
  kinds: new Set(),    // ticked kinds of music; none ticked means everything
  tags: new Set(), q: "", savedOnly: false,
  saved: new Set()
};
try { state.saved = new Set(JSON.parse(localStorage.getItem("saved") || "[]")); } catch {}

function set(change) {
  Object.assign(state, change);
  try { localStorage.setItem("saved", JSON.stringify([...state.saved])); } catch {}
  MODULES.forEach(m => m.update && m.update());
}

// For search: lowercase, with accents and apostrophes dropped,
// so "olafsson" finds Ólafsson, "dvorak" finds Dvořák and "kings chapel" finds King’s Chapel.
const plain = s => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/['’‘]/g, "").replace(/ø/g, "o").replace(/ł/g, "l").replace(/ı/g, "i").toLowerCase();

function add(tag, parent, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}

// Dates are written without a year. December belongs to the year before SEASON,
// every other month to SEASON. Bump SEASON when you roll the listings over.
const SEASON = 2027;
const toDate = md => {
  const [m, d] = md.split("-").map(Number);
  return new Date(m === 12 ? SEASON - 1 : SEASON, m - 1, d, 12);
};
const fmt = md => toDate(md).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const today = new Date().setHours(0, 0, 0, 0);
const firstDay = e => toDate(e.dates[0]);
const upcoming = e => e.dates.some(d => toDate(d) >= today);
const nextDate = e => e.dates.find(d => toDate(d) >= today) || e.dates[0];

function start() {
  const missing = [...new Set(EVENTS.map(e => e.venue))].filter(v => !VENUES[v]);
  if (missing.length) console.warn("Add these venues to venues.js:", missing);
  const root = document.getElementById("modules");
  MODULES.forEach(m => m.mount(add("section", root)));
  set({});
}
