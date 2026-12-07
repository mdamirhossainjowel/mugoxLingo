import type { Unit } from "@/types/course";

/**
 * Grammar units, added to the end of the Spanish, Chinese, Japanese and Korean courses.
 * Reading tokens: {汉字|pinyin}, {text|romaji|ja}, {text|romanization|ko}.
 */
const t = (hanzi: string, pinyin: string) => `{${hanzi}|${pinyin}}`;
const j = (text: string, romaji: string) => `{${text}|${romaji}|ja}`;
const k = (text: string, rom: string) => `{${text}|${rom}|ko}`;

// ---------- Spanish ----------
const esUnit: Unit = {
  id: "es-ug", title: "Grammar and shopping",
  lessons: [
    {
      id: "es-grammar-1", title: "Articles: el, la, los, las", objective: "Choose the right word for “the” in Spanish.",
      vocab: [{ term: "el gato", meaning: "The cat" }, { term: "la mesa", meaning: "The table" }, { term: "los libros", meaning: "The books" }, { term: "las casas", meaning: "The houses" }],
      exercises: [
        { id: "ga-1", type: "mcq", prompt: "Which word means “the” before a masculine singular noun?", choices: ["el", "la", "los", "las"], answer: 0, explain: "“El” goes with masculine singular nouns: el gato, el libro." },
        { id: "ga-2", type: "mcq", prompt: "Which word goes with “casa” (house)?", choices: ["la", "el", "los"], answer: 0, explain: "“Casa” is feminine, so it takes “la”: la casa." },
        { id: "ga-3", type: "mcq", prompt: "What does “los libros” mean?", choices: ["The books", "The book", "The houses", "The tables"], answer: 0 },
        { id: "ga-4", type: "fill", prompt: "I see the cat", before: "Yo veo", after: "gato.", choices: ["el", "la", "los"], answer: 0 },
        { id: "ga-5", type: "fill", prompt: "I see the houses", before: "Yo veo", after: "casas.", choices: ["las", "los", "la"], answer: 0, explain: "Feminine plural nouns take “las”." },
        { id: "ga-6", type: "match", prompt: "Match each article to its use", pairs: [
          { left: "el", right: "the (masculine, one)" }, { left: "la", right: "the (feminine, one)" },
          { left: "los", right: "the (masculine, many)" }, { left: "las", right: "the (feminine, many)" }] },
        { id: "ga-7", type: "build", prompt: "Translate: The cat is here", tiles: ["El", "gato", "está", "aquí", "la", "casa"], answer: ["El", "gato", "está", "aquí"] },
        { id: "ga-8", type: "translate", prompt: "Translate: The book", accepted: ["El libro"] },
        { id: "ga-9", type: "translate", prompt: "Translate: The houses", accepted: ["Las casas"] },
      ],
    },
    {
      id: "es-grammar-2", title: "The verb ser (to be)", objective: "Say who or what someone is with “ser”.",
      vocab: [{ term: "Soy", meaning: "I am" }, { term: "Eres", meaning: "You are" }, { term: "Es", meaning: "He or she is" }, { term: "Somos", meaning: "We are" }, { term: "Son", meaning: "They are" }],
      exercises: [
        { id: "gs-1", type: "mcq", prompt: "What does “soy” mean?", choices: ["I am", "You are", "We are", "They are"], answer: 0 },
        { id: "gs-2", type: "mcq", prompt: "How do you say “You are” (informal)?", choices: ["Eres", "Es", "Soy", "Somos"], answer: 0 },
        { id: "gs-3", type: "mcq", prompt: "Which sentence is correct?", choices: ["Yo soy Ana", "Yo es Ana", "Yo eres Ana"], answer: 0, explain: "“Yo” (I) goes with “soy”." },
        { id: "gs-4", type: "fill", prompt: "We are friends", before: "Nosotros", after: "amigos.", choices: ["somos", "son", "soy"], answer: 0 },
        { id: "gs-5", type: "fill", prompt: "They are students", before: "Ellos", after: "estudiantes.", choices: ["son", "somos", "es"], answer: 0 },
        { id: "gs-6", type: "match", prompt: "Match each form to its meaning", pairs: [
          { left: "Soy", right: "I am" }, { left: "Eres", right: "You are" }, { left: "Es", right: "He or she is" }, { left: "Somos", right: "We are" }] },
        { id: "gs-7", type: "build", prompt: "Translate: She is a teacher", tiles: ["Ella", "es", "profesora", "soy", "somos"], answer: ["Ella", "es", "profesora"] },
        { id: "gs-8", type: "translate", prompt: "Translate: I am a student", accepted: ["Soy estudiante", "Soy un estudiante", "Soy una estudiante"] },
        { id: "gs-9", type: "translate", prompt: "Translate: We are friends", accepted: ["Somos amigos", "Somos amigas"] },
      ],
    },
    {
      id: "es-shopping-1", title: "Shopping", objective: "Ask the price and talk about buying.",
      vocab: [{ term: "La tienda", meaning: "The shop" }, { term: "El dinero", meaning: "The money" }, { term: "Barato", meaning: "Cheap" }, { term: "Caro", meaning: "Expensive" }, { term: "¿Cuánto cuesta?", meaning: "How much does it cost?" }, { term: "Comprar", meaning: "To buy" }],
      exercises: [
        { id: "gh-1", type: "mcq", prompt: "What does “barato” mean?", choices: ["Cheap", "Expensive", "Big", "New"], answer: 0 },
        { id: "gh-2", type: "mcq", prompt: "How do you say “Expensive”?", choices: ["Caro", "Barato", "Tienda", "Dinero"], answer: 0 },
        { id: "gh-3", type: "mcq", prompt: "What does “¿Cuánto cuesta?” mean?", choices: ["How much does it cost?", "Where is the shop?", "What time is it?", "How are you?"], answer: 0 },
        { id: "gh-4", type: "match", prompt: "Match each word to its meaning", pairs: [
          { left: "La tienda", right: "The shop" }, { left: "El dinero", right: "The money" }, { left: "Comprar", right: "To buy" }, { left: "Caro", right: "Expensive" }] },
        { id: "gh-5", type: "fill", prompt: "How much does it cost?", before: "¿", after: "?", choices: ["Cuánto cuesta", "Cómo estás", "Dónde está"], answer: 0 },
        { id: "gh-6", type: "build", prompt: "Translate: I want to buy bread", tiles: ["Quiero", "comprar", "pan", "tienda"], answer: ["Quiero", "comprar", "pan"] },
        { id: "gh-7", type: "translate", prompt: "Translate: The shop", accepted: ["La tienda"] },
        { id: "gh-8", type: "translate", prompt: "Translate: Cheap", accepted: ["Barato", "Barata"] },
      ],
    },
  ],
};

