// Every venue named in events.js. The name must match the event row exactly.
//   at:        [latitude, longitude] (right-click a spot in any map app to copy it)
//   hood:      neighborhood, used by the map's neighborhood labels
//   t:         nearest T stop(s); leave out if it is more than a ~10 minute walk
//   community: true for neighborhood stages (libraries, community centers, local churches);
//              these appear in the right-hand "On neighborhood stages" column
// Positions are approximate and only for the schematic map. Check before you rely on a T stop.
const VENUES = {
  // Added Dec 31, 2026 
  "First Lutheran Church of Boston": { at: [42.3539, -71.0740], hood: "Back Bay", t: "Arlington (Green), 5 min walk" },
  "Friends Meeting House, Cambridge": { at: [42.3760, -71.1274], hood: "Cambridge", t: "Harvard (Red), 10 min walk" },
  "St. Paul’s Church, Brookline": { at: [42.3374, -71.1182], hood: "Brookline", t: "Brookline Village (Green D), 5 min walk" },
  "300 Hammond Pond Parkway Auditorium, Chestnut Hill": { at: [42.3185, -71.1715], hood: "Brookline" },
  "War Memorial Hall, Newton City Hall": { at: [42.3374, -71.2089], hood: "Beyond Boston" },
  "Second Church in Newton": { at: [42.3473, -71.2261], hood: "Beyond Boston" },
  "First Baptist Church, Newton Centre": { at: [42.3301, -71.1963], hood: "Beyond Boston", t: "Newton Centre (Green D), 5 min walk" },
  "Church of the Covenant": { at: [42.3522, -71.0740], hood: "Back Bay", t: "Arlington (Green), 3 min walk" },
  
  // Fenway and the Symphony area
  "Symphony Hall": { at: [42.3429, -71.0857], hood: "Fenway", t: "Symphony (Green E), Mass Ave (Orange)" },
  "Jordan Hall": { at: [42.3405, -71.0868], hood: "Fenway", t: "Symphony (Green E), Mass Ave (Orange)" },
  "Brown Hall, NEC": { at: [42.3409, -71.0874], hood: "Fenway", t: "Symphony (Green E), Mass Ave (Orange)" },
  "Williams Hall, NEC": { at: [42.3413, -71.0878], hood: "Fenway", t: "Symphony (Green E), Mass Ave (Orange)" },
  "Plimpton Shattuck Black Box, NEC": { at: [42.3411, -71.0864], hood: "Fenway", t: "Symphony (Green E), Mass Ave (Orange)" },
  "Calderwood Hall, Gardner Museum": { at: [42.3382, -71.0991], hood: "Fenway", t: "Museum of Fine Arts (Green E)" },
  "Museum of Fine Arts": { at: [42.3394, -71.0940], hood: "Fenway", t: "Museum of Fine Arts (Green E)" },
  "Fenway Center": { at: [42.3420, -71.0905], hood: "Fenway", t: "Northeastern (Green E), Symphony (Green E)", community: true },
  "Boston Arts Academy": { at: [42.3456, -71.0951], hood: "Fenway", t: "Fenway (Green D), Kenmore (Green B, C, D)" },
  "Berklee Performance Center": { at: [42.3474, -71.0870], hood: "Back Bay", t: "Hynes (Green B, C, D)" },

  // Back Bay, Beacon Hill, downtown, South End, Seaport
  "Emmanuel Church": { at: [42.3521, -71.0722], hood: "Back Bay", t: "Arlington (Green)" },
  "Lindsey Chapel, Emmanuel Church": { at: [42.3519, -71.0726], hood: "Back Bay", t: "Arlington (Green)" },
  "First Church in Boston": { at: [42.3532, -71.0745], hood: "Back Bay", t: "Arlington (Green)" },
  "Goethe-Institut Boston": { at: [42.3546, -71.0770], hood: "Back Bay", t: "Arlington (Green)" },
  "Old South Church": { at: [42.3502, -71.0773], hood: "Back Bay", t: "Copley (Green)" },
  "Boston Public Library, Central (Copley)": { at: [42.3494, -71.0782], hood: "Back Bay", t: "Copley (Green)", community: true },
  "More Than Words": { at: [42.3446, -71.0640], hood: "South End", t: "Tufts Medical Center (Orange)", community: true },
  "Club Cafe": { at: [42.3486, -71.0731], hood: "South End", t: "Back Bay (Orange)" },
  "BCA Cyclorama": { at: [42.3443, -71.0700], hood: "South End", t: "Back Bay (Orange), 10 min walk" },
  "Church of the Advent": { at: [42.3578, -71.0710], hood: "Beacon Hill", t: "Charles/MGH (Red)" },
  "King’s Chapel": { at: [42.3581, -71.0601], hood: "Downtown", t: "Park St (Red, Green), Government Center (Blue, Green)" },
  "Museum of African American History": { at: [42.3597, -71.0655], hood: "Beacon Hill", t: "Park St (Red, Green)", community: true },
  "Emerson Cutler Majestic Theatre": { at: [42.3521, -71.0646], hood: "Downtown", t: "Boylston (Green), Chinatown (Orange)" },
  "Cathedral Church of St. Paul": { at: [42.3556, -71.0622], hood: "Downtown", t: "Park St (Red, Green)" },
  "Chinatown Branch Library": { at: [42.3510, -71.0612], hood: "Downtown", t: "Chinatown (Orange)", community: true },
  "North End Branch Library": { at: [42.3647, -71.0546], hood: "Downtown", t: "Haymarket (Orange, Green)", community: true },
  "West End Branch Library": { at: [42.3612, -71.0662], hood: "Beacon Hill", t: "Bowdoin (Blue), Charles/MGH (Red)", community: true },
  "Opera + Community Studios, Fort Point": { at: [42.3470, -71.0505], hood: "Seaport", t: "South Station (Red, Silver), 10 min walk" }, // position approximate
  "Wang Theatre": { at: [42.3505, -71.0648], hood: "Downtown", t: "Boylston (Green), Tufts Medical Center (Orange)" },
  "Museum of Science": { at: [42.3676, -71.0709], hood: "Downtown", t: "Science Park (Green)" },
  "ICA Boston": { at: [42.3528, -71.0428], hood: "Seaport", t: "Courthouse (Silver)" },

  // Cambridge and Somerville
  "Sanders Theatre, Cambridge": { at: [42.3762, -71.1145], hood: "Cambridge", t: "Harvard (Red)" },
  "Holden Chapel, Cambridge": { at: [42.3755, -71.1175], hood: "Cambridge", t: "Harvard (Red)" },
  "Memorial Church, Cambridge": { at: [42.3740, -71.1160], hood: "Cambridge", t: "Harvard (Red)" },
  "Pickman Hall, Longy, Cambridge": { at: [42.3793, -71.1229], hood: "Cambridge", t: "Harvard (Red), 10 min walk" },
  "First Church Cambridge": { at: [42.3768, -71.1210], hood: "Cambridge", t: "Harvard (Red)" },
  "Arrow Street Arts, Cambridge": { at: [42.3716, -71.1150], hood: "Cambridge", t: "Harvard (Red)" },
  "Thomas Tull Concert Hall, MIT, Cambridge": { at: [42.3589, -71.0950], hood: "Cambridge", t: "Kendall/MIT (Red), 12 min walk" },
  "Multicultural Arts Center, Cambridge": { at: [42.3684, -71.0789], hood: "Cambridge", t: "Lechmere (Green)", community: true },
  "The Foundry, Cambridge": { at: [42.3671, -71.0820], hood: "Cambridge", t: "Lechmere (Green)", community: true },
  "Tempo Stage at The Platform, Cambridge": { at: [42.3634, -71.0822], hood: "Cambridge", t: "Kendall/MIT (Red), 8 min walk" },
  "Takeda Theater at The Platform, Cambridge": { at: [42.3634, -71.0822], hood: "Cambridge", t: "Kendall/MIT (Red), 8 min walk" },
  "Crystal Ballroom, Somerville": { at: [42.3966, -71.1225], hood: "Somerville", t: "Davis (Red)" },
  "Somerville Theatre, Somerville": { at: [42.3966, -71.1226], hood: "Somerville", t: "Davis (Red)" },

  // Roxbury, Dorchester, Jamaica Plain
  "Roxbury Branch Library": { at: [42.3290, -71.0840], hood: "Roxbury", t: "Nubian (Silver)", community: true },
  "Hibernian Hall": { at: [42.3292, -71.0832], hood: "Roxbury", t: "Nubian (Silver)", community: true },
  "First Church in Roxbury": { at: [42.3293, -71.0921], hood: "Roxbury", t: "Roxbury Crossing (Orange)", community: true },
  "Twelfth Baptist Church": { at: [42.3226, -71.0831], hood: "Roxbury", t: "Nubian (Silver), 10 min walk", community: true },
  "Roxbury Community College": { at: [42.3306, -71.0959], hood: "Roxbury", t: "Roxbury Crossing (Orange)", community: true },
  "Parish of All Saints, Dorchester": { at: [42.2860, -71.0640], hood: "Dorchester", t: "Ashmont (Red)", community: true },
  "Adams Street Branch Library, Dorchester": { at: [42.2885, -71.0592], hood: "Dorchester", t: "Ashmont (Red), 15 min walk", community: true },
  "Conservatory Lab Charter School, Dorchester": { at: [42.2858, -71.0648], hood: "Dorchester", t: "Ashmont (Red)", community: true },
  "Codman Square Branch Library, Dorchester": { at: [42.2885, -71.0712], hood: "Dorchester", community: true },
  "South Boston Branch Library": { at: [42.3354, -71.0435], hood: "South Boston", community: true },
  "Lower Mills Branch Library, Dorchester": { at: [42.2717, -71.0683], hood: "Dorchester", t: "Milton (Mattapan trolley)", community: true },
  "First Church in Jamaica Plain": { at: [42.3106, -71.1170], hood: "Jamaica Plain", t: "Green St (Orange), 12 min walk", community: true },
  "Jamaica Plain Branch Library": { at: [42.3090, -71.1150], hood: "Jamaica Plain", t: "Green St (Orange), 10 min walk", community: true },
  "St. John’s Church, Jamaica Plain": { at: [42.3128, -71.1092], hood: "Jamaica Plain", t: "Green St (Orange)", community: true },
  "Bethel AME Church, Jamaica Plain": { at: [42.2972, -71.1138], hood: "Jamaica Plain", t: "Forest Hills (Orange), 10 min walk", community: true },

  // Brookline, Brighton and beyond
  "United Parish, Brookline": { at: [42.3418, -71.1225], hood: "Brookline", t: "Coolidge Corner (Green C)" },
  "All Saints Parish, Brookline": { at: [42.3376, -71.1376], hood: "Brookline", t: "Dean Rd (Green C)" },
  "Faneuil Branch Library, Brighton": { at: [42.3540, -71.1580], hood: "Allston-Brighton", community: true },
  "Holy Name Parish, West Roxbury": { at: [42.2863, -71.1478], hood: "West Roxbury", community: true },
  "West Roxbury Branch Library": { at: [42.2832, -71.1597], hood: "West Roxbury", community: true },
  "Hyde Park Branch Library": { at: [42.2560, -71.1240], hood: "Hyde Park", community: true },
  "The Allen Center, Newton": { at: [42.3487, -71.2268], hood: "Beyond Boston" },
  "Follen Church, Lexington": { at: [42.4290, -71.2140], hood: "Beyond Boston" },
  "Groton Hill Music Center, Groton": { at: [42.6040, -71.5550], hood: "Beyond Boston" }
};
const venueOf = e => VENUES[e.venue] || { hood: "Elsewhere" };

