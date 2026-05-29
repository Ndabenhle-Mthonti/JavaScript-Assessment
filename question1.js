const score = 95;
let grade;

// Determine grade using switch statement
switch (true) {
  case score >= 90 && score <= 100:
    grade = "A";
    break;
  case score >= 80 && score <= 89:
    grade = "B";
    break;
  case score >= 70 && score <= 79:
    grade = "C";
    break;
  case score >= 60 && score <= 69:
    grade = "D";
    break;
  default:
    grade = "F";
}

console.log(`Grade: ${grade}`);


const result = score >= 60 ? "Passed " : "Failed ";
console.log(`Result: ${result}`);
