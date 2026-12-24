// Swedish's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Swedish builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Swedish, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'en', title: "The is an ending", note: "A comes in front, the goes on the end: en bil, a car; bilen, the car.",
      words: [W("en bil", "a car"), W("bilen", "the car"), W("en buss", "a bus"), W("bussen", "the bus"), W("en stuga", "a cottage"), W("stugan", "the cottage")] },
    { key: 'ett', title: "Words with ett", note: "About one word in four takes ett instead of en. Then the is et on the end.",
      words: [W("ett hus", "a house"), W("huset", "the house"), W("ett tåg", "a train"), W("tåget", "the train"), W("ett rum", "a room"), W("rummet", "the room")] },
    { key: 'many', title: "More than one", note: "Three endings do most of the work: or, ar and er. Many short words with ett don’t change at all.",
      words: [W("flickor", "girls"), W("bilar", "cars"), W("biljetter", "tickets"), W("två hus", "two houses"), W("två barn", "two children")] },
    { key: 'themany', title: "The many", note: "Add na, or en when nothing changed before.",
      words: [W("bilar", "cars"), W("bilarna", "the cars"), W("flickor", "girls"), W("flickorna", "the girls"), W("barn", "children"), W("barnen", "the children")] },
    { key: 'now', title: "Now is an r", note: "Add r and you have the now form, the same for I, you, she, we and they.",
      words: [W("prata", "to speak"), W("pratar", "speak, speaks"), W("bo", "to live"), W("bor", "live, lives"), W("komma", "to come"), W("kommer", "come, comes")] },
    { key: 'past', title: "Yesterday", note: "Verbs in ar go to ade. Others take te or de.",
      words: [W("jobbar", "work"), W("jobbade", "worked"), W("köper", "buy"), W("köpte", "bought"), W("ringer", "call"), W("ringde", "called")] },
    { key: 'strong', title: "Yesterday, the old way", note: "The most common verbs change inside, often just as in English.",
      words: [W("dricker", "drink"), W("drack", "drank"), W("ser", "see"), W("såg", "saw"), W("kommer", "come"), W("kom", "came")] },
    { key: 'adj', title: "Words that describe", note: "Nothing for en words, t for ett words, a for many.",
      words: [W("en stor bil", "a big car"), W("ett stort hus", "a big house"), W("stora hus", "big houses"), W("en fin dag", "a fine day"), W("fint väder", "fine weather"), W("fina dagar", "fine days")] },
    { key: 'my', title: "My", note: "My matches the thing: min, mitt, mina. Your is the same with a d: din, ditt, dina.",
      words: [W("min bil", "my car"), W("mitt hus", "my house"), W("mina barn", "my children"), W("din bil", "your car"), W("ditt hus", "your house"), W("dina barn", "your children")] },
    { key: 'ask', title: "Asking and saying no", note: "To ask, the verb goes first. To say no, put inte after it.",
      words: [W("du pratar", "you speak"), W("pratar du?", "do you speak?"), W("du pratar inte", "you don’t speak"), W("pratar du inte?", "don’t you speak?")] },
    { key: 'compound', title: "Words in a row", note: "Swedish writes short words together into long ones. The last piece is the thing itself.",
      words: [W("sjuk", "sick"), W("sjukhus", "a hospital: a sick house"), W("sjuksköterska", "a nurse: a sick carer"), W("flygplats", "an airport: a flying place"), W("tandborste", "a toothbrush")] },
    { key: 'jatte', title: "Giant words", note: "Put jätte, a giant, in front of a word to make it stronger.",
      words: [W("bra", "good"), W("jättebra", "really good"), W("kul", "fun"), W("jättekul", "really fun"), W("stor", "big"), W("jättestor", "really big")] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'len-1', kind: 'len', title: "long or short a", words: [W("tak", "a roof"), W("tack", "thank you")] },
    { key: 'len-2', kind: 'len', title: "long or short a", words: [W("glas", "a glass"), W("glass", "ice cream")] },
    { key: 'len-3', kind: 'len', title: "long or short a", words: [W("hat", "hate"), W("hatt", "a hat")] },
    { key: 'len-4', kind: 'len', title: "long or short ä", words: [W("väg", "a road"), W("vägg", "a wall")] },
    { key: 'len-5', kind: 'len', title: "long or short u", words: [W("ful", "ugly"), W("full", "full; drunk")] },
    { key: 'len-6', kind: 'len', title: "long or short i", words: [W("vit", "white"), W("vitt", "white (for ett words)")] },
    { key: 'round-1', kind: 'round', title: "i or y", words: [W("bi", "a bee"), W("by", "a village")] },
    { key: 'round-2', kind: 'round', title: "i or y", words: [W("vi", "we"), W("vy", "a view")] },
    { key: 'round-3', kind: 'round', title: "u or y", words: [W("lus", "a louse"), W("lys", "shine!")] },
    { key: 'round-4', kind: 'round', title: "o or u", words: [W("bok", "a book"), W("buk", "a belly")] },
    { key: 'round-5', kind: 'round', title: "o or u", words: [W("rot", "a root"), W("rut", "a square")] },
    { key: 'sj-1', kind: 'sj', title: "sj or tj", words: [W("skina", "to shine"), W("Kina", "China")] },
    { key: 'sj-2', kind: 'sj', title: "sj or tj", words: [W("skär", "pink; cuts"), W("kär", "in love")] },
    { key: 'sj-3', kind: 'sj', title: "sju or tju", words: [W("sju", "seven"), W("tjugo", "twenty")] },
    { key: 'oe-1', kind: 'oe', title: "a or å", words: [W("tag", "a grip"), W("tåg", "a train")] },
    { key: 'oe-2', kind: 'oe', title: "a or å", words: [W("kal", "bald"), W("kål", "cabbage")] },
    { key: 'oe-3', kind: 'oe', title: "å or ö", words: [W("får", "a sheep; may"), W("för", "for")] },
    { key: 'oe-4', kind: 'oe', title: "ä or ö", words: [W("där", "there"), W("dör", "dies")] },
  ];
  const KINDS = {"len": "long or short", "round": "i or y, u or y, o or u", "sj": "sj or tj", "oe": "å, ä, ö and a"};

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
