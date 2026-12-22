/**
 * The AI teacher is a scripted, offline conversation — not a language model.
 *
 * A 4–7 year old must never be exposed to free-form generated text, a
 * microphone stream, or a network call, so the teacher can only say the words
 * written here. Every step has exactly one kind answer, and a gentle correction
 * for the other choices.
 *
 * The same speech engine that reads lesson sentences reads these lines, which
 * keeps one voice across the whole app.
 */

export const TEACHER_TOPICS = [
  { id: "greetings", emoji: "👋", photo: "/images/items/wave.jpg", labelKey: "teacher.topic.greetings" },
  { id: "animals", emoji: "🦁", photo: "/images/animals/lion.jpg", labelKey: "teacher.topic.animals" },
  { id: "counting", emoji: "🔢", photo: "/images/items/ball.jpg", labelKey: "teacher.topic.counting" },
  { id: "manners", emoji: "💛", photo: "/images/items/smile.jpg", labelKey: "teacher.topic.manners" }
];

/** Each step: ask (the question), choices, right (index), yes, no. */
const SCRIPTS = {
  greetings: [
    {
      ask: {
        en: "Hello! I am your teacher. Can you say hello to me?",
        sw: "Habari! Mimi ni mwalimu wako. Unaweza kuniambia habari?"
      },
      choices: [
        { en: "Hello, teacher!", sw: "Habari, mwalimu!" },
        { en: "Goodbye, teacher!", sw: "Kwaheri, mwalimu!" }
      ],
      right: 0,
      yes: {
        en: "Very good! Hello is a kind word.",
        sw: "Vizuri sana! Habari ni neno la upole."
      },
      no: {
        en: "Almost. We say hello when we meet someone.",
        sw: "Karibu. Tunasema habari tunapokutana na mtu."
      }
    },
    {
      ask: { en: "It is morning. What do we say?", sw: "Ni asubuhi. Tunasema nini?" },
      choices: [
        { en: "Good morning!", sw: "Habari za asubuhi!" },
        { en: "Good night!", sw: "Habari za usiku!" }
      ],
      right: 0,
      yes: {
        en: "Yes! Good morning is for the morning.",
        sw: "Ndiyo! Habari za asubuhi ni za asubuhi."
      },
      no: {
        en: "Good night is for bedtime. In the morning we say good morning.",
        sw: "Habari za usiku ni za kulala. Asubuhi tunasema habari za asubuhi."
      }
    },
    {
      ask: {
        en: "Someone helped you. What do you say?",
        sw: "Mtu amekusaidia. Unasema nini?"
      },
      choices: [
        { en: "Thank you!", sw: "Asante!" },
        { en: "Give me more!", sw: "Nipe zaidi!" }
      ],
      right: 0,
      yes: { en: "Wonderful manners!", sw: "Tabia nzuri sana!" },
      no: {
        en: "We say thank you when someone helps us.",
        sw: "Tunasema asante mtu anapokusaidia."
      }
    },
    {
      ask: {
        en: "I would like to know you. Say: my name is ...",
        sw: "Ningependa kukujua. Sema: jina langu ni ..."
      },
      choices: [
        { en: "My name is Amina.", sw: "Jina langu ni Amina." },
        { en: "I am sleepy.", sw: "Nina usingizi." }
      ],
      right: 0,
      yes: {
        en: "Nice to meet you, Amina!",
        sw: "Nimefurahi kukutana nawe, Amina!"
      },
      no: {
        en: "Let us try again: my name is ...",
        sw: "Tujaribu tena: jina langu ni ..."
      }
    },
    {
      ask: {
        en: "Now you are leaving. What do you say?",
        sw: "Sasa unaondoka. Unasema nini?"
      },
      choices: [
        { en: "Goodbye, teacher!", sw: "Kwaheri, mwalimu!" },
        { en: "Hello again!", sw: "Habari tena!" }
      ],
      right: 0,
      yes: { en: "Goodbye! See you soon.", sw: "Kwaheri! Tutaonana hivi karibuni." },
      no: {
        en: "We say goodbye when we leave.",
        sw: "Tunasema kwaheri tunapoondoka."
      }
    }
  ],

  animals: [
    {
      ask: {
        en: "Which animal says moo and gives us milk?",
        sw: "Mnyama gani anasema moo na anatupa maziwa?"
      },
      choices: [
        { en: "The cow", sw: "Ng'ombe" },
        { en: "The lion", sw: "Simba" }
      ],
      right: 0,
      yes: { en: "Yes! The cow gives us milk.", sw: "Ndiyo! Ng'ombe anatupa maziwa." },
      no: {
        en: "The lion roars. The cow says moo.",
        sw: "Simba ananguruma. Ng'ombe anasema moo."
      }
    },
    {
      ask: {
        en: "Which animal has a very long neck?",
        sw: "Mnyama gani ana shingo ndefu sana?"
      },
      choices: [
        { en: "The giraffe", sw: "Twiga" },
        { en: "The elephant", sw: "Tembo" }
      ],
      right: 0,
      yes: { en: "Yes! The giraffe has a long neck.", sw: "Ndiyo! Twiga ana shingo ndefu." },
      no: {
        en: "The elephant has a long trunk, not a long neck.",
        sw: "Tembo ana mkonga mrefu, si shingo ndefu."
      }
    },
    {
      ask: {
        en: "Which animal is the king of the animals?",
        sw: "Mnyama gani ni mfalme wa wanyama?"
      },
      choices: [
        { en: "The lion", sw: "Simba" },
        { en: "The goat", sw: "Mbuzi" }
      ],
      right: 0,
      yes: { en: "Yes! The lion is the king.", sw: "Ndiyo! Simba ni mfalme." },
      no: {
        en: "The goat lives at home. The lion is the king.",
        sw: "Mbuzi anaishi nyumbani. Simba ni mfalme."
      }
    },
    {
      ask: { en: "Which animal lives in water?", sw: "Mnyama gani anaishi majini?" },
      choices: [
        { en: "The fish", sw: "Samaki" },
        { en: "The cat", sw: "Paka" }
      ],
      right: 0,
      yes: { en: "Yes! Fish live in water.", sw: "Ndiyo! Samaki wanaishi majini." },
      no: {
        en: "Cats do not like water. Fish live in water.",
        sw: "Paka hawapendi maji. Samaki wanaishi majini."
      }
    },
    {
      ask: {
        en: "Which bird runs fast but cannot fly?",
        sw: "Ndege gani hukimbia kwa kasi lakini hawezi kuruka?"
      },
      choices: [
        { en: "The ostrich", sw: "Mbuni" },
        { en: "The chicken", sw: "Kuku" }
      ],
      right: 0,
      yes: { en: "Yes! The ostrich runs very fast.", sw: "Ndiyo! Mbuni hukimbia sana." },
      no: {
        en: "Chickens can flap a little. The ostrich cannot fly.",
        sw: "Kuku huruka kidogo. Mbuni hawezi kuruka."
      }
    }
  ],

  counting: [
    {
      ask: {
        en: "Let us count: one, two ... what comes next?",
        sw: "Tuhesabu: moja, mbili ... kinachofuata ni nini?"
      },
      choices: [
        { en: "Three", sw: "Tatu" },
        { en: "Five", sw: "Tano" }
      ],
      right: 0,
      yes: { en: "Yes! One, two, three!", sw: "Ndiyo! Moja, mbili, tatu!" },
      no: { en: "After two comes three.", sw: "Baada ya mbili inakuja tatu." }
    },
    {
      ask: { en: "How many eyes do you have?", sw: "Una macho mangapi?" },
      choices: [
        { en: "Two", sw: "Mawili" },
        { en: "Three", sw: "Matatu" }
      ],
      right: 0,
      yes: { en: "Yes! You have two eyes.", sw: "Ndiyo! Una macho mawili." },
      no: { en: "Look in a mirror: one, two eyes.", sw: "Angalia kwenye kioo: jicho moja, mawili." }
    },
    {
      ask: { en: "How many legs does a chicken have?", sw: "Kuku ana miguu mingapi?" },
      choices: [
        { en: "Two", sw: "Miwili" },
        { en: "Four", sw: "Minne" }
      ],
      right: 0,
      yes: { en: "Yes! A chicken has two legs.", sw: "Ndiyo! Kuku ana miguu miwili." },
      no: { en: "A dog has four legs. A chicken has two.", sw: "Mbwa ana miguu minne. Kuku ana miwili." }
    },
    {
      ask: {
        en: "Two mangoes and one more mango. How many?",
        sw: "Maembe mawili na embe moja zaidi. Ni mangapi?"
      },
      choices: [
        { en: "Three", sw: "Matatu" },
        { en: "Four", sw: "Manne" }
      ],
      right: 0,
      yes: { en: "Yes! Two and one make three.", sw: "Ndiyo! Mawili na moja ni matatu." },
      no: { en: "Count them: one, two, three.", sw: "Yahesabu: moja, mbili, tatu." }
    },
    {
      ask: { en: "What number comes after four?", sw: "Namba gani inakuja baada ya nne?" },
      choices: [
        { en: "Five", sw: "Tano" },
        { en: "One", sw: "Moja" }
      ],
      right: 0,
      yes: { en: "Yes! After four comes five.", sw: "Ndiyo! Baada ya nne inakuja tano." },
      no: { en: "Four, then five.", sw: "Nne, kisha tano." }
    }
  ],

  manners: [
    {
      ask: {
        en: "Your friend gives you a pencil. What do you say?",
        sw: "Rafiki yako anakupa penseli. Unasema nini?"
      },
      choices: [
        { en: "Thank you.", sw: "Asante." },
        { en: "That is mine now!", sw: "Hii ni yangu sasa!" }
      ],
      right: 0,
      yes: { en: "Lovely manners!", sw: "Tabia nzuri!" },
      no: {
        en: "We say thank you when we receive something.",
        sw: "Tunasema asante tunapopokea kitu."
      }
    },
    {
      ask: {
        en: "You want water. Which words are polite?",
        sw: "Unataka maji. Maneno gani ni ya heshima?"
      },
      choices: [
        { en: "May I have water, please?", sw: "Tafadhali naomba maji?" },
        { en: "Water now!", sw: "Maji sasa hivi!" }
      ],
      right: 0,
      yes: {
        en: "Perfect! Please is a kind word.",
        sw: "Vizuri! Tafadhali ni neno la heshima."
      },
      no: { en: "Please makes the request gentle.", sw: "Tafadhali hufanya ombi liwe la upole." }
    },
    {
      ask: {
        en: "You bump into someone by mistake. What do you say?",
        sw: "Umegusa mtu kwa bahati mbaya. Unasema nini?"
      },
      choices: [
        { en: "I am sorry.", sw: "Samahani." },
        { en: "Move away!", sw: "Ondoka hapa!" }
      ],
      right: 0,
      yes: {
        en: "Yes. Saying sorry heals feelings.",
        sw: "Ndiyo. Kusema samahani hutuliza hisia."
      },
      no: { en: "We say sorry when we make a mistake.", sw: "Tunasema samahani tunapokosea." }
    },
    {
      ask: {
        en: "Your friend is sad. What can you do?",
        sw: "Rafiki yako ana huzuni. Unaweza kufanya nini?"
      },
      choices: [
        { en: "Ask if they are okay.", sw: "Muulize kama ana hali nzuri." },
        { en: "Laugh at them.", sw: "Mcheke." }
      ],
      right: 0,
      yes: { en: "Kind! Asking shows you care.", sw: "Upole! Kuuliza kunaonyesha unajali." },
      no: { en: "Laughing hurts. Asking helps.", sw: "Kucheka kuumiza. Kuuliza kunasaidia." }
    },
    {
      ask: {
        en: "Two children want the same toy. What is fair?",
        sw: "Watoto wawili wanataka kitu kimoja cha kuchezea. Nini ni haki?"
      },
      choices: [
        { en: "Take turns.", sw: "Badilishana zamu." },
        { en: "Keep it all day.", sw: "Kichukue siku nzima." }
      ],
      right: 0,
      yes: { en: "Yes! Taking turns is fair.", sw: "Ndiyo! Kubadilishana zamu ni haki." },
      no: {
        en: "Keeping it all day is not fair. Taking turns gives both children a go.",
        sw: "Kukichukua siku nzima si haki. Kubadilishana zamu huwapa watoto wote nafasi."
      }
    }
  ]
};

export function teacherScript(topicId) {
  return SCRIPTS[topicId] || [];
}

/** Reads a bilingual line in the language the child is using. */
export function lineIn(value, language) {
  if (!value) return "";
  return value[language] || value.en;
}

export function isRight(step, choiceIndex) {
  return step?.right === choiceIndex;
}
