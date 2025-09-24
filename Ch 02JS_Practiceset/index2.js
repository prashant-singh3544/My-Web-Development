// demonstrate the use of switch case statements in javascript. 

// Basic Syntax.
/*
switch(expression) {
  case value1:
    // code to execute when expression matches value1
    break;
  case value2:
    // code to execute when expression matches value2
    break;
  default:
    // code to execute when no cases match
}
*/


// Grade Evaluator
let grade = 'A';

switch(grade) {
  case 'A':
    console.log("Excellent!");
    break;
  case 'B':
    console.log("Good job!");
    break;
  case 'C':
    console.log("You passed");
    break;
  case 'D':
    console.log("Needs improvement");
    break;
  case 'F':
    console.log("Failed - try again");
    break;
  default:
    console.log("Unknown grade");
}
 