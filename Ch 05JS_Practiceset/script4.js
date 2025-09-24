// Create an array of square of given numbers using js 

// Program to create an array of squares of given numbers

// Step 1: Define the original array of numbers
let numbers = [2, 3, 4, 5, 6];

// Step 2: Use the map() method to create a new array with squares of each number
let squares = numbers.map(function(num) {
    return num * num;  // Or you can use num ** 2
});

// Step 3: Print the original and the squared arrays
console.log("Original numbers:", numbers);
console.log("Squares of numbers:", squares);
