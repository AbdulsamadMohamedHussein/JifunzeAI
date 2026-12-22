/**
 * Interface languages. Kiswahili strings are written for the same short,
 * friendly tone as English; missing keys fall back to English so the app never
 * shows a blank label.
 */
export const LANGUAGES = [
  { code: "en", label: "English", short: "EN" },
  { code: "sw", label: "Kiswahili", short: "SW" }
];

const EN = {
  "status.ready": "Ready to learn",
  "status.offline": "Server offline",
  "stars": "Stars",
  "parents": "Parents",
  "nav.home": "Home",
  "nav.reading": "Reading",
  "nav.writing": "Writing",
  "nav.pictures": "Pictures",
  "nav.speaking": "Speaking",
  "nav.manners": "Manners",
  "nav.kenya": "Kenya",
  "nav.world": "World",
  "nav.mathematics": "Maths",
  "nav.stories": "Stories",
  "nav.ai-teacher": "AI Teacher",
  "home.continue": "Continue learning",
  "home.start": "Start learning",
  "home.tryNew": "Try something new",
  "home.todaysGoal": "Today's goal",
  "home.streak": "day streak",
  "home.chooseArea": "Choose a learning area",
  "home.everyColour": "Every colour is a new adventure.",
  "lesson.start": "Start this lesson",
  "lesson.back": "Back to",
  "lesson.finish": "I finished this lesson",
  "player.discover": "Look",
  "player.listen": "Listen",
  "player.practise": "Practise",
  "player.challenge": "Challenge",
  "player.celebrate": "Stars",
  "content.englishFallback":
    "The Kiswahili version of this lesson is coming soon, so it is shown in English."
};

const SW = {
  "status.ready": "Tayari kujifunza",
  "status.offline": "Seva haipatikani",
  "stars": "Nyota",
  "parents": "Wazazi",
  "nav.home": "Nyumbani",
  "nav.reading": "Kusoma",
  "nav.writing": "Kuandika",
  "nav.pictures": "Picha",
  "nav.speaking": "Kuzungumza",
  "nav.manners": "Tabia",
  "nav.kenya": "Kenya",
  "nav.world": "Dunia",
  "nav.mathematics": "Hisabati",
  "nav.stories": "Hadithi",
  "nav.ai-teacher": "Mwalimu AI",
  "home.continue": "Endelea kujifunza",
  "home.start": "Anza kujifunza",
  "home.tryNew": "Jaribu kitu kipya",
  "home.todaysGoal": "Lengo la leo",
  "home.streak": "siku mfululizo",
  "home.chooseArea": "Chagua eneo la kujifunza",
  "home.everyColour": "Kila rangi ni safari mpya.",
  "lesson.start": "Anza somo hili",
  "lesson.back": "Rudi",
  "lesson.finish": "Nimemaliza somo hili",
  "player.discover": "Angalia",
  "player.listen": "Sikiliza",
  "player.practise": "Fanya mazoezi",
  "player.challenge": "Changamoto",
  "player.celebrate": "Nyota",
  "content.englishFallback":
    "Toleo la Kiswahili la somo hili linakuja hivi karibuni, kwa hiyo linaonyeshwa kwa Kiingereza."
};

const DICTIONARIES = { en: EN, sw: SW };

export function getStrings(language) {
  const dictionary = DICTIONARIES[language] || EN;

  return (key) => dictionary[key] ?? EN[key] ?? "";
}
