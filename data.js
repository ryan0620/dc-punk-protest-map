// Map content (requirements v2.1). Captions are in captions.js.
// Coordinates are approximate to about a block; check each in Google Maps.

const PHASES = {
  rar:   { label: "1982–84 · Rock Against Reagan", color: "#C2361F" },
  rev:   { label: "1985 · Revolution Summer",      color: "#1F5FA8" },
  pf:    { label: "1986–89 · Positive Force",      color: "#2E7D4F" },
  gulf:  { label: "1990–92 · Central America & the Gulf", color: "#7A3E9D" }
};

// Our own map labels. The base map adds its own names only when zoomed in close,
// so these fade out at that zoom (see app.js). align: where the text sits relative
// to the point (above, below, left, right, center). "\n" starts a new line.
const LABELS = [
  { text: "Lincoln Memorial",    lat: 38.8906, lng: -77.0478, align: "above" },
  { text: "Washington Monument", lat: 38.8895, lng: -77.0353, align: "below" },
  { text: "White House",         lat: 38.8968, lng: -77.0365, align: "center" },
  { text: "Lafayette Park",      lat: 38.9008, lng: -77.0366, align: "above" },
  { text: "U.S. Capitol",        lat: 38.8899, lng: -77.0091, align: "below" },
  { text: "Peace Monument",      lat: 38.8897, lng: -77.0136, align: "left" },
  { text: "Supreme Court",       lat: 38.8902, lng: -77.0040, align: "right" },
  { text: "South African Embassy", lat: 38.9192, lng: -77.0597, align: "above" },
  { text: "National Rifle Association\nHeadquarters", lat: 38.9077, lng: -77.0358, align: "right" },
  { text: "Dupont Circle",       lat: 38.9097, lng: -77.0434, align: "above" }
];

// Context marks, always shown as grey squares (not protests): the 9:30 Club and the official July 4th concert.
const HOME_BASES = [
  { name: "9:30 Club", lat: 38.8970, lng: -77.0243, align: "right",
    note: "930 F St NW. The scene’s main club, 1980–1995: where most of these bands played their regular shows.",
    legend: "The 9:30 Club (not a protest)" },
  // The official Independence Day concert on the Washington Monument grounds (stage spot approximate)
  { name: "Official July 4th\nconcert", lat: 38.8900, lng: -77.0326, align: "right", alignPhone: "above",
    note: "1983: Wayne Newton and the U.S. Army Blues Band, after Interior Secretary James Watt banned rock bands. 1984: the Beach Boys.",
    legend: "Official July 4th concert (not a protest)" }
];

// Official Washington sites (shown when the layer is on, and linked to their pin)
const OFFICIAL = {
  mall:    { name: "Official July 4th stage, Washington Monument grounds", lat: 38.8895, lng: -77.0353 },
  white:   { name: "The White House", lat: 38.8977, lng: -77.0365 },
  capitol: { name: "U.S. Capitol", lat: 38.8899, lng: -77.0091 }
};

