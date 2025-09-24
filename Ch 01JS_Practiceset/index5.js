// Write a JS program to create a word meaning dictionary of 5 words. 

// Word-meaning dictionary using an object
const dictionary = {
  "JavaScript": "A high-level programming language used to make web pages interactive.",
  "HTML": "The standard markup language for creating web pages.",
  "CSS": "A stylesheet language used for describing the look and formatting of a document written in HTML.",
  "Browser": "A software application used to access and view websites.",
  "Variable": "A container used to store data values in a program."
};

// Display all word-meanings
console.log("Word Meaning Dictionary:");
for (let word in dictionary) {
  console.log(word + ": " + dictionary[word]);
}
