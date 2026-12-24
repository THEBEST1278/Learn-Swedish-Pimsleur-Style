# Checking the Swedish: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches standard
   Swedish as spoken around Stockholm, with *du* for everyone. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*tack för maten* → *tahk för MAH-ten*). It is a
   hand-made list, `GUIDE` in [app/lang.js](../app/lang.js), so any word in it can be wrong: silent letters,
   long or short vowels, and above all the *sj* and *tj* sounds. Correct it there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `hi` | *Tjena!* as the casual hi: still natural for all ages? |
| `id-like` | *Jag skulle vilja ha en kaffe*: or *Kan jag få*, or *Jag tar*? |
| `do-you-have` | *Har ni vatten?* with *ni* for a shop |
| `together` | *Tillsammans eller var för sig?* when paying |
| `for-here` | *Jag dricker den här* for "I'll drink it here" |
| `not-hard` | *Svenska är inte svårt*: with the t? |
| `because` | *För att jag är trött*: or *eftersom*, *därför att*? |
| `wrong` | *Det stämmer inte* for "that's not true" |
| `until-then`, `talk-later` | *Vi ses då*, *Vi hörs senare* |
| `pray`, `god-bless` | *Jag ber*, *Gud välsigne dig!* |
| `right-to-roam`, `just-right` | Are the notes on *allemansrätten* and *lagom* fair? |
| the guide | *hw* for *sju*, *sjö*, *skina* and *station*; *sh* for *kött* and *tjugo* |
| `grodorna`, `jul` (songs) | The words as most people sing them? |
| `gamla` (song) | The first verse of the anthem, letter for letter? |
| `psalm` (song) | *Herren är min herde, mig skall intet fattas*: the Bible of 1917? |
