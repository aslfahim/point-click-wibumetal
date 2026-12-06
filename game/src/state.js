// The Velvet Vault — state.js
// One job: the single game state object and the pure transitions that
// change it (start, walk, use item, solve a puzzle, get caught, win).
// No drawing and no DOM here; render.js reads this state, input.js writes it.

import { VAULT_CODE, GUARD_ROUTE, FLOOR_Y } from './config.js';

export function freshState(seed = 1) {
  return {
    seed,
    screen: 'title', // title | play | caught | won
    timeMs: 0,
    // Vera, the retired thief. x is her floor position; targetX is where she walks.
    vera: { x: 640, y: FLOOR_Y, targetX: 640, walking: false, facing: 1, bob: 0 },
    // Marlow, the night guard. He patrols; what he remembers changes his route.
    guard: {
      x: 300, dir: 1, speed: GUARD_ROUTE.speed,
      anchorLeft: GUARD_ROUTE.left, anchorRight: GUARD_ROUTE.right,
      linger: { painting: 0, case: 0, vault: 0, desk: 0 },
      suspicion: 0, // 0..100; 100 means caught
      distracted: false,
      mood: 'calm', // calm | wary | distracted
    },
    inventory: [
      { id: 'replica', name: 'Replica painting', kind: 'painting' },
      { id: 'cutter', name: 'Glass cutter', kind: 'cutter' },
    ],
    selectedItem: null, // id of the inventory item armed for use, or null
    flags: {
      readNote: false,
      swapped: false,
      vaultOpen: false,
      caseCut: false,
      starTaken: false,
      dialEntry: '',
      dialOpen: false,
    },
    dialogue: '',
    dialogueUntilMs: 0,
    hover: null, // hotspot id under the cursor, or null
    tooltip: '',
    message: '', // short floating feedback line
    messageUntilMs: 0,
    lasers: { on: true, phaseMs: 0 },
    shots: { clicks: 0, swaps: 0 },
    _warned: false, // true while the guard-suspicion warning line is showing
  };
}

export function say(state, line, holdMs = 6000) {
  state.dialogue = line;
  state.dialogueUntilMs = state.timeMs + holdMs;
}

export function flash(state, line, holdMs = 2600) {
  state.message = line;
  state.messageUntilMs = state.timeMs + holdMs;
}

// Vera walks to x, then `then` runs once she arrives.
export function walkTo(state, x, then) {
  state.vera.targetX = Math.max(90, Math.min(1190, x));
  state.vera.walking = true;
  state.vera.pending = then || null;
}

export function tickWalk(state, dtMs) {
  const v = state.vera;
  if (!v.walking) return;
  const step = (dtMs / 1000) * 150;
  const dx = v.targetX - v.x;
  if (Math.abs(dx) <= step) {
    v.x = v.targetX;
    v.walking = false;
    v.bob = 0;
    const then = v.pending;
    v.pending = null;
    if (then) then();
    return;
  }
  v.x += Math.sign(dx) * step;
  v.facing = Math.sign(dx);
  v.bob = (v.bob + dtMs / 90) % (Math.PI * 2);
}

// The guard patrols between his anchors and remembers where Vera lingers.
export function tickGuard(state, dtMs) {
  const g = state.guard;
  if (state.screen !== 'play') return;
  g.x += g.dir * g.speed * (dtMs / 1000);
  if (g.x >= g.anchorRight) { g.x = g.anchorRight; g.dir = -1; }
  if (g.x <= g.anchorLeft) { g.x = g.anchorLeft; g.dir = 1; }
  // Suspicion: Vera lingering near the painting or case while Marlow is near.
  const nearPainting = Math.abs(state.vera.x - 330) < 150;
  const nearCase = Math.abs(state.vera.x - 950) < 130;
  const guardNear = Math.abs(g.x - state.vera.x) < 260;
  if ((nearPainting || nearCase) && guardNear && !state.flags.swapped) {
    g.suspicion = Math.min(100, g.suspicion + dtMs / 90);
  } else {
    g.suspicion = Math.max(0, g.suspicion - dtMs / 220);
  }
  if (g.suspicion >= 100) {
    state.screen = 'caught';
    say(state, 'Marlow: "THIEF! I knew it — nobody lingers by the Duchess that long!" Caught. The night resets...', 9000);
    return;
  }
  g.mood = g.distracted ? 'distracted' : g.suspicion > 55 ? 'wary' : 'calm';
}

// The laser grid cycles: on, then a dark beat the player must use.
export function tickLasers(state, dtMs) {
  state.lasers.phaseMs = (state.lasers.phaseMs + dtMs) % 3600;
  state.lasers.on = state.lasers.phaseMs < 2200;
}

export function dialPress(state, digit) {
  if (!state.flags.dialOpen) return;
  const f = state.flags;
  f.dialEntry = (f.dialEntry + digit).slice(-4);
  if (f.dialEntry.length === 4) {
    if (f.dialEntry === VAULT_CODE) {
      f.vaultOpen = true;
      f.dialOpen = false;
      say(state, 'Click... click... click. The vault sighs open. There it is — the Velvet Star, winking in the dark.', 8000);
    } else {
      say(state, 'The dial clunks and refuses. That is not the year.', 5000);
      f.dialEntry = '';
    }
  }
}

export function takeStar(state) {
  if (!state.flags.vaultOpen || state.flags.starTaken) return;
  state.flags.starTaken = true;
  state.inventory.push({ id: 'star', name: 'The Velvet Star', kind: 'gem' });
  state.screen = 'won';
  say(state, 'The Velvet Star is yours. Marlow is still admiring your replica. One last job, done perfectly.', 12000);
}

export function resetNight(state) {
  const seed = state.seed;
  const fresh = freshState(seed);
  fresh.screen = 'play';
  Object.assign(state, fresh);
  state.screen = 'play';
}
