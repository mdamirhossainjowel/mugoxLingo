"""Turns the list of texts (speech-items.json) into WAV files.
Spanish, Chinese and English use Piper neural voices; Japanese, Korean and Bengali use eSpeak NG (no neural voice is available for them offline).
usage: python synth.py speech-items.json wav-dir voices-dir"""
import json, os, re, subprocess, sys, wave

items = json.load(open(sys.argv[1], encoding="utf-8")); out = sys.argv[2]; voices_dir = sys.argv[3]
MODELS = {"en": "en-us-lessac-medium.onnx", "es": "es-carlfm-x-low.onnx", "zh": "zh_CN-huayan-medium.onnx"}
ESPEAK = {"ja": "ja", "ko": "ko", "bn": "bn"}

# --- romaji -> hiragana, so Japanese words written with kanji can be spoken from their reading ---
SYL = {"a":"あ","i":"い","u":"う","e":"え","o":"お","ka":"か","ki":"き","ku":"く","ke":"け","ko":"こ","sa":"さ","shi":"し","su":"す","se":"せ","so":"そ",
 "ta":"た","chi":"ち","tsu":"つ","te":"て","to":"と","na":"な","ni":"に","nu":"ぬ","ne":"ね","no":"の","ha":"は","hi":"ひ","fu":"ふ","he":"へ","ho":"ほ",
 "ma":"ま","mi":"み","mu":"む","me":"め","mo":"も","ya":"や","yu":"ゆ","yo":"よ","ra":"ら","ri":"り","ru":"る","re":"れ","ro":"ろ","wa":"わ","wo":"を",
 "ga":"が","gi":"ぎ","gu":"ぐ","ge":"げ","go":"ご","za":"ざ","ji":"じ","zu":"ず","ze":"ぜ","zo":"ぞ","da":"だ","de":"で","do":"ど","ba":"ば","bi":"び","bu":"ぶ","be":"べ","bo":"ぼ",
 "pa":"ぱ","pi":"ぴ","pu":"ぷ","pe":"ぺ","po":"ぽ","kya":"きゃ","kyu":"きゅ","kyo":"きょ","sha":"しゃ","shu":"しゅ","sho":"しょ","cha":"ちゃ","chu":"ちゅ","cho":"ちょ",
 "nya":"にゃ","nyu":"にゅ","nyo":"にょ","hya":"ひゃ","hyu":"ひゅ","hyo":"ひょ","mya":"みゃ","myu":"みゅ","myo":"みょ","rya":"りゃ","ryu":"りゅ","ryo":"りょ",
 "gya":"ぎゃ","gyu":"ぎゅ","gyo":"ぎょ","ja":"じゃ","ju":"じゅ","jo":"じょ","bya":"びゃ","byu":"びゅ","byo":"びょ","pya":"ぴゃ","pyu":"ぴゅ","pyo":"ぴょ"}
LONG = {"ā":"aa","ī":"ii","ū":"uu","ē":"ee","ō":"ou"}
def romaji_to_kana(r: str) -> str:
    r = r.lower()
    for k, v in LONG.items(): r = r.replace(k, v)
    out, i = "", 0
    while i < len(r):
        c = r[i]
        if not c.isalpha(): out += "、" if c == " " else c; i += 1; continue
        if i + 1 < len(r) and c == r[i + 1] and c not in "aiueon": out += "っ"; i += 1; continue
        for n in (3, 2, 1):
            if r[i:i + n] in SYL and not (n == 1 and r[i:i + 1] == "n"): out += SYL[r[i:i + n]]; i += n; break
        else:
            if c == "n": out += "ん"; i += (2 if r[i + 1:i + 2] == "'" else 1)
            else: i += 1
    return out
def japanese_text(item):
    raw = item.get("reading")
    if not raw: return item["text"]
    return re.sub(r"\{([^|}]*)\|([^|}]*)(?:\|ja)?\}", lambda m: romaji_to_kana(m.group(2)), raw)

voices = {}
def piper_voice(lang):
    from piper import PiperVoice
    if lang not in voices:
        model = os.path.join(voices_dir, MODELS[lang]); cfg = model + ".json"
        text = open(cfg, encoding="utf-8").read()
        if "PhonemeType.ESPEAK" in text:  # older voice files name the phonemizer differently from the current Piper
            open(cfg, "w", encoding="utf-8").write(text.replace("PhonemeType.ESPEAK", "espeak"))
        voices[lang] = PiperVoice.load(model)
    return voices[lang]
def piper_wav(lang, text, path):
    v = piper_voice(lang)
    with wave.open(path, "wb") as wf:
        if hasattr(v, "synthesize_wav"): v.synthesize_wav(text, wf)
        else: v.synthesize(text, wf)

done = bad = 0
for it in items:
    lang = it["lang"]; d = os.path.join(out, lang); os.makedirs(d, exist_ok=True); path = os.path.join(d, it["key"] + ".wav")
    if os.path.exists(path) and os.path.getsize(path) > 1000: continue
    try:
        if lang in MODELS: piper_wav(lang, it["text"], path)
        elif lang in ESPEAK:
            text = japanese_text(it) if lang == "ja" else it["text"]
            subprocess.run(["espeak-ng", "-v", ESPEAK[lang], "-s", "135", "-w", path, text], check=True, capture_output=True)
        else: continue
        done += 1
    except Exception as e:
        bad += 1; print("FAILED", lang, it["text"], repr(e)[:120], file=sys.stderr)
print(f"synthesized {done}, failed {bad}")
