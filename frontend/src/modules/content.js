/**
 * Lesson content for the first release.
 *
 * Each entry maps a lesson slug (from the lessons table) to the items the
 * child sees and hears. Phase 3 replaces this file with content served from
 * the learning_activities table, so components never need to change.
 *
 * Item shape: [label, detail, emoji]
 */

export const LESSON_CONTENT = {
  alphabet: [
    ["A - Apple", "A says ah. Apple starts with A.", "🍎"],
    ["B - Ball", "B says buh. Ball starts with B.", "⚽"],
    ["C - Cat", "C says kuh. Cat starts with C.", "🐱"],
    ["D - Dog", "D says duh. Dog starts with D.", "🐶"],
    ["E - Elephant", "E says eh. Elephant starts with E.", "🐘"],
    ["F - Fish", "F says fff. Fish starts with F.", "🐟"]
  ],
  phonics: [
    ["Sss - Sun", "Put your teeth together: sss.", "☀️"],
    ["Mmm - Moon", "Close your lips: mmm.", "🌙"],
    ["Ttt - Tree", "Tap your tongue: ttt.", "🌳"],
    ["C-a-t", "Blend the sounds: c - a - t. Cat!", "🐱"],
    ["D-o-g", "Blend the sounds: d - o - g. Dog!", "🐶"]
  ],
  "word-building": [
    ["CAT", "C - A - T makes CAT.", "🐱"],
    ["DOG", "D - O - G makes DOG.", "🐶"],
    ["SUN", "S - U - N makes SUN.", "☀️"],
    ["BOOK", "B - O - O - K makes BOOK.", "📚"],
    ["BALL", "B - A - L - L makes BALL.", "⚽"]
  ],
  "reading-practice": [
    ["I see a cat.", "Point to each word as you read.", "🐱"],
    ["The sun is hot.", "Read slowly and clearly.", "☀️"],
    ["My bag is red.", "Say every word out loud.", "🎒"],
    ["We play with a ball.", "Well done, keep going!", "⚽"]
  ],
  "letter-tracing": [
    ["A a", "Start at the top, go down, then across.", "🅰️"],
    ["B b", "A straight line, then two tummies.", "🅱️"],
    ["C c", "Curve like a smiling mouth.", "🌙"],
    ["D d", "A straight line, then one big tummy.", "🥁"],
    ["E e", "One line down and three across.", "🥚"]
  ],
  "number-writing": [
    ["1", "One line down, like a stick.", "1️⃣"],
    ["2", "Curve around and slide across.", "2️⃣"],
    ["3", "Two little tummies, open to the left.", "3️⃣"],
    ["4", "Down, across and a tall line.", "4️⃣"],
    ["5", "A small tummy and a flat hat.", "5️⃣"]
  ],
  "sentence-building": [
    ["I see a cat.", "Start with a capital letter and end with a full stop.", "📝"],
    ["The sun is hot.", "Write each word with a space between.", "☀️"],
    ["We play with a ball.", "Read your sentence back to an adult.", "⚽"]
  ],
  animals: {
    groups: [
      {
        title: "Domestic animals",
        emoji: "🏠",
        description: "Animals that live with people at home or on a farm.",
        items: [
          ["Cow", "A farm animal that gives us milk.", "🐄", "KOW"],
          ["Goat", "A small farm animal with horns.", "🐐", "GOHT"],
          ["Sheep", "A woolly farm animal that says baa.", "🐑", "SHEEP"],
          ["Chicken", "A farm bird that gives us eggs.", "🐔", "CHIK-in"],
          ["Dog", "A friendly animal that guards the home.", "🐕", "DOG"],
          ["Cat", "A soft animal that catches mice.", "🐈", "KAT"],
          ["Donkey", "A strong animal that carries loads.", "🫏", "DON-kee"],
          ["Camel", "An animal with a hump that lives in dry places.", "🐪", "KAM-uhl"],
          ["Pig", "A farm animal with a curly tail.", "🐖", "PIG"],
          ["Rabbit", "A small animal with long ears.", "🐇", "RAB-it"],
          ["Duck", "A bird that swims and says quack.", "🦆", "DUK"],
          ["Horse", "A fast animal people can ride.", "🐎", "HAWS"]
        ]
      },
      {
        title: "Wild animals",
        emoji: "🌿",
        description: "Animals that live free in the bush, the savannah and the forest.",
        items: [
          ["Lion", "The king of the animals.", "🦁", "LY-uhn"],
          ["Elephant", "A big animal with a long trunk.", "🐘", "EL-uh-fuhnt"],
          ["Giraffe", "It has a very long neck.", "🦒", "juh-RAFF"],
          ["Zebra", "It has black and white stripes.", "🦓", "ZEE-bruh"],
          ["Rhinoceros", "It has a strong horn on its nose.", "🦏", "ry-NOSS-uh-rus"],
          ["Hippopotamus", "A huge animal that stays in the river.", "🦛", "hip-uh-POT-uh-mus"],
          ["Cheetah", "The fastest animal on land.", "🐆", "CHEE-tuh"],
          ["Leopard", "A spotted cat that climbs trees.", "🐆", "LEP-erd"],
          ["Buffalo", "A strong wild animal with curved horns.", "🐃", "BUFF-uh-loh"],
          ["Monkey", "It climbs trees and loves bananas.", "🐒", "MUN-kee"],
          ["Baboon", "A big monkey with a long face.", "🐒", "buh-BOON"],
          ["Snake", "It moves without legs.", "🐍", "SNAYK"],
          ["Crocodile", "It hides in the river and has sharp teeth.", "🐊", "KROK-uh-dyle"],
          ["Warthog", "A wild pig with two big tusks.", "🐗", "WART-hog"],
          ["Gazelle", "A small animal that jumps very fast.", "🦌", "guh-ZEL"],
          ["Ostrich", "The biggest bird. It runs but cannot fly.", "🦤", "OS-trich"],
          ["Flamingo", "A pink bird that stands in the water.", "🦩", "fluh-MING-goh"],
          ["Hyena", "A wild animal with a laughing call.", "🐺", "hy-EE-nuh"]
        ]
      }
    ]
  },
  "fruits-vegetables": [
    ["Apple", "A red fruit. It is sweet.", "🍎"],
    ["Banana", "A yellow fruit. Monkeys love it.", "🍌"],
    ["Mango", "A sweet orange fruit.", "🥭"],
    ["Carrot", "An orange vegetable. It is crunchy.", "🥕"],
    ["Spinach", "Green leaves that make us strong.", "🥬"],
    ["Tomato", "A red vegetable for our salad.", "🍅"]
  ],
  "everyday-objects": [
    ["Chair", "We sit on a chair.", "🪑"],
    ["Table", "We put our food on a table.", "🍽️"],
    ["Cup", "We drink water from a cup.", "☕"],
    ["Bed", "We sleep on a bed.", "🛏️"],
    ["Book", "We read a book.", "📚"],
    ["Door", "We open the door to go out.", "🚪"]
  ],
  transport: [
    ["Car", "A car travels on the road.", "🚗"],
    ["Bus", "A bus carries many people.", "🚌"],
    ["Bicycle", "A bicycle has two wheels.", "🚲"],
    ["Train", "A train travels on rails.", "🚆"],
    ["Aeroplane", "An aeroplane flies in the sky.", "✈️"],
    ["Ship", "A ship sails on the ocean.", "🚢"]
  ],
  greetings: [
    ["Good morning!", "Say this in the morning.", "🌅"],
    ["Good afternoon!", "Say this after midday.", "☀️"],
    ["Good evening!", "Say this when the sun goes down.", "🌆"],
    ["How are you?", "I am fine, thank you.", "🙂"],
    ["What is your name?", "My name is Amina.", "👋"],
    ["Goodbye!", "Say this when you leave.", "👋"]
  ],
  "polite-words": [
    ["Please", "Say please when you ask for something.", "🙏"],
    ["Thank you", "Say thank you when someone helps you.", "💛"],
    ["Excuse me", "Say this when you need attention.", "✋"],
    ["I'm sorry", "Say this when you make a mistake.", "💚"],
    ["You're welcome", "Say this when someone thanks you.", "😊"],
    ["After you", "Say this when you let someone go first.", "🚪"]
  ],
  conversations: [
    ["Meeting someone", "Hello! What is your name?", "🤝"],
    ["Asking for water", "May I please have some water?", "💧"],
    ["Asking for help", "Excuse me, may you help me?", "🙋"],
    ["Apologising", "I am sorry for taking your pencil.", "✏️"],
    ["Saying goodbye", "Goodbye! Have a lovely day!", "👋"]
  ],
  kindness: [
    ["Respect parents", "Listen to your parents and speak kindly.", "👨‍👩‍👧"],
    ["Respect teachers", "Greet your teacher with a smile.", "👩🏽‍🏫"],
    ["Respect elders", "Offer your seat to an elder.", "👵🏽"],
    ["Kind words", "Kind words make people happy.", "💬"],
    ["Helping", "Help without being asked.", "🤲"]
  ],
  sharing: [
    ["Share your toys", "Let a friend play with your toy.", "🧸"],
    ["Take turns", "Wait for your turn, then give a turn.", "🔄"],
    ["Work together", "Two hands are better than one.", "🤝"],
    ["Say well done", "Cheer for your friend.", "👏"]
  ],
  hygiene: [
    ["Wash your hands", "Use soap and water for 20 seconds.", "🧼"],
    ["Brush your teeth", "Brush in the morning and at night.", "🪥"],
    ["Take a bath", "Keep your body clean every day.", "🛁"],
    ["Clean clothes", "Wear clothes that smell fresh.", "👕"],
    ["Clean water", "Always drink safe, clean water.", "💧"]
  ],
  safety: [
    ["Road safety", "Hold an adult's hand near the road.", "🚦"],
    ["Strangers", "Never go anywhere with a stranger.", "🚫"],
    ["Emergency", "Tell a trusted adult if you feel unsafe.", "🆘"],
    ["Tell a grown-up", "A parent or teacher can always help.", "👨🏽‍🏫"]
  ],
  "kenya-symbols": [
    ["Capital city", "Nairobi is the capital city of Kenya.", "🏙️"],
    ["Flag", "Black, red and green with a warrior shield.", "🇰🇪"],
    ["National animal", "The lion is Kenya's national animal.", "🦁"],
    ["National bird", "The lilac-breasted roller.", "🐦"],
    ["Languages", "Kiswahili and English are our national languages.", "🗣️"],
    ["Highest mountain", "Mount Kenya is the tallest in Kenya.", "🏔️"]
  ],
  counties: [
    ["47 counties", "Kenya has forty-seven counties.", "🗺️"],
    ["Nairobi County", "Where the capital city is found.", "🏙️"],
    ["Mombasa County", "A coastal county by the Indian Ocean.", "🏖️"],
    ["Kisumu County", "On the shore of Lake Victoria.", "⛵"],
    ["Nakuru County", "Home of Lake Nakuru's flamingos.", "🦩"]
  ],
  wildlife: [
    ["Lion", "Runs fast and lives in the savannah.", "🦁"],
    ["Elephant", "The largest land animal.", "🐘"],
    ["Giraffe", "Tallest animal with a long neck.", "🦒"],
    ["Zebra", "Has black and white stripes.", "🦓"],
    ["Rhinoceros", "Has a strong horn on its nose.", "🦏"],
    ["Flamingo", "A pink bird that stands in the water.", "🦩"]
  ],
  "tourist-attractions": [
    ["Maasai Mara", "Famous for lions and the wildebeest migration.", "🦁"],
    ["Amboseli National Park", "Elephants with Mount Kilimanjaro behind them.", "🐘"],
    ["Diani Beach", "White sand on the Kenyan coast.", "🏖️"],
    ["Lamu Old Town", "A very old town by the sea.", "🕌"],
    ["Lake Nakuru", "Thousands of pink flamingos.", "🦩"]
  ],
  continents: [
    ["Africa", "Our home continent.", "🌍"],
    ["Asia", "The largest continent.", "🏯"],
    ["Europe", "A continent with many countries.", "🏰"],
    ["North America", "Home of big cities and canyons.", "🗽"],
    ["South America", "Home of the Amazon rainforest.", "🌳"],
    ["Australia", "A continent and a country.", "🦘"],
    ["Antarctica", "The coldest continent.", "🐧"]
  ],
  oceans: [
    ["Pacific Ocean", "The largest ocean in the world.", "🌊"],
    ["Atlantic Ocean", "Between Africa, Europe and the Americas.", "🌊"],
    ["Indian Ocean", "The ocean beside Kenya.", "🌊"],
    ["Southern Ocean", "It surrounds Antarctica.", "❄️"],
    ["Arctic Ocean", "Around the North Pole.", "🧊"]
  ],
  "countries-flags": [
    ["Kenya", "Nairobi. Black, red and green flag.", "🇰🇪"],
    ["Uganda", "Kampala. Black, yellow and red flag.", "🇺🇬"],
    ["Tanzania", "Dodoma. Green, yellow, black and blue flag.", "🇹🇿"],
    ["South Africa", "Pretoria. Colourful flag with a Y shape.", "🇿🇦"],
    ["Japan", "Tokyo. White flag with a red circle.", "🇯🇵"]
  ],
  counting: [
    ["One", "1 - one ball.", "1️⃣"],
    ["Two", "2 - two balls.", "2️⃣"],
    ["Three", "3 - three balls.", "3️⃣"],
    ["Four", "4 - four balls.", "4️⃣"],
    ["Five", "5 - five balls.", "5️⃣"]
  ],
  addition: [
    ["1 + 1 = 2", "One and one make two.", "➕"],
    ["2 + 1 = 3", "Two and one make three.", "➕"],
    ["2 + 2 = 4", "Two and two make four.", "➕"],
    ["3 + 2 = 5", "Three and two make five.", "➕"]
  ],
  "shapes-colours": [
    ["Circle", "Round like a ball.", "⭕"],
    ["Square", "Four equal sides.", "🟦"],
    ["Triangle", "Three sides and three corners.", "🔺"],
    ["Rectangle", "Two long sides and two short sides.", "🟩"],
    ["Red", "The colour of a tomato.", "🔴"],
    ["Yellow", "The colour of the sun.", "🟡"]
  ],
  "story-time": [
    ["The Little Lion", "A small lion learns to be brave.", "🦁"],
    ["Amina Goes to School", "Amina's first day at school.", "🎒"],
    ["The Kind Elephant", "An elephant helps a thirsty bird.", "🐘"],
    ["Rain, Rain, Come Again", "A song about the rain in Kenya.", "🌧️"]
  ]
};

function isGrouped(entry) {
  return Boolean(entry) && !Array.isArray(entry) && Array.isArray(entry.groups);
}

/**
 * Accepts either a flat item list or a grouped payload (as stored in the
 * database) and always returns groups, so pages never branch on shape.
 */
export function normaliseGroups(entry) {
  if (!entry) return [];

  if (Array.isArray(entry)) {
    return [{ title: null, emoji: null, description: null, items: entry }];
  }

  if (isGrouped(entry)) {
    return entry.groups.map((group) => ({
      title: group.title || null,
      emoji: group.emoji || null,
      description: group.description || null,
      items: group.items || []
    }));
  }

  return [];
}

/**
 * Every lesson is returned as a list of groups so a lesson can be split into
 * sections (domestic animals / wild animals) without changing the pages.
 */
export function getLessonGroups(slug) {
  return normaliseGroups(LESSON_CONTENT[slug]);
}

export function getLessonContent(slug) {
  return getLessonGroups(slug).flatMap((group) => group.items);
}
