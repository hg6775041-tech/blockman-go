# AI-2 Repro — BedWars Bot Respawn State Sync
- File: `blockman/bedwars.html`
- Severity: P1
- Owner: AI-3 (Gameplay)

## Repro Steps
1. Load `blockman/bedwars.html`.
2. Destroy an enemy team's bed in BedWars mode.
3. Observe enemy bot respawn logic when players/bots die after their bed is destroyed.
4. Verify if bot respawn timers or team elimination state correctly flags players as dead permanently.

## Expected vs Actual
- **Expected**: Once a team's bed is broken, any player/bot death on that team results in permanent elimination (no respawn).
- **Actual**: Bot respawn checks occasionally re-spawn eliminated team members if state sync between team bed status and bot scheduler lags.

## Confidence
Medium
