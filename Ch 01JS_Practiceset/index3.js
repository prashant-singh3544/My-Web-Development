// Create a const object in JS . Can you change it to hold a number later?? 

const student = {
  name: "Prashant",
  marks: 90
};

console.log(student);

student.marks = 95;      // ✔️ Allowed
student.name = "Singh";   // ✔️ Allowed
console.log(student);
