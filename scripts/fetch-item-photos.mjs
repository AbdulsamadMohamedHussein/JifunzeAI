/**
 * Downloads one real photograph per learning card from Wikipedia's pageimages
 * API and stores it in `frontend/public/images/items`, so every lesson works
 * offline. Re-running the script only fetches the pictures that are missing.
 *
 *   node scripts/fetch-item-photos.mjs
 *
 * It prints the rows to add to docs/IMAGE_CREDITS.md.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const outputDir = path.resolve("frontend/public/images/items");
const USER_AGENT = "JifunzeAI/1.0 (offline learning app for children)";

// Local file name -> Wikipedia article whose lead image we want.
const PHOTOS = {
  honey: "Honey",
  tea: "Tea",
  girl: "Girl",
  ball: "Ball",
  sun: "Sun",
  moon: "Moon",
  tree: "Tree",
  backpack: "Backpack",
  sunrise: "Sunrise",
  afternoon: "Afternoon",
  sunset: "Sunset",
  smile: "Smile",
  wave: "Wave (gesture)",
  "prayer-hands": "Añjali Mudrā",
  gift: "Gift",
  "raised-hands": "Classroom",
  hug: "Hug",
  handshake: "Handshake",
  "drinking-water": "Drinking water",
  volunteering: "Volunteering",
  pencil: "Pencil",
  family: "Family",
  teacher: "Teacher",
  elder: "Old age",
  conversation: "Conversation",
  toy: "Toy",
  playground: "Playground",
  teamwork: "Teamwork",
  applause: "Applause",
  handwashing: "Hand washing",
  toothbrush: "Toothbrush",
  bathing: "Bathing",
  clothing: "Clothing",
  "traffic-light": "Traffic light",
  "stranger-danger": "Warning sign",
  ambulance: "Ambulance",
  parent: "Parent",
  nairobi: "Nairobi",
  "kenya-flag": "Flag of Kenya",
  roller: "Lilac-breasted roller",
  language: "Language",
  "mount-kenya": "Mount Kenya",
  "kenya-counties": "Counties of Kenya",
  mombasa: "Mombasa",
  kisumu: "Kisumu",
  "nakuru-lake": "Lake Nakuru",
  "maasai-mara": "Maasai Mara",
  amboseli: "Amboseli National Park",
  diani: "Diani Beach",
  lamu: "Lamu",
  africa: "Africa",
  asia: "Asia",
  europe: "Europe",
  "north-america": "North America",
  "south-america": "South America",
  australia: "Australia",
  antarctica: "Antarctica",
  pacific: "Pacific Ocean",
  atlantic: "Atlantic Ocean",
  "indian-ocean": "Indian Ocean",
  "southern-ocean": "Southern Ocean",
  arctic: "Arctic Ocean",
  "uganda-flag": "Flag of Uganda",
  "tanzania-flag": "Flag of Tanzania",
  "south-africa-flag": "Flag of South Africa",
  "japan-flag": "Flag of Japan",
  orange: "Orange (fruit)",
  window: "Window",
  pyramid: "Egyptian pyramids",
  school: "School",
  rain: "Rain"
};

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, attempt = 1) {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });

  if (!response.ok) {
    if (attempt < 3) {
      await sleep(5000 * attempt);
      return getJson(url, attempt + 1);
    }
    throw new Error(`HTTP ${response.status}`);
  }

  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    if (attempt < 3) {
      await sleep(5000 * attempt);
      return getJson(url, attempt + 1);
    }
    throw new Error("throttled by Wikipedia");
  }
}

async function download(url, attempt = 1) {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });

  if (!response.ok) {
    if (attempt < 3) {
      await sleep(4000 * attempt);
      return download(url, attempt + 1);
    }
    throw new Error(`HTTP ${response.status}`);
  }

  return {
    buffer: Buffer.from(await response.arrayBuffer()),
    type: response.headers.get("content-type") || ""
  };
}

async function pictureFor(article) {
  const api = "https://en.wikipedia.org/w/api.php";
  const query = `?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=720&titles=${encodeURIComponent(article)}`;
  const data = await getJson(api + query);
  const pages = data?.query?.pages || {};

  for (const page of Object.values(pages)) {
    if (page.thumbnail?.source) return page.thumbnail.source.split("?")[0];
  }

  return null;
}

const rows = [];
const failures = [];

await mkdir(outputDir, { recursive: true });

for (const [name, article] of Object.entries(PHOTOS)) {
  const jpg = path.join(outputDir, `${name}.jpg`);
  const png = path.join(outputDir, `${name}.png`);

  if (await exists(jpg)) {
    rows.push(`| ${name}.jpg | https://en.wikipedia.org/wiki/${encodeURIComponent(article).replace(/%20/g, "_")} |`);
    continue;
  }
  if (await exists(png)) {
    rows.push(`| ${name}.png | https://en.wikipedia.org/wiki/${encodeURIComponent(article).replace(/%20/g, "_")} |`);
    continue;
  }

  try {
    const url = await pictureFor(article);
    if (!url) {
      failures.push(`${name} (no picture on "${article}")`);
      continue;
    }

    const { buffer, type } = await download(url);
    const extension = type.includes("png") ? "png" : "jpg";

    await writeFile(path.join(outputDir, `${name}.${extension}`), buffer);
    rows.push(`| ${name}.${extension} | https://en.wikipedia.org/wiki/${encodeURIComponent(article).replace(/%20/g, "_")} |`);
    console.log(`saved ${name}.${extension} (${Math.round(buffer.length / 1024)} KB)`);

    await sleep(1600);
  } catch (error) {
    failures.push(`${name} (${error.message})`);
  }
}

console.log("\n| File | Source article |");
console.log("| --- | --- |");
console.log(rows.join("\n"));

if (failures.length > 0) {
  console.log(`\nSkipped ${failures.length}: ${failures.join(", ")}`);
}



