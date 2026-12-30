# Concert Buddies Boston

The Concert Dial: your concert buddy for Boston.

A hand-curated concert listing. Plain HTML, CSS and JavaScript: no build step, no libraries, no network calls except the links you click.

## Run it

Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. (Opening `index.html` directly mostly works too, but "Pencil in" may not be remembered.)

## The files

| File | What it holds | How often you edit it |
|---|---|---|
| `events.js` | Every concert, one `presenter(...)` block per presenter or artist | Every refresh |
| `venues.js` | Each venue's map position, neighborhood, nearest T stop, and whether it is a neighborhood stage | When a new venue appears |
| `deals.js` | Each presenter's ongoing discount programs (student, under-40, rush, EBT), with a link to their page | Once a season |
| `curation.js` | "Why go" notes, the hand-picked "good first concert" list, and the low-barrier tag rules | Whenever you like |
| `modules.js` | The page sections (spinner, browse tabs, filters, listing, presenter list) | Rarely |
| `core.js` | Shared state, date handling (`SEASON`), the `presenter()` helper | Once a season |
| `fonts.js` | Font pairings; `DEFAULT_FONT` picks the one in use | When you restyle |
| `colors.js` | Color schemes; `DEFAULT_COLORS` picks the one in use | When you restyle |
| `samples.html` | Every color scheme and font pairing side by side (open http://localhost:8000/samples.html) | To compare |
| `compare.html` | The two page layouts side by side; pick one with `DEFAULT_LAYOUT` in `index.html` (`front` or `banner`) | To compare |
| `fun.js` | The baton pointer and the music note on each click; `FUN_POINTER = false` turns them off | Whenever |
| `style.css` | Look and feel | Rarely |

## Sourcing rule

Every concert comes from the presenter's own website (a venue, an ensemble or the artist). No aggregators, no search links. Each row's last field is that event's own page; leave it `""` only when the presenter has no per-event page, and the card will link to the presenter's calendar instead.

## Adding a concert

Find the presenter's block in `events.js` (or copy one to start a new presenter) and add a row:

```js
["03-14", "4:00", "The Colors We Inherit", "Chameleon Arts Ensemble", "Goethe-Institut", "chamber", "From $25", "https://chameleonarts.org/..."],
```

Fields: dates (`"MM-DD"`, several separated by spaces), time, title, performers, venue, kind (`orchestra chamber recital early voice jazz dance pop`), price, event page.

If the venue is new, open the page with the browser console showing: it lists venues missing from `venues.js`. Add each one there (latitude and longitude from any map app).

## Rolling to a new season

Change `SEASON` in `core.js` (December dates count as the year before), and clear out old rows in `events.js`. Past concerts are hidden automatically.
