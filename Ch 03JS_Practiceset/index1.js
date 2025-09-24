// write a javascript program to print the marks of a student in an object using for loop only ,, obj ={ harry : 98 , rohan: 70 , prashant : 78} 

// Student marks object
const obj = { 
  harry: 98, 
  rohan: 70, 
  prashant: 78 
};

// Function to print marks using for loop
function printMarks(studentObj) {
  console.log("Student Marks:");
  for (let student in studentObj) {
    console.log(`${student}: ${studentObj[student]}`);
  }
}

// Function to add a new student
function addStudent(studentObj, name, marks) {
  studentObj[name] = marks;
  console.log(`Added ${name} with marks ${marks}`);
}

// Function to update marks of existing student
function updateMarks(studentObj, name, newMarks) {
  if (studentObj.hasOwnProperty(name)) {
    studentObj[name] = newMarks;
    console.log(`Updated ${name}'s marks to ${newMarks}`);
  } else {
    console.log(`${name} not found in records`);
  }
}

// Function to calculate average marks
function calculateAverage(studentObj) {
  let total = 0;
  let count = 0;
  
  for (let student in studentObj) {
    total += studentObj[student];
    count++;
  }
  
  return count > 0 ? total / count : 0;
}

// Main program
console.log("Original Marks:");
printMarks(obj);

// Adding new students
addStudent(obj, "akash", 85);
addStudent(obj, "priya", 92);

// Updating existing student's marks
updateMarks(obj, "rohan", 75);

console.log("\nUpdated Marks:");
printMarks(obj);
// Calculating and displaying average
const average = calculateAverage(obj);
console.log(`\nAverage Marks: ${average.toFixed(2)}`);