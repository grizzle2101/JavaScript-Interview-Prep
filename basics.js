/* Variables: */
var test = "hello";
console.log(test);
let nothing;

console.log(nothing);

/*Var v Let:
    We can compare VAR V LET in 2 ways, SCOPE & Hoisting.
    -VAR has function scope(accessible within the function it is defined)
    -Where LET has BLOCK scope, only accessible within that block (safer).
*/

function testingScope() {
  if (true) {
    var one = "one";
    let two = "two";
  }

  console.log(one); //works fine
  //console.log(two); //will blow up, not accesible outside the block.
}

testingScope();

/*Hoisted:
Hoisting is the process where variables are moved to the top of their scope during compilation.


-VAR values are hoisted & initialized with undefined.
-LET values are hoisted but NOT initialized.
*/

//Example Hoisting, use before created:
console.log("VAR test - ", hoistedVar);
var hoistedVar = "im a hoisted Variable";

//console.log("LET test - ", hoistedLet); //Will Blow up!
let hoistedLet = "i am also hoisted, but explosive";

//-----------------------------------------------
// Constants:
const interestRate = 0.4;
//interestRate = 1.1; //BLOWS UP, cant change!

console.log(interestRate);
//Lets can be reassigned, const cannot!

//-----------------------------------------------
//Types Primitive etc:
/*
There are 2 Types in Javascript Primitive/ValuesTypes & Reference Types

Primitive Types:
String, number, boolean undefined & null


Reference Tyues:
To be dicussed later!


*/

let name = "Mosh"; //string literal
let age = 30; //number literal
let isApproved = true; //boolean literal
let firstName; //undefined
let secondName = undefined;
let lastName = null; // Explicility clear the value with null.

/* Dynamic Language:
In Static languages like C# values cannot be changed
let name = 'conor'

Where as with Dynamic Languages like JavaScript, they can!
let name = 'conor'
name = 123;
Sadly we can perform this operation, and make commplete chaos of our types!

*/

name = "conor";
console.log(typeof name);

name = 123;
console.log(typeof name);

console.log(name);

age = 30.1;
console.log(typeof age); //JavaScript doesn't have floats, they all just numbers!

console.log(typeof firstName); //undefined is a type AND a value.

console.log(typeof lastName); //last name null is an object? interesting lets look more at objects!

/* Reference Types:
    -objects
    -array
    -function

    An Object is a 
*/

//create a object
let person = {
  name: "Conor",
  age: 22,
}; //object literal

/* Objects are collections of key value pairs. */

/* Ways of working with properties 
    -dot notation person.name
    OR
    using the breack notation & the key.
    person['name'];
*/

console.log(person.age); //DOT notation

console.log(person["name"]); //Brack notation

/* 
When to use DOT notation or bracket? Sometimes, we dont know the property ahead of time. For example a user selecting a dropdown value, in those cases btacket notation is the only way!
But in gernal DOT notation is cleaner.
 */

/* Arrays: */

let products = ["one", "two", "three"];
let selectedColors = [];
selectedColors.push("one");

console.log(products);

//Javascript arrays are dynamic.
let dynamique = ["one", 2, { name: "bob" }]; // can be any types

console.log(dynamique);
//Arrays are objects, whats how we have access to all these methods
dynamique.forEach((x) => console.log("x - " + x));

/* Functions: */

/*
function greet(name) {
  //body of function
  console.log("hello, " + name + "!");
}
*/

greet("Simon");

/* Types of Functions: */

//Performs a task
function greet(name) {
  //body of function
  console.log("hello, " + name + "!");
}

//calcuates & returns a value
function square(number) {
  return number * number;
}

console.log("squared - ", square(2));

/* Take Home: 

Variables are used to stored value, there are 2 main types of variables
Primitives & reference types.

Primitive types include:
-strings
-numbers
-booleans
-undefined
-null
-symbols (to be dicuessed soon)

Reference Types:
-objects
-arrays
-functions

Constants cannot be reassigned, but every other type can be because Javascript is Dynamic.

Dynamic Typing:
-JavaScript allows us to reassign values, AND types whenever we want.
strings can become numbers or booleans at WILL.

Objects are complex types, made up of key value pairs.

object: {
    property: value.
}

We can access the values in 2 ways
-dot notation
-bracket notation

favour dot notation, but there are some cases where bracket notation is needed.
Where we don't know the property ahead of time.

Arrays are also objects, thats why we have methods. Which are KEY VALUE pairs like all objects, remember.
arrays are ALSO dynamic, can take different types of data and do not need a set size like in other languages.

*/
