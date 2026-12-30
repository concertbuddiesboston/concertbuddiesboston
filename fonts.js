// Type for the whole site. DEFAULT_FONT is what visitors see; change it to any key below.
// Compare them side by side at samples.html, or try one on the real page with index.html?font=<key>.
//   title: the site name at the top (optional; uses head if left out)
//   head:  headings
//   body:  everything else
//   stamp: times, dates and tag chips (a "printed ticket" accent)
const DEFAULT_FONT = "masthead";
const FONT_PAIRS = {
  masthead: { name: "Alfa Slab masthead + IM Fell + Sorts Mill Goudy", note: "Newspaper-style title, Fell for headings, dates and times, Goudy for the reading text.",
              title: "'Alfa Slab One'", head: "'IM Fell English'", body: "'Sorts Mill Goudy'", stamp: "'IM Fell English'",
              google: "family=Alfa+Slab+One&family=IM+Fell+English:ital@0;1&family=Sorts+Mill+Goudy:ital@0;1" },
  fell:     { name: "IM Fell English (current)", note: "Reprint of 1600s English type: uneven, inky, the letterpress look.",
              head: "'IM Fell English'", body: "'IM Fell English'", stamp: "'IM Fell English'",
              google: "family=IM+Fell+English:ital@0;1" },
  fellpica: { name: "IM Fell French Canon + DW Pica", note: "Same family, but a bolder display cut for headings and a smaller, steadier text cut.",
              head: "'IM Fell French Canon'", body: "'IM Fell DW Pica'", stamp: "'IM Fell DW Pica SC'",
              google: "family=IM+Fell+French+Canon:ital@0;1&family=IM+Fell+DW+Pica:ital@0;1&family=IM+Fell+DW+Pica+SC" },
  playbill: { name: "Playfair Display SC + Libre Caslon", note: "High-contrast small caps over a classic book face: reads like a theatre program.",
              head: "'Playfair Display SC'", body: "'Libre Caslon Text'", stamp: "'Playfair Display SC'",
              google: "family=Playfair+Display+SC:wght@400;700&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400" },
  oldstandard: { name: "Old Standard TT", note: "Late-1800s textbook type: plain, upright, a little stiff, very legible.",
              head: "'Old Standard TT'", body: "'Old Standard TT'", stamp: "'Old Standard TT'",
              google: "family=Old+Standard+TT:ital,wght@0,400;0,700;1,400" },
  ticket:   { name: "Libre Caslon + Special Elite stamps", note: "Caslon for reading, with times and tags in a worn typewriter face like a stamped ticket.",
              head: "'Libre Caslon Display'", body: "'Libre Caslon Text'", stamp: "'Special Elite'",
              google: "family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Special+Elite" },
  bodoni:   { name: "Bodoni Moda + EB Garamond", note: "Crisp 1800s poster headings with a soft Renaissance text face.",
              head: "'Bodoni Moda'", body: "'EB Garamond'", stamp: "'Bodoni Moda'",
              google: "family=Bodoni+Moda:ital,wght@0,400;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,700;1,400" },
  goudy:    { name: "Goudy Bookletter 1911 + Sorts Mill Goudy", note: "Arts and Crafts letterpress, warm and bookish, like a small-press concert program.",
              head: "'Goudy Bookletter 1911'", body: "'Sorts Mill Goudy'", stamp: "'Goudy Bookletter 1911'",
              google: "family=Goudy+Bookletter+1911&family=Sorts+Mill+Goudy:ital@0;1" },
  woodtype: { name: "Alfa Slab One + Libre Baskerville + Courier Prime", note: "Wood-type poster headings over a plain book face, with typed times: a street broadside.",
              head: "'Alfa Slab One'", body: "'Libre Baskerville'", stamp: "'Courier Prime'",
              google: "family=Alfa+Slab+One&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Courier+Prime" },
  deco:     { name: "Limelight + Cormorant Garamond", note: "1920s concert-hall lettering over a fine, delicate text face.",
              head: "'Limelight'", body: "'Cormorant Garamond'", stamp: "'Cormorant SC'",
              google: "family=Limelight&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Cormorant+SC:wght@500" },
  typed:    { name: "Special Elite + Courier Prime", note: "A typed-and-mimeographed community flyer, all typewriter.",
              head: "'Special Elite'", body: "'Courier Prime'", stamp: "'Special Elite'",
              google: "family=Special+Elite&family=Courier+Prime:ital,wght@0,400;0,700;1,400" },
  linden:   { name: "Linden Hill + Fanwood Text", note: "Revivals of 1900s American book type: light, airy, old-library.",
              head: "'Linden Hill'", body: "'Fanwood Text'", stamp: "'Linden Hill'",
              google: "family=Linden+Hill:ital@0;1&family=Fanwood+Text:ital@0;1" }
};

function loadFont(key) {
  const f = FONT_PAIRS[key] || FONT_PAIRS[DEFAULT_FONT];
  if (!document.querySelector(`link[data-font="${key}"]`)) {
    const link = document.createElement("link");
    Object.assign(link, { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?" + f.google + "&display=swap" });
    link.dataset.font = key;
    document.head.append(link);
  }
  return f;
}

// Sets the three font variables on an element (the whole page by default).
function applyFont(key, el = document.documentElement) {
  const f = loadFont(key);
  el.style.setProperty("--title-font", (f.title || f.head) + ", Georgia, serif");
  el.style.setProperty("--head-font", f.head + ", Georgia, serif");
  el.style.setProperty("--body-font", f.body + ", Georgia, serif");
  el.style.setProperty("--stamp-font", f.stamp + ", Georgia, serif");
}
