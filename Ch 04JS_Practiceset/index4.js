// Extract the amount out of the string "Please give me Rs 1000" 

// Program to extract the amount from a string

// Step 1: Define the original string
let sentence = "Please give me Rs 1000";

// Step 2: Use a regular expression to extract the number
// \d+ matches one or more digits (0-9)
let amountMatch = sentence.match(/\d+/);

// Step 3: Check if a match was found and convert it to a number
if (amountMatch) {
    let amount = parseInt(amountMatch[0]); // Convert string to number
    console.log("Extracted amount: Rs " + amount);
} else {
    console.log("No amount found in the string.");
}
