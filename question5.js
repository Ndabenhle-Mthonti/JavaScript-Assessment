const arr1 = [1, 2, 3, 4, 5];
const arr2 = [6, 7, 8, 9, 10];

// merge using the spread operator
const combined = [...arr1, ...arr2];

console.log("Combined:", combined);
// Combined: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]