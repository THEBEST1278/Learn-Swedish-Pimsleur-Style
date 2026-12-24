// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Swedish, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "sjukhuset": { en: "the hospital", parts: [["sjuk", null, "sick"], ["hus", null, "a house"], ["et", null, "the"]] },
  "flygplatsen": { en: "the airport", parts: [["flyg", null, "flying; a plane"], ["plats", null, "a place"], ["en", null, "the"]] },
  "tågstationen": { en: "the train station", parts: [["tåg", null, "a train"], ["station", null, "a station"], ["en", null, "the"]] },
  "fotboll": { en: "football", parts: [["fot", null, "a foot"], ["boll", null, "a ball"]] },
  "ryggsäck": { en: "a backpack", parts: [["rygg", null, "a back"], ["säck", null, "a sack"]], note: "English rucksack is the same word, by way of German." },
  "grönsaker": { en: "vegetables", parts: [["grön", null, "green"], ["saker", null, "things"]] },
  "handduk": { en: "a towel", parts: [["hand", null, "a hand"], ["duk", null, "a cloth"]] },
  "kanelbulle": { en: "a cinnamon bun", parts: [["kanel", null, "cinnamon"], ["bulle", null, "a bun"]] },
  "köttbullar": { en: "meatballs", parts: [["kött", null, "meat"], ["bullar", null, "buns, balls"]] },
  "knäckebröd": { en: "crispbread", parts: [["knäcka", null, "to crack"], ["bröd", null, "bread"]], note: "Bread that cracks." },
  "blåbär": { en: "blueberries", parts: [["blå", null, "blue"], ["bär", null, "a berry, berries"]] },
  "fritiden": { en: "the free time", parts: [["fri", null, "free"], ["tid", null, "time"], ["en", null, "the"]] },
  "eftermiddagen": { en: "the afternoon", parts: [["efter", null, "after"], ["middag", null, "midday; dinner"], ["en", null, "the"]] },
  "norrskenet": { en: "the northern lights", parts: [["norr", null, "north"], ["sken", null, "a shine, a glow"], ["et", null, "the"]] },
  "ögonblick": { en: "a moment", parts: [["ögon", null, "eyes"], ["blick", null, "a look"]], note: "The blink of an eye." },
  "gudstjänsten": { en: "the church service", parts: [["Guds", null, "God’s"], ["tjänst", null, "a service"], ["en", null, "the"]] },
  "allemansrätten": { en: "the right to roam", parts: [["alle", null, "every (old)"], ["mans", null, "man’s"], ["rätt", null, "a right"], ["en", null, "the"]], note: "It is an old custom, and since 1994 it is in the constitution." },
  "mormor": { en: "mother’s mother", parts: [["mor", null, "mother"], ["mor", null, "mother"]], note: "Mother-mother. Morfar is mother’s father, farfar father’s father." },
  "farmor": { en: "father’s mother", parts: [["far", null, "father"], ["mor", null, "mother"]] },
  "sambo": { en: "a live-in partner", parts: [["sam", null, "together"], ["bo", null, "to live"]], note: "Someone you live with but aren’t married to. A särbo is a partner who lives apart." },
  "födelsedagen": { en: "the birthday", parts: [["födelse", null, "birth"], ["dag", null, "a day"], ["en", null, "the"]] },
  "midsommar": { en: "Midsummer", parts: [["mid", null, "middle"], ["sommar", null, "summer"]] },
  "välkommen": { en: "welcome", parts: [["väl", null, "well"], ["kommen", null, "come"]] },
  "självklart": { en: "of course", parts: [["själv", null, "self"], ["klart", null, "clear"]], note: "Self-clear." },
  "plånbok": { en: "a wallet", parts: [["plån", null, "a writing tablet (old)"], ["bok", null, "a book"]] },
  "favoritmat": { en: "favourite food", parts: [["favorit", null, "a favourite"], ["mat", null, "food"]] },
  "lösenordet": { en: "the password", parts: [["lösen", null, "a release"], ["ord", null, "a word"], ["et", null, "the"]], note: "The word that opens." },
  "tunnelbanan": { en: "the metro", parts: [["tunnel", null, "a tunnel"], ["bana", null, "a track"], ["n", null, "the"]] },
  "torsdag": { en: "Thursday", parts: [["Tors", null, "Thor’s"], ["dag", null, "a day"]], note: "Thor’s day. Wednesday is Odin’s, Friday Frigg’s, and Tuesday Tyr’s, in both languages." },
  "onsdag": { en: "Wednesday", parts: [["Ons", null, "Odin’s"], ["dag", null, "a day"]], note: "English Wednesday is the same god, Woden." },
  "lördag": { en: "Saturday", parts: [["lör", null, "washing (old: laug)"], ["dag", null, "a day"]], note: "The Vikings’ bath day." },
  "varsågod": { en: "you’re welcome; here you are", parts: [["var", null, "be"], ["så", null, "so"], ["god", null, "good"]], note: "Be so good." },
  "lagom": { en: "just right", parts: [["lag", null, "laws, custom (old)"], ["om", null, "according to (old)"]], note: "As custom has it: the fair share. The story of a horn passed round a Viking team is a nice one, but not where it comes from." },
  "pratar": { en: "speak, speaks", parts: [["prata", null, "to talk"], ["r", null, "now"]] },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: "hus", en: "house", words: [["hus", null, "a house"], ["sjukhus", null, "a hospital"], ["rådhus", null, "a town hall"], ["växthus", null, "a greenhouse: a growing house"], ["husdjur", null, "a pet: a house animal"]] },
  { root: "v = wh, w", en: "English wh and w", words: [["vad", null, "what"], ["vem", null, "who"], ["vit", null, "white"], ["val", null, "a whale; a choice"], ["vete", null, "wheat"], ["vatten", null, "water"]] },
  { root: "k = ch", en: "English ch", words: [["kyrka", null, "a church"], ["kind", null, "a cheek"], ["kyckling", null, "a chicken"], ["kista", null, "a chest"], ["krita", null, "chalk"]] },
  { root: "sk = sh", en: "English sh", words: [["skepp", null, "a ship"], ["sko", null, "a shoe"], ["skjorta", null, "a shirt"], ["fisk", null, "a fish"], ["skina", null, "to shine"], ["skam", null, "shame"]] },
  { root: "t, d = th", en: "English th", words: [["tre", null, "three"], ["ting", null, "a thing"], ["tänka", null, "to think"], ["tack", null, "thanks"], ["tunn", null, "thin"], ["tak", null, "a roof (thatch)"]] },
  { root: "e = o", en: "English o", words: [["hem", null, "home"], ["sten", null, "a stone"], ["ben", null, "a bone, a leg"], ["ensam", null, "alone"], ["ek", null, "an oak"]] },
  { root: "ång = ong", en: "English ong", words: [["lång", null, "long"], ["sång", null, "a song"], ["stark", null, "strong"], ["tång", null, "tongs"]] },
  { root: "Vikings", en: "words the Vikings left in English", words: [["ägg", null, "an egg"], ["kniv", null, "a knife"], ["himmel", null, "a sky, heaven"], ["sky", null, "a cloud, a sky"], ["fönster", null, "a window"], ["gata", null, "a street (Harrogate, Kirkgate)"], ["by", null, "a village (Derby, Whitby)"]] },
  { root: "Swedish gifts", en: "words English took from Swedish", words: [["ombudsman", null, "an ombudsman"], ["smörgåsbord", null, "a table of open sandwiches"], ["tungsten", null, "a heavy stone: the metal"], ["moped", null, "a moped"]] },
  { root: "smör", en: "butter", words: [["smör", null, "butter"], ["smörgås", null, "an open sandwich: butter goose"], ["smörgåsbord", null, "a buffet: a sandwich table"], ["bord", null, "a table"]] },
  { root: "sjuk", en: "sick", words: [["sjuk", null, "sick"], ["sjukhus", null, "a hospital"], ["sjuksköterska", null, "a nurse"], ["sjösjuk", null, "seasick"]] },
  { root: "mat", en: "food", words: [["mat", null, "food"], ["favoritmat", null, "favourite food"], ["matbutik", null, "a food shop"], ["matsal", null, "a dining room"], ["laga mat", null, "to cook"]] },
  { root: "tid", en: "time", words: [["tid", null, "time"], ["fritid", null, "free time"], ["alltid", null, "always: all time"], ["tidigt", null, "early"], ["tidning", null, "a newspaper"]] },
  { root: "-lig", en: "English -ly", words: [["trevlig", null, "nice"], ["vänlig", null, "friendly"], ["daglig", null, "daily"], ["rolig", null, "fun"], ["vanlig", null, "usual"]] },
  { root: "o-", en: "English un-", words: [["olycklig", null, "unhappy"], ["ovanlig", null, "unusual"], ["omöjlig", null, "impossible"], ["ovän", null, "an enemy: an un-friend"]] },
  { root: "mor och far", en: "the family", words: [["mor", null, "mother"], ["far", null, "father"], ["mormor", null, "mother’s mother"], ["morfar", null, "mother’s father"], ["farmor", null, "father’s mother"], ["farfar", null, "father’s father"]] },
  { root: "days", en: "the gods of the week", words: [["tisdag", null, "Tyr’s day"], ["onsdag", null, "Odin’s day"], ["torsdag", null, "Thor’s day"], ["fredag", null, "Frigg’s day"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
