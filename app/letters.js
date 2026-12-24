// Swedish sounds and spelling, for the Sounds tab. The alphabet has three extra letters (å, ä, ö), k and g go
// soft before some vowels, and one sound (sj) is Swedish only. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Swedish voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'new', title: "Sounds 1 · The three extra letters",
        items: [
          S("aa", 'vowel', "å", "år", "aw", "A with a ring is aw, as in law. Short, it is a plain o, as in many", ex("Gott nytt år!", "Happy New Year!")),
          S("ae", 'vowel', "ä", "äta", "eh", "A with dots is the e of bed, held longer. In front of r it opens up, like the a in care: är, här, där", ex("Jag vill äta nu.", "I want to eat now.")),
          S("oe", 'vowel', "ö", "öl", "ö", "O with dots: say ay, then round your lips as if for oh. It is close to the u of British fur", ex("En öl, tack.", "A beer, please.")),
        ],
      },
      {
        key: 'vowels', title: "Sounds 2 · Vowels that surprise",
        items: [
          S("o", 'vowel', "o", "bok", "oo", "O is very often oo, as in moon: bok, a book; god, good; bror, a brother", ex("En god bok.", "A good book.")),
          S("u", 'vowel', "u", "hus", "ew", "A long u is a tight oo, said at the front of the mouth with the lips almost closed. Hardly any other language has it", ex("Nu är vi hemma.", "Now we are at home.")),
          S("y", 'vowel', "y", "by", "ü", "Y is always a vowel: say ee, and push your lips forward", ex("Du måste byta tåg.", "You have to change trains.")),
          S("i", 'vowel', "i", "fin", "ee", "I is ee, as in see: vi, we; bil, a car", ex("Vi ses!", "See you later!")),
          S("e-end", 'vowel', "e", "kaffe", "eh", "At the end of a word e is always said, a short eh, never silent", ex("Kaffe, tack.", "Coffee, please.")),
          S("double", 'spell', "a · aa", "tack", "short", "One consonant after a vowel makes it long, two make it short: tak, a roof, is long; tack, thank you, is short", ex("Tack för maten!", "Thanks for the food!"), ["ack"]),
        ],
      },
      {
        key: 'soft', title: "Sounds 3 · Soft k and soft g",
        items: [
          S("k", 'cons', "k, tj, kj", "kött", "sh", "K in front of e, i, y, ä and ö is a soft sh, made with the tongue flat and forward. T j sounds the same: tjugo, twenty", ex("Jag gillar kyckling.", "I like chicken."), ["kä", "kö", "ky", "ki", "ke", "tj", "kj"]),
          S("g", 'cons', "g", "göra", "y", "G in front of those same vowels is a y: göra is YÖ-rah. In front of a, o, u and å it is the hard g of good", ex("Vad ska du göra?", "What are you going to do?"), ["gö", "gä", "gi", "gy", "ge"]),
          S("j", 'cons', "j, hj, lj, dj", "hjälp", "y", "J is y, as in yes. In hj, lj, dj and gj the first letter is silent", ex("Jag behöver hjälp.", "I need help."), ["hj", "lj", "dj", "j"]),
        ],
      },
      {
        key: 'sj', title: "Sounds 4 · The famous Swedish sound",
        items: [
          S("sju", 'cons', "sj, skj, stj", "sju", "hw", "The sound in sju, seven. Round your lips, raise the back of the tongue, and blow, as if to put out a candle. A plain sh is always understood", ex("Klockan är sju.", "It's seven o'clock."), ["sj", "skj", "stj"]),
          S("sk", 'cons', "sk", "skina", "hw", "S k in front of e, i, y, ä and ö makes the very same sound. In front of other letters it is plain sk", ex("Solen skiner.", "The sun is shining."), ["ski", "ske", "sky", "skä", "skö"]),
          S("tion", 'cons', "-tion", "station", "hwoon", "The ending of station and nation has the sound too: stah-HWOON", ex("Var är stationen?", "Where is the station?"), ["tion"]),
          S("rs", 'cons', "rs", "först", "sh", "R melts into the letter after it: rs is sh, and in rt, rd and rn the r is hardly there", ex("Först drack jag kaffe.", "First I drank coffee."), ["rs"]),
        ],
      },
      {
        key: 'spoken', title: "Sounds 5 · Said shorter than written",
        items: [
          S("och", 'spell', "och", "och", "o", "And is written o c h, and mostly said as a plain o", ex("Kaffe och te.", "Coffee and tea."), ["och"]),
          S("det", 'spell', "det", "det", "day", "The t of det, it, is not said, and neither is the d of med, with, or god, good", ex("Det är bra.", "It's good."), ["det"]),
          S("jag", 'spell', "jag", "jag", "yah", "The g of jag is mostly silent, and so is the g at the end of the days: måndag, fredag", ex("Jag kommer på måndag.", "I'm coming on Monday."), ["ag"]),
          S("mig", 'spell', "mig, dig", "mig", "may", "I g is said ay in the three small words mig, me, dig, you, and sig", ex("Ring mig!", "Call me!"), ["ig"]),
          S("melody", 'spell', "♪", "flicka", "♪", "Swedish sings. Many words of two beats have two peaks, one on each: FLICK-KAH. Copy the tune, not only the sounds", ex("En flicka.", "A girl."), ["flicka"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
