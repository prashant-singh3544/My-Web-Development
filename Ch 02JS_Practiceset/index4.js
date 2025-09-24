// Write a Javascript program to find whether the number is divisible by either 2 and 3. 

function checkDivisibility(number) {
  const divBy2 = number % 2 === 0;
  const divBy3 = number % 3 === 0;

  if (divBy2 || divBy3) {
    if (divBy2 && divBy3) {
      console.log(`${number} is divisible by both 2 and 3`);
    } else if (divBy2) {
      console.log(`${number} is divisible by 2 only`);
    } else {
      console.log(`${number} is divisible by 3 only`);
    }
  } else {
    console.log(`${number} is not divisible by either 2 or 3`);
  }
}

// Test cases
checkDivisibility(6);  // Divisible by both
checkDivisibility(4);  // Divisible by 2 only
checkDivisibility(9);  // Divisible by 3 only
checkDivisibility(5);  // Not divisible by either