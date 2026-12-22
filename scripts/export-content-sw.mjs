/**
 * Builds the Kiswahili lesson content from the English export.
 *
 * Translations are written per lesson and keyed by the English label, so a word
 * that appears in two lessons ("Lion" in Animals and in Wildlife) can carry the
 * right sentence in each place. Emoji come from the English entry; the
 * pronunciation guide is generated from the Kiswahili word itself.
 *
 * A lesson is only written when every one of its items has a translation, so a
 * child never sees half a lesson in each language.
 *
 *   node scripts/export-content-sw.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("backend/src/database/content");
const english = JSON.parse(await readFile(path.join(dir, "lessonContent.en.json"), "utf8"));

/** English label -> [Kiswahili label, Kiswahili sentence, optional emoji override] */
const SWAHILI = {
  alphabet: {
    items: {
      "A - Apple": ["A - Asali", "A inasema a. Asali huanza na A.", "🍯"],
      "B - Ball": ["B - Bata", "B inasema b. Bata huanza na B.", "🦆"],
      "C - Cat": ["Ch - Chai", "Ch inasema ch. Chai huanza na Ch.", "☕"],
      "D - Dog": ["D - Dada", "D inasema d. Dada huanza na D.", "👧"],
      "E - Elephant": ["E - Embe", "E inasema e. Embe huanza na E.", "🥭"],
      "F - Fish": ["F - Farasi", "F inasema f. Farasi huanza na F.", "🐎"]
    }
  },
  phonics: {
    items: {
      "Sss - Sun": ["Sss - Simba", "Weka meno pamoja: sss.", "🦁"],
      "Mmm - Moon": ["Mmm - Mwezi", "Funga midomo yako: mmm.", "🌙"],
      "Ttt - Tree": ["Ttt - Tembo", "Gusa ulimi wako: ttt.", "🐘"],
      "C-a-t": ["P-a-k-a", "Unganisha sauti: p - a - k - a. Paka!", "🐱"],
      "D-o-g": ["B-a-t-a", "Unganisha sauti: b - a - t - a. Bata!", "🦆"]
    }
  },
  "word-building": {
    items: {
      CAT: ["PAKA", "P - A - K - A hufanya PAKA."],
      DOG: ["MBWA", "M - B - W - A hufanya MBWA."],
      SUN: ["JUA", "J - U - A hufanya JUA."],
      BOOK: ["KITABU", "K - I - T - A - B - U hufanya KITABU."],
      BALL: ["MPIRA", "M - P - I - R - A hufanya MPIRA."]
    }
  },
  "reading-practice": {
    items: {
      "I see a cat.": ["Ninaona paka.", "Nyoosha kidole kwa kila neno unaposoma."],
      "The sun is hot.": ["Jua lina joto.", "Soma polepole na kwa uwazi."],
      "My bag is red.": ["Begi langu ni jekundu.", "Sema kila neno kwa sauti."],
      "We play with a ball.": ["Tunacheza na mpira.", "Vizuri sana, endelea!"]
    }
  },
  "letter-tracing": {
    items: {
      "A a": ["A a", "Anza juu, shuka chini, kisha pita mstari."],
      "B b": ["B b", "Mstari ulio wima, kisha tumbo mbili."],
      "C c": ["C c", "Pinda kama mdomo unaotabasamu."],
      "D d": ["D d", "Mstari ulio wima, kisha tumbo moja kubwa."],
      "E e": ["E e", "Mstari mmoja chini na mitatu kwa mlalo."]
    }
  },
  "number-writing": {
    items: {
      "1": ["1", "Mstari mmoja kushuka, kama kijiti."],
      "2": ["2", "Pinda na kisha teleza mstari."],
      "3": ["3", "Matumbo mawili madogo, yakifungukia kushoto."],
      "4": ["4", "Chini, mlalo na mstari mrefu."],
      "5": ["5", "Tumbo dogo na kofia bapa."]
    }
  },
  "sentence-building": {
    items: {
      "I see a cat.": ["Ninaona paka.", "Anza na herufi kubwa na maliza na nukta."],
      "The sun is hot.": ["Jua lina joto.", "Andika kila neno na nafasi katikati."],
      "We play with a ball.": ["Tunacheza na mpira.", "Soma sentensi yako kwa mtu mzima."]
    }
  },
  animals: {
    groups: {
      "Domestic animals": {
        title: "Wanyama wa nyumbani",
        description: "Wanyama wanaoishi na watu nyumbani au shambani."
      },
      "Wild animals": {
        title: "Wanyama wa mwitu",
        description: "Wanyama wanaoishi huru porini, savana na msituni."
      }
    },
    items: {
      Cow: ["Ng'ombe", "Mnyama wa shambani anayetupa maziwa."],
      Goat: ["Mbuzi", "Mnyama mdogo wa shambani mwenye pembe."],
      Sheep: ["Kondoo", "Mnyama mwenye sufu anayesema mee."],
      Chicken: ["Kuku", "Ndege wa shambani anayetupa mayai."],
      Dog: ["Mbwa", "Mnyama rafiki anayelinda nyumbani."],
      Cat: ["Paka", "Mnyama laini anayekamata panya."],
      Donkey: ["Punda", "Mnyama mwenye nguvu anayebeba mizigo."],
      Camel: ["Ngamia", "Mnyama mwenye nundu anayeishi sehemu kame."],
      Pig: ["Nguruwe", "Mnyama wa shambani mwenye mkia uliopinda."],
      Rabbit: ["Sungura", "Mnyama mdogo mwenye masikio marefu."],
      Duck: ["Bata", "Ndege anayeogelea na kusema kwaa."],
      Horse: ["Farasi", "Mnyama mwepesi anayeweza kupandwa."],
      Lion: ["Simba", "Mfalme wa wanyama."],
      Elephant: ["Tembo", "Mnyama mkubwa mwenye mkonga mrefu."],
      Giraffe: ["Twiga", "Ana shingo ndefu sana."],
      Zebra: ["Pundamilia", "Ana mistari myeusi na myeupe."],
      Rhinoceros: ["Kifaru", "Ana pembe imara puani."],
      Hippopotamus: ["Kiboko", "Mnyama mkubwa anayeishi mtoni."],
      Cheetah: ["Duma", "Mnyama mwepesi kuliko wote ardhini."],
      Leopard: ["Chui", "Paka mwenye madoadoa anayepanda miti."],
      Buffalo: ["Nyati", "Mnyama mwenye pembe zilizopinda."],
      Monkey: ["Tumbili", "Anapanda miti na anapenda ndizi."],
      Baboon: ["Nyani", "Tumbili mkubwa mwenye uso mrefu."],
      Snake: ["Nyoka", "Anatambaa bila miguu."],
      Crocodile: ["Mamba", "Anajificha mtoni na ana meno makali."],
      Warthog: ["Ngiri", "Nguruwe mwitu mwenye pembe mbili kubwa."],
      Gazelle: ["Swala", "Mnyama mdogo anayeruka kwa kasi."],
      Ostrich: ["Mbuni", "Ndege mkubwa zaidi; hukimbia lakini hawezi kuruka."],
      Flamingo: ["Heroe", "Ndege waridi anayesimama majini."],
      Hyena: ["Fisi", "Mnyama mwitu mwenye mlio kama kicheko."]
    }
  },
  "fruits-vegetables": {
    items: {
      Apple: ["Tofaa", "Tunda jekundu. Ni tamu."],
      Banana: ["Ndizi", "Tunda la njano. Tumbili wanapenda."],
      Mango: ["Embe", "Tunda tamu la rangi ya machungwa."],
      Carrot: ["Karoti", "Mboga ya rangi ya machungwa. Inatoa sauti unapouma."],
      Spinach: ["Mchicha", "Majani ya kijani yanayotupa nguvu."],
      Tomato: ["Nyanya", "Mboga jekundu ya saladi yetu."]
    }
  },
  "everyday-objects": {
    items: {
      Chair: ["Kiti", "Tunakaa juu ya kiti."],
      Table: ["Meza", "Tunaweka chakula chetu juu ya meza."],
      Cup: ["Kikombe", "Tunakunywa maji kwa kikombe."],
      Bed: ["Kitanda", "Tunala juu ya kitanda."],
      Book: ["Kitabu", "Tunasoma kitabu."],
      Door: ["Mlango", "Tunafungua mlango kutoka nje."]
    }
  },
  transport: {
    items: {
      Car: ["Gari", "Gari husafiri barabarani."],
      Bus: ["Basi", "Basi hubeba watu wengi."],
      Bicycle: ["Baiskeli", "Baiskeli ina magurudumu mawili."],
      Train: ["Treni", "Treni husafiri juu ya reli."],
      Aeroplane: ["Ndege", "Ndege huruka angani."],
      Ship: ["Meli", "Meli husafiri juu ya bahari."]
    }
  },
  greetings: {
    items: {
      "Good morning!": ["Habari za asubuhi!", "Sema hivi asubuhi."],
      "Good afternoon!": ["Habari za mchana!", "Sema hivi baada ya adhuhuri."],
      "Good evening!": ["Habari za jioni!", "Sema hivi jua linapozama."],
      "How are you?": ["Habari yako?", "Nzuri, asante."],
      "What is your name?": ["Jina lako nani?", "Jina langu ni Amina."],
      "Goodbye!": ["Kwaheri!", "Sema hivi unapoondoka."]
    }
  },
  "polite-words": {
    items: {
      Please: ["Tafadhali", "Sema tafadhali unapoomba kitu."],
      "Thank you": ["Asante", "Sema asante mtu anapokusaidia."],
      "Excuse me": ["Samahani", "Sema hivi unapotaka mtu akusikilize."],
      "I'm sorry": ["Nisamehe", "Sema hivi unapokosea."],
      "You're welcome": ["Karibu", "Sema hivi mtu anapokushukuru."],
      "After you": ["Wewe kwanza", "Sema hivi unapomruhusu mtu apite kwanza."]
    }
  },
  conversations: {
    items: {
      "Meeting someone": ["Kukutana na mtu", "Habari! Jina lako nani?"],
      "Asking for water": ["Kuomba maji", "Tafadhali naomba maji kidogo?"],
      "Asking for help": ["Kuomba msaada", "Samahani, unaweza kunisaidia?"],
      Apologising: ["Kuomba msamaha", "Samahani kwa kuchukua penseli yako."],
      "Saying goodbye": ["Kuaga", "Kwaheri! Siku njema!"]
    }
  },
  kindness: {
    items: {
      "Respect parents": ["Waheshimu wazazi", "Wasikilize wazazi wako na useme kwa upole."],
      "Respect teachers": ["Waheshimu walimu", "Mpe salamu mwalimu wako kwa tabasamu."],
      "Respect elders": ["Waheshimu wazee", "Mpe mzee kiti chako."],
      "Kind words": ["Maneno ya upole", "Maneno ya upole hufanya watu wafurahi."],
      Helping: ["Kusaidia", "Saidia bila kuombwa."]
    }
  },
  sharing: {
    items: {
      "Share your toys": ["Shiriki vitu vyako vya kuchezea", "Mruhusu rafiki acheze na kitu chako."],
      "Take turns": ["Badilishana zamu", "Subiri zamu yako, kisha mpe mwingine zamu."],
      "Work together": ["Fanyeni kazi pamoja", "Mikono miwili ni bora kuliko mmoja."],
      "Say well done": ["Mpongeze rafiki", "Mshangilie rafiki yako."]
    }
  },
  hygiene: {
    items: {
      "Wash your hands": ["Osha mikono yako", "Tumia sabuni na maji kwa sekunde ishirini."],
      "Brush your teeth": ["Piga mswaki meno yako", "Piga mswaki asubuhi na usiku."],
      "Take a bath": ["Oga kila siku", "Weka mwili wako safi kila siku."],
      "Clean clothes": ["Nguo safi", "Vaa nguo safi zinazonukia vizuri."],
      "Clean water": ["Maji safi", "Kunywa maji safi kila wakati."]
    }
  },
  safety: {
    items: {
      "Road safety": ["Usalama barabarani", "Shika mkono wa mtu mzima karibu na barabara."],
      Strangers: ["Watu usiowajua", "Usiende popote na mtu usiyemjua."],
      Emergency: ["Dharura", "Mwambie mtu mzima unayemwamini ikiwa hujisikii salama."],
      "Tell a grown-up": ["Mwambie mtu mzima", "Mzazi au mwalimu anaweza kukusaidia kila wakati."]
    }
  },
  "kenya-symbols": {
    items: {
      "Capital city": ["Mji mkuu", "Nairobi ndio mji mkuu wa Kenya."],
      Flag: ["Bendera", "Nyeusi, nyekundu na kijani pamoja na ngao ya shujaa."],
      "National animal": ["Mnyama wa taifa", "Simba ni mnyama wa taifa la Kenya."],
      "National bird": ["Ndege wa taifa", "Ndege mwenye rangi ya zambarau na bluu."],
      Languages: ["Lugha", "Kiswahili na Kiingereza ni lugha za taifa."],
      "Highest mountain": ["Mlima mrefu zaidi", "Mlima Kenya ni mrefu kuliko milima yote nchini Kenya."]
    }
  },
  counties: {
    items: {
      "47 counties": ["Kaunti 47", "Kenya ina kaunti arobaini na saba."],
      "Nairobi County": ["Kaunti ya Nairobi", "Hapa ndipo mji mkuu unapatikana."],
      "Mombasa County": ["Kaunti ya Mombasa", "Kaunti ya pwani kando ya Bahari ya Hindi."],
      "Kisumu County": ["Kaunti ya Kisumu", "Kando ya Ziwa Victoria."],
      "Nakuru County": ["Kaunti ya Nakuru", "Nyumbani kwa heroe wa Ziwa Nakuru."]
    }
  },
  wildlife: {
    items: {
      Lion: ["Simba", "Hukimbia kwa kasi na huishi savana."],
      Elephant: ["Tembo", "Mnyama mkubwa kuliko wote ardhini."],
      Giraffe: ["Twiga", "Mnyama mrefu zaidi mwenye shingo ndefu."],
      Zebra: ["Pundamilia", "Ana mistari myeusi na myeupe."],
      Rhinoceros: ["Kifaru", "Ana pembe imara puani."],
      Flamingo: ["Heroe", "Ndege waridi anayesimama majini."]
    }
  },
  "tourist-attractions": {
    items: {
      "Maasai Mara": ["Maasai Mara", "Maarufu kwa simba na uhamaji wa nyumbu."],
      "Amboseli National Park": ["Hifadhi ya Taifa ya Amboseli", "Tembo wakiwa na Mlima Kilimanjaro nyuma yao."],
      "Diani Beach": ["Pwani ya Diani", "Mchanga mweupe pwani ya Kenya."],
      "Lamu Old Town": ["Mji Mkongwe wa Lamu", "Mji wa zamani sana kando ya bahari."],
      "Lake Nakuru": ["Ziwa Nakuru", "Maelfu ya heroe waridi."]
    }
  },
  continents: {
    items: {
      Africa: ["Afrika", "Bara letu."],
      Asia: ["Asia", "Bara kubwa kuliko yote."],
      Europe: ["Ulaya", "Bara lenye nchi nyingi."],
      "North America": ["Amerika Kaskazini", "Nyumbani kwa miji mikubwa na makorongo."],
      "South America": ["Amerika Kusini", "Nyumbani kwa msitu wa Amazoni."],
      Australia: ["Australia", "Bara na nchi."],
      Antarctica: ["Antaktika", "Bara lenye baridi zaidi."]
    }
  },
  oceans: {
    items: {
      "Pacific Ocean": ["Bahari ya Pasifiki", "Bahari kubwa kuliko zote duniani."],
      "Atlantic Ocean": ["Bahari ya Atlantiki", "Kati ya Afrika, Ulaya na Amerika."],
      "Indian Ocean": ["Bahari ya Hindi", "Bahari iliyo kando ya Kenya."],
      "Southern Ocean": ["Bahari ya Kusini", "Inazunguka Antaktika."],
      "Arctic Ocean": ["Bahari ya Aktiki", "Karibu na Ncha ya Kaskazini."]
    }
  },
  "countries-flags": {
    items: {
      Kenya: ["Kenya", "Nairobi. Bendera nyeusi, nyekundu na kijani."],
      Uganda: ["Uganda", "Kampala. Bendera nyeusi, njano na nyekundu."],
      Tanzania: ["Tanzania", "Dodoma. Bendera ya kijani, njano, nyeusi na bluu."],
      "South Africa": ["Afrika Kusini", "Pretoria. Bendera ya rangi nyingi yenye umbo la Y."],
      Japan: ["Japani", "Tokyo. Bendera nyeupe yenye duara jekundu."]
    }
  },
  counting: {
    items: {
      One: ["Moja", "1 - mpira mmoja."],
      Two: ["Mbili", "2 - mipira miwili."],
      Three: ["Tatu", "3 - mipira mitatu."],
      Four: ["Nne", "4 - mipira minne."],
      Five: ["Tano", "5 - mipira mitano."]
    }
  },
  addition: {
    items: {
      "1 + 1 = 2": ["1 + 1 = 2", "Moja na moja hufanya mbili."],
      "2 + 1 = 3": ["2 + 1 = 3", "Mbili na moja hufanya tatu."],
      "2 + 2 = 4": ["2 + 2 = 4", "Mbili na mbili hufanya nne."],
      "3 + 2 = 5": ["3 + 2 = 5", "Tatu na mbili hufanya tano."]
    }
  },
  "shapes-colours": {
    items: {
      Circle: ["Duara", "Mviringo kama mpira."],
      Square: ["Mraba", "Pande nne sawa."],
      Triangle: ["Pembetatu", "Pande tatu na pembe tatu."],
      Rectangle: ["Mstatili", "Pande mbili ndefu na mbili fupi."],
      Red: ["Nyekundu", "Rangi ya nyanya."],
      Yellow: ["Njano", "Rangi ya jua."]
    }
  },
  "story-time": {
    items: {
      "The Little Lion": ["Simba Mdogo", "Simba mdogo anajifunza kuwa shujaa."],
      "Amina Goes to School": ["Amina Anaanza Shule", "Siku ya kwanza ya Amina shuleni."],
      "The Kind Elephant": ["Tembo Mpole", "Tembo anamsaidia ndege mwenye kiu."],
      "Rain, Rain, Come Again": ["Mvua, Mvua, Nyesha Tena", "Wimbo kuhusu mvua nchini Kenya."]
    }
  }
};

