# Ticket 2: BedWars Bot Combat Null Reference on Team Bed Destruction

- **Title**: BedWars AI bots throw uncapped null reference errors when attempting to target destroyed beds or respawn queues
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html` (Bot update loop / target selection logic)
- **Repro**:
  1. Inspect bot target selection in `blockman/bedwars.html` where enemy team beds are checked.
  2. Simulate team bed destruction (`beds[team].alive = false` or `null`).
  3. Bots continuing pathfinding or attack updates call property reads on the null bed reference, throwing a runtime exception.
- **Expected**: Bot logic safely checks `if (targetBed && targetBed.alive)` before attempting pathfinding or resource gathering against team bases.
- **Actual**: Unhandled TypeError when bots process destroyed or missing team beds.
- **Confidence**: High
