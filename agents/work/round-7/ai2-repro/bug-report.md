# Bug Report: Missing Firebase URL Handling

## Title
Missing Firebase URL Handling in Multiplayer

## Severity
P1

## Owner
AI-3

## Where
blockman/index.html:2543

## Repro
1. Open `blockman/index.html`.
2. Attempt to join or create a multiplayer room without setting the Firebase URL in Settings.
3. Observe that the code attempts to fetch from a base URL that is empty or invalid, leading to console errors.

## Expected
The game should gracefully handle the missing Firebase URL and prompt the user to set it before attempting network operations.

## Actual
The code attempts to fetch from `undefined/rooms/...` or `/rooms/...` which results in 404/network errors.

## Confidence
High
