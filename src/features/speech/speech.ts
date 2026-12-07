"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { speakable } from "@/lib/pinyin";
import { clipFor, loadManifest, playClip, readAudioMode } from "./clips";

/** The course's speech language (for example zh-CN), provided by lesson, exam and practice screens. */
export const SpeechLangContext = createContext<string | undefined>(undefined);
export const useSpeechLang = () => useContext(SpeechLangContext);

const synthesis = () => (typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined" ? window.speechSynthesis : null);
function pickVoice(synth: SpeechSynthesis, lang: string) {
  const prefix = lang.split("-")[0].toLowerCase();
  const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(prefix));
  return voices.find((v) => v.lang.toLowerCase().replace("_", "-") === lang.toLowerCase()) ?? voices[0];
}
const pickVoiceNow = (synth: SpeechSynthesis | null, lang: string) => (synth ? pickVoice(synth, lang) : undefined);
/** Some mobile browsers drop an utterance's events if nothing references it, so we keep them until they finish. */
const alive = new Set<SpeechSynthesisUtterance>();

/**
 * Browser text-to-speech (not recorded native audio: quality depends on the device).
 * Built for phones: it does not wait for a voice list (many phones report none until the first call),
 * does not cancel right before speaking (that drops the sound on Android and iPhone), and tells the learner when nothing played.
 */
export function useSpeech(lang?: string) {
  const [canSpeak, setCanSpeak] = useState(false);
  const [voiceFound, setVoiceFound] = useState(false);
  const [failed, setFailed] = useState(false);
  const watchdog = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const synth = synthesis();
    void loadManifest(); setCanSpeak(Boolean(lang));
    if (!synth || !lang) return;
    const check = () => setVoiceFound(Boolean(pickVoice(synth, lang)));
    check();
    synth.addEventListener?.("voiceschanged", check);
    const poll = setInterval(check, 700); // some phones never fire voiceschanged
    const stop = setTimeout(() => clearInterval(poll), 6000);
    return () => { synth.removeEventListener?.("voiceschanged", check); clearInterval(poll); clearTimeout(stop); };
  }, [lang]);

  /**
   * Plays a recorded clip when there is one and it is the better choice, otherwise the phone's own voice.
   * Automatic mode: the device voice when the phone has one for this language, a clip when it has not, and a clip as the backup when the voice stays silent.
   * `auto` is for playback the page starts by itself: browsers may block it, so a failure is not shown as an error.
   */
  const speak = useCallback((text: string, slow = false, auto = false) => {
    const synth = synthesis();
    if (!lang) return false;
    const mode = readAudioMode(); const clip = mode === "device" ? null : clipFor(lang, text); // "device" means: never use recorded clips
    const tryClip = (fallbackToDevice: boolean) => {
      if (!clip) return false;
      playClip(clip, slow, (ok) => { if (ok) setFailed(false); else if (fallbackToDevice && synth) deviceSpeak(true); else if (!auto) setFailed(true); });
      return true;
    };
    function deviceSpeak(isBackup = false): boolean {
      if (!synth || !lang) { if (!auto) setFailed(true); return false; }
      const u = new SpeechSynthesisUtterance(speakable(text));
      const voice = pickVoice(synth, lang);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = lang; // let the phone choose when its list is empty
      u.rate = slow ? 0.55 : 0.9; u.volume = 1;
      alive.add(u); clearTimeout(watchdog.current); setFailed(false);
      u.onstart = () => { clearTimeout(watchdog.current); setFailed(false); };
      u.onend = () => { alive.delete(u); clearTimeout(watchdog.current); };
      u.onerror = (e) => { alive.delete(u); clearTimeout(watchdog.current); if (e.error !== "interrupted" && e.error !== "canceled") { if (clip && !isBackup && !auto) tryClip(false); else if (!auto) setFailed(true); } };
      // nothing started: silent mode, no voice, or blocked. A recorded clip is the backup.
      if (!auto) watchdog.current = setTimeout(() => { if (clip && !isBackup) tryClip(false); else setFailed(true); }, 2500);
      try { if (synth.speaking || synth.pending) synth.cancel(); synth.resume?.(); synth.speak(u); }
      catch { alive.delete(u); clearTimeout(watchdog.current); if (clip && !isBackup && !auto) return tryClip(false); setFailed(true); return false; } // some phones throw instead of staying silent
      return true;
    }
    if (mode === "clips" && clip) return tryClip(true);
    if (mode === "device") return deviceSpeak();
    if (clip && !pickVoiceNow(synth, lang)) return tryClip(true);
    return deviceSpeak();
  }, [lang]);

  return { canSpeak, voiceFound, failed, speak, hasVoice: canSpeak };
}
