// Repro: The game attempts to fetch /players.json and /blocks.json from the root
// of the Firebase URL, which are not present in the repository and likely
// not part of the expected game data structure.
// This causes console errors in the game loop.
console.log("Repro: Check browser console for 404 errors when joining a room.");
console.log("The game fetches /players.json and /blocks.json from the Firebase base URL.");
