/**
 * Short dialogues for reading and listening. Text uses the reading tokens of the courses: {汉字|pinyin}, {text|romaji|ja}, {text|romanization|ko}.
 * Translations and quiz questions are in English, like the other course glosses.
 */
export interface DialogueLine { who: "A" | "B"; text: string; en: string }
export interface DialogueQuestion { q: string; options: string[]; answer: number }
export interface Dialogue { id: string; topic: "greetings" | "meeting" | "food"; lines: DialogueLine[]; quiz: DialogueQuestion[] }

const J = (t: string, r: string) => `{${t}|${r}|ja}`;
const KO = (t: string, r: string) => `{${t}|${r}|ko}`;

export const dialogues: Record<string, Dialogue[]> = {
  "en-es": [
    { id: "es-greetings", topic: "greetings", lines: [
      { who: "A", text: "Hola, buenos días.", en: "Hello, good morning." },
      { who: "B", text: "Buenos días. ¿Cómo estás?", en: "Good morning. How are you?" },
      { who: "A", text: "Estoy bien, gracias. ¿Y tú?", en: "I am fine, thank you. And you?" },
      { who: "B", text: "Muy bien. Me llamo Ana.", en: "Very well. My name is Ana." },
      { who: "A", text: "Mucho gusto, Ana. Yo me llamo Luis.", en: "Nice to meet you, Ana. My name is Luis." },
      { who: "B", text: "Mucho gusto, Luis. ¡Hasta luego!", en: "Nice to meet you, Luis. See you later!" } ],
      quiz: [{ q: "What is speaker B's name?", options: ["Luis", "Ana", "Sofía"], answer: 1 }, { q: "How is speaker B feeling?", options: ["Very well", "Tired", "Hungry"], answer: 0 }, { q: "What does “Hasta luego” mean?", options: ["Good morning", "Thank you", "See you later"], answer: 2 }] },
    { id: "es-meeting", topic: "meeting", lines: [
      { who: "A", text: "Perdón, ¿cómo te llamas?", en: "Excuse me, what is your name?" },
      { who: "B", text: "Me llamo Carlos. ¿Y tú?", en: "My name is Carlos. And you?" },
      { who: "A", text: "Soy Sofía. Mucho gusto.", en: "I am Sofía. Nice to meet you." },
      { who: "B", text: "Encantado, Sofía. ¿De dónde eres?", en: "Pleased to meet you, Sofía. Where are you from?" },
      { who: "A", text: "Soy de México. ¿Y tú?", en: "I am from Mexico. And you?" },
      { who: "B", text: "Soy de España.", en: "I am from Spain." } ],
      quiz: [{ q: "Where is Sofía from?", options: ["Spain", "Mexico", "Chile"], answer: 1 }, { q: "Where is Carlos from?", options: ["Spain", "Mexico", "Peru"], answer: 0 }, { q: "What does “¿De dónde eres?” mean?", options: ["What is your name?", "How are you?", "Where are you from?"], answer: 2 }] },
  ],
  "en-zh": [
    { id: "zh-greetings", topic: "greetings", lines: [
      { who: "A", text: "{你好|nǐ hǎo}！", en: "Hello!" },
      { who: "B", text: "{你好|nǐ hǎo}！{你|nǐ}{叫|jiào}{什么|shén me}{名字|míng zi}？", en: "Hello! What is your name?" },
      { who: "A", text: "{我|wǒ}{叫|jiào}{李明|lǐ míng}。{你|nǐ}{呢|ne}？", en: "My name is Li Ming. And you?" },
      { who: "B", text: "{我|wǒ}{叫|jiào}{王芳|wáng fāng}。{很|hěn}{高兴|gāo xìng}{认识|rèn shi}{你|nǐ}。", en: "My name is Wang Fang. Nice to meet you." },
      { who: "A", text: "{我|wǒ}{也|yě}{很|hěn}{高兴|gāo xìng}。{再见|zài jiàn}！", en: "I am happy too. Goodbye!" },
      { who: "B", text: "{再见|zài jiàn}！", en: "Goodbye!" } ],
      quiz: [{ q: "What is speaker A's name?", options: ["Wang Fang", "Li Ming", "Zhang Wei"], answer: 1 }, { q: "What does 再见 mean?", options: ["Hello", "Thank you", "Goodbye"], answer: 2 }, { q: "What does “你叫什么名字？” ask?", options: ["What is your name?", "How old are you?", "Where are you?"], answer: 0 }] },
    { id: "zh-food", topic: "food", lines: [
      { who: "A", text: "{你|nǐ}{想|xiǎng}{吃|chī}{什么|shén me}？", en: "What do you want to eat?" },
      { who: "B", text: "{我|wǒ}{想|xiǎng}{吃|chī}{米饭|mǐ fàn}。", en: "I want to eat rice." },
      { who: "A", text: "{你|nǐ}{想|xiǎng}{喝|hē}{什么|shén me}？", en: "What do you want to drink?" },
      { who: "B", text: "{我|wǒ}{想|xiǎng}{喝|hē}{茶|chá}。", en: "I want to drink tea." },
      { who: "A", text: "{好|hǎo}，{请|qǐng}{等|děng}{一下|yí xià}。", en: "OK, please wait a moment." },
      { who: "B", text: "{谢谢|xiè xie}！", en: "Thank you!" } ],
      quiz: [{ q: "What does B want to eat?", options: ["Noodles", "Rice", "Fish"], answer: 1 }, { q: "What does B want to drink?", options: ["Tea", "Water", "Milk"], answer: 0 }, { q: "What does 请等一下 mean?", options: ["Please come in", "Please wait a moment", "Please sit down"], answer: 1 }] },
  ],
  "en-ja": [
    { id: "ja-greetings", topic: "greetings", lines: [
      { who: "A", text: `${J("こんにちは", "konnichiwa")}。`, en: "Hello." },
      { who: "B", text: `${J("こんにちは", "konnichiwa")}。${J("お元気ですか", "ogenki desu ka")}？`, en: "Hello. How are you?" },
      { who: "A", text: `${J("元気です", "genki desu")}。${J("ありがとう", "arigatō")}。`, en: "I am fine. Thank you." },
      { who: "B", text: `${J("お名前は", "onamae wa")}？`, en: "What is your name?" },
      { who: "A", text: `${J("さくらです", "Sakura desu")}。${J("はじめまして", "hajimemashite")}。`, en: "I am Sakura. Nice to meet you." },
      { who: "B", text: `${J("はじめまして", "hajimemashite")}。${J("よろしく", "yoroshiku")}。`, en: "Nice to meet you. Pleased to meet you." } ],
      quiz: [{ q: "What is speaker A's name?", options: ["Sakura", "Yuki", "Haruto"], answer: 0 }, { q: "What does ありがとう mean?", options: ["Goodbye", "Thank you", "Excuse me"], answer: 1 }, { q: "What does はじめまして mean?", options: ["Nice to meet you (first time)", "See you tomorrow", "Good night"], answer: 0 }] },
  ],
  "en-ko": [
    { id: "ko-greetings", topic: "greetings", lines: [
      { who: "A", text: `${KO("안녕하세요", "annyeonghaseyo")}.`, en: "Hello." },
      { who: "B", text: `${KO("안녕하세요", "annyeonghaseyo")}. ${KO("이름이 뭐예요", "ireumi mwoyeyo")}?`, en: "Hello. What is your name?" },
      { who: "A", text: `${KO("저는 민수예요", "jeoneun Minsuyeyo")}. ${KO("만나서 반갑습니다", "mannaseo bangapseumnida")}.`, en: "I am Minsu. Nice to meet you." },
      { who: "B", text: `${KO("저는 지아예요", "jeoneun Jiayeyo")}. ${KO("만나서 반갑습니다", "mannaseo bangapseumnida")}.`, en: "I am Jia. Nice to meet you." },
      { who: "A", text: `${KO("다음에 또 만나요", "daeume tto mannayo")}.`, en: "Let's meet again next time." },
      { who: "B", text: `${KO("네, 안녕히 가세요", "ne, annyeonghi gaseyo")}.`, en: "Yes, goodbye." } ],
      quiz: [{ q: "What is speaker A's name?", options: ["Jia", "Minsu", "Jisoo"], answer: 1 }, { q: "What is speaker B's name?", options: ["Jia", "Minsu", "Hana"], answer: 0 }, { q: "What does 만나서 반갑습니다 mean?", options: ["Thank you", "Nice to meet you", "I am sorry"], answer: 1 }] },
  ],
};
export const dialoguesFor = (courseId: string): Dialogue[] => dialogues[courseId] ?? [];
