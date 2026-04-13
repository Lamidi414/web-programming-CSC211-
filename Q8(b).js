// Q8 (b) break vs continue in Loops
// BREAK - stops the loop entirely
console.log("--- BREAK Example ---");
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break; // Stops at 3
  }
  console.log("Break loop: " + i);
}
// Output: 1, 2

// CONTINUE - skips current iteration, continues loop
console.log("--- CONTINUE Example");
for (let j = 1; j <= 5; j++) {
  if (j === 3) {
    continue; // skip at 3
  }
  console.log("Continue loop: " + i);
}