/**
 * Kiswahili is written as it is spoken, so syllables are a better guide than an
 * English-style "KOW" respelling. The penultimate syllable carries the stress
 * and is shown in capitals.
 */
function pronunciationGuide(label) {
  if (!/^[A-Za-z']+$/.test(label) || label.length > 16) return null;

  const syllables = label.toLowerCase().match(/[bcdfghjklmnpqrstvwxyz']*[aeiou]+/g);
  if (!syllables || syllables.length < 2 || syllables.join("") !== label.toLowerCase()) return null;

  const stressed = syllables.length - 2;
  return syllables
    .map((part, index) => (index === stressed ? part.toUpperCase() : part))
    .join("-");
}

function translateItem(item, table) {
  const [label, , emoji] = item;
  const entry = table.items?.[label];
  if (!entry) return null;

  return [entry[0], entry[1], entry[2] || emoji, pronunciationGuide(entry[0])];
}

function translateEntry(slug, entry, table) {
  if (Array.isArray(entry)) {
    return entry.map((item) => translateItem(item, table));
  }

  const groups = entry.groups.map((group) => {
    const meta = table.groups?.[group.title] || {};

    return {
      ...group,
      title: meta.title || group.title,
      description: meta.description || group.description,
      items: group.items.map((item) => translateItem(item, table))
    };
  });

  return { ...entry, groups };
}

const swahili = {};
const skipped = [];

for (const [slug, entry] of Object.entries(english)) {
  const table = SWAHILI[slug];

  if (!table) {
    skipped.push(slug);
    continue;
  }

  const translated = translateEntry(slug, entry, table);
  const items = Array.isArray(translated) ? translated : translated.groups.flatMap((group) => group.items);
  const missing = items.filter((item) => !item);

  if (missing.length > 0) {
    skipped.push(`${slug} (${missing.length} item(s) missing)`);
    continue;
  }

  swahili[slug] = translated;
}

const file = path.join(dir, "lessonContent.sw.json");
await writeFile(file, `${JSON.stringify(swahili, null, 2)}\n`, "utf8");

console.log(`Translated ${Object.keys(swahili).length} of ${Object.keys(english).length} lesson(s).`);

if (skipped.length > 0) {
  console.log(`Not translated: ${skipped.join(", ")}`);
}
