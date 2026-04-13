// Q7 (a) Logical Operators: AND(&&), OR(||), NOT(!) in Conditional Statements

let age = 20;
let hasID = true;
let isBanned = false;

// AND (&&) - both must be true
if (age >= 18 && hasID) {
  console.log("Access granted");
}

// OR (||) - at least one must be true
if (age >= 18 || hasID) {
  console.log("Might get access");
}

// NOT (!) - reverses the condition
if (!isBanned) {
  console.log("User is not banned, welcome!");
}

// Combined in conditional
if (age >= 18 && hasID && !isBanned) {
  console.log("Full access granted!");
} else {
  console.log("Access denied.");
}