/* Create a business name generator by combining list of adjectives and shop name and another word


Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub



*/

// Business Name Generator

// Define the word lists as strings separated by spaces
const adjectives = 'Crazy Amazing Fire';
const shopNames = 'Engine Foods Garments';
const anotherWords = 'Bros Limited Hub';

// Split the strings into arrays using the space as a delimiter
const adjectiveList = adjectives.split(' ');
const shopNameList = shopNames.split(' ');
const anotherWordList = anotherWords.split(' ');

// Function to generate a random business name
function generateBusinessName() {
  // Get random index for each word category
  const randomAdj = Math.floor(Math.random() * adjectiveList.length);
  const randomShop = Math.floor(Math.random() * shopNameList.length);
  const randomAnother = Math.floor(Math.random() * anotherWordList.length);
  
  // Combine the words to form the business name
  const businessName = adjectiveList[randomAdj] + ' ' + 
                       shopNameList[randomShop] + ' ' + 
                       anotherWordList[randomAnother];
  
  return businessName;
}

// Generate and display 5 sample business names
console.log('Sample Business Names:');
for (let i = 0; i < 5; i++) {
  console.log(generateBusinessName());
}