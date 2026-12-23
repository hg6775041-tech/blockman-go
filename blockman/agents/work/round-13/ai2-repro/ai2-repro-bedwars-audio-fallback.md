# Bug Repro 3: Missing Audio Fallback Handling in Bedwars Shop

- **Title**: Missing audio fallback handling in bedwars shop sound triggers
- **Severity**: P1
- **Owner**: AI-5
- **Where**: `blockman/bedwars.html:350`
- **Repro**:
  1. Load `blockman/bedwars.html` with network audio disabled or missing sound file paths.
  2. Attempt to purchase items in the shop.
- **Expected**: Sound triggers fail silently or use robust fallback synthesis/null check.
- **Actual**: Errors thrown when audio buffer fails to load or play method encounters undefined audio element reference.
- **Confidence**: Medium