// ---------- Chinese ----------
const [ma, shi, ni] = [t("吗", "ma"), t("是", "shì"), t("你", "nǐ")];
const [wo, bu, bu2, mei, you, hao] = [t("我", "wǒ"), t("不", "bù"), t("不", "bú"), t("没", "méi"), t("有", "yǒu"), t("好", "hǎo")];
const [xuesheng, laoshi, he, cha, shui] = [t("学生", "xué shēng"), t("老师", "lǎo shī"), t("喝", "hē"), t("茶", "chá"), t("水", "shuǐ")];
const zhUnit: Unit = {
  id: "zh-ug", title: "Grammar basics",
  lessons: [
    {
      id: "zh-grammar-1", title: "Yes/no questions with 吗", objective: "Ask yes/no questions with 吗.",
      vocab: [{ term: t("你是学生吗", "nǐ shì xué shēng ma"), meaning: "Are you a student?" }, { term: t("我是学生", "wǒ shì xué shēng"), meaning: "I am a student" }, { term: t("你好吗", "nǐ hǎo ma"), meaning: "How are you?" }, { term: t("我很好", "wǒ hěn hǎo"), meaning: "I am very well" }, { term: t("你喝茶吗", "nǐ hē chá ma"), meaning: "Do you drink tea?" }],
      exercises: [
        { id: "zq-1", type: "mcq", prompt: `What does “${ma}” do at the end of a sentence?`, choices: ["It turns a statement into a yes/no question", "It makes the sentence negative", "It puts the sentence in the past", "It means “very”"], answer: 0, explain: "Put 吗 at the end of a statement to ask a yes/no question: 你是学生 → 你是学生吗？" },
        { id: "zq-2", type: "mcq", prompt: `What does “${t("你好吗", "nǐ hǎo ma")}” mean?`, choices: ["How are you?", "Where are you?", "Who are you?", "What is your name?"], answer: 0 },
        { id: "zq-3", type: "fill", prompt: "Are you a student?", before: `${ni}${shi}${xuesheng}`, after: "?", choices: [ma, bu, t("很", "hěn")], answer: 0 },
        { id: "zq-4", type: "fill", prompt: "Do you drink tea?", before: `${ni}${he}${cha}`, after: "?", choices: [ma, t("呢", "ne"), t("的", "de")], answer: 0 },
        { id: "zq-5", type: "match", prompt: "Match each sentence to its meaning", pairs: [
          { left: t("你好吗", "nǐ hǎo ma"), right: "How are you?" }, { left: t("我很好", "wǒ hěn hǎo"), right: "I am very well" },
          { left: t("你是学生吗", "nǐ shì xué shēng ma"), right: "Are you a student?" }, { left: t("我是学生", "wǒ shì xué shēng"), right: "I am a student" }] },
        { id: "zq-6", type: "build", prompt: "Translate: Are you a teacher?", tiles: [ni, shi, laoshi, ma, xuesheng], answer: [ni, shi, laoshi, ma] },
        { id: "zq-7", type: "build", prompt: "Translate: Do you drink tea?", tiles: [ni, he, cha, ma, shui], answer: [ni, he, cha, ma] },
        { id: "zq-8", type: "translate", prompt: "Translate: I am a student", accepted: ["我是学生", "wǒ shì xué shēng", "wǒ shì xuéshēng"] },
        { id: "zq-9", type: "translate", prompt: "Translate: How are you?", accepted: ["你好吗", "nǐ hǎo ma"] },
      ],
    },
    {
      id: "zh-grammar-2", title: "Saying no: 不 and 没", objective: "Make sentences negative with 不 and 没.",
      vocab: [{ term: t("我不是学生", "wǒ bú shì xué shēng"), meaning: "I am not a student" }, { term: t("我不喝茶", "wǒ bù hē chá"), meaning: "I do not drink tea" }, { term: t("我有水", "wǒ yǒu shuǐ"), meaning: "I have water" }, { term: t("我没有水", "wǒ méi yǒu shuǐ"), meaning: "I do not have water" }],
      exercises: [
        { id: "zn-1", type: "mcq", prompt: `Which word makes “${shi}” negative?`, choices: [bu, mei, ma, t("很", "hěn")], answer: 0, explain: "Use 不 before 是: 我不是学生. Before a fourth tone, 不 is said and written bú." },
        { id: "zn-2", type: "mcq", prompt: `Which word makes “${you}” negative?`, choices: [mei, bu, ma], answer: 0, explain: "Use 没 before 有: 我没有水. Never say 不有." },
        { id: "zn-3", type: "mcq", prompt: `What does “${t("我不喝茶", "wǒ bù hē chá")}” mean?`, choices: ["I do not drink tea", "I drink tea", "Do you drink tea?", "I have tea"], answer: 0 },
        { id: "zn-4", type: "fill", prompt: "I am not a student", before: wo, after: `${shi}${xuesheng}`, choices: [bu2, mei, ma], answer: 0 },
        { id: "zn-5", type: "fill", prompt: "I do not have water", before: wo, after: `${you}${shui}`, choices: [mei, bu, ma], answer: 0 },
        { id: "zn-6", type: "match", prompt: "Match each sentence to its meaning", pairs: [
          { left: t("我是学生", "wǒ shì xué shēng"), right: "I am a student" }, { left: t("我不是学生", "wǒ bú shì xué shēng"), right: "I am not a student" },
          { left: t("我有水", "wǒ yǒu shuǐ"), right: "I have water" }, { left: t("我没有水", "wǒ méi yǒu shuǐ"), right: "I do not have water" }] },
        { id: "zn-7", type: "build", prompt: "Translate: I do not drink tea", tiles: [wo, bu, he, cha, mei], answer: [wo, bu, he, cha] },
        { id: "zn-8", type: "build", prompt: "Translate: I do not have tea", tiles: [wo, mei, you, cha, bu], answer: [wo, mei, you, cha] },
        { id: "zn-9", type: "translate", prompt: "Translate: I do not have water", accepted: ["我没有水", "wǒ méi yǒu shuǐ", "wǒ méiyǒu shuǐ"] },
      ],
    },
  ],
};
void hao;

