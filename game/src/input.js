// The Velvet Vault — input.js
// One job: mouse and keyboard input — hover cursor, click to walk, click an
// inventory item then a hotspot to use it, dial digits, M to mute.

import { VIEW } from './config.js';
import { hotspotAt, useHotspot, useItemOn, dialDigit } from './world.js';
import { walkTo, resetNight } from './state.js';
import { playSfx } from './audio.js';

export function attachInput(canvas, state) {
  function toGameCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * VIEW.W,
      y: ((e.clientY - rect.top) / rect.height) * VIEW.H,
    };
  }

  function inventoryHit(x, y) {
    if (y < 676 || y > 722) return null;
    for (let i = 0; i < state.inventory.length; i++) {
      const ix = 130 + i * 150;
      if (x >= ix && x <= ix + 140) return state.inventory[i];
    }
    return null;
  }

  function dialHit(x, y) {
    if (!state.flags.dialOpen) return null;
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    for (let i = 0; i < digits.length; i++) {
      const dx = 490 + (i % 5) * 60;
      const dy = 360 + Math.floor(i / 5) * 64;
      if (x >= dx && x <= dx + 48 && y >= dy && y <= dy + 48) return digits[i];
    }
    return null;
  }

  canvas.addEventListener('mousemove', (e) => {
    const { x, y } = toGameCoords(e);
    if (state.screen !== 'play') { state.hover = null; canvas.style.cursor = 'pointer'; return; }
    if (inventoryHit(x, y)) {
      state.hover = 'inventory';
      canvas.style.cursor = 'pointer';
      return;
    }
    const h = hotspotAt(state, x, y);
    state.hover = h ? h.id : null;
    canvas.style.cursor = h ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (e) => {
    const { x, y } = toGameCoords(e);
    if (state.screen === 'title') {
      state.screen = 'play';
      playSfx('open');
      return;
    }
    if (state.screen === 'won' || state.screen === 'caught') {
      resetNight(state);
      playSfx('click');
      return;
    }
    if (state.flags.dialOpen) {
      const d = dialHit(x, y);
      if (d) { dialDigit(state, d, playSfx); return; }
      state.flags.dialOpen = false;
      return;
    }
    const item = inventoryHit(x, y);
    if (item) {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      playSfx('click');
      return;
    }
    const h = hotspotAt(state, x, y);
    if (h) {
      playSfx('step');
      if (state.selectedItem) {
        const armed = state.selectedItem;
        useItemOn(state, armed, h, playSfx);
      } else {
        useHotspot(state, h, playSfx);
      }
      return;
    }
    // Clicking bare floor: Vera just walks there.
    playSfx('step');
    walkTo(state, x, null);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') {
      import('./audio.js').then((m) => { const muted = m.toggleMute(); state.message = muted ? 'Sound off (M to turn back on).' : 'Sound on.'; state.messageUntilMs = state.timeMs + 2000; });
    }
    if (e.key === 'Escape' && state.flags.dialOpen) state.flags.dialOpen = false;
  });
}
