// Fictional rides and dashboard figures for the Sledpack student prototype.
const REGIONS = [
  "Cape Breton Highlands",
  "Antigonish Highlands",
  "Cobequid Hills",
  "Pictou County",
  "North Shore"
];

const STARTER_RIDES = [
  {
    id: "ride-cabot-dawn", title: "Cabot Trail Dawn Loop", date: "2027-01-09",
    region: "Cape Breton Highlands", meetingPoint: "Frostline Community Lot",
    distance: 62, skill: "Intermediate", spots: 3, leader: "RidgeRunner", rating: "4.9",
    stops: ["Pine & Peak Lodge", "Northwind Fuel Stop"],
    notes: "Bring a thermos and a full tank. We’ll take a relaxed pace through the morning light.",
    joined: ["MapleSpark", "TundraFox"]
  },
  {
    id: "ride-antigonish-creek", title: "Creekside First Tracks", date: "2027-01-16",
    region: "Antigonish Highlands", meetingPoint: "Juniper Trailhead Lot",
    distance: 38, skill: "Beginner", spots: 4, leader: "MossyMitts", rating: "4.8",
    stops: ["Birch Hollow Lodge"],
    notes: "Easy pace with a warm-up stop halfway. Newer riders welcome.",
    joined: ["Snowberry"]
  },
  {
    id: "ride-cobequid-lookoff", title: "Cobequid Lookoff Run", date: "2027-01-23",
    region: "Cobequid Hills", meetingPoint: "Copper Kettle Market Lot",
    distance: 76, skill: "Advanced", spots: 2, leader: "Switchback", rating: "5.0",
    stops: ["Granite Cup Café", "Cedar Run Gas"],
    notes: "A longer, quicker loop for experienced riders. Pack a trail lunch.",
    joined: ["BlueComet", "PuddleJump", "Driftwood"]
  },
  {
    id: "ride-pictou-river", title: "Riverbend Easy Saturday", date: "2027-01-30",
    region: "Pictou County", meetingPoint: "Millbrook Rec Centre Lot",
    distance: 31, skill: "Beginner", spots: 5, leader: "Bramble", rating: "4.7",
    stops: ["Willowbank Canteen"],
    notes: "Short scenic ride, frequent breaks and plenty of time for questions.",
    joined: ["Mittens", "FrostyFern"]
  },
  {
    id: "ride-northshore-salt", title: "North Shore Saltwind Route", date: "2027-02-06",
    region: "North Shore", meetingPoint: "Harbourview Hardware Lot",
    distance: 54, skill: "Intermediate", spots: 4, leader: "CinderTracks", rating: "4.9",
    stops: ["Birch Hollow Lodge", "Lantern Hill Fuel"],
    notes: "Coastal views if conditions are clear. We’ll confirm trail conditions the night before.",
    joined: ["AcornAce"]
  },
  {
    id: "ride-cape-cairn", title: "Highland Cairn Challenge", date: "2027-02-13",
    region: "Cape Breton Highlands", meetingPoint: "Frostline Community Lot",
    distance: 91, skill: "Advanced", spots: 3, leader: "GraniteGale", rating: "4.9",
    stops: ["Northwind Fuel Stop", "Pine & Peak Lodge"],
    notes: "Big day out for confident riders. Carry a spare belt and trail tools.",
    joined: ["RavenRidge", "CampfireKite"]
  },
  {
    id: "ride-antigonish-pines", title: "Pine Needle Picnic Ride", date: "2027-02-20",
    region: "Antigonish Highlands", meetingPoint: "Juniper Trailhead Lot",
    distance: 46, skill: "Intermediate", spots: 5, leader: "KettleCorn", rating: "4.8",
    stops: ["Birch Hollow Lodge"],
    notes: "A steady loop with a picnic break. Bring your own lunch and something warm to drink.",
    joined: ["CloverLoop"]
  },
  {
    id: "ride-cobequid-snowshoe", title: "Snowshoe Ridge Ramble", date: "2027-02-21",
    region: "Cobequid Hills", meetingPoint: "Copper Kettle Market Lot",
    distance: 29, skill: "Beginner", spots: 3, leader: "ToastMittens", rating: "4.6",
    stops: ["Granite Cup Café"],
    notes: "Short beginner-friendly outing. We’ll stop often to take in the views.",
    joined: ["PineCone"]
  },
  {
    id: "ride-pictou-mill", title: "Old Mill to Lookoff Loop", date: "2027-02-27",
    region: "Pictou County", meetingPoint: "Millbrook Rec Centre Lot",
    distance: 68, skill: "Advanced", spots: 4, leader: "CopperSkies", rating: "5.0",
    stops: ["Willowbank Canteen", "Cedar Run Gas"],
    notes: "A full loop with a snack stop. Please arrive fuelled and ready to roll.",
    joined: ["HollowPine", "MapleSpark"]
  },
  {
    id: "ride-northshore-feb", title: "Lantern Hill Winter Loop", date: "2027-02-28",
    region: "North Shore", meetingPoint: "Harbourview Hardware Lot",
    distance: 42, skill: "Beginner", spots: 6, leader: "PebbleDash", rating: "4.8",
    stops: ["Lantern Hill Fuel", "Birch Hollow Lodge"],
    notes: "Friendly pace and a warm stop at the lodge. First group ride? You’re welcome here.",
    joined: ["FernWhistle"]
  }
];

const BUSINESS_SAMPLE = {
  weeks: [
    { label: "D1", month: "December", value: 8 }, { label: "D2", month: "December", value: 12 },
    { label: "D3", month: "December", value: 17 }, { label: "D4", month: "December", value: 22 },
    { label: "J1", month: "January", value: 29 }, { label: "J2", month: "January", value: 36 },
    { label: "J3", month: "January", value: 31 }, { label: "J4", month: "January", value: 43 },
    { label: "F1", month: "February", value: 48 }, { label: "F2", month: "February", value: 54 },
    { label: "F3", month: "February", value: 47 }, { label: "F4", month: "February", value: 39 },
    { label: "M1", month: "March", value: 35 }, { label: "M2", month: "March", value: 27 },
    { label: "M3", month: "March", value: 19 }, { label: "M4", month: "March", value: 13 }
  ],
  busyDays: [
    { name: "Saturday", share: "38%" },
    { name: "Sunday", share: "27%" },
    { name: "Friday", share: "16%" }
  ],
  routes: [
    { name: "Lantern Hill Winter Loop", region: "North Shore" },
    { name: "North Shore Saltwind Route", region: "North Shore" },
    { name: "Birch Hollow & Pine Needle Loop", region: "North Shore" }
  ]
};
