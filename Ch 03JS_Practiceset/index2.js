// Write a JS program to the Q1 using 'for in' loop 

// Student marks object
const studentMarks = {
  harry: 98,
  rohan: 70,
  prashant: 78
};

// Printing marks using for...in loop
console.log("Student Marks:");
for (let student in studentMarks) {
  console.log(`${student}: ${studentMarks[student]}`);
}