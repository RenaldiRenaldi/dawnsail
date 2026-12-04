# DAWNSAIL build record — 4 December 2026

Built in Codex session `01a24133-534b-7ea0-9944-94c488d019cd`, whose recorded rollout is `/home/hatch/.codex/sessions/2026/12/04/rollout-2026-12-04T13-16-52-01a24133-534b-7ea0-9944-94c488d019cd.jsonl`.

## Provenance

Read the competition rules and design brief; inspected the three reference images individually before creating game files. Created the public repository RenaldiRenaldi/dawnsail. Ran kit init in the empty clone before authored writes. The tool result printed `makefun anchor f079cb0db04d0b13c5b626196ea9fa0a09c870f7 round 34528985`. Its root commit contains only `.makefun/freshness.json`; the next commit adds the kit-generated MIT license. That history is preserved. The official dossier library is copied unchanged, as explicitly required. No reference art enters the repository. All game visuals are Canvas drawing code; all sounds are WebAudio oscillators.

## Implemented

Seven worlds and twenty-one named discoveries; a moving habitable dawn band; inertial keyboard and waypoint sailing; light fuel and dark hull damage; dawn shards; chart payouts calculated from live state; hazard warnings, impacts and evasion; six upgrade lines with three tiers; scans and survey log; system map and gated Far Dawn; victory, defeat, restart, pause, sound toggle and faster endless voyages. Four browser-captured exhibit states share the real game's renderer.

## Browser verification

Chromium headless shell 1255 serves as the browser. The requested chrome-linux executable was absent; used the installed newer-path headless shell instead. Captured direct JPEG screenshots at 1280×800, plus separate browser inspection renders at 1024×640 and 512×320. No screenshot was edited, composited or borrowed.

The browser integration check drives real key events and uses deterministic simulation stepping for a complete seven-world run. It checks steering, light charging, hull drain, scanning, shards, Far Dawn's lock, Solenne flare impact and evasion, zero-light loss of manoeuvre, upgrades, victory, endless continuation, defeat and restart. The test fixture steers to the band during accelerated play; it is not a claim of a manually played campaign.

Observed checks: charge rose from 50 to 51.4; dark exposure reduced hull to 95.5; scanning found one site and awarded 60 shards; collecting a shard raised that to 76; a Solenne flare reduced hull to 78, while the evasive route retained 100. Complete survey reached seven worlds and twenty-one discoveries, buying six upgrades. The simulated run scored 7,317,600; screenshot exhibit scores are separate campaign states. Defeat reached hull 0; restart returned to action with hull 100. Browser recorded zero console exceptions and zero external requests.

## Visual review

The cover was built and inspected at 512px before the full loop. Later passes enlarged formula, map labels, upgrade pricing and discovery names; simplified the terrain; corrected log descriptions; and removed an accidental second sail under the victory overlay. The cover communicates a sail on the light band, sunlight fuel, dark danger and a correctly multiplied formula. Secondary site labels and descriptions are small at 512px. The system map is schematic and the terrain is stylised rather than richly painted. No figure-scale or panel-seam anomaly was found in the reviewed set.

Formula cross-check: 82 × 124 × 5 = 50,840. Cover score 1,284,750 is below victory score 2,847,100. Solenne reads 94 percent on both action and map; five worlds are claimed; Far Dawn remains locked. Draft shows fifteen discoveries; victory shows twenty-one and seven worlds, best streak ×9, time 24:22. No resource shown as damaged has a full bar.

## Packaging status

Two server-way builds using the official dossier library exited successfully and compared byte-for-byte equal. The vendor file compares equal to the kit. README's three actual badge URLs returned HTTP 200; GitHub About was set and read back with the required homepage, description, public visibility and four topics.

The initial bundle dry run discovered this Codex rollout and a Muse parent-launch context. It demanded the person's original prompt and parent chat, and warned about missing Muse usage rows. Packaging must not fabricate a prompt or transcript. Final bundle/check details will be recorded after the attempted bundle.

No seal and no submission were performed.
