// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Swedish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["öppet", null, "Open"],
    ["stängt i dag", null, "Closed today"],
    ["utgång", null, "Exit"],
    ["toalett", null, "Toilet"],
    ["apotek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Elsa introduces herself", kind: "An introduction", lines: [
    ["hej! jag heter Elsa.", null, "Hello! My name is Elsa."],
    ["jag bor i Stockholm.", null, "I live in Stockholm."],
    ["jag är trettio år, och jag är lärare.", null, "I'm thirty, and I'm a teacher."],
    ["jag är gift, och jag har två barn.", null, "I'm married and I have two children."],
    ["jag gillar musik.", null, "I like music."],
  ], questions: [
    ["How old is Elsa?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hej! förlåt, jag är sen.", null, "Hi! Sorry, I'm late."],
    ["det regnar mycket.", null, "It's raining a lot."],
    ["jag är på bussen.", null, "I'm on the bus."],
    ["jag är på kaféet om tio minuter.", null, "I'll be at the café in ten minutes."],
    ["jag är jättehungrig! vi ses!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["gå till torget, är du snäll.", null, "Please go to the market."],
    ["vi behöver bröd, mjölk och ägg.", null, "We need bread, milk and eggs."],
    ["och ett kilo tomater.", null, "And a kilo of tomatoes."],
    ["köp inte fisk: det är för dyrt.", null, "Don't buy fish: it's too expensive."],
    ["tack! vi ses i kväll.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Gothenburg", kind: "A message", lines: [
    ["hej! jag är i Göteborg nu.", null, "Hi! I'm in Gothenburg now."],
    ["det är första gången jag är här, och det är mycket vackert.", null, "This is my first time here, and it's very beautiful."],
    ["i går gick jag på museet.", null, "Yesterday I went to the museum."],
    ["maten är mycket god, och den är billig.", null, "The food is very good, and it's cheap."],
    ["det ska regna i morgon, så jag stannar på hotellet.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["jag saknar dig!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hej, älskling! hur mår du i dag?", null, "Hello, my dear! How are you today?"],
    ["din mamma säger att du har feber.", null, "Your mum says you have a fever."],
    ["drick te och sov mycket.", null, "Drink tea and sleep a lot."],
    ["gå inte till jobbet i morgon.", null, "Don't go to work tomorrow."],
    ["jag ber för dig.", null, "I'm praying for you."],
    ["krya på dig! Gud välsigne dig!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["en dag gick Anna till torget.", null, "One day Anna went to the market."],
    ["plötsligt sa hon: \"var är min plånbok?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["hon var mycket orolig.", null, "She was very worried."],
    ["en man sa: \"är det här din plånbok?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! tack!\" sa Anna.", null, "“Yes! Thank you!” said Anna."],
    ["till slut var hon glad. \"tack och lov!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
