// "Memory" helpers shared by the round room and the label (cartel).
// Idea from the mobility & music team: the further in the future, the more a memory fades.
import type { Exhibit } from "./types";

/** 100 = sharp memory (the real past), 90 in 2027 down to 10 in 2046. */
export function souvenirLevel(year: number): number {
  if (year <= 2026) return 100;
  return Math.round(Math.min(90, Math.max(10, 90 - ((year - 2027) * 80) / 19)));
}

/** CSS filter for a picture at a given memory level: colour, contrast and focus fade together. */
export function fadeStyle(level: number): React.CSSProperties {
  const n = level / 100;
  return {
    filter: `saturate(${(0.25 + 0.75 * n).toFixed(2)}) contrast(${(0.8 + 0.2 * n).toFixed(2)}) blur(${((1 - n) * 1.4).toFixed(2)}px)`,
    opacity: 0.55 + 0.45 * n,
  };
}

/** A music prompt for the browser synth (public/musique-souvenir.js), picked from the exhibit's mood. */
export function memoryPrompt(e: Exhibit): string {
  if (e.music_prompt) return e.music_prompt; // written by the mobility & music team for each invention
  if (e.kind === "story") return "mysterious dreamy 80 bpm pad bells bass";
  if (e.scenario === "hopeful") return "hopeful bright uplifting 104 bpm piano chimes strings";
  if (e.scenario === "worst") return "dark melancholic 66 bpm drone strings";
  return "dreamy nostalgic 88 bpm pad electric piano bass";
}

type Player = { arreter: () => void };
let current: Player | null = null;

/** Plays a memory (must be called from a click: browsers block autoplay). Returns a stop function. */
export async function playMemory(e: Exhibit): Promise<() => void> {
  current?.arreter();
  const mod = await import("./musique-souvenir.js"); // loaded only when someone presses play
  current = mod.jouerSouvenir({ prompt: memoryPrompt(e), graine: e.id, niveau: souvenirLevel(e.year) });
  const mine = current;
  return () => {
    mine.arreter();
    if (current === mine) current = null;
  };
}

export function stopMemory() {
  current?.arreter();
  current = null;
}

/** Reads a text aloud with the browser's voice. */
export function speak(text: string, lang: "fr" | "en", onEnd?: () => void) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "fr" ? "fr-FR" : "en-GB";
  u.rate = 0.95;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
