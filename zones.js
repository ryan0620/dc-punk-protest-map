// Zones: the kinds of place the protests happened in.
// These are simplified diagrams drawn by hand from the main streets, not official boundaries:
// one rectangle for the Mall, three for the seats of power (the White House, Lafayette Park, the Capitol), a straight band for Embassy Row,
// and the Dupont Circle neighborhood traced along its usual streets (Florida Ave, 16th St, M St, Rock Creek).
const ZONE_TYPES = {
  "mall": {
    "label": "The Mall & monuments",
    "short": "THE MALL",
    "fill": "#5E5E58",
    "line": "#111111",
    "op": 0.2
  },
  "power": {
    "label": "Seats of power",
    "short": "SEATS OF POWER",
    "fill": "#E10600",
    "line": "#B00500",
    "op": 0.15
  },
  "embassy": {
    "label": "Embassy Row",
    "short": "EMBASSY ROW",
    "fill": "#1F5FA8",
    "line": "#174A86",
    "op": 0.2
  },
  "neighborhood": {
    "label": "Dupont Circle neighborhood",
    "short": "NEIGHBORHOOD",
    "fill": "#D4A20F",
    "line": "#8A6A00",
    "op": 0.24
  }
};

const ZONES = [{"type": "mall", "name": "The National Mall, Lincoln Memorial to the foot of Capitol Hill", "rings": [[[38.8922, -77.0515], [38.8922, -77.0145], [38.887, -77.0145], [38.887, -77.0515]]]}, {"type": "power", "name": "The White House and the Ellipse", "rings": [[[38.8981, -77.0392], [38.8981, -77.0338], [38.8926, -77.0338], [38.8926, -77.0392]]]}, {"type": "power", "name": "Lafayette Park, across Pennsylvania Ave from the White House", "rings": [[[38.9008, -77.038], [38.9008, -77.0351], [38.8986, -77.0351], [38.8986, -77.038]]]}, {"type": "power", "name": "The U.S. Capitol grounds and the Supreme Court", "rings": [[[38.8926, -77.014], [38.8926, -77.0035], [38.887, -77.0035], [38.887, -77.014]]]}, {"type": "embassy", "name": "Embassy Row, along Massachusetts Ave NW from Sheridan Circle", "rings": [[[38.91108, -77.05061], [38.91998, -77.06311], [38.92102, -77.06189], [38.91212, -77.04939]]]}, {"type": "neighborhood", "name": "The Dupont Circle neighborhood (Florida Ave, 16th St, M St, Rock Creek), with Scott Circle", "rings": [[[38.9122, -77.051], [38.9131, -77.048], [38.914, -77.0469], [38.9146, -77.0458], [38.9157, -77.0436], [38.9168, -77.0412], [38.918, -77.0398], [38.9187, -77.0383], [38.9191, -77.0366], [38.9191, -77.035], [38.9185, -77.0347], [38.9068, -77.0347], [38.9055, -77.0347], [38.9055, -77.0512], [38.91, -77.0512], [38.9111, -77.0518]]]}];
