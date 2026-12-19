"use strict";

// Candidate one-liners considered for this bounty. The entry is
// deterministic: generateEntry() always returns the chosen line.
const CANDIDATES = [
  "My alarm clock joined a union and negotiated a later start time.",
  "I got stuck in a flash mob of retirees practicing line dancing at the crosswalk.",
  "A duck family held a parade across the road and I was their honor guard.",
];

const CHOSEN_INDEX = 1;

function generateEntry() {
  return CANDIDATES[CHOSEN_INDEX];
}

module.exports = { generateEntry, CANDIDATES };
