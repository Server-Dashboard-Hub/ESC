// ============================================================
// Konstanten & Konfiguration (Firebase, Länder, Shows) – ändert sich praktisch nie
// ============================================================

// ---------- FIREBASE CONFIG ----------
export const firebaseConfig = {
  apiKey: "AIzaSyBH4kCFQRjnBbd4cJDDuGSxJbRQAnUQWHw",
  authDomain: "esc-connect-7bdfe.firebaseapp.com",
  databaseURL: "https://esc-connect-7bdfe-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "esc-connect-7bdfe",
  storageBucket: "esc-connect-7bdfe.firebasestorage.app",
  messagingSenderId: "432112365589",
  appId: "1:432112365589:web:9af0cdb510f2380935de1c"
};

// Map: E-Mail -> { id: Jury-ID, isAdmin: true/false }
export const ALLOWED_USERS = {
  "johnlp1350@gmail.com": { id: "j3", isAdmin: true },   // Poki = normaler j3, aber mit Admin-Rechten
  "stahmeln05@gmail.com":  { id: "j2", isAdmin: false },
  "lucioosy@gmail.com":    { id: "j4", isAdmin: false },
  "br0k3n.f41ry@gmail.com":{ id: "j1", isAdmin: false }
};

// ---------- COUNTRIES ----------
export const COUNTRIES = [
  ["af","Afghanistan"],["al","Albania"],["am","Armenia"],["au","Australia"],["at","Austria"],["az","Azerbaijan"],
  ["bh","Bahrain"],["bd","Bangladesh"],["by","Belarus"],["be","Belgium"],["bt","Bhutan"],["ba","Bosnia and Herzegovina"],
  ["bn","Brunei"],["bg","Bulgaria"],["kh","Cambodia"],["ca","Canada"],["cn","China"],["hr","Croatia"],["cy","Cyprus"],["cz","Czechia"],
  ["dk","Denmark"],["ee","Estonia"],["fi","Finland"],["fr","France"],["ge","Georgia"],["de","Germany"],["gr","Greece"],
  ["hk","Hong Kong"],["hu","Hungary"],["is","Iceland"],["in","India"],["id","Indonesia"],["ir","Iran"],["iq","Iraq"],
  ["ie","Ireland"],["il","Israel"],["it","Italy"],["jp","Japan"],["jo","Jordan"],["kz","Kazakhstan"],["kw","Kuwait"],
  ["kg","Kyrgyzstan"],["la","Laos"],["lb","Lebanon"],["lv","Latvia"],["lt","Lithuania"],["lu","Luxembourg"],["mo","Macau"],
  ["my","Malaysia"],["mv","Maldives"],["mt","Malta"],["md","Moldova"],["mc","Monaco"],["mn","Mongolia"],["me","Montenegro"],
  ["ma","Morocco"],["mm","Myanmar"],["np","Nepal"],["nl","Netherlands"],["nz","New Zealand"],["kp","North Korea"],
  ["mk","North Macedonia"],["no","Norway"],["om","Oman"],["pk","Pakistan"],["ps","Palestine"],["ph","Philippines"],
  ["pl","Poland"],["pt","Portugal"],["qa","Qatar"],["ro","Romania"],["ru","Russia"],["sa","Saudi Arabia"],["sm","San Marino"],
  ["rs","Serbia"],["sg","Singapore"],["sk","Slovakia"],["si","Slovenia"],["kr","South Korea"],["es","Spain"],["lk","Sri Lanka"],["se","Sweden"],
  ["ch","Switzerland"],["sy","Syria"],["tw","Taiwan"],["tj","Tajikistan"],["th","Thailand"],["tr","Türkiye"],
  ["tm","Turkmenistan"],["ua","Ukraine"],["ae","United Arab Emirates"],["gb","United Kingdom"],["uz","Uzbekistan"],
  ["vn","Vietnam"],["ye","Yemen"]
];

export const CN = {};

for (let i = 0; i < COUNTRIES.length; i++) CN[COUNTRIES[i][0]] = COUNTRIES[i][1];

export const ISO3 = {
  af:"AFG", al:"ALB", am:"ARM", au:"AUS", at:"AUT", az:"AZE", bh:"BHR", bd:"BGD", by:"BLR", be:"BEL", bt:"BTN", ba:"BIH",
  bn:"BRN", bg:"BGR", kh:"KHM", ca:"CAN", cn:"CHN", hr:"CRO", cy:"CYP", cz:"CZE", dk:"DNK", ee:"EST", fi:"FIN", fr:"FRA",
  ge:"GEO", de:"GER", gr:"GRE", hk:"HKG", hu:"HUN", is:"ISL", in:"IND", id:"IDN", ir:"IRN", iq:"IRQ", ie:"IRL", il:"ISR",
  it:"ITA", jp:"JPN", jo:"JOR", kz:"KAZ", kw:"KWT", kg:"KGZ", la:"LAO", lb:"LBN", lv:"LVA", lt:"LTU", lu:"LUX", mo:"MAC",
  my:"MYS", mv:"MDV", mt:"MLT", md:"MDA", mc:"MCO", mn:"MNG", me:"MNE", ma:"MAR", mm:"MMR", np:"NPL", nl:"NED", nz:"NZL",
  kp:"PRK", mk:"MKD", no:"NOR", om:"OMN", pk:"PAK", ps:"PSE", ph:"PHL", pl:"POL", pt:"POR", qa:"QAT", ro:"ROU", ru:"RUS",
  sa:"SAU", sm:"SMR", rs:"SRB", sg:"SGP", sk:"SVK", si:"SVN", kr:"KOR", es:"ESP", lk:"LKA", se:"SWE", ch:"SUI", sy:"SYR",
  tw:"TWN", tj:"TJK", th:"THA", tr:"TUR", tm:"TKM", ua:"UKR", ae:"ARE", gb:"GBR", uz:"UZB", vn:"VNM", ye:"YEM"
};

export const SHOWS = { sf1: "Semi-final 1", sf2: "Semi-final 2", final: "Grand Final" };

export const DEF_N = { sf1: 15, sf2: 15, final: 26 };

export const KEY = "esc-scoreboard-v2", MEKEY = "esc-me";

export const getIso3 = (cc) => !cc ? "" : (ISO3[cc.toLowerCase()] || cc.toUpperCase());

// Farben für die Personen-Spalten in den Predictions (RGB, in Jury-Reihenfolge)
export const JCOL = ["255,45,149", "34,211,238", "74,222,128", "168,85,247"];
