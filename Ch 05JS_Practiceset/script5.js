// Use reduce to calculate the factorial of given numbers from an array of first n natural numbers (n being the number where factorial needs to be calculated ) 

// Program to calculate factorial of a number using reduce()

// Step 1: Define the number (n) whose factorial you want to calculate
let n = 4;

// Step 2: Create an array of first n natural numbers [1, 2, 3, ..., n]
let numbers = Array.from({ length: n }, (_, i) => i + 1); // creates [1, 2, 3, 4, 5]

// Step 3: Use reduce() to calculate the factorial
let factorial = numbers.reduce((accumulator, currentValue) => {
    return accumulator * currentValue;
}, 1); // Initial value of accumulator is 1

// Step 4: Print the result
console.log(`Factorial of ${n} is: ${factorial}`);
