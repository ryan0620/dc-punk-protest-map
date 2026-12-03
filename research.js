// Every other protest found in the research (DC_Punk_Protest_Concerts_1982-1991.md, Parts A and D).
// app.js merges these with the events in data.js into one list, sorted by date and numbered,
// so on the site they look and work exactly like the others. Benefit shows are not on the map.
// Captions and source notes for every event are in captions.js.
//
// kind:  "protest" = outdoor protest or action at a site (benefit shows are not shown)
// status: "planned" (announced, not confirmed it happened), "cancelled", "unverified"
// approx: true when the venue's exact spot isn't certain (shown in the panel)
// Venue coordinates are approximate to about a block; check them in Google Maps.

const RESEARCH = [
  // ---- Part A: protests at symbolic or federal sites ----
  { id: "rar82", date: "July 3, 1982", sort: "1982-07-03", kind: "protest",
    images: [{"src": "media/r1982.jpg", "alt": "1982 Rock Against Reagan flier for the Lincoln Memorial, July 3, drawn by Tomas Squip", "label": "Flier"}],
    media: [],
    title: "Rock Against Reagan, 1982", venue: "Lincoln Memorial", lat: 38.8893, lng: -77.0502,
    who: "Double-O, Fear, Necros, Void, Type-O, Scream, Black Market Baby, Social Suicide",
    sources: [{ label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/41443" },
              { label: "If This Goes On #2, DC Public Library", url: "https://digdc.dclibrary.org/do/b28bdf78-c579-42d6-84f7-8cd477d072ee" }] },
  { id: "rar84", date: "July 3–4, 1984", sort: "1984-07-03", kind: "protest",
    images: [{"src": "media/thrill3_july4_1984.jpg", "alt": "Zine page: Thrillseeker #3 review of July 3–4, 1984 in D.C.", "label": "Zine review"}],
    media: [{"type": "link", "url": "https://youtu.be/zw56R4_Qv9E", "label": "The official side that day: Beach Boys July 4th broadcast from the Mall (video)"}],
    title: "Rock Against Reagan & Racism, 1984", venue: "Camp southeast of the Reflecting Pool", lat: 38.8884, lng: -77.0440,
    who: "Malefice, Sub-Mensas, Reagan Youth, Cause for Alarm, BGK, Camp David",
    sources: [{ label: "Thrillseeker #3, DC Public Library", url: "https://digdc.dclibrary.org/do/35d72140-836b-411a-b534-a7f43f42c595" },
              { label: "WDC Period #2, DC Public Library", url: "https://digdc.dclibrary.org/do/33406e85-deb3-46fc-b797-1eb436fd188e" }] },
  { id: "rar85", date: "July 3, 1985", sort: "1985-07-03", kind: "protest",
    images: [{"src": "media/rar85.jpg", "alt": "Flier: free Rock Against Racism (RAR), Washington D.C., July 3rd 1985, noon to midnight, at the Reflecting Pool near the Lincoln Memorial", "label": "Flier"}],
    media: [],
    title: "Rock Against Racism and Reagan, 1985", venue: "Reflecting Pool, near the Lincoln Memorial", lat: 38.8892, lng: -77.0455,
    who: "Beefeater, Scream",
    sources: [{ label: "University of Maryland record", url: "https://hdl.handle.net/1903.1/44094" },
              { label: "National Park Service: Punk in D.C.", url: "https://www.nps.gov/articles/000/punk-in-dc.htm" },
              { label: "WDC Period v1 #11, DC Public Library", url: "https://digdc.dclibrary.org/do/e06674bc-f830-4d65-a318-8403edb5c204" }] },
  { id: "emb88", date: "Aug. 26, 1988", sort: "1988-08-26", kind: "protest",
    images: [{"src": "media/jam88.jpg", "alt": "Flier: Jam Up South Africa, gather at S.A. Embassy at 4:30 PM, Fri. Aug. 26, bring some noisemaker & some anger", "label": "Flier"}],
    media: [],
    title: "“Jam Up South Africa” percussion protest", venue: "South African Embassy", lat: 38.9180, lng: -77.0594,
    sources: [{ label: "University of Maryland record", url: "https://hdl.handle.net/1903.1/41031" }] },
  { id: "alt88", date: "Sept. 11, 1988", sort: "1988-09-11", kind: "protest",
    images: [{"src": "media/alt88_sep4.jpg", "alt": "Flier: There is an alternative: the Alternatives Festival, Sunday, September 4th, Dupont Circle, with the Hated, Geek, Audiotherapy, Fugazi, I.E.", "label": "Sept. 4 flier"}, {"src": "media/alt88_sep11.jpg", "alt": "Flier: Alternatives Festival, rescheduled for Sunday September 11th, Dupont Circle, Muppet collage with Fugazi, the Hated, Fire Party and others", "label": "Rescheduled flier"}],
    media: [],
    title: "Alternatives Festival, 1988", venue: "Dupont Circle", lat: 38.9097, lng: -77.0434,
    who: "Fugazi, the Hated, Fire Party, Why?, Geek, I.E., Audiotherapy",
    sources: [{ label: "University of Maryland record (Sept. 3–4)", url: "https://digital.lib.umd.edu/search/id/fcrepo:dc:2022:1:49:6b:05:c1:496b05c1-7959-4e00-a413-0f03f6ab1c35" },
              { label: "University of Maryland record (Sept. 11)", url: "https://hdl.handle.net/1903.1/49338" }] },
  { id: "nra89", date: "Nov. 3, 1989", sort: "1989-11-03", kind: "protest",
    images: [{"src": "media/nra89.jpg", "alt": "Flier: “The Word On The Street Is Death”, Punk Percussion Protest at the National Rifle Association, Friday, November 3", "label": "Flier"}],
    media: [],
    title: "Punk Percussion Protest at the NRA", venue: "National Rifle Association, Scott Circle", lat: 38.9077, lng: -77.0370,
    sources: [{ label: "University of Maryland record", url: "https://hdl.handle.net/1903.1/40945" }] },
  { id: "truth87", date: "Aug. 15, 1987", sort: "1987-08-15", kind: "protest",
    images: [{"src": "media/truth87.jpg", "alt": "Flier: “Fight Truth Decay”, free rally/concert, Saturday Aug. 15th, Lafayette Park, with Oliver North collage and “America, where is your outrage?”", "label": "Flier"}],
    media: [],
    title: "“Fight Truth Decay” rally against Iran–Contra", venue: "Lafayette Park, across from the White House (15th & Pennsylvania)", lat: 38.8995, lng: -77.0366,
    who: "Scram, Braver Noise, the Reply, Soulside, Thorns, Tiik, Outcrowd",
    sources: [{ label: "Flier, DC Public Library (Katy Otto collection)", url: "https://digdc.dclibrary.org/do/41d2d1c3-084f-4d65-aa3f-2d695af73239" }] },
  { id: "drums91", date: "Jan.–Feb. 1991", sort: "1991-01-17", kind: "protest",
    images: [{"src": "media/whocares91_p10.jpg", "alt": "Zine page: Who Cares? (1991), interview in which teenagers say “Let’s go down to Lafayette Park and drum… They’re down there 24-hours-a-day”", "label": "Zine page"}],
    media: [{"type": "youtube", "id": "tmGT7FFzpPE", "label": "Wake Up! A Profile of Positive Force, a documentary filmed in 1991 (video)"}, {"type": "link", "url": "https://youtu.be/2lAO0jbK1gI", "label": "Clip from Positive Force: More Than a Witness featuring Fugazi (video)"}],
    title: "Punk Percussion Protest against the Gulf War", venue: "Lafayette Park, across from the White House", lat: 38.8995, lng: -77.0366,
    sources: [{ label: "“Those Damned Drums,” The Rumpus (2015), on Positive Force: More Than a Witness", url: "https://therumpus.net/2015/08/24/positive-force-those-damned-drums" },
              { label: "Who Cares? zine (1991), DC Public Library", url: "https://digdc.dclibrary.org/do/933aa3e7-26da-4414-a90b-8698362d45f3" },
              { label: "City Paper, Feb. 1991 (reprint, prop1.org)", url: "https://www.prop1.org/legal/883130/exhi03a.htm" },
              { label: "Court declaration on the 1991 drumming (prop1.org)", url: "https://www.prop1.org/legal/883130/decwt91.htm" },
              { label: "“Peace Park Under Siege” (prop1.org)", url: "https://www.prop1.org/history/1991/91nosun.htm" }] },
  { id: "mlk90", date: "Jan. 15, 1990", sort: "1990-01-15", kind: "protest",
    images: [{"src": "media/mlk90.jpg", "alt": "Flier: MLK Day free concert, Scream and Verbal Assault, January 15, 1990, Church of the Pilgrims, then a demo at the South African Embassy", "label": "Flier"}],
    media: [{"type": "youtube", "id": "555i883ZOQE", "label": "Verbal Assault live at this show, Jan. 15, 1990 (audio)"}],
    title: "MLK Day march to the South African Embassy", venue: "South African Embassy (march from the show at the Church of the Pilgrims, 2201 P St NW)", lat: 38.9180, lng: -77.0594,
    who: "Scream, Verbal Assault",
    sources: [{ label: "University of Maryland record", url: "https://digital.lib.umd.edu/search/id/fcrepo:dc:2022:1:0c:60:58:57:0c605857-ac26-4393-b7b1-fe6ea74981c5" }] },
  { id: "scotus92", date: "July 25, 1992", sort: "1992-07-25", kind: "protest",
    images: [],
    media: [{"type": "youtube", "id": "hCF9Llmr-K4", "label": "Bikini Kill and Fugazi at the Supreme Court protest, full show (video)"}, {"type": "link", "url": "https://youtu.be/9v21ZN9s5zI", "label": "Bikini Kill’s set only, sharper copy (video)"}, {"type": "link", "url": "https://dischord.com/fugazi_live_series/washington-dc-usa-72592", "label": "Fugazi Live Series: official recording and photos (audio)"}],
    title: "Protest at the Supreme Court", venue: "U.S. Capitol Plaza, outside the Supreme Court", lat: 38.8902, lng: -77.0050, approx: true,
    who: "Fugazi, Bikini Kill, Egg & Dudley",
    sources: [{ label: "Fugazi Live Series: Washington, DC 7/25/92", url: "https://dischord.com/fugazi_live_series/washington-dc-usa-72592" }] }
];

// Protests found in the research with no place given, so they can't go on the map
const UNPLACED = [
  { date: "July 3, 1985", text: "Positive Force “War Zone Tour” of corporate and government offices (no addresses given)" }
];
