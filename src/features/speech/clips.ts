"use client";
import { storageKey } from "@/lib/brand";
import { baseLang, clipPath } from "./clip-key";

/**
 * Recorded clips (public/audio). Unlike the phone's built-in voice they play on every phone, also in silent mode on iPhone,
 * because they use a normal audio element. Which clips exist is listed in /audio/manifest.json, loaded once.
 */
export type AudioMode = "auto" | "clips" | "device";
const MODE_KEY = storageKey("audio-mode");
export const readAudioMode = (): AudioMode => { try { const v = localStorage.getItem(MODE_KEY); return v === "clips" || v === "device" ? v : "auto"; } catch { return "auto"; } };
export const writeAudioMode = (m: AudioMode) => { try { localStorage.setItem(MODE_KEY, m); window.dispatchEvent(new Event(MODE_KEY)); } catch { /* storage blocked */ } };

let manifest: Record<string, Set<string>> | null = null;
let loading: Promise<void> | null = null;
export function loadManifest(): Promise<void> {
  if (manifest) return Promise.resolve();
  loading ??= fetch("/audio/manifest.json").then((r) => (r.ok ? r.json() : null)).then((j: { clips?: Record<string, string[]> } | null) => {
    manifest = Object.fromEntries(Object.entries(j?.clips ?? {}).map(([k, v]) => [k, new Set(v)]));
  }).catch(() => { manifest = {}; });
  return loading;
}
/** The clip for this text, or null when there is none (or the list has not loaded yet: then the device voice is used). */
export function clipFor(lang: string, text: string): string | null {
  const url = clipPath(lang, text); const key = url.split("/").pop()!.replace(".mp3", "");
  return manifest?.[baseLang(lang)]?.has(key) ? url : null;
}

// One shared audio element: after the first tap the phone lets it keep playing, which is what makes later taps reliable.
let player: HTMLAudioElement | null = null;
export function playClip(url: string, slow: boolean, onResult: (ok: boolean) => void) {
  try {
    player ??= new Audio();
    player.pause(); player.src = url; player.playbackRate = slow ? 0.65 : 1;
    (player as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    let settled = false; const done = (ok: boolean) => { if (!settled) { settled = true; onResult(ok); } };
    player.onplaying = () => done(true); player.onerror = () => done(false);
    const p = player.play(); if (p) p.then(() => done(true), () => done(false));
  } catch { onResult(false); }
}
export const stopClip = () => { try { player?.pause(); } catch { /* nothing playing */ } };
