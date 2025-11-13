const message = `
Hello, welcome to the modern JavaScript world!

With ES6 features like template literals and arrow functions,
you can write cleaner, shorter, and more readable code.

Happy coding!
`;

console.log(message);


const generateUserCard = (name, age, hobby) => `
  <div class="user-card">
    <h2>${name}</h2>
    <p>Age: ${age}</p>
    <p>Hobby: ${hobby}</p>
  </div>
`;

console.log(generateUserCard("Sisonke", 20, "Gymnastics"));
console.log(generateUserCard("Liyabona", 16, "Cycling"));
console.log(generateUserCard("Iminathi", 28, "Gaming"));

const users = [
  { name: "Sisonke", age: 20, hobby: "Gymnastics" },
  { name: "Liyabona", age: 16, hobby: "Cycling" },
  { name: "Iminathi", age: 28, hobby: "Gaming" }
];


const userCards = users.map(user => generateUserCard(user.name, user.age, user.hobby));

// Print each card
userCards.forEach(card => console.log(card));