// The schematic map: [north, south, west, east] edges, neighborhood label positions,
// the Charles River's course (mouth to Watertown) and the harbor's rough outline.
const MAP_BOUNDS = [42.402, 42.268, -71.19, -71.03];
const inBounds = ([lat, lon]) => lat <= MAP_BOUNDS[0] && lat >= MAP_BOUNDS[1] && lon >= MAP_BOUNDS[2] && lon <= MAP_BOUNDS[3];
const HOODS = {
  "Somerville": [42.392, -71.098], "Cambridge": [42.380, -71.100], "Allston-Brighton": [42.350, -71.160],
  "Brookline": [42.328, -71.128], "Fenway": [42.336, -71.103], "Back Bay": [42.3555, -71.087],
  "Beacon Hill": [42.362, -71.068], "Downtown": [42.355, -71.056], "Seaport": [42.346, -71.045],
  "South End": [42.339, -71.074], "Roxbury": [42.318, -71.090], "Jamaica Plain": [42.305, -71.125],
  "Dorchester": [42.296, -71.065], "West Roxbury": [42.283, -71.160], "South Boston": [42.333, -71.050]
};
const RIVER = [[42.3735, -71.0560], [42.3690, -71.0610], [42.3640, -71.0700], [42.3615, -71.0745],
  [42.3570, -71.0830], [42.3545, -71.0915], [42.3528, -71.1020], [42.3525, -71.1105], [42.3570, -71.1160],
  [42.3640, -71.1190], [42.3690, -71.1225], [42.3710, -71.1300], [42.3680, -71.1400], [42.3640, -71.1490],
  [42.3620, -71.1620], [42.3640, -71.1750], [42.3650, -71.1900]];
const WATER = [
  [[42.3760, -71.0560], [42.3720, -71.0480], [42.3690, -71.0400], [42.3700, -71.0300], [42.3400, -71.0300],
   [42.3440, -71.0380], [42.3500, -71.0440], [42.3560, -71.0480], [42.3620, -71.0500], [42.3680, -71.0540]],
  [[42.3250, -71.0300], [42.3220, -71.0420], [42.3130, -71.0500], [42.3020, -71.0480], [42.2950, -71.0400], [42.2950, -71.0300]]
];
