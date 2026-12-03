// Captions for every event, in one place so they are easy to rewrite.
// DRAFTS: rewrite them in your own voice, in the same words the paper uses.
//
// Each event has two parts, shown with these headings on the panel:
//   happened  — What happened
//   place     — The place: where it was, and what that place was
//   evidence  — NOT SHOWN on the site (removed Nov. 27). Kept here only as notes on
//               what each flier or recording shows, in case you want to reuse it.
// slogan: the flier's (or zine's) own words, shown in red marker under the title;
//   from: where they come from, shown as "from …" (the flier, a zine review, …).
//   Events with no recorded wording have no slogan.
// note: one reader-facing line shown under "Sources" (how we know, any date fix).
//
// [[id]] becomes a link to that event's number (for example "see [[emb85]]" → "see #6").
// Words listed in GLOSSARY get a dotted underline the first time they appear in a panel.

const CAPTIONS = {
  rar82: {
    slogan: "Legalize Marijuana rally (PATHETIC)!",
    from: "a zine review",
    happened: "On July 3, 1982, the eve of the Fourth, the first Rock Against Reagan took place on the Mall. Local hardcore bands, among them Void, Necros and Double-O, played with Fear from Los Angeles. It was the first time D.C. punks took their protest against Reagan onto federal ground.",
    place: "The steps of the Lincoln Memorial. It was the first of four July shows here; see [[rar83]], [[rar84]] and [[rar85]].",
    evidence: "The flier, drawn by Tomas Squip, advertises the show. A zine reviewer complained it was meant to be Rock Against Racism but turned into a “Legalize Marijuana rally (PATHETIC)!”",
    note: "Known from the flier and a zine review of the show."
  },
  rar83: {
    slogan: "UNITE!!",
    from: "the flier",
    happened: "On July 3, 1983, punks held a free show at the Lincoln Memorial for the second summer in a row. The Dead Kennedys, MDC and D.R.I. played, and the Dead Kennedys’ set included “When Ya Get Drafted” and “Holiday in Cambodia.” The flier shows Reagan pointing a pistol, framed by a warship, a dollar bill and the flag. The show came a few months after Interior Secretary James Watt banned rock bands from the official July 4th concert.",
    place: "The steps of the Lincoln Memorial.",
    evidence: "The flier shows Reagan pointing a pistol, framed by a warship, a dollar bill and the flag. A 1982 flier is shown for comparison.",
    note: "Known from the flier. The Watt ban is reported by Smithsonian magazine."
  },
  rar84: {
    slogan: "a disorganized mess",
    from: "a zine review",
    happened: "Rock Against Reagan & Racism was a two-day camp on July 3–4, 1984, southeast of the Reflecting Pool. Reagan Youth, Cause for Alarm and other bands played. A march to Lafayette Park was planned for the Fourth.",
    place: "A camp southeast of the Reflecting Pool.",
    evidence: "Two zine reviews. One called July 3 a “disorganized mess” and noted police filming the crowd.",
    note: "Known only from two zine accounts; no flier has been found. The march to Lafayette Park was planned, not confirmed."
  },
  emb85: {
    slogan: "All punks who worry about apartheid…",
    from: "the flier",
    happened: "On June 21, 1985, the first day of summer, punks brought drums, cans and sticks to the South African Embassy. It was the first Punk Percussion Protest and the kickoff of Revolution Summer. The flier called on “all punks who worry about apartheid.” The target was apartheid and Reagan’s policy of constructive engagement with it.",
    place: "The embassy gate on Massachusetts Avenue.",
    evidence: "The flier calls “all punks who worry about apartheid” to the embassy. The target was apartheid and Reagan’s policy of constructive engagement with it.",
    note: "Known from the flier and a 1985 zine interview with Tomas Squip."
  },
  rar85: {
    slogan: "rock against racism and Reagan",
    from: "Beefeater, on stage (per the Park Service)",
    happened: "On July 3, 1985, a free Rock Against Racism show ran from noon to midnight by the Reflecting Pool, with punk, funk, rap, reggae, salsa and blues acts. From the stage, Beefeater said they were there to “rock against racism and Reagan.” It was the last of the July 3 shows on the Mall.",
    place: "The Reflecting Pool near the Lincoln Memorial.",
    evidence: "The flier, a 1985 zine report and the National Park Service history.",
    note: "Known from a library catalog record, the National Park Service and a zine."
  },
  emb85b: {
    slogan: "Does Ronald Reagan speak for you? If not, then let the world know!",
    from: "the flier",
    happened: "On Friday afternoon, Sept. 6, 1985, punks came back to the South African Embassy for another Punk Percussion Protest. The back of the flier pastes up Washington Post headlines on Reagan’s South Africa policy, with the handwritten question “Does Ronald Reagan speak for you? If not, then let the world know!” Three days later Reagan announced limited sanctions, largely due to pressure from Congress.",
    place: "The embassy gate on Massachusetts Avenue.",
    evidence: "The flier’s front announces the protest. The back pastes up Washington Post headlines on Reagan’s South Africa policy, with the handwritten question “Does Ronald Reagan speak for you? If not, then let the world know!” Three days later Reagan announced limited sanctions, largely to head off tougher ones from Congress.",
    note: "Known from the two-sided flier. The sanctions are Executive Order 12532."
  },
  chile86: {
    happened: "Positive Force held a free concert against Augusto Pinochet’s military dictatorship in Chile. Scream, Lifeline and four other bands played. It was the first event on this map about Latin America. A protest about El Salvador followed in 1990.",
    place: "Dupont Circle.",
    evidence: "The flier: “Positive Force Concert For A Free Chile.” It is the first event on this map about Latin America; see [[els90]].",
    note: "Known from the flier."
  },
  truth87: {
    slogan: "America, where is your outrage?",
    from: "the flier",
    happened: "On Aug. 15, 1987, Positive Force held a free rally and concert against the Iran–Contra scandal. Soulside, Scram and other bands played. The flier calls for “the impeachment and full prosecution of high government officials – including Oliver North and Ronald Reagan.”",
    place: "Lafayette Park, across from the White House.",
    evidence: "The flier shows Oliver North under the headline “America, where is your outrage?” and calls for “the impeachment and full prosecution of high government officials – including Oliver North and Ronald Reagan.”",
    note: "Known from the flier. It gives no year; the 1987 hearings, a clipping about the Constitution’s 200th anniversary, and Aug. 15 falling on a Saturday all point to 1987."
  },
  emb88: {
    slogan: "Bring some noisemaker & some anger",
    from: "the flier",
    happened: "On Friday afternoon, Aug. 26, 1988, punks held a percussion protest at the South African Embassy, called “Jam Up South Africa.” The flier asks people to bring “some noisemaker & some anger.” The Free South Africa Movement had been protesting at the embassy since November 1984. In 1986 Congress had passed sanctions over Reagan’s veto.",
    place: "The embassy gate on Massachusetts Avenue.",
    evidence: "The flier.",
    note: "Known from the flier (University of Maryland catalog record). The 1986 sanctions law is the Comprehensive Anti-Apartheid Act."
  },
  alt88: {
    slogan: "There is an alternative",
    from: "the flier",
    happened: "The Alternatives Festival was a free Positive Force festival in Dupont Circle. Fugazi, the Hated, Fire Party and others played. The flier’s slogan was “There is an alternative.” It was held in the fall of the 1988 presidential election and offered grassroots activism as an alternative to electoral politics.",
    place: "Dupont Circle.",
    evidence: "Two fliers: the first for Sunday, Sept. 4, the second “rescheduled for Sunday September 11th.”",
    note: "Known from two fliers. The library records give different dates because the festival was rescheduled from Sept. 4 to Sept. 11. Its purpose is inferred from the flier’s slogan."
  },
  nra89: {
    slogan: "The Word On The Street Is Death",
    from: "the flier",
    happened: "On Nov. 3, 1989, Positive Force held a Punk Percussion Protest at the National Rifle Association. The slogan was “The Word On The Street Is Death.” The target was gun violence in D.C.’s own streets.",
    place: "The NRA headquarters on Scott Circle.",
    evidence: "The flier.",
    note: "Known from the flier."
  },
  mlk90: {
    happened: "On Jan. 15, 1990, Martin Luther King Jr. Day, Scream and Verbal Assault played a free show at the Church of the Pilgrims. It was followed by a march to the South African Embassy. The embassy had been a target of punk protest since 1985.",
    place: "From the Church of the Pilgrims on P Street to the embassy gate.",
    evidence: "The flier, and an audio recording of Verbal Assault’s set.",
    note: "Known from the flier (University of Maryland catalog record) and an audio recording of Verbal Assault’s set."
  },
  els90: {
    slogan: "End all U.S. aid to El Salvador",
    from: "the flier",
    happened: "Positive Force drummed against U.S. military aid to El Salvador, inside a national coalition march. Two months later the House voted to withhold half of El Salvador’s military aid.",
    place: "The Peace Monument at the foot of Capitol Hill.",
    evidence: "The flier’s front shows gunships and Romero. The back lists the coalition, including the Pledge of Resistance and SANE/FREEZE, and says civil disobedience at the White House would follow. Two months later the House voted to withhold half of El Salvador’s military aid.",
    note: "Known from the two-sided flier. The House vote is reported by the Christian Science Monitor (Oct. 1990). The Media Burn video shows a 1990 White House protest on El Salvador, not confirmed as this one."
  },
  wh91: {
    slogan: "Are you ready for war?",
    from: "the back of the flier",
    happened: "On Saturday, Jan. 12, 1991, about 3,000 people came to hear Fugazi play a free protest show in front of the White House. That same day, Congress voted to authorize war against Iraq. Between songs, a speaker from a homeless shelter said many of its residents were veterans. The flier ties “homelessness & militarism” together.",
    place: "In front of the White House.",
    evidence: "The flier ties “homelessness & militarism” together, and its back (“Are you ready for war?”) adds up the cost of the troop buildup. Video of the full show and Park Service audio of the speeches survive.",
    note: "Known from the two-sided flier, a video of the full show and National Park Service audio of the speeches. The Jan. 12 vote is from House History."
  },
  drums91: {
    slogan: "Let’s go down to Lafayette Park and drum…",
    from: "a 1991 zine",
    happened: "After the bombing of Iraq began on Jan. 17, 1991, protesters kept up a drumbeat day and night across from the White House. Positive Force drummers took part, and D.C. punk teenagers joined in. President Bush complained publicly about the drums, and Park Police arrests followed.",
    place: "Lafayette Park, across from the White House.",
    evidence: "A 1991 zine interview in which teenagers say “Let’s go down to Lafayette Park and drum… They’re down there 24-hours-a-day.” Wake Up!, a 1991 documentary, profiles Positive Force.",
    note: "Punk participation is shown by a 1991 zine. The Positive Force credit comes from a review of the documentary Positive Force: More Than a Witness. Bush’s complaint and the arrests are reported in court filings and a City Paper piece, which word them differently."
  },
  scotus92: {
    happened: "On July 25, 1992, about 2,000 people came to a free protest show outside the Supreme Court. Fugazi, Bikini Kill and Egg & Dudley played, and speakers came from civil rights and equality groups. Afterward a punk percussion protest marched up to the Court.",
    place: "The plaza between the Capitol and the Supreme Court.",
    evidence: "Video of the full show, and the Fugazi Live Series recording and photos, one of them credited to Positive Force.",
    note: "Known from the Fugazi Live Series show page (date, venue, attendance). The exact spot on the plaza is approximate."
  }
};

