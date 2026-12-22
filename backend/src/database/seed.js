const { execute, queryOne, transaction } = require("./connection");

const englishContent = require("./content/lessonContent.en.json");
const swahiliContent = require("./content/lessonContent.sw.json");

const CONTENT_BY_LANGUAGE = {
  en: englishContent,
  sw: swahiliContent
};

const languages = [
  { code: "en", name: "English", isDefault: 1 },
  { code: "sw", name: "Kiswahili", isDefault: 0 }
];

const categories = [
  ["reading", "Reading Academy", "Letters, sounds and reading practice.", "📖", "#E8F0FF", 1],
  ["writing", "Writing Academy", "Tracing, spelling and sentence building.", "✍️", "#FFF0E5", 2],
  ["pictures", "Picture Learning", "Name everyday objects, animals and fruits.", "🖼️", "#E6F8EE", 3],
  ["speaking", "Speaking Academy", "Greetings, polite words and conversations.", "🗣️", "#F4EAFE", 4],
  ["manners", "Good Manners", "Kindness, sharing, hygiene and safety.", "💚", "#FFEAF0", 5],
  ["kenya", "Discover Kenya", "Symbols, counties, wildlife and places.", "🇰🇪", "#FFF1E5", 6],
  ["world", "World Explorer", "Continents, oceans and countries.", "🌍", "#E7F4FF", 7],
  ["mathematics", "Mathematics", "Counting, adding, shapes and colours.", "🔢", "#F0EDFF", 8],
  ["stories", "Songs & Stories", "Listen, sing along and read stories.", "🎵", "#FFF6D9", 9]
];

const lessons = [
  ["reading", "alphabet", "My First Alphabet", "Letter names, sounds and example words from A to Z.", 4, 5, 1, 10, "📖", 1],
  ["reading", "phonics", "Phonics Adventure", "Beginning sounds and simple blending.", 5, 6, 2, 12, "🔤", 1],
  ["reading", "word-building", "Word Building", "Build simple words such as CAT, DOG and SUN.", 6, 7, 3, 15, "🧩", 0],
  ["reading", "reading-practice", "Reading Practice", "Read short phrases and age-appropriate sentences.", 6, 7, 3, 15, "📚", 0],
  ["writing", "letter-tracing", "Letter Tracing", "Trace uppercase and lowercase letters.", 4, 6, 1, 10, "✏️", 1],
  ["writing", "number-writing", "Number Writing", "Write numbers from 0 to 20.", 5, 7, 2, 10, "🔢", 1],
  ["writing", "sentence-building", "Sentence Building", "Arrange words into a simple sentence.", 6, 7, 3, 15, "📝", 0],
  ["pictures", "animals", "Animals Around Us", "Domestic animals, wild animals, birds and insects.", 4, 7, 1, 10, "🐘", 1],
  ["pictures", "fruits-vegetables", "Fruits and Vegetables", "Names, colours and healthy eating.", 4, 6, 1, 10, "🍎", 1],
  ["pictures", "everyday-objects", "Everyday Objects", "Familiar objects at home and at school.", 4, 7, 1, 10, "🎒", 1],
  ["pictures", "transport", "Transport Academy", "Cars, buses, trains, aeroplanes and ships.", 5, 7, 2, 10, "🚌", 1],
  ["speaking", "greetings", "Greetings and Introductions", "Say hello and introduce yourself politely.", 4, 6, 1, 10, "👋", 1],
  ["speaking", "polite-words", "Polite Words", "Please, thank you, excuse me and sorry.", 4, 7, 1, 8, "💬", 1],
  ["speaking", "conversations", "Daily Conversations", "Practise short conversations with friends and adults.", 6, 7, 2, 12, "🤝", 0],
  ["manners", "kindness", "Respect and Kindness", "Show respect to parents, teachers and friends.", 4, 7, 1, 10, "💚", 1],
  ["manners", "sharing", "Sharing and Cooperation", "Share toys, take turns and work together.", 4, 7, 1, 10, "🤲", 1],
  ["manners", "hygiene", "Personal Hygiene", "Brush teeth, wash hands and stay clean.", 4, 6, 1, 10, "🧼", 1],
  ["manners", "safety", "Safety Awareness", "Road safety and asking a trusted adult for help.", 5, 7, 2, 12, "🛟", 1],
  ["kenya", "kenya-symbols", "Kenya Symbols and Flag", "The flag, anthem, coat of arms and capital city.", 5, 7, 2, 12, "🇰🇪", 1],
  ["kenya", "counties", "Counties of Kenya", "Explore the 47 counties and where they are.", 6, 7, 3, 15, "🗺️", 0],
  ["kenya", "wildlife", "Kenyan Wildlife", "Lions, elephants, giraffes, zebras and rhinos.", 4, 7, 1, 10, "🦁", 1],
  ["kenya", "tourist-attractions", "Tourist Attractions", "Maasai Mara, Diani Beach, Lamu and more.", 6, 7, 2, 12, "🏞️", 0],
  ["world", "continents", "Seven Continents", "Africa, Asia, Europe, the Americas and Oceania.", 5, 7, 1, 10, "🌍", 1],
  ["world", "oceans", "Five Oceans", "Pacific, Atlantic, Indian, Southern and Arctic.", 5, 7, 1, 10, "🌊", 1],
  ["world", "countries-flags", "Countries and Flags", "Famous countries, flags and capital cities.", 6, 7, 2, 12, "🏳️", 0],
  ["mathematics", "counting", "Counting Adventure", "Count objects from one to twenty.", 4, 5, 1, 10, "🔢", 1],
  ["mathematics", "addition", "Adding Up", "Add small numbers using pictures.", 6, 7, 2, 12, "➕", 1],
  ["mathematics", "shapes-colours", "Shapes and Colours", "Circles, squares, triangles and colours.", 4, 6, 1, 10, "🔷", 1],
  ["stories", "story-time", "Story Time", "Listen to short stories and answer questions.", 4, 7, 1, 12, "📚", 1]
];

