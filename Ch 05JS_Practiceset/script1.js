// Create an array of numbers and take input from users to add numbers to this array using javascript 

// Step 1: Create an initial array of numbers
let numbers = [10, 20, 30];

// Display the initial array in the console
console.log("Initial array:", numbers);

// Step 2: Ask the user how many numbers they want to add
let count = prompt("How many numbers do you want to add to the array?");

// Convert the input to a number
count = Number(count);

// Step 3: Use a loop to take inputs and add them to the array
for (let i = 0; i < count; i++) {
  let newNumber = prompt(`Enter number ${i + 1}:`); // Get number from user
  newNumber = Number(newNumber); // Convert string input to number
  numbers.push(newNumber); // Add number to the array
}

// Step 4: Show the updated array
console.log("Updated array:", numbers);
