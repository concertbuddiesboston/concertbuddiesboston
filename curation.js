// Your editorial voice. Nothing here is scraped: it is all judgment, so edit freely.

// "Why go" notes: [words found in the title or performers, note]. First match wins.
const WHY = [
  ["Tchaikovsky 1", "His first symphony and his last: a whole life in one night."],
  ["Tchaikovsky 3", "The rarely played Third next to the fate-driven Fourth."],
  ["Tchaikovsky 2", "Folk tunes, then the Fifth’s march from dark to light."],
  ["Queen of Spades", "A gambler, a countess and a card secret, sung in Symphony Hall."],
  ["Beethoven violin sonatas", "All ten in two evenings, and free."],
  ["Kiss and Tell", "Be in the room for a world premiere."],
  ["Uchida", "Her first Boston solo recital in a generation."],
  ["Sternath", "A Boston debut: hear him before everyone else does."],
  ["Trio Madeleine", "Prize-winning young players in a lovely hall."],
  ["Rite of Spring", "The piece that started a riot, plus a new trumpet concerto."],
  ["Philip Glass at 90", "A birthday tribute led by a longtime Glass champion."],
  ["Junction", "Beethoven’s “Ghost” beside a brand-new piece."],
  ["Ólafsson", "A fan favorite! He'll be playing works by Glass, Rameau, and Debussy."],
  ["Postcards", "Amy Beach’s big quintet and a New England premiere."],
  ["Sunday cantata", "Bach where it was meant to be heard, inside a service."],
  ["Breathe with Bach", "Solo Bach among the library stacks; a good first concert."],
  ["Community chamber", "BSO players up close in a neighborhood room, free, about an hour."],
  ["Tuesday lunchtime", "A half-hour downtown on your lunch break, for five dollars if you like."],
  ["organ recital", "Free, at lunchtime, under Harvard’s big organ."],
  ["Roxbury Concert", "A free lunchtime set at the neighborhood library."],
  ["Incwadi", "Zulu and Xhosa songs arranged for voice and strings."],
  ["Sphinx", "A string orchestra of Black and Latinx players."],
  ["Barber of Seville", "Opera close to home, short enough to try on a whim."],
  ["Goldberg", "Bach’s variations shared between two guitars."],
  ["London Symphony", "A great visiting orchestra playing Strauss at full size."],
  ["Limón", "The company’s first Boston visit since 2005."],
  ["Huang Yi", "A duet between a person and an industrial robot."],
  ["La rondine", "Puccini staged by students, in a great hall."],
  ["Mazzoli, Mahler", "Played by Boston’s healthcare workers, for a good cause."],
  ["Brandenburg", "Six concertos, each a different party of instruments."],
  ["Pavel Haas", "One of the most exciting quartets touring today."]
];

// THIS WEEK I'D GO TO… Rewrite every week: three picks, at least one free.
// [words found in the title or performers, your one-line reason]
// Picks that have already happened drop off; if none are left, the box falls back
// to the next concerts that have a "Why go" note above.
const THIS_WEEK = {
  heading: "Week of January 3",
  picks: [
    ["Beethoven+ 6", "Start your year with some lovely string quartets by Beethoven and Auerbach!"],
    ["Lucas Kamon", "A free piano evening at the Faneuil branch library, with the pianist talking you through it."],
    ["From Haiti", "A Far Cry opens its Coming to Boston series in JP, with Sunday’s concert in Cambridge."]
  ]
};

// GOOD FIRST CONCERT. A show qualifies if it is easy to say yes to: it fits at least one
// reason below, and nothing about it is daunting (no three-hour evening, no sold-out house,
// no program that assumes you know the repertoire). Each line is words found in the
// title or performers; search is case- and accent-insensitive. Add and remove freely.
const FIRST_CONCERTS = [
  // Short, free or cheap, and casual: easy to try, easy to leave
  "Breathe with Bach", "Community chamber", "Tuesday lunchtime", "organ recital",
  "Roxbury Concert", "Opera on Tour", "Open rehearsal", "Lucas Kamon",
  // Famous music you may already half-know
  "Tchaikovsky 2 and 5", "Tchaikovsky 5", "Beethoven 5", "Beethoven 9", "Brandenburg",
  "Petrushka", "Rite of Spring", "Scheherazade", "Fauré Requiem",
  // Made for newcomers: someone explains, or it's built for families
  "What Makes It Great", "Family concert", "Sensory-friendly", "Side by Side",
  // Something to watch as well as hear
  "Huang Yi", "Alvin Ailey", "Celtic Night", "Lunar New Year"
];

// Under an hour and kid friendly: also words found in the title or performers.
const UNDER_AN_HOUR = ["Breathe with Bach", "Community chamber", "Tuesday lunchtime", "organ recital",
  "Roxbury Concert", "Lunchtime Bach", "Sunday cantata", "Up Close", "Free family concert",
  "Portraits of Spirituals", "Weekend concert", "Lucas Kamon", "Opera on Tour", "Holden"];
const KID_FRIENDLY = ["Breathe with Bach", "Sensory-friendly", "Family concert", "family concert",
  "Children’s Chorus", "Community Opera", "Opera on Tour", "Side by Side", "Ukulele", "Huang Yi",
  "Portraits of Spirituals", "Summer pops", "mariachi", "Roxbury Concert", "Lunar New Year"];

// The tags. Each is [label, test(event)]. Order here = order of the chips.
// venueOf(e) comes from venues.js and has .t (nearest T stop) when the venue is near one.
const isFreeish = e => /^free|donation|pay[- ]what|what you pay/i.test(e.price);
const lowest = e => +((e.price.match(/\$(\d+)/) || [])[1] || Infinity);
const words = e => e.title + " " + e.who;
const mentions = (list, e) => list.some(w => plain(words(e)).includes(plain(w)));
// Matches deals.js names loosely: "Vivo" or "vivo performing arts" both count for Vivo Performing Arts.
const hasDeals = e => DEALS.some(([p]) => plain(e.presenter).startsWith(plain(p)));
const soldOut = e => /sold out/i.test(e.price);
const TAGS = [
  ["Free", isFreeish],
  ["Good first concert", e => mentions(FIRST_CONCERTS, e) && !soldOut(e)],
  ["Under an hour", e => mentions(UNDER_AN_HOUR, e)],
  ["Kid friendly", e => mentions(KID_FRIENDLY, e)],
  ["T accessible", e => !!venueOf(e).t],
  // Uses the concert's own listed price ("From $39"); discount programs are under "Discounts offered".
  ["$40 or less", e => isFreeish(e) || lowest(e) <= 40],
  // Every concert by a presenter that has a standing discount program in deals.js.
  ["Discounts offered", e => hasDeals(e)]
];
const tagsOf = e => TAGS.filter(([, test]) => test(e)).map(([label]) => label);
