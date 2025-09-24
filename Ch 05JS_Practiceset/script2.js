// keeping adding numbers to the array in previous question until zero is added to the array 

// Step 1: Create an initial array of numbers
let numbers = [10, 20, 30];

// Display the initial array
console.log("Initial array:", numbers);

// Step 2: Use a loop to keep adding numbers until the user enters 0
while (true) {
  let newNumber = prompt("Enter a number to add to the array (enter 0 to stop):");

  // Convert string input to number
  newNumber = Number(newNumber);

  // Check if user entered 0, break the loop if true
  if (newNumber === 0) {
    console.log("You entered 0. Stopping input.");
    break;
  }

  // Add the number to the array
  numbers.push(newNumber);
}

// Step 3: Show the final updated array
console.log("Final array:", numbers);                         
