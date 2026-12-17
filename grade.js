// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);
console.log(`Status: ${status}`);

switch (grade) {
  case "A":
    console.log("Message: Excellent work!");
    break;
  case "B":
    console.log("Message: Very good job!");
    break;
  case "C":
    console.log("Message: Good effort.");
    break;
  case "D":
    console.log("Message: Satisfactory, keep practicing.");
    break;
  case "E":
    console.log("Message: Barely passed, review the material.");
    break;
  case "F":
    console.log("Message: Not passed. Keep studying and try again!");
    break;
  default:
    console.log("Message: Invalid grade.");
    break;
}