// The Velvet Vault — main.js
// One job: boot the game — fit the canvas, run the loop, hand input and
// staged screenshots to the modules that own them.

import { VIEW, DIALOGUE } from './config.js';
import { freshState, tickWalk, tickGuard, tickLasers, say } from './state.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { shotFromUrl, seedFromUrl, applyShot } from './shots.js';
import { startMusic } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const state = freshState(seedFromUrl());
const shot = shotFromUrl();
applyShot(state, shot);

if (state.screen === 'play' && !state.dialogue) {
  say(state, DIALOGUE.intro, 9000);
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.W, window.innerHeight / VIEW.H);
  canvas.width = VIEW.W;
  canvas.height = VIEW.H;
  canvas.style.width = `${Math.floor(VIEW.W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.H * scale)}px`;
}

fitCanvas();
window.addEventListener('resize', fitCanvas);
attachInput(canvas, state);

let last = performance.now();
let musicStarted = false;

function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  state.timeMs += dt;
  if (state.screen === 'play') {
    tickWalk(state, dt);
    tickGuard(state, dt);
    tickLasers(state, dt);
    if (state.guard.suspicion > 55 && !state._warned) {
      state._warned = true;
      say(state, DIALOGUE.guardSuspicious, 5000);
    }
    if (state.guard.suspicion < 40) state._warned = false;
  }
  render(ctx, state);
  if (status && state.dialogue) status.textContent = state.dialogue;
  requestAnimationFrame(frame);
}

window.addEventListener('pointerdown', () => {
  if (!musicStarted) {
    musicStarted = true;
    startMusic();
  }
}, { once: true });

requestAnimationFrame(frame);
