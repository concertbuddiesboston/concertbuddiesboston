// Color schemes. DEFAULT_COLORS is what visitors see; change it to any key below.
// Compare them at samples.html, or try one on the real page with index.html?colors=<key>.
//   paper: page background     card:  listing cards and panels
//   ink:   text and borders    soft:  secondary text
//   red:   links, buttons and the accent color (it needn't be red)
//   brass: the second accent (spinner wheel, neighborhood dots on the map)
const DEFAULT_COLORS = "garden";
const PALETTES = {
  vintage:  { name: "Vintage sage", note: "Faded green paper, navy ink, oxblood and brass.",
              paper: "#dfe4d8", card: "#eef0e6", ink: "#1d2a33", soft: "#4f5d60", red: "#a3263a", brass: "#b59a55" },
  program:  { name: "Cream program", note: "Warm cream stock with oxblood and gold, like a printed concert program.",
              paper: "#f3ede0", card: "#fbf8f1", ink: "#2b2420", soft: "#6b5f55", red: "#7d1f2b", brass: "#c19a4b" },
  modern:   { name: "Clean white and coral", note: "Bright and modern: near-white, charcoal type, one warm accent.",
              paper: "#f5f5f3", card: "#ffffff", ink: "#16181d", soft: "#5b616e", red: "#e0562f", brass: "#f2b84b" },
  river:    { name: "Charles River blue", note: "Cool and calm: pale blue-gray with a deep navy and a bright blue.",
              paper: "#e9eff5", card: "#ffffff", ink: "#0f2a44", soft: "#4c6177", red: "#1e63d6", brass: "#8fbbe3" },
  riso:     { name: "Risograph pink and blue", note: "Off-white with the two-ink look of a riso-printed zine.",
              paper: "#f6f0e2", card: "#fffaf0", ink: "#1d1d1b", soft: "#5c5a55", red: "#e8456f", brass: "#3a5fd9" },
  garden:   { name: "Garden green and mustard", note: "Modern but warm: white, deep green and a mustard accent.",
              paper: "#f1f3ee", card: "#ffffff", ink: "#1e2a23", soft: "#5a6960", red: "#2e7a57", brass: "#e0ae35" },
  night:    { name: "Night at the hall", note: "Dark: charcoal, warm off-white type, a stage-light orange.",
              paper: "#14181f", card: "#1e242d", ink: "#ece9df", soft: "#a3acb6", red: "#f08a5d", brass: "#c9a45c", dark: true }
};

// Sets the color variables on an element (the whole page by default).
function applyColors(key, el = document.documentElement) {
  const p = PALETTES[key] || PALETTES[DEFAULT_COLORS];
  ["paper", "card", "ink", "soft", "red", "brass"].forEach(k => el.style.setProperty("--" + k, p[k]));
  el.style.colorScheme = p.dark ? "dark" : "light";
}
