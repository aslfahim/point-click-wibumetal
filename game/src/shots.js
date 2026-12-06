// The Velvet Vault — shots.js
// One job: the ?shot= URL parameter that stages a deterministic scene for
// screenshots — start (title), play (mid-heist) or solved (the ending).
// ?seed= picks the deterministic variant; the game itself needs no seed.

import { stageShot } from './render.js';

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot === 'start' || shot === 'play' || shot === 'dial' || shot === 'solved') return shot;
  return null;
}

export function seedFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const seed = Number.parseInt(params.get('seed') || '1', 10);
  return Number.isFinite(seed) && seed > 0 ? seed : 1;
}

// Stage the state for a screenshot, then render one frame at once so a
// headless capture with --virtual-time-budget still shows the staged scene.
export function applyShot(state, shot) {
  if (!shot) return;
  stageShot(state, shot);
}
