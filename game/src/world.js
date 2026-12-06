// The Velvet Vault — world.js
// One job: the museum itself — the hotspots, what each one does when Vera
// reaches it, and how the guard remembers her. Pure game logic; no drawing.

import { DIALOGUE, FLOOR_Y } from './config.js';
import { say, flash, walkTo, dialPress, takeStar } from './state.js';

// Hotspots are drawn on the scene and clickable. x/y/w/h are canvas pixels.
export const HOTSPOTS = [
  { id: 'painting', label: 'The Duchess — 1887', x: 250, y: 150, w: 170, h: 210, standX: 330 },
  { id: 'desk', label: "Curator's desk", x: 60, y: 430, w: 180, h: 130, standX: 150 },
  { id: 'case', label: 'Glass display case', x: 880, y: 380, w: 150, h: 180, standX: 950 },
  { id: 'vault', label: 'The vault door', x: 1080, y: 190, w: 140, h: 330, standX: 1120 },
  { id: 'lasers', label: 'Laser grid', x: 1010, y: 470, w: 210, h: 60, standX: 1080 },
  { id: 'guard', label: 'Marlow, the night guard', x: 0, y: 0, w: 0, h: 0, standX: 0, dynamic: true },
];

export function hotspotAt(state, x, y) {
  for (const h of HOTSPOTS) {
    if (h.dynamic) continue;
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  // The guard walks, so his hotspot follows him.
  const g = state.guard;
  if (x >= g.x - 28 && x <= g.x + 28 && y >= FLOOR_Y - 150 && y <= FLOOR_Y + 10) {
    return { id: 'guard', label: 'Marlow, the night guard', standX: g.x };
  }
  return null;
}

function guardFarFrom(state, x) {
  return Math.abs(state.guard.x - x) > 320;
}

export function useHotspot(state, hotspot, sfx) {
  const g = state.guard;
  const f = state.flags;
  // The guard remembers every visit: lingering by a spot makes him watch it.
  if (hotspot.id in g.linger) g.linger[hotspot.id] += 1;

  switch (hotspot.id) {
    case 'desk': {
      walkTo(state, hotspot.standX, () => {
        if (!f.readNote) {
          f.readNote = true;
          say(state, DIALOGUE.deskFirst, 9000);
          sfx('paper');
        } else {
          say(state, DIALOGUE.deskAgain, 7000);
        }
      });
      break;
    }
    case 'painting': {
      walkTo(state, hotspot.standX, () => {
        if (state.selectedItem === 'replica') {
          if (f.swapped) { say(state, 'The replica already hangs there. Marlow suspects nothing.', 5000); return; }
          if (!guardFarFrom(state, 330)) { say(state, DIALOGUE.paintingGuardNear, 6000); sfx('deny'); return; }
          f.swapped = true;
          state.selectedItem = null;
          state.inventory = state.inventory.filter((it) => it.id !== 'replica');
          // Marlow's memory changes: he now anchors his patrol by the painting.
          g.distracted = true;
          g.anchorLeft = 250;
          g.anchorRight = 480;
          state.shots.swaps += 1;
          say(state, DIALOGUE.paintingSwapped, 9000);
          sfx('swap');
        } else if (f.swapped) {
          say(state, DIALOGUE.guardDistracted, 6000);
        } else {
          say(state, state.selectedItem ? DIALOGUE.useReplicaWrong : DIALOGUE.paintingLook, 6000);
        }
      });
      break;
    }
    case 'case': {
      walkTo(state, hotspot.standX, () => {
        if (state.selectedItem === 'cutter' && !f.caseCut) {
          f.caseCut = true;
          state.inventory.push({ id: 'decoy', name: 'Glass star (decoy)', kind: 'gem' });
          say(state, DIALOGUE.caseCut, 7000);
          sfx('cut');
        } else if (f.caseCut) {
          say(state, 'The empty case gapes. The decoy is already in my pocket.', 5000);
        } else {
          say(state, DIALOGUE.caseLook, 6000);
        }
      });
      break;
    }
    case 'vault': {
      walkTo(state, hotspot.standX, () => {
        if (f.vaultOpen) { takeStar(state); sfx('win'); return; }
        if (state.lasers.on) { say(state, DIALOGUE.vaultLasers, 6000); sfx('deny'); return; }
        if (!f.readNote) { say(state, DIALOGUE.needCode, 6000); return; }
        f.dialOpen = true;
        f.dialEntry = '';
        say(state, DIALOGUE.vaultLocked, 7000);
        sfx('dial');
      });
      break;
    }
    case 'lasers': {
      walkTo(state, hotspot.standX, () => {
        say(state, state.lasers.on
          ? 'Red threads of light stitch the air in front of the vault. They blink out for a breath, then return.'
          : DIALOGUE.lasersOffHint, 6000);
      });
      break;
    }
    case 'guard': {
      walkTo(state, Math.max(120, g.x - 90), () => {
        if (g.distracted) say(state, DIALOGUE.guardDistracted, 6000);
        else if (g.suspicion > 55) say(state, DIALOGUE.guardSuspicious, 6000);
        else say(state, DIALOGUE.guardChill, 6000);
      });
      break;
    }
    default:
      break;
  }
}

// Using an inventory item on a hotspot (click item, then click scene).
export function useItemOn(state, itemId, hotspot, sfx) {
  state.selectedItem = itemId;
  if (hotspot) useHotspot(state, hotspot, sfx);
  else flash(state, 'Choose where to use it — click something in the gallery.');
}

export function dialDigit(state, digit, sfx) {
  dialPress(state, digit);
  sfx('click');
  if (state.flags.vaultOpen) sfx('open');
}
