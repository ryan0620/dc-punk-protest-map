// Background: the context behind the pins, in three chapters
// (restructured Nov. 27: D.C. hardcore, Revolution Summer, Positive Force and its bands).
// Simplified Nov. 28: each chapter is three short paragraphs; shortened again to about 60%.
// Drafted from the sources listed with each chapter. Check them before submitting,
// and rewrite in your own voice where you reuse this in the paper.
// Still to verify: Amy Pickering as the name's source,
// the block-and-a-half distance, what each 1990-91 event targeted.
// (This reminder used to show on the page; it now lives only here.)

const BACKGROUND = [
  {
    id: "hardcore", years: "1979–1984",
    title: "D.C. hardcore",
    lead: "A teenage, do-it-yourself scene that grew up in the shadow of the federal city, and first took its noise onto the Mall.",
    paras: [
      "In the late 1970s Bad Brains, a Black band from the D.C. area, helped invent hardcore. By 1980 a younger crowd had made the sound its own. Ian MacKaye and Jeff Nelson started Dischord Records, and the scene ran itself through all-ages shows, fliers and zines. Many early D.C. punks were straight edge, refusing drugs and alcohol.",
      "Many D.C. punks opposed Reagan’s military buildup and Cold War foreign policy. In April 1983 Interior Secretary James Watt banned rock bands from the official July 4th concert on the Mall. Rock Against Reagan shows were already being held by the Lincoln Memorial on July 3, and the ban gave the protesters a target.",
      "By 1984 many in the scene felt it had turned violent and cut off from the world around it. Revolution Summer set out to change that."
    ],
    sources: [
      { label: "National Park Service: Punk in D.C.", url: "https://www.nps.gov/articles/000/punk-in-dc.htm" },
      { label: "Wikipedia: Washington, D.C. hardcore", url: "https://en.wikipedia.org/wiki/Washington,_D.C._hardcore" },
      { label: "Wikipedia: Dischord Records", url: "https://en.wikipedia.org/wiki/Dischord_Records" },
      { label: "If This Goes On #2 (1982), DC Public Library", url: "https://digdc.dclibrary.org/do/b28bdf78-c579-42d6-84f7-8cd477d072ee" },
      { label: "Smithsonian: Watt’s rock ban", url: "https://www.smithsonianmag.com/smart-news/secretary-interior-once-banned-rock-bands-national-mall-180962735/" }
    ]
  },
  {
    id: "revsummer", years: "1985",
    title: "Revolution Summer",
    lead: "The scene rebuilt itself and turned its noise outward, in response to politics.",
    paras: [
      "Revolution Summer was the scene’s answer to its own violence. The name is credited to Amy Pickering of Dischord Records, who used it in summer 1985. New bands such as Rites of Spring and Beefeater played more personal, less macho music. The scene then turned outward, from its own problems to politics.",
      "The first political target was apartheid. Reagan’s policy, “constructive engagement,” meant quiet diplomacy instead of sanctions, and since November 1984 the Free South Africa Movement had protested at the South African Embassy.",
      "Protesters had to stay a block and a half away, so punks used noise instead. On June 21, 1985, they drummed on cans and sticks outside the embassy in a “Punk Percussion Protest.” Positive Force was founded that same month."
    ],
    sources: [
      { label: "Wikipedia: Revolution Summer", url: "https://en.wikipedia.org/wiki/Revolution_Summer_(music)" },
      { label: "WETA: 1985 Revolution Summer sparked new activism", url: "https://blogs.weta.org/2024/07/31/1985-revolution-summer-sparked-new-activism-dcs-punk-rockers" },
      { label: "Yet Another Unslanted Opinion #2 (Tomas Squip interview), DC Public Library", url: "https://digdc.dclibrary.org/do/0e386348-1b61-48f6-8292-f1be55f3d3cf" },
      { label: "Wikipedia: Constructive engagement", url: "https://en.wikipedia.org/wiki/Constructive_engagement" },
      { label: "Wikipedia: Free South Africa Movement", url: "https://en.wikipedia.org/wiki/Free_South_Africa_Movement" }
    ]
  },
  {
    id: "pf", years: "1985–1992",
    title: "Positive Force and its bands",
    lead: "The group that turned punk shows into a protest movement, and the bands that played for it.",
    paras: [
      "Positive Force D.C. first met on June 15, 1985, at the Washington Peace Center. It was an activist group, not a band. It organized indoor benefits and free outdoor shows, which are the ones on this map. Co-founder Mark Andersen later co-wrote Dance of Days, the main history of D.C. punk, so one of the group’s founders is also its historian.",
      "The targets changed with policy: apartheid in South Africa, Chile’s dictatorship in 1986, Iran–Contra in 1987, aid to El Salvador in 1990, then the Gulf War in 1991.",
      "Fugazi, formed in 1987, is one of the most famous D.C. post-hardcore bands, if not the most famous. It played several of the big outdoor shows, including the White House on the day of the 1991 Gulf War vote."
    ],
    sources: [
      { label: "Wikipedia: Positive Force", url: "https://en.wikipedia.org/wiki/Positive_Force" },
      { label: "Wikipedia: Fugazi", url: "https://en.wikipedia.org/wiki/Fugazi" },
      { label: "WDC Period v1 #12 (1985), DC Public Library", url: "https://digdc.dclibrary.org/do/48b31791-ad25-4f8d-b05a-fa33c83e63b2" },
      { label: "Off Center No. 3, Positive Force’s zine, DC Public Library", url: "https://digdc.dclibrary.org/do/09d96884-277a-498d-863c-230f3d0d8bf5" },
      { label: "Fugazi Live Series (Dischord)", url: "https://dischord.com/fugazi_live_series" },
      { label: "University of Maryland Digital Collections: Positive Force fliers", url: "https://digital.lib.umd.edu/" },
      { label: "Wake Up! A Profile of Positive Force (1991 film)", url: "https://youtu.be/Yf1lx3oiv4g" }
    ]
  }
];

// Timeline bands under the track
const PHASE_BANDS = [
  { phase: "rar",  from: 1982,   to: 1984.6, label: "Rock Against Reagan" },
  { phase: "rev",  from: 1984.6, to: 1985.8, label: "Revolution Summer", short: "Rev. Summer" },
  { phase: "pf",   from: 1985.8, to: 1989.6, label: "Positive Force" },
  { phase: "gulf", from: 1989.6, to: 1993,   label: "Central America & the Gulf" }
];
