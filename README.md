# Learn Swedish by Ear

*Lär dig svenska med öronen*

A free, audio-first course in **Swedish** (*svenska*) for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start**. Every phrase
comes with a **pronunciation guide in English letters**: *tack för maten* is *tahk för MAH-ten*,
*jag* is *yah*, and the stressed syllable is in capitals.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Turkish by Ear and Learn Indonesian by Ear: the same method and engine, adapted
for Swedish.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** The letters that surprise, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is a list, `GUIDE` in `app/lang.js`, with every word of the course as it is said
  in and around Stockholm, because Swedish spelling hides a few things. *å* is aw, *ä* is e, *ö* is ö, *y* is ü,
  a long *u* is ew, *sj* and soft *sk* are hw (a rush of air), soft *k* and *tj* are sh, and soft *g* is y. Rules
  step in for a word that is not in the list, but they only guess: add new words to `GUIDE`.
- **Sounds** ([app/letters.js](app/letters.js)): 21 cards in 5 groups: what the letters say: *å*, *ä* and *ö*, the vowels that
  surprise, soft *k* and *g*, the sound of *sju*, and the words said shorter than they are written.
  **Read** shows phrases you know by ear in Swedish spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 12 cards that show how *the* goes on the end (*bil*, *bilen*; *hus*,
  *huset*), how the verb changes (*jobbar*, *jobbade*), and how short words join (*sjukhus*).
- **Listen › Tricky sounds:** 18 sets a sound apart: a long or a short vowel (*tak* / *tack*), *i* or *y*
  (*bi* / *by*), *o* or *u* (*bok* / *buk*), *sj* or *tj* (*skina* / *Kina*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Swedish → English) and *How do you say…?* (English → Swedish).
- **One register.** The course teaches standard Swedish as people speak it, with *du* for everyone. Swedish
  doesn't change for the man or the woman speaking, so both voices say the same words, apart from the learner's
  own name: Erik's or Elsa's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): the sounds that changed between English and Swedish
  (*skepp*, ship; *kyrka*, church), *sjuk*, sick, in *sjukhus*, a hospital, and the gods in the days of the week.
- **Songs:** *Broder Jakob*, *Små grodorna*, *Nu är det jul igen*, the first lines of *Du gamla, du fria*, and
  Psalm 23.

### The voices

Microsoft's Swedish neural voices, Mattias (called Erik here) and Sofie (Elsa), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 29** and **A2, Units 30 to 35**: 452 phrases, 35 conversations, 140 new sentences for
  listening, 5 songs, 21 sound cards, 12 word-building cards, 18 sound sets, 34 word stories and 17 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Swedish the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the word-building cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/sv.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('a-coffee', 'a coffee, please', 'En kaffe, tack.'),
I('my-name', 'my name is {Erik|Elsa}', 'Jag heter {Erik|Elsa}.'),   // the male voice's name | the female voice's
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
