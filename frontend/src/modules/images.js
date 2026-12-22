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
  return ITEM_IMAGES[toKey(label)] || null;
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
