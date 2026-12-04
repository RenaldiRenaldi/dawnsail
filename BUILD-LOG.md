# DAWNSAIL build record — 4 December 2026

Built in Codex session `01a24133-534b-7ea0-9944-94c488d019cd`, whose recorded rollout is `/home/hatch/.codex/sessions/2026/12/04/rollout-2026-12-04T13-16-52-01a24133-534b-7ea0-9944-94c488d019cd.jsonl`.

## Provenance

Read the competition rules and design brief; inspected the three reference images individually before creating game files. Created the public repository RenaldiRenaldi/dawnsail. Ran kit init in the empty clone before authored writes. The tool result printed `makefun anchor f079cb0db04d0b13c5b626196ea9fa0a09c870f7 round 34528985`. Its root commit contains only `.makefun/freshness.json`; the next commit adds the kit-generated MIT license. That history is preserved. The official dossier library is copied unchanged, as explicitly required. No reference art enters the repository. All game visuals are Canvas drawing code; all sounds are WebAudio oscillators.

## Implemented

Seven worlds and twenty-one named discoveries; a moving habitable dawn band; inertial keyboard and waypoint sailing; light fuel and dark hull damage; dawn shards; chart payouts calculated from live state; hazard warnings, impacts and evasion; six upgrade lines with three tiers; scans and survey log; system map and gated Far Dawn; victory, defeat, restart, pause, sound toggle and faster endless voyages. Four browser-captured exhibit states share the real game's renderer.

## Browser verification

Chromium headless shell 1255 serves as the browser. The requested chrome-linux executable was absent; used the installed newer-path headless shell instead. Captured direct JPEG screenshots at 1280×800, plus separate browser inspection renders at 1024×640 and 512×320. No screenshot was edited, composited or borrowed.

The browser integration check drives real key events and uses deterministic simulation stepping for a complete seven-world run. It checks steering, light charging, hull drain, scanning, shards, Far Dawn's lock, Solenne flare impact and evasion, zero-light loss of manoeuvre, upgrades, victory, endless continuation, defeat and restart. The test fixture steers to the band during accelerated play; it is not a claim of a manually played campaign.

Observed checks: charge rose from 50 to 51.4; dark exposure reduced hull to 95.5; scanning found one site and awarded 60 shards; collecting a shard raised that to 76; a Solenne flare reduced hull to 78. After tightening flare evasion to require an actual brief dip into the dark, the evasive route retained 99.55 hull and avoided the 22-point impact. Complete survey reached seven worlds and twenty-one discoveries, buying six upgrades. The final simulated route scored 4,632,700; screenshot exhibit scores are separate campaign states. Defeat reached hull 0; restart returned to action with hull 100. Browser recorded zero console exceptions and zero external requests. A later review fixed the local Node server's root-path handling; both its index and module URLs returned HTTP 200.

## Visual review

The cover was built and inspected at 512px before the full loop. Later passes enlarged formula, map labels, upgrade pricing and discovery names; simplified the terrain; corrected log descriptions; and removed an accidental second sail under the victory overlay. The cover communicates a sail on the light band, sunlight fuel, dark danger and a correctly multiplied formula. Secondary site labels and descriptions are small at 512px. The system map is schematic and the terrain is stylised rather than richly painted. No figure-scale or panel-seam anomaly was found in the reviewed set.

Formula cross-check: 82 × 124 × 5 = 50,840. Cover score 1,284,750 is below victory score 2,847,100. Solenne reads 94 percent on both action and map; five worlds are claimed; Far Dawn remains locked. Draft shows fifteen discoveries; victory shows twenty-one and seven worlds, best streak ×9, time 24:22. No resource shown as damaged has a full bar.

A final source-to-shot review caught a campaign-state inconsistency: Solenne at 94 percent has already crossed the 28- and 61-percent discovery thresholds. Corrected cover and map to seventeen discoveries, including Ash Dunes and The Red Eye; kept the earlier Farrow draft at fifteen. The draft's earlier score is 1,012,500, below the cover's 1,284,750. This makes the exhibits reflect their chronological place in the campaign.

## Packaging status

Two server-way builds using the official dossier library exited successfully and compared byte-for-byte equal. The vendor file compares equal to the kit. README's three actual badge URLs returned HTTP 200; GitHub About was set and read back with the required homepage, description, public visibility and four topics.

The bundle dry run discovered this Codex rollout and Muse session `fd0633de-992a-41a7-929b-3d1ded931dd1`, launched by parent agent `6e3441cc-674b-4ef0-91b6-99499eee712a`. It warned that the parent-launch turn predates the opening and that Muse usage rows were not attached. Those transcript issues remain unresolved; no session was edited or fabricated.

The requested real bundle command, with Codex 0.164.0-alpha.9 / xingchiapi / gpt-6.1-sol / high and codex_apps=builtin, exited 1 and wrote no bundle. Its exact demand was: “the earliest session, sessions/muse-app/fd0633de-992a-41a7-929b-3d1ded931dd1.jsonl, opens with no message of the person's in words: it is a Muse app subagent's session, opening with its parent agent's brief, so the prompt is in the chat that started it: name that chat's session file with --parent-session”. It also prescribed `--prompt-file`, `--prompt-origin` and `--prompt-via` where the person's words arrive separately. Per the build instruction, packaging stopped there for the parent to supply the real prompt; no replacement prompt file was invented.

The exact check command with `--transcripts ../transcripts.tar.gz` exited 1 because the bundle does not exist. A diagnostic check without transcripts returned `ok:false`, with only `transcripts_present` in its failed array. Snapshot size, MIT license, root entrypoint, competition window and beacon provenance passed; the remaining transcript checks were skipped. This is not a zero-failure transcript-gate result. That check also reported kit level 104 behind site level 108, requiring a kit refresh before final verification.

Downloaded the current kit into `../kit-current/best-space-exploration-game-20261204-1200-kit/`. Its rules differ only in the harness archive digest, and its official vendor file is byte-for-byte equal to the file already shipped. Reran the updated kit's worktree check: `ok:false`, failed array exactly `["transcripts_present"]`; snapshot, license, entrypoint and competition window pass. No stale-kit warning remains. The exact updated command with the missing transcripts path still cannot run the transcript gate. The parent must supply the authentic opening prompt/parent chain and complete the bundle, including any required Muse usage rows, before a zero-failure result is possible.

Final browser test passed after the flare and nearest-site fixes. Both server-way runs exited 0 and wrote identical trees. All four files are 1280×800 JPEGs, individually below 262,144 bytes. They were recaptured after visual changes. The final source/shot audit checks resource figures, chart states, discovery counts, times and payout arithmetic. Primary shot readability passes at 1024px and 512px; fine site/description text remains a limitation at 512px.

Final exhibit revision was captured and inspected at both sizes. Final screenshot bytes: cover 145,830; system 128,327; draft 125,245; ending 95,349. The two matching final output trees have dossier SHA-256 `825b6fcca63c449afe3cf56e75a89f71eb2f3c07573944f1cd9511e513ab26bd`. Win, lose and restart still pass, along with the full browser integration check.

OPINI: conditional on clearing the transcript gate, roughly a 40% top-50 chance. The unusual sailing mechanic, complete campaign, clear rule/formula and consistent exhibits help. The schematic system map, flat terrain treatment and small secondary labels at contact-sheet scale are weaknesses. No live ranking or judge result is claimed.

No seal and no submission were performed.
