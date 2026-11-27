[![make.fun bounty](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/competitions/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Kodoku05/turkey-run-game-01/rank.svg)](https://make.fun/competitions/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Kodoku05/turkey-run-game-01/reward.svg)](https://make.fun/competitions/turkey-run-game-01)

# GOBBLE RUN — The Great Thanksgiving Escape: 3 stages, 1,200 m, a chasing farmer, 12 synthesized sound effects

You have a dinner invitation to decline. An original, illustrated autumn runner about a turkey making a break for the forest. Jump fences, raid the cornfield, and survive the kitchen. A full run takes approximately a minute. All artwork is drawn in Canvas and all audio is synthesized in WebAudio, with no assets fetched from the network.

## Run

Use Node.js 22.18 or newer (native TypeScript support). No install, packages, or build step.

```sh
node serve.ts
```

Open `http://localhost:8080`. To choose a port: `node serve.ts --port 8123`.

## Controls

| Action | Keyboard | Mouse |
| --- | --- | --- |
| Start / restart | Enter | Start / Run it back button |
| Jump, then double flap | Up, W, or Space; press again in the air | Click or hold to jump and flap |
| Duck / slide | Down or S | — |
| Adjust running pace | Left / Right or A / D | Position nudges your altitude during flight |
| Pause / resume | P or Escape | Pause / Keep running button |
| Mute | M | Visible sound button |

Fast pace and corn increase the farmer gap. Mud, obstacles, hot ovens, and knives reduce it. At zero gap the farmer takes a feather and falls back; lose all three and you are caught. Jump or duck when **SPOTTED!** appears to dodge his net. Close knife and net dodges earn 50 points. Corn earns 25 and restores gap; cranberries earn 75; chili gives a 3.8-second burst; rare golden feathers restore a life. Finish all three 400 m chapters for a 500-point escape bonus. Best score and mute preference persist locally when storage is available.

The Farmyard has fences, hay bales and mud; the Cornfield & Road adds crates, corn stalks and thrown carving knives; the Kitchen Gauntlet brings slamming ovens, falling knives and pots. Every chapter has parallax scenery. The HUD tracks score, route progress, feathers and farmer gap. The finale has the forest gate, an escape report and a replay button.

## Audio

The first keyboard or pointer gesture starts the AudioContext. A plucked triangle-wave melody, bass, filtered wind, bird calls, oven hum and sizzle accompany jump, flap, landing, chomp, squawk, knife whoosh, oven ding, farmer grunt, near-miss whistle, win fanfare, caught sting and UI click effects. Mute is visible on every screen.

## Reproducible scenes and checks

`shots.json` defines four deterministic scenes with seed 7. Visit `?shot=cover`, `?shot=title`, `?shot=kitchen`, or `?shot=escaped`; the same renderer used in play paints them and sets `window.__shotReady` after two frames. Screenshots live in `screenshots/`.

`?selftest=1` runs scripted play, starts the audio engine, and plays all 12 effects. After 3.6 seconds, `window.__selftest`, the document title and the visible diagnostics output contain JSON including AudioContext state, oscillator count, effects, frames and distance. Headless audio testing requires Chromium's `--autoplay-policy=no-user-gesture-required`.

```sh
node tests/test.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the static game and screenshots into the requested output directory and uses the unmodified vendored dossier builder to write `dossier.json`. The game uses standard browser APIs; both Node entrypoints use only the standard library. This repository contains no submission or transcript bundle.

## Source map

`config` defines the chapters; `random` provides seeded randomness; `input` handles keyboard and pointer; `audio` synthesizes every sound; `sprites` draws the cast and props; `world` owns simulation and collision rules; `render` paints scenery and screens; `shots` composes deterministic scenes; `main` runs the fixed-step state machine.

MIT licensed. Original game, art and sound created for the turkey-run-game-01 competition.