// Scene words, explained in one line. Shown as "Words you'll meet" on the Intro,
// and as a dotted underline (hover or tap) the first time a caption uses one.
// match: what to look for in the caption text (a regular expression).
const GLOSSARY = [
  { term: "Hardcore", match: /\bhardcore\b/i,
    def: "A fast, loud, stripped-down form of punk that took shape around 1980. D.C. was one of its centers." },
  { term: "Zine", match: /\bzines?\b/i,
    def: "A home-made, photocopied magazine. Most of the evidence on this map comes from zines and fliers." },
  { term: "Straight edge", match: /\bstraight edge\b/i,
    def: "Punks who refused drugs and alcohol, named after a 1981 Minor Threat song." },
  { term: "Rock Against Reagan", match: /\bRock Against Reagan\b/,
    def: "Free protest concerts held on the Mall around July 4th in 1982–85." },
  { term: "Revolution Summer", match: /\bRevolution Summer\b/,
    def: "Summer 1985, when D.C. punks rebuilt their scene and turned it toward protest." },
  { term: "Positive Force", match: /\bPositive Force\b(?!:)/,
    def: "Positive Force D.C., a punk activist group founded in June 1985. It ran benefit shows, free festivals and protests." },
  { term: "Punk Percussion Protest", match: /\bpunk percussion protests?\b/i,
    def: "A protest where punks beat drums, cans and sticks outside a building instead of carrying signs, so the noise carried inside." },
  { term: "Fugazi", match: /\bFugazi\b/,
    def: "The most famous D.C. punk band formed in 1987 by Ian MacKaye. It kept tickets cheap and played many free protest shows." },
  { term: "Free South Africa Movement", match: /\bFree South Africa Movement\b/,
    def: "Anti-apartheid campaign that protested at the South African Embassy almost daily from November 1984." },
  { term: "Constructive engagement", match: /\bconstructive engagement\b/i,
    def: "Reagan’s South Africa policy: quiet diplomacy with the apartheid government instead of sanctions." },
  { term: "Iran–Contra", match: /\bIran–Contra\b/,
    def: "The 1986–87 scandal over secret arms sales to Iran, with the money sent to the Contra rebels in Nicaragua." }
];
