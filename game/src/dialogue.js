// The Velvet Vault — dialogue.js
// One job: the dialogue box's timing and the guard's memory lines —
// what Marlow says depends on what Vera has already done tonight.

import { DIALOGUE } from './config.js';
import { say } from './state.js';

// Marlow reacts to what he remembers: lingering, the swap, the note.
export function guardLine(state) {
  const g = state.guard;
  if (g.distracted) return DIALOGUE.guardDistracted;
  if (g.suspicion > 55) return DIALOGUE.guardSuspicious;
  if (g.linger.painting >= 3) return 'Marlow: "Third time at that painting tonight. You an art lover, or a case study?"';
  if (g.linger.desk >= 2) return 'Marlow: "The curator\'s desk again. Leave his papers be — he counts them."';
  return DIALOGUE.guardChill;
}

export function veraAside(state) {
  if (!state.flags.readNote) return 'Vera: "First: the curator\'s desk. Every vault has a story, and every story has a year."';
  if (!state.flags.swapped) return 'Vera: "I know the year now. Next: hang my replica — but only while Marlow walks the far end."';
  if (!state.flags.vaultOpen) return 'Vera: "The replica hangs, Marlow is enchanted. The vault, the dial, 1887 — and mind the lasers."';
  return 'Vera: "The Star is in reach. Take it and go."';
}

// Say a line, then keep it on screen while the player reads.
export function speak(state, line) {
  say(state, line, 8000);
}
