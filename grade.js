// grade.js - grade for a score from 0 to 100
const scores = [0, 50, 51, 87, 91, 100];

for (const score of scores) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 51) {
    grade = "D";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";

  let message;
  switch (grade) {
    case "A":
      message = "Excellent work!";
      break;
    case "B":
      message = "Great job!";
      break;
    case "C":
      message = "Good effort.";
      break;
    case "D":
      message = "Barely passed.";
      break;
    default:
      message = "Needs improvement.";
      break;
  }

  console.log("Score: " + score + " | Grade: " + grade + " | Status: " + status + " | " + message);
}