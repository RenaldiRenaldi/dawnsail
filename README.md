# DAWNSAIL

[![make.fun bounty](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/RenaldiRenaldi/dawnsail/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/RenaldiRenaldi/dawnsail/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)

There are no enemies in DAWNSAIL. Only the dark.

Ride a solar-sail skiff along the shifting dawn lines of seven tidally locked worlds. Sunlight fills your cells; the frozen night eats your hull. Chart the habitable edge, catch dawn shards, scan lost sites, and fit your sail for the next crossing. Six completed worlds unlock Far Dawn. All 21 discoveries earn Master Surveyor. A completed survey opens a faster endless voyage.

## Play

Run `node serve.ts` with Node 22.18 or later, then open http://127.0.0.1:8080. The game is static Canvas and vanilla JavaScript, with original procedural art and WebAudio sound. No install or build step; all game resources stay local.

| Control | Action |
| --- | --- |
| WASD / arrows | Steer with inertia |
| Click in flight | Set a steering waypoint |
| Space | Trim: brake drift and chart faster |
| E | Scan a nearby survey site |
| M | System map; click a world or press 1–7 |
| 1 / 2 / 3 in draft | Buy one of three upgrades |
| Enter in draft | Sail onward without buying |
| P / Escape | Pause |
| V | Toggle sound |
| R | Restart survey |
| Enter after victory | Endless dawn |

Payout is calculated from light percentage × kilometres charted since the last payout × uninterrupted streak. Ten chart segments complete each world. Discoveries restore hull or light and award shards; a claim grants an upgrade draft. Six upgrade lines each have three tiers. Flare warnings invite a short dip into shadow; shields offer another way through.

## Structure

`world.js` defines the Meridian system and campaign state; `sail.js` handles flight, energy and hazards; `chart.js` handles progress, payouts and upgrade drafts; `log.js` records discoveries; `input.js` handles keyboard and mouse; `render.js` paints every view; `shots.js` defines reproducible campaign exhibits. `main.ts` deterministically copies the game and screenshots and builds the official dossier with the unchanged kit library.

The four screenshots are real browser renders of deterministic exhibit states, not a claim that a human played that particular score. Remove the `shot` query parameter to start a fresh playable survey. Those exhibits use the same renderer and state structure as play. `node browser-check.mjs --capture` captures them directly through Chromium’s DevTools protocol when a headless Chromium is listening on port 9222 and the game is served on port 8080. It also exercises steering, energy, scanning, shards, a complete survey, endless continuation, defeat and restart.

Science inspiration: Lobo et al. (2023), *The Astrophysical Journal*, on terminator habitability; The Planetary Society’s LightSail 2 demonstration (2019). The gameplay’s moving light band is a navigation abstraction, not an orbital simulator.

MIT license. Built for make.fun’s Make the best space exploration game competition. Built only; not sealed or submitted.
