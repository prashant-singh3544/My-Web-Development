// Filter for numbers divisible by 10 from the given array using js 

// Program to filter numbers divisible by 10 from an array

// Step 1: Define the array
let numbers = [5, 10, 20, 33, 40, 55, 60, 77, 90, 100];

// Step 2: Use the filter() method to keep only numbers divisible by 10
let divisibleByTen = numbers.filter(function(num) {
    return num % 10 === 0;  // Check if remainder is 0 when divided by 10
});

// Step 3: Print the result
console.log("Numbers divisible by 10:", divisibleByTen);
