// try to change the 4th character of the given string were you able to do it using javascript?? 
/*
let name = "Prashant";

// Try to change the 4th character (index 3)
name[3] = 'X';

console.log(name); // Still prints "Prashant"
*/

// Result:
// You cannot change individual characters in a string directly like that.

//  Why?

// In JavaScript, strings are immutable, meaning:

//     Once a string is created, you can't change its characters directly.

//     You can only create a new string with the desired modifications.

//   Correct Way: Create a new string

let name = "Prashant";

// Change the 4th character (index 3) to 'X'
let modifiedName = name.slice(0, 3) + 'X' + name.slice(4);

console.log(modifiedName); // Output: "PraXhant"