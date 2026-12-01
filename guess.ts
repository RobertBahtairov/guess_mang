export {}; // makes this file a module so top-level names don't clash with globals

const LEADERBOARD_FILE = "leaderboard.json";
const START_SCORE = 10;
const DEFAULT_MAX_NUMBER = 10;

type Entry = { name: string; score: number; date: string };

async function loadLeaderboard(): Promise<Entry[]> {
  const file = Bun.file(LEADERBOARD_FILE);
  if (!(await file.exists())) return [];
  try {
    return await file.json();
  } catch {
    return [];
  }
}

async function saveLeaderboard(entries: Entry[]) {
  await Bun.write(LEADERBOARD_FILE, JSON.stringify(entries, null, 2));
}

function showLeaderboard(entries: Entry[]) {
  console.log("Leaderboard (top 10)");
  console.log("-----------------------");
  if (entries.length === 0) {
    console.log("No scores yet.");
    return;
  }
  entries.slice(0, 10).forEach((e, i) => {
    console.log(`${String(i + 1).padStart(2)}. ${e.name.padEnd(16)} ${e.score} pts`);
  });
}

// Ask for name
let playerName = "";
while (!playerName) {
  const input = prompt("What's your name?");
  if (input === null) process.exit(0);
  playerName = input.trim().slice(0, 16);
}

let maxNumber = DEFAULT_MAX_NUMBER;
while (true) {
  const input = prompt(`Choose the maximum number (2-${Number.MAX_SAFE_INTEGER}) [${DEFAULT_MAX_NUMBER}]:`);
  if (input === null) process.exit(0);
  if (input.trim() === "") break;

  const selectedMax = Number(input.trim());
  if (Number.isSafeInteger(selectedMax) && selectedMax >= 2) {
    maxNumber = selectedMax;
    break;
  }
  console.log("Please enter a whole number of at least 2.");
}

const secret = Math.floor(Math.random() * maxNumber) + 1;
let score = START_SCORE;

console.log(`\nHi ${playerName}! I'm thinking of a number between 1 and ${maxNumber}.`);
console.log(`You start with ${START_SCORE} points. Each wrong guess costs 1 point.\n`);

while (true) {
  const input = prompt("Your guess:");

  if (input === null) {
    console.log(`\nGiving up? The number was ${secret}. No score saved.`);
    process.exit(0);
  }

  const guess = Number(input.trim());

  if (input.trim() === "" || !Number.isSafeInteger(guess) || guess < 1 || guess > maxNumber) {
    console.log(`Please enter a whole number between 1 and ${maxNumber}.`);
    continue;
  }

  if (guess === secret) {
    console.log(`\nCorrect! You finish with ${score} points.`);
    break;
  }

  score = Math.max(0, score - 1);
  const hint = guess < secret ? "too low, go higher" : "too high, go lower";
  console.log(`Wrong, ${hint}! Score: ${score}`);
}

const entries = await loadLeaderboard();
entries.push({ name: playerName, score, date: new Date().toISOString() });
entries.sort((a, b) => b.score - a.score);
await saveLeaderboard(entries);

showLeaderboard(entries);
