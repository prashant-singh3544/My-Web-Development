// Use logical operators to find whether the age of a person lies between 10 or 20??

// Example age
let age = 45;

// Check if age is between 10 and 20 (inclusive)
if (age >= 10 && age <= 20) {
    console.log("Age is between 10 and 20");
} else {
    console.log("Age is NOT between 10 and 20");
}



// Alternate Version With Function 

function isAgeBetween10And20(age) {
    return age >= 10 && age <= 20;
}

// Usage
console.log(isAgeBetween10And20(15));  // true
console.log(isAgeBetween10And20(9));   // false
console.log(isAgeBetween10And20(20));  // true
console.log(isAgeBetween10And20(10));  // true