// Function to calculate factorial using reduce
function factorialUsingReduce(num) {
  // Edge case: factorial of 0 is 1
  if (num === 0 || num === 1) {
    return 1;
  }

  // Create an array from 1 to num
  const numbers = Array.from({ length: num }, (_, i) => i + 1);

  // Use reduce to multiply all elements
  const factorial = numbers.reduce((acc, curr) => acc * curr, 1);

  return factorial;
}

// Example:
console.log("Factorial using reduce:", factorialUsingReduce(5)); // Output: 120




// Function to calculate factorial using a for loop
function factorialUsingLoop(num) {
  // Edge case: factorial of 0 is 1
  if (num === 0 || num === 1) {
    return 1;
  }

  let result = 1;

  // Multiply result by each number from 2 up to num
  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

// Example:
console.log("Factorial using for loop:", factorialUsingLoop(5)); // Output: 120