// ---------- Japanese ----------
const [WA, KA, DESU, KORE, MIZU, RINGO] = [j("は", "wa"), j("か", "ka"), j("です", "desu"), j("これは", "kore wa"), j("みず", "mizu"), j("りんご", "ringo")];
const jaUnit: Unit = {
  id: "ja-ug", title: "Grammar basics",
  lessons: [{
    id: "ja-grammar-1", title: "です, は and か", objective: "Make polite statements and questions.",
    vocab: [{ term: j("わたしはがくせいです", "watashi wa gakusei desu"), meaning: "I am a student" }, { term: j("あなたはせんせいですか", "anata wa sensei desu ka"), meaning: "Are you a teacher?" }, { term: j("これはりんごです", "kore wa ringo desu"), meaning: "This is an apple" }, { term: j("みずです", "mizu desu"), meaning: "It is water" }],
    exercises: [
      { id: "jd-1", type: "mcq", prompt: `How is the particle “${WA}” read in these sentences?`, choices: ["wa", "ha", "o", "ga"], answer: 0, explain: "は is written ha but read wa when it marks the topic of a sentence." },
      { id: "jd-2", type: "mcq", prompt: `What does “${DESU}” do?`, choices: ["It ends a polite statement, like “am / is / are”", "It turns the sentence into a question", "It means “not”", "It means “and”"], answer: 0, explain: "みずです means “It is water”." },
      { id: "jd-3", type: "mcq", prompt: `What does “${KA}” at the end of a sentence do?`, choices: ["It turns the sentence into a question", "It makes the sentence negative", "It means “please”", "It means “very”"], answer: 0 },
      { id: "jd-4", type: "fill", prompt: "I am a student", before: j("わたし", "watashi"), after: `${j("がくせい", "gakusei")}${DESU}。`, choices: [WA, KA, j("の", "no")], answer: 0 },
      { id: "jd-5", type: "fill", prompt: "Are you a teacher?", before: `${j("あなたは", "anata wa")}${j("せんせい", "sensei")}${DESU}`, after: "？", choices: [KA, WA, j("を", "o")], answer: 0 },
      { id: "jd-6", type: "match", prompt: "Match each sentence to its meaning", pairs: [
        { left: j("わたしはがくせいです", "watashi wa gakusei desu"), right: "I am a student" }, { left: j("あなたはせんせいですか", "anata wa sensei desu ka"), right: "Are you a teacher?" },
        { left: j("これはりんごです", "kore wa ringo desu"), right: "This is an apple" }, { left: j("みずです", "mizu desu"), right: "It is water" }] },
      { id: "jd-7", type: "build", prompt: "Translate: This is water", tiles: [KORE, MIZU, DESU, KA], answer: [KORE, MIZU, DESU] },
      { id: "jd-8", type: "build", prompt: "Translate: Is this an apple?", tiles: [KORE, RINGO, DESU, KA, j("わたし", "watashi")], answer: [KORE, RINGO, DESU, KA] },
      { id: "jd-9", type: "translate", prompt: "Type the romaji for です.", accepted: ["desu"] },
      { id: "jd-10", type: "translate", prompt: "Translate: It is water", accepted: ["みずです", "mizu desu"] },
    ],
  }],
};