const PINS = [
  {
    id: "rar83", n: 1, phase: "rar", date: "July 3, 1983", year: 1983, sort: "1983-07-03",
    title: "Rock Against Reagan, 1983",
    who: "Dead Kennedys, MDC, D.R.I., Reagan Youth, Rupert, Crucifucks, Toxic Reasons, Messengers",
    site: "Lincoln Memorial, near the Reflecting Pool",
    symbolic: true, lat: 38.8891, lng: -77.0480,
    images: [
      { src: "media/rar83.jpg", alt: "1983 Rock Against Reagan flier: Reagan pointing a pistol, with Dead Kennedys, MDC, D.R.I.", label: "1983 flier" },
      { src: "media/r1982.jpg", alt: "1982 Rock Against Reagan flier for the Lincoln Memorial, drawn by Tomas Squip", label: "1982 flier" }
    ],
    quote: { text: "near the Reflecting Pool, 1 PM … UNITE!!", cite: "Rock Against Reagan flier, 1983" },
    media: [
      { type: "youtube", id: "qSHjUT4Dy1M", label: "Dead Kennedys, full set (audio)" },
      { type: "link", url: "https://youtu.be/BD8DrFMKCF0", label: "Fear, full set (audio)" },
      { type: "link", url: "https://youtu.be/MeCPsDrW1Lg", label: "D.R.I., full set (audio)" }
    ],
    official: { site: "mall", text: "On April 6, 1983, Interior Secretary James Watt banned rock bands from the official July 4th concert on the Mall, saying rock drew “the wrong element.” Wayne Newton and the U.S. Army Blues Band played instead, the day after Rock Against Reagan." },
    sources: [
      { label: "1983 flier, DC Public Library (Mattson collection)", url: "https://digdc.dclibrary.org/do/48b8a3c7-0ea2-47b3-8ebe-0bb4520b52dd" },
      { label: "1982 flier, University of Maryland", url: "https://hdl.handle.net/1903.1/41443" },
      { label: "Smithsonian: Watt’s rock ban", url: "https://www.smithsonianmag.com/smart-news/secretary-interior-once-banned-rock-bands-national-mall-180962735/" }
    ]
  },
  {
    id: "emb85", n: 2, phase: "rev", date: "June 21, 1985", year: 1985, sort: "1985-06-21",
    title: "Punk Percussion Protest against apartheid",
    site: "Embassy of South Africa, Massachusetts Ave NW",
    symbolic: true, lat: 38.9184, lng: -77.0600,
    images: [
      { src: "media/emb85b.jpg", alt: "Revolution Summer flier calling all punks who worry about apartheid to a percussion protest at the embassy, June 21", label: "Flier" }
    ],
    quote: { text: "All punks who worry about apartheid…", cite: "Revolution Summer flier, June 1985" },
    media: [
      { type: "link", url: "https://youtu.be/jUcPp-CyVnM", label: "Beefeater, the band behind the embassy protests, live at d.c. space in 1985 (video; not the protest itself)" }
    ],
    official: null,
    sources: [
      { label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/41322" },
      { label: "Tomas Squip interview, Yet Another Unslanted Opinion #2", url: "https://digdc.dclibrary.org/do/0e386348-1b61-48f6-8292-f1be55f3d3cf" },
      { label: "The New Republic, 2012", url: "https://newrepublic.com/article/106288/benjamin-r-freed-pussy-riot-and-protest-legacy" },
      { label: "Free South Africa Movement", url: "https://en.wikipedia.org/wiki/Free_South_Africa_Movement" }
    ]
  },
  {
    id: "emb85b", n: 4, phase: "rev", date: "Sept. 6, 1985", year: 1985, sort: "1985-09-06",
    title: "Punk Percussion Protest",
    site: "Embassy of South Africa (Massachusetts Ave & Whitehaven St)",
    symbolic: true, lat: 38.9180, lng: -77.0594,
    images: [
      { src: "media/emb85c_b.jpg", alt: "Back: Washington Post clippings on Reagan’s South Africa policy with handwritten question", label: "Back" },
      { src: "media/emb85c_f.jpg", alt: "Front: Punk Percussion Protest, Fri Sep 6, come to South African Embassy 3:30", label: "Front" }
    ],
    quote: { text: "DOES RONALD REAGAN SPEAK FOR YOU? IF NOT, THEN LET THE WORLD KNOW!", cite: "flier, Sept. 1985" },
    media: [],
    official: { site: "white", text: "September 9, 1985: Reagan signed Executive Order 12532, which imposed limited sanctions on South Africa while still opposing broad ones. Congress overrode his veto of stronger sanctions in 1986." },
    sources: [
      { label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/41277" },
      { label: "Executive Order 12532", url: "https://www.presidency.ucsb.edu/documents/executive-order-12532-prohibiting-trade-and-certain-other-transactions-involving-south" }
    ]
  },
  {
    id: "chile86", n: 5, phase: "pf", date: "Sept. 13, 1986", year: 1986, sort: "1986-09-13",
    title: "Concert for a free Chile",
    who: "Scream, Lifeline, Braver Noise, Special Affect, Disdain, the Undecided",
    site: "Dupont Circle",
    symbolic: true, lat: 38.9099, lng: -77.0430,
    images: [
      { src: "media/chile86.jpg", alt: "Flier: Positive Force D.C. presents a concert for a free Chile, Dupont Circle", label: "Flier" }
    ],
    quote: { text: "Positive Force Concert For A Free Chile", cite: "University of Maryland catalog" },
    media: [],
    official: null,
    sources: [
      { label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/41245" }
    ]
  },
  {
    id: "els90", n: 7, phase: "gulf", date: "March 24, 1990", year: 1990, sort: "1990-03-24",
    title: "Percussion protest against aid to El Salvador",
    site: "Peace Monument, foot of Capitol Hill",
    symbolic: true, lat: 38.8897, lng: -77.0128,
    images: [
      { src: "media/els90_f.jpg", alt: "Front: Percussion Protest, March 24 1990, end all U.S. aid to El Salvador, gunships and Archbishop Romero", label: "Front" },
      { src: "media/els90_b.jpg", alt: "Back: coalition statement for the Romero commemoration and march to end the U.S. war in Central America", label: "Back" }
    ],
    quote: { text: "End all U.S. aid to El Salvador", cite: "flier, 1990" },
    media: [
      { type: "link", url: "https://mediaburn.org/videos/the-90s-raw-white-house-el-salvador-protest-larry-birns-tony-stamp/", label: "Media Burn: 1990 White House El Salvador protest (not confirmed as this march)" }
    ],
    official: { site: "capitol", text: "In May 1990 the House voted 250–163 to withhold half of El Salvador’s military aid after the November 1989 murders of six Jesuit priests. The cut was later reversed." },
    sources: [
      { label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/40832" },
      { label: "Christian Science Monitor, Oct. 1990", url: "https://www.csmonitor.com/1990/1022/ocong.html" }
    ]
  },
  {
    id: "wh91", n: 8, phase: "gulf", date: "Jan. 12, 1991", year: 1991, sort: "1991-01-12",
    title: "Against the Gulf War and homelessness",
    who: "Fugazi",
    site: "In front of the White House",
    symbolic: true, lat: 38.8988, lng: -77.0363,
    images: [
      { src: "media/wh91_f.jpg", alt: "Front: punk percussion protest with Fugazi, Jan 12, 1PM White House, homelessness and militarism", label: "Front" },
      { src: "media/wh91_b.jpg", alt: "Back: Are you ready for war? fact sheet on the cost of the Gulf buildup", label: "Back" }
    ],
    quote: { text: "ARE YOU READY FOR WAR?", cite: "flier, 1991" },
    media: [
      { type: "youtube", id: "I0gs_FaNOD4", label: "Fugazi, full set (video)" },
      { type: "link", url: "https://www.nps.gov/articles/000/fugazi-banter-war.htm", label: "National Park Service: audio and transcript of the war speeches" }
    ],
    official: { site: "capitol", text: "January 12, 1991: Congress authorized force against Iraq, the House 250–183 and the Senate 52–47. President Bush signed it two days later. Bombing began on January 17." },
    sources: [
      { label: "Flier, University of Maryland", url: "https://hdl.handle.net/1903.1/40752" },
      { label: "Fugazi Live Series show page", url: "https://dischord.com/fugazi_live_series/washington-dc-usa-11291" },
      { label: "House History: the 1991 vote", url: "https://history.house.gov/Historical-Highlights/1951-2000/House-passage-of-the-1991-resolution-authorizing-the-use-of-force-against-Iraq/" }
    ]
  }
];
