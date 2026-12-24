// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Swedish), en (meaning), gloss: [English, Swedish] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'jakob',
    title: "Broder Jakob",
    titleEn: "Brother Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Broder Jakob barnvisa"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: 'Song', lines: [
        { th: "Broder Jakob, Broder Jakob", en: "Brother Jacob, Brother Jacob", gloss: [["Brother", "Broder"], ["Jacob", "Jakob"]] },
        { th: "sover du? sover du?", en: "are you sleeping? are you sleeping?", gloss: [["you", "du"], ["sleeping", "sover"]] },
        { th: "hör du inte klockan? hör du inte klockan?", en: "don’t you hear the bell? don’t you hear the bell?", gloss: [["don’t", "inte"], ["you", "du"], ["hear", "hör"], ["the bell", "klockan"]] },
        { th: "ding, ding, dong", en: "ding, ding, dong", gloss: [["ding", "ding"], ["dong", "dong"]] },
      ] },
    ],
    words: [
      { id: 'song-sleeping', en: "are you sleeping?", th: "Sover du?" },
      { id: 'song-bell', en: "the bell; the clock", th: "Klockan." },
    ],
  },
  {
    id: 'grodorna',
    title: "Små grodorna",
    titleEn: "The Little Frogs",
    artist: "Traditional · the Midsummer dance",
    source: yt("Små grodorna midsommar"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "At Midsummer the whole country, grandparents included, hops around a pole of leaves like frogs, singing this. Small frogs are funny to look at: no ears, and no tails.",
    sections: [
      { name: 'Song', lines: [
        { th: "små grodorna, små grodorna", en: "the little frogs, the little frogs", gloss: [["little", "små"], ["frogs", "grodorna"]] },
        { th: "är lustiga att se", en: "are funny to see", gloss: [["are", "är"], ["funny", "lustiga"], ["to", "att"], ["see", "se"]] },
        { th: "ej öron, ej öron", en: "no ears, no ears", gloss: [["no", "ej"], ["ears", "öron"]] },
        { th: "ej svansar hava de", en: "no tails have they", gloss: [["no", "ej"], ["tails", "svansar"], ["have", "hava"], ["they", "de"]] },
      ] },
    ],
    words: [
      { id: 'song-frogs', en: "the frogs", th: "Grodorna." },
      { id: 'song-ears', en: "ears", th: "Öron." },
      { id: 'song-tails', en: "tails", th: "Svansar." },
    ],
  },
  {
    id: 'jul',
    title: "Nu är det jul igen",
    titleEn: "Now It’s Christmas Again",
    artist: "Traditional · a ring dance",
    source: yt("Nu är det jul igen"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Sung hand in hand around the tree, through every room of the house. Christmas lasts until Easter, it claims, and then admits that it isn’t true.",
    sections: [
      { name: 'Song', lines: [
        { th: "nu är det jul igen, och nu är det jul igen", en: "now it is Christmas again, and now it is Christmas again", gloss: [["now", "nu"], ["it", "det"], ["is", "är"], ["Christmas", "jul"], ["again", "igen"], ["and", "och"]] },
        { th: "och julen varar än till påska", en: "and Christmas lasts until Easter", gloss: [["and", "och"], ["Christmas", "julen"], ["lasts", "varar"], ["until", "till"], ["Easter", "påska"]] },
        { th: "men det var inte sant, och det var inte sant", en: "but that was not true, and that was not true", gloss: [["but", "men"], ["that", "det"], ["was", "var"], ["not", "inte"], ["true", "sant"], ["and", "och"]] },
        { th: "för däremellan kommer fasta", en: "for in between comes Lent", gloss: [["for", "för"], ["in between", "däremellan"], ["comes", "kommer"], ["Lent", "fasta"]] },
      ] },
    ],
    words: [
      { id: 'song-xmas', en: "now it’s Christmas again", th: "Nu är det jul igen." },
      { id: 'song-true', en: "that isn’t true", th: "Det är inte sant." },
    ],
  },
  {
    id: 'gamla',
    title: "Du gamla, du fria",
    titleEn: "Thou Ancient, Thou Free",
    artist: "Richard Dybeck, 1844 · folk tune",
    source: yt("Du gamla du fria nationalsången"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. It never says the word Sweden: it greets an old, free, quiet North of high mountains.",
    sections: [
      { name: 'Song', lines: [
        { th: "du gamla, du fria, du fjällhöga nord", en: "you old, you free, you mountain-high North", gloss: [["you", "du"], ["old", "gamla"], ["free", "fria"], ["mountain-high", "fjällhöga"], ["North", "nord"]] },
        { th: "du tysta, du glädjerika sköna", en: "you quiet, you joyful, lovely one", gloss: [["you", "du"], ["quiet", "tysta"], ["joyful", "glädjerika"], ["lovely", "sköna"]] },
        { th: "jag hälsar dig, vänaste land uppå jord", en: "I greet you, fairest land upon earth", gloss: [["I", "jag"], ["greet", "hälsar"], ["you", "dig"], ["fairest", "vänaste"], ["land", "land"], ["upon", "uppå"], ["earth", "jord"]] },
        { th: "din sol, din himmel, dina ängder gröna", en: "your sun, your sky, your meadows green", gloss: [["your", "din"], ["sun", "sol"], ["sky", "himmel"], ["meadows", "ängder"], ["green", "gröna"]] },
      ] },
    ],
    words: [
      { id: 'song-greet', en: "I greet you", th: "Jag hälsar dig." },
      { id: 'song-land', en: "a country, a land", th: "Ett land." },
      { id: 'song-earth', en: "the earth", th: "Jorden." },
    ],
  },
  {
    id: 'psalm',
    title: "Herren är min herde",
    titleEn: "The Lord Is My Shepherd",
    artist: "Psalm 23 · the Swedish Bible of 1917",
    source: yt("Herren är min herde psaltaren 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23:1, in the solemn old words of the Swedish Bible.",
    sections: [
      { name: 'Song', lines: [
        { th: "Herren är min herde", en: "the Lord is my shepherd", gloss: [["the Lord", "Herren"], ["is", "är"], ["my", "min"], ["shepherd", "herde"]] },
        { th: "mig skall intet fattas", en: "I shall lack nothing", gloss: [["I", "mig"], ["shall", "skall"], ["lack", "fattas"], ["nothing", "intet"]] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: "the Lord", th: "Herren." },
      { id: 'song-shepherd', en: "a shepherd", th: "En herde." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