/**
 * Inserts the static learning catalogue once.
 * Uses natural keys so restarting the server never duplicates rows.
 */
function seed() {
  transaction(() => {
    for (const language of languages) {
      execute(
        "INSERT INTO languages (code, name, is_default) VALUES (?, ?, ?) ON CONFLICT(code) DO NOTHING",
        [language.code, language.name, language.isDefault]
      );
    }

    for (const [slug, name, description, icon, color, sortOrder] of categories) {
      execute(
        `INSERT INTO lesson_categories (slug, name, description, icon, color, sort_order)
         VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(slug) DO NOTHING`,
        [slug, name, description, icon, color, sortOrder]
      );
    }

    for (const lesson of lessons) {
      const [categorySlug, slug, title, description, ageMin, ageMax, difficulty, duration, icon, offline] = lesson;
      const category = queryOne("SELECT id FROM lesson_categories WHERE slug = ?", [categorySlug]);
      if (!category) continue;

      execute(
        `INSERT INTO lessons
           (category_id, slug, title, description, age_min, age_max, difficulty, duration_minutes, icon, is_offline_ready)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(category_id, slug) DO NOTHING`,
        [category.id, slug, title, description, ageMin, ageMax, difficulty, duration, icon, offline]
      );
    }

    // Lesson content per language. Upserted so content fixes reach an existing
    // installation without touching a child's progress.
    for (const [language, catalog] of Object.entries(CONTENT_BY_LANGUAGE)) {
      for (const [slug, payload] of Object.entries(catalog)) {
        const lesson = queryOne("SELECT id FROM lessons WHERE slug = ?", [slug]);
        if (!lesson) continue;

        execute(
          `INSERT INTO lesson_content (lesson_id, language_code, payload)
           VALUES (?, ?, ?)
           ON CONFLICT(lesson_id, language_code)
           DO UPDATE SET payload = excluded.payload, updated_at = datetime('now')`,
          [lesson.id, language, JSON.stringify(payload)]
        );
      }
    }
  });
}

module.exports = { seed };
