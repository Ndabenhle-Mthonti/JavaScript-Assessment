
const stringInput = "25";
const convertedNumber = Number(stringInput);

console.log(`Original value : "${stringInput}" (type: ${typeof stringInput})`);
console.log(`Converted value: ${convertedNumber} (type: ${typeof convertedNumber})`);
console.log("─".repeat(45));

// ─── 2. Truthy & Falsy Tests ───────────────────────────────────────────────────
const valuesToTest = [0, "", "hello", null, undefined, NaN];

console.log("Truthy / Falsy Results:");
console.log("─".repeat(45));

valuesToTest.forEach((value) => {
  if (value) {
    console.log(`${String(value).padEnd(10)}`);
  } else {
    console.log(`${String(value).padEnd(10)}`);
  }
});