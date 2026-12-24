// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Swedish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["God morgon! Vad heter du?", "Good morning! What's your name?"], ["God kväll! Hur mår du?", "Good evening! How are you?"], ["Tack så mycket! Vi ses!", "Thank you very much! See you later!"], ["God natt, hej då!", "Good night, bye!"]),
  S("getting-by", ["Förstår du?", "Do you understand?"], ["Ursäkta, jag vet inte.", "Sorry, I don't know."], ["Jag pratar lite engelska.", "I speak a little English."], ["Hur säger man det på engelska?", "How do you say that in English?"]),
  S("numbers", ["Två och tre.", "Two and three."], ["Tio, elva, tolv.", "Ten, eleven, twelve."], ["Tjugo och trettio.", "Twenty and thirty."], ["Sju, åtta, nio.", "Seven, eight, nine."]),
  S("money", ["Det kostar femton kronor.", "It costs fifteen kronor."], ["Det är inte dyrt.", "It isn't expensive."], ["Kan jag få kvittot?", "Could I have the receipt?"], ["Kan jag betala här?", "Can I pay here?"]),
  S("want-have-can", ["Jag skulle vilja ha ett te.", "I'd like a tea."], ["Har du en fråga?", "Do you have a question?"], ["Jag behöver inte hjälp.", "I don't need help."], ["Kan du komma hit?", "Can you come here?"]),
  S("question-words", ["Var är vattnet?", "Where is the water?"], ["Varför inte?", "Why not?"], ["Vem är Kim?", "Who is Kim?"], ["Hur mycket är det?", "How much is it?"]),
  S("cafe", ["Två kaffe, tack.", "Two coffees, please."], ["Te utan mjölk, tack.", "Tea without milk, please."], ["Ett glas mjölk.", "A glass of milk."], ["En öl och en kanelbulle.", "A beer and a cinnamon bun."]),
  S("food", ["Är du törstig?", "Are you thirsty?"], ["Brödet smakar gott.", "The bread tastes good."], ["Jag äter inte kött.", "I don't eat meat."], ["Fisk och potatis, tack.", "Fish and potatoes, please."]),
  S("shopping", ["Jackan är för liten.", "The jacket is too small."], ["Affären är stängd.", "The shop is closed."], ["Jag letar efter en affär.", "I'm looking for a shop."], ["Är affären öppen?", "Is the shop open?"]),
  S("directions", ["Toaletten är till vänster.", "The toilet is on the left."], ["Stationen är inte långt bort.", "The station isn't far away."], ["Var är sjön?", "Where is the lake?"], ["Rakt fram och sedan till höger.", "Straight ahead and then on the right."]),
  S("transport", ["Bussen är försenad.", "The bus is late."], ["När går färjan?", "When does the ferry leave?"], ["Jag tar tunnelbanan.", "I'm taking the metro."], ["Var är nästa hållplats?", "Where is the next stop?"]),
  S("airport", ["Mitt pass är borta.", "My passport is missing."], ["Var är min väska?", "Where is my suitcase?"], ["Är du här på jobbet?", "Are you here for work?"], ["Jag är här i en vecka.", "I'm here for a week."]),
  S("hotel", ["Nyckeln fungerar inte.", "The key doesn't work."], ["Rummet är kallt.", "The room is cold."], ["Har du en bokning?", "Do you have a reservation?"], ["Frukosten börjar klockan åtta.", "Breakfast starts at eight."]),
  S("about-you", ["Är du amerikan?", "Are you American?"], ["Jag bor i Göteborg.", "I live in Gothenburg."], ["Är du student?", "Are you a student?"], ["Du lär dig engelska.", "You're learning English."]),
  S("family", ["Min bror har två barn.", "My brother has two children."], ["Min syster är gift.", "My sister is married."], ["Min mamma är lärare.", "My mother is a teacher."], ["Vem är din vän?", "Who is your friend?"]),
  S("free-time", ["Gillar du musik?", "Do you like music?"], ["Jag gillar inte att laga mat.", "I don't like to cook."], ["På helgen läser jag.", "At the weekend I read."], ["Ska vi gå på bio?", "Shall we go to the cinema?"]),
  S("days", ["I dag är det fredag.", "Today is Friday."], ["I går var det torsdag.", "Yesterday was Thursday."], ["På söndag har jag tid.", "On Sunday I have time."], ["I morgon är det lördag.", "Tomorrow is Saturday."]),
  S("telling-time", ["Klockan är åtta.", "It's eight o'clock."], ["Halv nio.", "Half past eight."], ["På kvällen, klockan sju.", "In the evening at seven o'clock."], ["Du är sen.", "You're late."]),
  S("weather", ["I dag är det kallt.", "Today it's cold."], ["På vintern snöar det.", "In winter it snows."], ["På sommaren är det inte mörkt.", "In summer it isn't dark."], ["Solen skiner inte.", "The sun isn't shining."]),
  S("nature", ["Stugan är vid sjön.", "The cottage is by the lake."], ["Vi sitter i skogen.", "We're sitting in the forest."], ["Var är mina blåbär?", "Where are my blueberries?"], ["Får man bada här?", "May you swim here?"]),
  S("feelings", ["Är du trött?", "Are you tired?"], ["Jag är inte ledsen.", "I'm not sad."], ["Jag är lite nervös.", "I'm a little nervous."], ["Är allt bra?", "Is everything fine?"]),
  S("health", ["Är du sjuk?", "Are you sick?"], ["Jag behöver ett sjukhus.", "I need a hospital."], ["Min son har feber.", "My son has a fever."], ["Var gör det ont?", "Where does it hurt?"]),
  S("phone", ["Jag ringer tillbaka i morgon.", "I'll call back tomorrow."], ["Skicka ditt nummer.", "Send your number."], ["Kim är inte här.", "Kim isn't here."], ["Hör du mig?", "Can you hear me?"]),
  S("holidays", ["God jul och gott nytt år!", "Merry Christmas and happy New Year!"], ["En present till min mamma.", "A present for my mother."], ["När är festen?", "When is the party?"], ["Grattis, och ha så kul!", "Congratulations, and have fun!"]),
  S("faith", ["På söndag går jag i kyrkan.", "On Sunday I'm going to church."], ["Gud älskar dig.", "God loves you."], ["Jag läser Bibeln.", "I read the Bible."], ["Tror du på Gud?", "Do you believe in God?"]),
  S("reactions", ["Ja, precis!", "Yes, exactly!"], ["Kanske i morgon.", "Maybe tomorrow."], ["Verkligen? Vad synd!", "Really? What a pity!"], ["Jag tror inte det.", "I don't think so."]),
  S("places", ["Museet är i centrum.", "The museum is in the centre."], ["Jag går till biblioteket.", "I'm going to the library."], ["Skolan är nära.", "The school is nearby."], ["Jag är inte hemma.", "I'm not at home."]),
  S("problems", ["Mobilen är trasig.", "The phone is broken."], ["Jag missade bussen.", "I missed the bus."], ["Jag har tappat min nyckel.", "I've lost my key."], ["Det är inte ett problem.", "It's not a problem."]),
  S("opinions", ["Gillar du det?", "Do you like it?"], ["Jag tycker att det är dyrt.", "I think it's expensive."], ["Staden är vacker.", "The city is beautiful."], ["Det här är inte intressant.", "This isn't interesting."]),
  S("past-1", ["Jag drack te.", "I drank tea."], ["Jag köpte en jacka.", "I bought a jacket."], ["Sov du bra?", "Did you sleep well?"], ["Det var tråkigt.", "It was boring."]),
  S("past-2", ["Jag var hemma i går.", "I was at home yesterday."], ["Förra året åkte jag till Stockholm.", "Last year I went to Stockholm."], ["Var var Kim?", "Where was Kim?"], ["Jag hade inga pengar.", "I didn't have money."]),
  S("future", ["Jag kommer i morgon.", "I'll come tomorrow."], ["Nästa år ska jag lära mig svenska.", "Next year I'm going to learn Swedish."], ["Vi ringer dig snart.", "We'll call you soon."], ["Det ska snöa i morgon.", "It's going to snow tomorrow."]),
  S("infinitives", ["Jag måste sova.", "I have to sleep."], ["Kan du prata svenska?", "Can you speak Swedish?"], ["Jag vill äta nu.", "I want to eat now."], ["Du borde följa med.", "You should come along."]),
  S("connectors", ["Kaffe och te.", "Coffee and tea."], ["Jag är trött men glad.", "I'm tired but happy."], ["Jag är hemma för att det regnar.", "I'm at home because it's raining."], ["Om det snöar åker jag skidor.", "If it snows, I ski."]),
  S("story", ["Först drack jag kaffe.", "First I drank coffee."], ["Plötsligt var det mörkt.", "Suddenly it was dark."], ["Till slut kom jag hem.", "In the end I came home."], ["Det var en gång en älg.", "Once upon a time there was a moose."]),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
