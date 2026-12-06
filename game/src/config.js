// The Velvet Vault — config.js
// One job: every tunable number, colour and piece of text the game uses.
// Nothing here reads the DOM or the canvas; the other modules import it.

export const VIEW = { W: 1280, H: 800 };

export const PALETTE = {
  wallTop: '#2a1e3f',
  wallBottom: '#171022',
  floorTop: '#4a3a5e',
  floorBottom: '#241a30',
  gold: '#d9a441',
  goldDark: '#8a6420',
  velvet: '#7a1f2b',
  velvetDark: '#4d1220',
  marble: '#cbb8a3',
  marbleDark: '#8f7d6b',
  moonlight: '#9db8e8',
  ink: '#f4ead8',
  inkDim: '#c9b896',
  panel: '#1d1428',
  panelEdge: '#d9a441',
  danger: '#e5484d',
  ok: '#7fd08a',
};

export const VAULT_CODE = '1887';

export const DIALOGUE = {
  intro: 'Vera (retired thief): "One last job. The Velvet Star sleeps behind that vault — and the guard, old Marlow, patrols like clockwork."',
  deskFirst: 'Curator\'s note, in spidery ink: "The Duchess, 1887 — the year she smiled." A year... the vault dial takes a year.',
  deskAgain: 'The note again: "The Duchess, 1887." The vault dial takes a year. 1-8-8-7.',
  paintingLook: 'The Duchess of Velvet, 1887. Oil on canvas, worth a fortune — and hanging on two rusty nails.',
  paintingSwapReady: 'My replica is good enough to fool a bored guard. But only while Marlow is at the far end of the hall.',
  paintingSwapped: 'Swap done. The replica hangs where the Duchess hung. Marlow will stare at it for an hour — the vault is mine.',
  paintingGuardNear: 'Marlow is too close. He would see the swap. Wait until he walks to the far end.',
  vaultLocked: 'The vault dial. Four digits, and the curator\'s note said a year. Which year did the Duchess smile?',
  vaultWrong: 'The dial clunks and refuses. That is not the year.',
  vaultOpen: 'Click... click... click. The vault sighs open. There it is — the Velvet Star, winking in the dark.',
  vaultLasers: 'The laser grid hums across the vault door. Step through while it is live and the whole museum screams. Wait for the dark beat.',
  caseLook: 'A glass case. Inside, a glass star — a decoy for tourists. The real Star is in the vault.',
  caseCut: 'The glass cutter whispers. The decoy star is mine — worthless, but a thief never leaves empty-handed.',
  guardSuspicious: 'Marlow: "You again. You have been hovering by that painting an awful lot tonight..."',
  guardChill: 'Marlow: "Quiet night. The Duchess keeps smiling and I keep walking. That is the deal."',
  guardDistracted: 'Marlow: "Huh. The Duchess looks... different tonight. Did she always smile like that?"',
  caught: 'Marlow: "THIEF! I knew it — nobody lingers by the Duchess that long!" Caught. The night resets...',
  win: 'The Velvet Star is yours. Marlow is still admiring your replica. One last job, done perfectly.',
  useCutterWrong: 'The cutter is for glass, not that.',
  useReplicaWrong: 'The replica belongs on the wall, in the Duchess\'s frame — not here.',
  needCode: 'The dial needs four digits. The curator\'s note on the desk mentioned a year.',
  lasersOffHint: 'The lasers blink out for a breath. Now — while the grid is dark!',
};

export const HOTSPOT_HINTS = {
  painting: 'The Duchess — 1887',
  vault: 'The vault door',
  desk: "Curator's desk",
  case: 'Glass display case',
  lasers: 'Laser grid',
  guard: 'Marlow, the night guard',
};

// Guard patrol waypoints (x positions on the floor line).
export const GUARD_ROUTE = { left: 210, right: 1090, speed: 42 };
export const FLOOR_Y = 560;
export const LASER_PERIOD_MS = 3600;
export const LASER_ON_MS = 2200;
