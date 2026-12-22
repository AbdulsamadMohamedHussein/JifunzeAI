/**
 * Builds the Kiswahili lesson content from the English export, using a
 * translation table for the words that a Kenyan child meets first.
 *
 * Lessons without a translation are simply not written, so the API falls back
 * to English and the interface can say "Kiswahili version coming soon".
 *
 *   node scripts/export-content-sw.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("backend/src/database/content");
const english = JSON.parse(await readFile(path.join(dir, "lessonContent.en.json"), "utf8"));

// English label -> [Kiswahili label, Kiswahili sentence]
const WORDS = {
  "Cow": ["Ng'ombe", "Mnyama wa shambani anayetupa maziwa."],
  "Goat": ["Mbuzi", "Mnyama mdogo wa shambani mwenye pembe."],
  "Sheep": ["Kondoo", "Mnyama mwenye sufu anayesema mee."],
  "Chicken": ["Kuku", "Ndege wa shambani anayetupa mayai."],
  "Dog": ["Mbwa", "Mnyama rafiki anayelinda nyumbani."],
  "Cat": ["Paka", "Mnyama laini anayekamata panya."],
  "Donkey": ["Punda", "Mnyama mwenye nguvu anayebeba mizigo."],
  "Camel": ["Ngamia", "Mnyama mwenye nundu anayeishi sehemu kame."],
  "Pig": ["Nguruwe", "Mnyama wa shambani mwenye mkia uliopinda."],
  "Rabbit": ["Sungura", "Mnyama mdogo mwenye masikio marefu."],
  "Duck": ["Bata", "Ndege anayeogelea na kusema kwaa."],
  "Horse": ["Farasi", "Mnyama mwepesi anayeweza kupandwa."],
  "Lion": ["Simba", "Mfalme wa wanyama."],
  "Elephant": ["Tembo", "Mnyama mkubwa mwenye mkonga mrefu."],
  "Giraffe": ["Twiga", "Ana shingo ndefu sana."],
  "Zebra": ["Pundamilia", "Ana mistari myeusi na myeupe."],
  "Rhinoceros": ["Kifaru", "Ana pembe imara puani."],
  "Hippopotamus": ["Kiboko", "Mnyama mkubwa anayeishi mtoni."],
  "Cheetah": ["Duma", "Mnyama mwepesi kuliko wote ardhini."],
  "Leopard": ["Chui", "Paka mwenye madoadoa anayepanda miti."],
  "Buffalo": ["Nyati", "Mnyama mwenye pembe zilizopinda."],
  "Monkey": ["Tumbili", "Anapanda miti na anapenda ndizi."],
  "Baboon": ["Nyani", "Tumbili mkubwa mwenye uso mrefu."],
  "Snake": ["Nyoka", "Anatambaa bila miguu."],
  "Crocodile": ["Mamba", "Anajificha mtoni na ana meno makali."],
  "Warthog": ["Ngiri", "Nguruwe mwitu mwenye pembe mbili kubwa."],
  "Gazelle": ["Swala", "Mnyama mdogo anayeruka kwa kasi."],
  "Ostrich": ["Mbuni", "Ndege mkubwa zaidi; hukimbia lakini hawezi kuruka."],
  "Flamingo": ["Heroe", "Ndege waridi anayesimama majini."],
  "Hyena": ["Fisi", "Mnyama mwitu mwenye mlio kama kicheko."]
};

function translateItem(item) {
  const [label, detail, emoji, say] = item;
  const entry = WORDS[label];
  if (!entry) return null;
  return [entry[0], entry[1], emoji, say ?? null];
}

function translateEntry(entry) {
  if (Array.isArray(entry)) {
    const items = entry.map(translateItem);
    return items.every(Boolean) ? items : null;
  }

  const groups = entry.groups.map((group) => ({
    ...group,
    items: group.items.map(translateItem).filter(Boolean)
  }));

  if (groups.some((group) => group.items.length === 0)) return null;
  return { ...entry, groups };
}

const swahili = {};
for (const [slug, entry] of Object.entries(english)) {
  const translated = translateEntry(entry);
  if (translated) swahili[slug] = translated;
}

const file = path.join(dir, "lessonContent.sw.json");
await writeFile(file, `${JSON.stringify(swahili, null, 2)}\n`, "utf8");
console.log(`Translated ${Object.keys(swahili).length} lesson(s): ${Object.keys(swahili).join(", ")}`);
