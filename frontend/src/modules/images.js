/**
 * Real photographs bundled with the application.
 *
 * Every file lives in `public/images`, so the pictures work with no internet
 * connection and are covered by the app's own Content-Security-Policy.
 * Sources and licences are listed in docs/IMAGE_CREDITS.md.
 */

const LESSON_IMAGES = {
  alphabet: "/images/lessons/alphabet.jpg",
  phonics: "/images/lessons/phonics.jpg",
  "word-building": "/images/lessons/word-building.jpg",
  "reading-practice": "/images/lessons/reading-practice.jpg",
  "letter-tracing": "/images/lessons/letter-tracing.jpg",
  "number-writing": "/images/lessons/number-writing.jpg",
  "sentence-building": "/images/lessons/sentence-building.jpg",
  animals: "/images/lessons/animals.jpg",
  "fruits-vegetables": "/images/lessons/fruits-vegetables.jpg",
  "everyday-objects": "/images/lessons/everyday-objects.jpg",
  transport: "/images/lessons/transport.jpg",
  greetings: "/images/lessons/greetings.jpg",
  "polite-words": "/images/lessons/polite-words.jpg",
  conversations: "/images/lessons/conversations.jpg",
  kindness: "/images/lessons/kindness.jpg",
  sharing: "/images/lessons/sharing.jpg",
  hygiene: "/images/lessons/hygiene.jpg",
  safety: "/images/lessons/safety.jpg",
  "kenya-symbols": "/images/lessons/kenya-symbols.jpg",
  counties: "/images/lessons/counties.jpg",
  wildlife: "/images/lessons/wildlife.jpg",
  "tourist-attractions": "/images/lessons/tourist-attractions.jpg",
  continents: "/images/lessons/continents.jpg",
  oceans: "/images/lessons/oceans.jpg",
  "countries-flags": "/images/lessons/countries-flags.jpg",
  counting: "/images/lessons/counting.jpg",
  addition: "/images/lessons/addition.jpg",
  "story-time": "/images/lessons/story-time.jpg"
};