// ---------- Korean ----------
const [EYO, YEYO, EUN, NEUN] = [k("이에요", "ieyo"), k("예요", "yeyo"), k("은", "eun"), k("는", "neun")];
const [IGEOSEUN, JEONEUN, MUL, SAGWA, UISA] = [k("이것은", "igeoseun"), k("저는", "jeoneun"), k("물", "mul"), k("사과", "sagwa"), k("의사", "uisa")];
const koUnit: Unit = {
  id: "ko-ug", title: "Grammar basics",
  lessons: [{
    id: "ko-grammar-1", title: "이에요/예요 and 은/는", objective: "Say “I am…” and “This is…”.",
    vocab: [{ term: k("저는 학생이에요", "jeoneun haksaengieyo"), meaning: "I am a student" }, { term: k("저는 의사예요", "jeoneun uisayeyo"), meaning: "I am a doctor" }, { term: k("이것은 물이에요", "igeoseun murieyo"), meaning: "This is water" }, { term: k("이것은 사과예요", "igeoseun sagwayeyo"), meaning: "This is an apple" }],
    exercises: [
      { id: "kg-1", type: "mcq", prompt: `Which ending goes after a noun that ends in a vowel, like ${SAGWA}?`, choices: [YEYO, EYO, EUN, k("를", "reul")], answer: 0, explain: "After a vowel use 예요: 사과예요. After a consonant use 이에요: 물이에요." },
      { id: "kg-2", type: "mcq", prompt: `Which ending goes after a noun that ends in a consonant, like ${MUL}?`, choices: [EYO, YEYO, NEUN, k("가", "ga")], answer: 0 },
      { id: "kg-3", type: "mcq", prompt: `Which topic marker goes after ${k("저", "jeo")}, which ends in a vowel?`, choices: [NEUN, EUN, EYO, YEYO], answer: 0, explain: "The topic marker is 는 after a vowel (저는) and 은 after a consonant (이것은)." },
      { id: "kg-4", type: "mcq", prompt: `What does “${k("저는 학생이에요", "jeoneun haksaengieyo")}” mean?`, choices: ["I am a student", "I am a doctor", "This is water", "I like school"], answer: 0 },
      { id: "kg-5", type: "fill", prompt: "This is water", before: `${IGEOSEUN}${MUL}`, after: ".", choices: [EYO, YEYO, EUN], answer: 0 },
      { id: "kg-6", type: "fill", prompt: "This is an apple", before: `${IGEOSEUN}${SAGWA}`, after: ".", choices: [YEYO, EYO, NEUN], answer: 0 },
      { id: "kg-7", type: "match", prompt: "Match each sentence to its meaning", pairs: [
        { left: k("저는 학생이에요", "jeoneun haksaengieyo"), right: "I am a student" }, { left: k("저는 의사예요", "jeoneun uisayeyo"), right: "I am a doctor" },
        { left: k("이것은 물이에요", "igeoseun murieyo"), right: "This is water" }, { left: k("이것은 사과예요", "igeoseun sagwayeyo"), right: "This is an apple" }] },
      { id: "kg-8", type: "build", prompt: "Translate: I am a doctor", tiles: [JEONEUN, UISA, YEYO, EYO], answer: [JEONEUN, UISA, YEYO] },
      { id: "kg-9", type: "build", prompt: "Translate: This is water", tiles: [IGEOSEUN, MUL, EYO, YEYO], answer: [IGEOSEUN, MUL, EYO] },
      { id: "kg-10", type: "translate", prompt: "Type the romanization of 예요.", accepted: ["yeyo"] },
      { id: "kg-11", type: "translate", prompt: "Translate: I am a student", accepted: ["저는 학생이에요", "jeoneun haksaengieyo"] },
    ],
  }],
};

export const grammarUnits: Record<string, Unit[]> = { "en-es": [esUnit], "en-zh": [zhUnit], "en-ja": [jaUnit], "en-ko": [koUnit] };
