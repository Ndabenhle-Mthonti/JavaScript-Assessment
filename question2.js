
const stringInput = "25";
const convertedNumber = Number(stringInput);

console.log(`Original value : "${stringInput}" (type: ${typeof stringInput})`);
console.log(`Converted value: ${convertedNumber} (type: ${typeof convertedNumber})`);



const valuesToTest = [0, "", "hello", null, undefined, NaN];

console.log("Truthy / Falsy Results:");


valuesToTest.forEach((value) => {
  const label = value ? "truthy" : "falsy";
  console.log(`${String(value)} - ${label}`);
});