const ITEM_IMAGES = {
  // Animals: domestic and wild
  cow: "/images/animals/cow.jpg",
  goat: "/images/animals/goat.jpg",
  sheep: "/images/animals/sheep.jpg",
  chicken: "/images/animals/chicken.jpg",
  dog: "/images/animals/dog.jpg",
  cat: "/images/animals/cat.jpg",
  donkey: "/images/animals/donkey.jpg",
  camel: "/images/animals/camel.jpg",
  pig: "/images/animals/pig.jpg",
  rabbit: "/images/animals/rabbit.jpg",
  duck: "/images/animals/duck.jpg",
  horse: "/images/animals/horse.jpg",
  lion: "/images/animals/lion.jpg",
  elephant: "/images/animals/elephant.jpg",
  giraffe: "/images/animals/giraffe.jpg",
  zebra: "/images/animals/zebra.jpg",
  rhinoceros: "/images/animals/rhinoceros.jpg",
  hippopotamus: "/images/animals/hippopotamus.jpg",
  cheetah: "/images/animals/cheetah.jpg",
  leopard: "/images/animals/leopard.jpg",
  buffalo: "/images/animals/buffalo.jpg",
  monkey: "/images/animals/monkey.jpg",
  baboon: "/images/animals/baboon.jpg",
  snake: "/images/animals/snake.jpg",
  crocodile: "/images/animals/crocodile.jpg",
  warthog: "/images/animals/warthog.jpg",
  gazelle: "/images/animals/gazelle.jpg",
  ostrich: "/images/animals/ostrich.jpg",
  flamingo: "/images/animals/flamingo.jpg",
  hyena: "/images/animals/hyena.jpg",
  bird: "/images/items/bird.jpg",
  fish: "/images/items/fish.jpg",
  // Fruits and vegetables
  apple: "/images/items/apple.jpg",
  banana: "/images/items/banana.jpg",
  mango: "/images/items/mango.jpg",
  carrot: "/images/items/carrot.jpg",
  spinach: "/images/items/spinach.jpg",
  tomato: "/images/items/tomato.jpg",
  // Household objects
  chair: "/images/items/chair.jpg",
  table: "/images/items/table.jpg",
  cup: "/images/items/cup.jpg",
  bed: "/images/items/bed.jpg",
  book: "/images/items/book.jpg",
  door: "/images/items/door.jpg",
  // Transport
  car: "/images/items/car.jpg",
  bus: "/images/items/bus.jpg",
  bicycle: "/images/items/bicycle.jpg",
  train: "/images/items/train.jpg",
  aeroplane: "/images/items/aeroplane.jpg",
  ship: "/images/items/ship.jpg",

  // Kiswahili labels reuse the same photographs.
  ngombe: "/images/animals/cow.jpg",
  mbuzi: "/images/animals/goat.jpg",
  kondoo: "/images/animals/sheep.jpg",
  kuku: "/images/animals/chicken.jpg",
  mbwa: "/images/animals/dog.jpg",
  paka: "/images/animals/cat.jpg",
  punda: "/images/animals/donkey.jpg",
  ngamia: "/images/animals/camel.jpg",
  nguruwe: "/images/animals/pig.jpg",
  sungura: "/images/animals/rabbit.jpg",
  bata: "/images/animals/duck.jpg",
  farasi: "/images/animals/horse.jpg",
  simba: "/images/animals/lion.jpg",
  tembo: "/images/animals/elephant.jpg",
  twiga: "/images/animals/giraffe.jpg",
  pundamilia: "/images/animals/zebra.jpg",
  kifaru: "/images/animals/rhinoceros.jpg",
  kiboko: "/images/animals/hippopotamus.jpg",
  duma: "/images/animals/cheetah.jpg",
  chui: "/images/animals/leopard.jpg",
  nyati: "/images/animals/buffalo.jpg",
  tumbili: "/images/animals/monkey.jpg",
  nyani: "/images/animals/baboon.jpg",
  nyoka: "/images/animals/snake.jpg",
  mamba: "/images/animals/crocodile.jpg",
  ngiri: "/images/animals/warthog.jpg",
  swala: "/images/animals/gazelle.jpg",
  mbuni: "/images/animals/ostrich.jpg",
  heroe: "/images/animals/flamingo.jpg",
  fisi: "/images/animals/hyena.jpg",

  // Kiswahili labels for fruits, vegetables, objects and transport.
  tofaa: "/images/items/apple.jpg",
  ndizi: "/images/items/banana.jpg",
  embe: "/images/items/mango.jpg",
  karoti: "/images/items/carrot.jpg",
  mchicha: "/images/items/spinach.jpg",
  nyanya: "/images/items/tomato.jpg",
  kiti: "/images/items/chair.jpg",
  meza: "/images/items/table.jpg",
  kikombe: "/images/items/cup.jpg",
  kitanda: "/images/items/bed.jpg",
  kitabu: "/images/items/book.jpg",
  mlango: "/images/items/door.jpg",
  gari: "/images/items/car.jpg",
  basi: "/images/items/bus.jpg",
  baiskeli: "/images/items/bicycle.jpg",
  treni: "/images/items/train.jpg",
  ndege: "/images/items/aeroplane.jpg",
  meli: "/images/items/ship.jpg"
};

/**
 * Pictures for cards whose label is a phrase or a sentence ("Good morning!",
 * "I see a cat.") or whose word means two things. Matching the exact label is
 * clearer and safer than guessing from a squeezed key.
 */
