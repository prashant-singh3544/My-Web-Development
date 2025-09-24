// Write a Javascript program to find whether the number is divisible by 2 and 3. 

function checkDivisibility(number) {
  if (number % 2 === 0 && number % 3 === 0) {
    console.log(`${number} is divisible by both 2 and 3`);
  } else if (number % 2 === 0) {
    console.log(`${number} is divisible by 2 only`);
  } else if (number % 3 === 0) {
    console.log(`${number} is divisible by 3 only`);
  } else {
    console.log(`${number} is not divisible by either 2 or 3`);
  }
}

// Test cases
checkDivisibility(6);   // Divisible by both 2 and 3
checkDivisibility(8);   // Divisible by 2 only
checkDivisibility(9);   // Divisible by 3 only
checkDivisibility(7);   // Not divisible by either


// Using Switch Statement (Alternative Approach) 

function checkDivisibilitySwitch(number) {
  const divisibleBy2 = number % 2 === 0;
  const divisibleBy3 = number % 3 === 0;
  
  switch(true) {
    case divisibleBy2 && divisibleBy3:
      console.log(`${number} is divisible by both 2 and 3`);
      break;
    case divisibleBy2:
      console.log(`${number} is divisible by 2 only`);
      break;
    case divisibleBy3:
      console.log(`${number} is divisible by 3 only`);
      break;
    default:
      console.log(`${number} is not divisible by either 2 or 3`);
  }
}

// Test cases
checkDivisibilitySwitch(12);  // Divisible by both
checkDivisibilitySwitch(4);   // Divisible by 2 only
checkDivisibilitySwitch(9);   // Divisible by 3 only
checkDivisibilitySwitch(5);   // Not divisible by either