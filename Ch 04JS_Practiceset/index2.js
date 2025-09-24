// explore the includes ,, startsWith and endsWith function of the string using javascript 

// Demonstrating includes(), startsWith(), and endsWith() in JavaScript

// Sample string
let message = "Hello, Prashant Singh!";

// ===== includes() =====
// Checks if the string contains a certain substring
console.log("Using includes():");
console.log(message.includes("Prash"));     // true
console.log(message.includes("hello"));     // false (case-sensitive)
console.log(message.includes("Singh"));     // true
console.log(message.includes("Prash", 10)); // false (search starts from index 10)
console.log(""); // line break

// ===== startsWith() =====
// Checks if the string starts with a specific substring
console.log("Using startsWith():");
console.log(message.startsWith("Hello"));    // true
console.log(message.startsWith("Prash"));    // false
console.log(message.startsWith("Prash", 7)); // true (starts checking from index 7)
console.log(""); // line break

// ===== endsWith() =====
// Checks if the string ends with a specific substring
console.log("Using endsWith():");
console.log(message.endsWith("Singh!"));       // true
console.log(message.endsWith("Prashant"));     // false
console.log(message.endsWith("Prashant", 16)); // true (treats string as "Hello, Prashant")