const LABEL_PHOTOS = {
  // Alphabet: English and Kiswahili example words
  "A - Apple": "/images/items/apple.jpg",
  "B - Ball": "/images/items/ball.jpg",
  "C - Cat": "/images/animals/cat.jpg",
  "D - Dog": "/images/animals/dog.jpg",
  "E - Elephant": "/images/animals/elephant.jpg",
  "F - Fish": "/images/items/fish.jpg",
  "A - Asali": "/images/items/honey.jpg",
  "B - Bata": "/images/animals/duck.jpg",
  "Ch - Chai": "/images/items/tea.jpg",
  "D - Dada": "/images/items/girl.jpg",
  "E - Embe": "/images/items/mango.jpg",
  "F - Farasi": "/images/animals/horse.jpg",

  // Phonics
  "Sss - Sun": "/images/items/sun.jpg",
  "Mmm - Moon": "/images/items/moon.jpg",
  "Ttt - Tree": "/images/items/tree.jpg",
  "Sss - Simba": "/images/animals/lion.jpg",
  "Mmm - Mwezi": "/images/items/moon.jpg",
  "Ttt - Tembo": "/images/animals/elephant.jpg",

  // Word building
  SUN: "/images/items/sun.jpg",
  BALL: "/images/items/ball.jpg",
  JUA: "/images/items/sun.jpg",
  MPIRA: "/images/items/ball.jpg",

  // Reading practice and sentence building
  "I see a cat.": "/images/animals/cat.jpg",
  "The sun is hot.": "/images/items/sun.jpg",
  "My bag is red.": "/images/items/backpack.jpg",
  "We play with a ball.": "/images/items/ball.jpg",
  "Ninaona paka.": "/images/animals/cat.jpg",
  "Jua lina joto.": "/images/items/sun.jpg",
  "Begi langu ni jekundu.": "/images/items/backpack.jpg",
  "Tunacheza na mpira.": "/images/items/ball.jpg",

  // Counting cards count one, two ... five balls
  One: "/images/items/ball.jpg",
  Two: "/images/items/ball.jpg",
  Three: "/images/items/ball.jpg",
  Four: "/images/items/ball.jpg",
  Five: "/images/items/ball.jpg",
  Moja: "/images/items/ball.jpg",
  Mbili: "/images/items/ball.jpg",
  Tatu: "/images/items/ball.jpg",
  Nne: "/images/items/ball.jpg",
  Tano: "/images/items/ball.jpg",

  // Greetings
  "Good morning!": "/images/items/sunrise.jpg",
  "Good afternoon!": "/images/items/afternoon.jpg",
  "Good evening!": "/images/items/sunset.jpg",
  "How are you?": "/images/items/smile.jpg",
  "What is your name?": "/images/items/wave.jpg",
  "Goodbye!": "/images/items/wave.jpg",
  "Habari za asubuhi!": "/images/items/sunrise.jpg",
  "Habari za mchana!": "/images/items/afternoon.jpg",
  "Habari za jioni!": "/images/items/sunset.jpg",
  "Habari yako?": "/images/items/smile.jpg",
  "Jina lako nani?": "/images/items/wave.jpg",
  "Kwaheri!": "/images/items/wave.jpg",

  // Polite words
  Please: "/images/items/prayer-hands.jpg",
  "Thank you": "/images/items/gift.jpg",
  "Excuse me": "/images/items/raised-hands.jpg",
  "I'm sorry": "/images/items/hug.jpg",
  "You're welcome": "/images/items/smile.jpg",
  "After you": "/images/items/door.jpg",
  Tafadhali: "/images/items/prayer-hands.jpg",
  Asante: "/images/items/gift.jpg",
  Samahani: "/images/items/raised-hands.jpg",
  Nisamehe: "/images/items/hug.jpg",
  Karibu: "/images/items/smile.jpg",
  "Wewe kwanza": "/images/items/door.jpg",

  // Conversations
  "Meeting someone": "/images/items/handshake.jpg",
  "Asking for water": "/images/items/drinking-water.jpg",
  "Asking for help": "/images/items/volunteering.jpg",
  Apologising: "/images/items/pencil.jpg",
  "Saying goodbye": "/images/items/wave.jpg",
  "Kukutana na mtu": "/images/items/handshake.jpg",
  "Kuomba maji": "/images/items/drinking-water.jpg",
  "Kuomba msaada": "/images/items/volunteering.jpg",
  "Kuomba msamaha": "/images/items/pencil.jpg",
  Kuaga: "/images/items/wave.jpg",

  // Kindness
  "Respect parents": "/images/items/family.jpg",
  "Respect teachers": "/images/items/teacher.jpg",
  "Respect elders": "/images/items/elder.jpg",
  "Kind words": "/images/items/conversation.jpg",
  Helping: "/images/items/volunteering.jpg",
  "Waheshimu wazazi": "/images/items/family.jpg",
  "Waheshimu walimu": "/images/items/teacher.jpg",
  "Waheshimu wazee": "/images/items/elder.jpg",
  "Maneno ya upole": "/images/items/conversation.jpg",
  Kusaidia: "/images/items/volunteering.jpg",

  // Sharing
  "Share your toys": "/images/items/toy.jpg",
  "Take turns": "/images/items/playground.jpg",
  "Work together": "/images/items/teamwork.jpg",
  "Say well done": "/images/items/applause.jpg",
  "Shiriki vitu vyako vya kuchezea": "/images/items/toy.jpg",
  "Badilishana zamu": "/images/items/playground.jpg",
  "Fanyeni kazi pamoja": "/images/items/teamwork.jpg",
  "Mpongeze rafiki": "/images/items/applause.jpg",

  // Hygiene
  "Wash your hands": "/images/items/handwashing.jpg",
  "Brush your teeth": "/images/items/toothbrush.jpg",
  "Take a bath": "/images/items/bathing.jpg",
  "Clean clothes": "/images/items/clothing.jpg",
  "Clean water": "/images/items/drinking-water.jpg",
  "Osha mikono yako": "/images/items/handwashing.jpg",
  "Piga mswaki meno yako": "/images/items/toothbrush.jpg",
  "Oga kila siku": "/images/items/bathing.jpg",
  "Nguo safi": "/images/items/clothing.jpg",
  "Maji safi": "/images/items/drinking-water.jpg",

  // Safety
  "Road safety": "/images/items/traffic-light.jpg",
  Strangers: "/images/items/stranger-danger.jpg",
  Emergency: "/images/items/ambulance.jpg",
  "Tell a grown-up": "/images/items/parent.jpg",
  "Usalama barabarani": "/images/items/traffic-light.jpg",
  "Watu usiowajua": "/images/items/stranger-danger.jpg",
  Dharura: "/images/items/ambulance.jpg",
  "Mwambie mtu mzima": "/images/items/parent.jpg",

  // Kenya
  "Capital city": "/images/items/nairobi.jpg",
  Flag: "/images/items/kenya-flag.png",
  "National animal": "/images/animals/lion.jpg",
  "National bird": "/images/items/roller.jpg",
  Languages: "/images/items/language.jpg",
  "Highest mountain": "/images/items/mount-kenya.jpg",
  "Mji mkuu": "/images/items/nairobi.jpg",
  Bendera: "/images/items/kenya-flag.png",
  "Mnyama wa taifa": "/images/animals/lion.jpg",
  "Ndege wa taifa": "/images/items/roller.jpg",
  Lugha: "/images/items/language.jpg",
  "Mlima mrefu zaidi": "/images/items/mount-kenya.jpg",
  "47 counties": "/images/items/kenya-counties.png",
  "Nairobi County": "/images/items/nairobi.jpg",
  "Mombasa County": "/images/items/mombasa.jpg",
  "Kisumu County": "/images/items/kisumu.jpg",
  "Nakuru County": "/images/items/nakuru-lake.jpg",
  "Kaunti 47": "/images/items/kenya-counties.png",
  "Kaunti ya Nairobi": "/images/items/nairobi.jpg",
  "Kaunti ya Mombasa": "/images/items/mombasa.jpg",
  "Kaunti ya Kisumu": "/images/items/kisumu.jpg",
  "Kaunti ya Nakuru": "/images/items/nakuru-lake.jpg",

  // Tourist attractions
  "Maasai Mara": "/images/items/maasai-mara.jpg",
  "Amboseli National Park": "/images/items/amboseli.jpg",
  "Diani Beach": "/images/items/diani.jpg",
  "Lamu Old Town": "/images/items/lamu.jpg",
  "Lake Nakuru": "/images/items/nakuru-lake.jpg",
  "Hifadhi ya Taifa ya Amboseli": "/images/items/amboseli.jpg",
  "Pwani ya Diani": "/images/items/diani.jpg",
  "Mji Mkongwe wa Lamu": "/images/items/lamu.jpg",
  "Ziwa Nakuru": "/images/items/nakuru-lake.jpg",

  // Continents
  Africa: "/images/items/africa.png",
  Asia: "/images/items/asia.png",
  Europe: "/images/items/europe.png",
  "North America": "/images/items/north-america.png",
  "South America": "/images/items/south-america.png",
  Australia: "/images/items/australia.png",
  Antarctica: "/images/items/antarctica.png",
  Afrika: "/images/items/africa.png",
  Ulaya: "/images/items/europe.png",
  "Amerika Kaskazini": "/images/items/north-america.png",
  "Amerika Kusini": "/images/items/south-america.png",
  Antaktika: "/images/items/antarctica.png",

  // Oceans
  "Pacific Ocean": "/images/items/pacific.png",
  "Atlantic Ocean": "/images/items/atlantic.png",
  "Indian Ocean": "/images/items/indian-ocean.png",
  "Southern Ocean": "/images/items/southern-ocean.png",
  "Arctic Ocean": "/images/items/arctic.png",
  "Bahari ya Pasifiki": "/images/items/pacific.png",
  "Bahari ya Atlantiki": "/images/items/atlantic.png",
  "Bahari ya Hindi": "/images/items/indian-ocean.png",
  "Bahari ya Kusini": "/images/items/southern-ocean.png",
  "Bahari ya Aktiki": "/images/items/arctic.png",

  // Countries and flags
  Kenya: "/images/items/kenya-flag.png",
  Uganda: "/images/items/uganda-flag.png",
  Tanzania: "/images/items/tanzania-flag.png",
  "South Africa": "/images/items/south-africa-flag.png",
  Japan: "/images/items/japan-flag.png",
  "Afrika Kusini": "/images/items/south-africa-flag.png",
  Japani: "/images/items/japan-flag.png",

  // Shapes and colours use real objects a child can recognise
  Circle: "/images/items/orange.jpg",
  Square: "/images/items/window.jpg",
  Triangle: "/images/items/pyramid.jpg",
  Rectangle: "/images/items/door.jpg",
  Red: "/images/items/tomato.jpg",
  Yellow: "/images/items/banana.jpg",
  Duara: "/images/items/orange.jpg",
  Mraba: "/images/items/window.jpg",
  Pembetatu: "/images/items/pyramid.jpg",
  Mstatili: "/images/items/door.jpg",
  Nyekundu: "/images/items/tomato.jpg",
  Njano: "/images/items/banana.jpg",

  // Story covers
  "The Little Lion": "/images/animals/lion.jpg",
  "Amina Goes to School": "/images/items/school.jpg",
  "The Kind Elephant": "/images/animals/elephant.jpg",
  "Rain, Rain, Come Again": "/images/items/rain.jpg",
  "Simba Mdogo": "/images/animals/lion.jpg",
  "Amina Anaanza Shule": "/images/items/school.jpg",
  "Tembo Mpole": "/images/animals/elephant.jpg",
  "Mvua, Mvua, Nyesha Tena": "/images/items/rain.jpg"
};

/** Turns "Aeroplane", "Bicycle!" or "Red apple" into a lookup key. */
function toKey(label) {
  return String(label)
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

export function getLessonImage(slug) {
  return LESSON_IMAGES[slug] || null;
}

export function getItemImage(label) {
  return LABEL_PHOTOS[label] || ITEM_IMAGES[toKey(label)] || null;
}

/**
 * Places that make more sense on a real map than in a picture.
 * Links open in the computer's default browser, never inside the app.
 */
const MAP_PLACES = {
  "kenya-symbols": "Nairobi, Kenya",
  counties: "Kenya",
  wildlife: "Maasai Mara National Reserve, Kenya",
  "tourist-attractions": "Maasai Mara National Reserve, Kenya"
};

export function getMapLink(slug) {
  const place = MAP_PLACES[slug];
  if (!place) return null;

  return {
    place,
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`
  };
}
