// NovaVerse Core 1.0 — device selection; no DOM side effects.
export const MUSIC_KEY = "musicEnabled";
export const EFFECTS_KEY = "nvEffectsEnabled";
export function selectExperience({width, portrait, touch = false, preference = "auto"}) {
  if (preference === "desktop" || preference === "mobile") return preference;
  if (!Number.isFinite(width) || width <= 0) throw new RangeError("Invalid viewport width");
  return (portrait && width <= 900) || (touch && width <= 600) ? "mobile" : "desktop";
}
export function readPreference(storage, key, fallback) {
  try { return storage.getItem(key) ?? fallback; } catch { return fallback; }
}
export function writePreference(storage, key, value) {
  try { storage.setItem(key, String(value)); return true; } catch { return false; }
}
export function experiencePath(experience) {
  if (experience === "desktop") return "./desktop/home.html";
  if (experience === "mobile") return "./home.html";
  throw new RangeError("Unknown experience");
}
