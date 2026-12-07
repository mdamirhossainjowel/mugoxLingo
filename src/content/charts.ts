/** Writing-system charts: tap a character to hear it. Romanization is Hepburn (Japanese) and Revised Romanization (Korean). */
export interface ChartCell { char: string; roman: string; say: string }
export interface ChartSet { id: "hira" | "kana" | "hangul_vowels" | "hangul_consonants"; rows: (ChartCell | null)[][] }

const kana = (chars: string, romans: string): (ChartCell | null)[] =>
  chars.split(" ").map((c, i) => (c === "·" ? null : { char: c, roman: romans.split(" ")[i], say: c }));
const H: [string, string][] = [
  ["あ い う え お", "a i u e o"], ["か き く け こ", "ka ki ku ke ko"], ["さ し す せ そ", "sa shi su se so"], ["た ち つ て と", "ta chi tsu te to"],
  ["な に ぬ ね の", "na ni nu ne no"], ["は ひ ふ へ ほ", "ha hi fu he ho"], ["ま み む め も", "ma mi mu me mo"], ["や · ゆ · よ", "ya - yu - yo"],
  ["ら り る れ ろ", "ra ri ru re ro"], ["わ · · · を", "wa - - - o"], ["ん · · · ·", "n - - - -"],
];
const K: [string, string][] = [
  ["ア イ ウ エ オ", "a i u e o"], ["カ キ ク ケ コ", "ka ki ku ke ko"], ["サ シ ス セ ソ", "sa shi su se so"], ["タ チ ツ テ ト", "ta chi tsu te to"],
  ["ナ ニ ヌ ネ ノ", "na ni nu ne no"], ["ハ ヒ フ ヘ ホ", "ha hi fu he ho"], ["マ ミ ム メ モ", "ma mi mu me mo"], ["ヤ · ユ · ヨ", "ya - yu - yo"],
  ["ラ リ ル レ ロ", "ra ri ru re ro"], ["ワ · · · ヲ", "wa - - - o"], ["ン · · · ·", "n - - - -"],
];
const cell = (char: string, roman: string, say: string): ChartCell => ({ char, roman, say });

const hangulVowels: ChartCell[][] = [[cell("ㅏ", "a", "아"), cell("ㅑ", "ya", "야"), cell("ㅓ", "eo", "어"), cell("ㅕ", "yeo", "여"), cell("ㅗ", "o", "오")],
  [cell("ㅛ", "yo", "요"), cell("ㅜ", "u", "우"), cell("ㅠ", "yu", "유"), cell("ㅡ", "eu", "으"), cell("ㅣ", "i", "이")]];
const hangulConsonants: ChartCell[][] = [[cell("ㄱ", "g / k", "가"), cell("ㄴ", "n", "나"), cell("ㄷ", "d / t", "다"), cell("ㄹ", "r / l", "라"), cell("ㅁ", "m", "마")],
  [cell("ㅂ", "b / p", "바"), cell("ㅅ", "s", "사"), cell("ㅇ", "– / ng", "아"), cell("ㅈ", "j", "자"), cell("ㅊ", "ch", "차")],
  [cell("ㅋ", "k", "카"), cell("ㅌ", "t", "타"), cell("ㅍ", "p", "파"), cell("ㅎ", "h", "하")]];

export function chartsFor(courseId: string): ChartSet[] {
  if (courseId === "en-ja") return [{ id: "hira", rows: H.map(([c, r]) => kana(c, r)) }, { id: "kana", rows: K.map(([c, r]) => kana(c, r)) }];
  if (courseId === "en-ko") return [{ id: "hangul_vowels", rows: hangulVowels }, { id: "hangul_consonants", rows: hangulConsonants }];
  return [];
}
