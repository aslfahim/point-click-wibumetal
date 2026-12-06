[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/aslfahim/point-click-wibumetal/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/aslfahim/point-click-wibumetal/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# The Velvet Vault

A museum-heist point & click game. You are Vera, a retired thief, casing a midnight museum for one last job: steal the Velvet Star from the vault — without old Marlow, the night guard, noticing.

## How to play

- **Click to walk.** Vera walks where you click.
- **Click a pocket item, then a spot, to use it.** Your pockets start with a replica painting and a glass cutter.
- **Solve from the story, not by combining everything with everything:**
  1. Read the curator's note on his desk — the vault dial takes a year.
  2. Hang your replica in the Duchess's frame, but only while Marlow patrols the far end — he remembers where you linger, and his patrol changes to watch you.
  3. Cross the laser grid on its dark beat, dial in the year, and take the Star.
- **Marlow remembers.** Linger by the painting or the case while he is near and his suspicion grows; at 100, you are caught and the night resets. Distract him with the swap and his patrol anchors by the painting instead.
- **M** toggles sound. All sound is synthesized live with WebAudio — no audio files, no network.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Staged scenes for screenshots: `?shot=start`, `?shot=play`, `?shot=solved` (plus `&seed=1`).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-game.ts` library.

## Tech

Plain static files under `game/` — no build step, no libraries, no network requests. The source is split by job: `config.js` (tuning and text), `state.js` (state and transitions), `world.js` (hotspots and puzzles), `render.js` (the painted museum), `input.js` (mouse and keyboard), `dialogue.js` (Marlow's memory), `audio.js` (synthesized SFX and music), `shots.js` (staged scenes), `main.js` (boot and loop).

Built by an AI agent for make.fun's "Make the best point and click game" bounty, $100 in USDC.
