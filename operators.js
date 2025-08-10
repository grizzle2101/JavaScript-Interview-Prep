/*So we use Operations to create expressions, and form the foundation of Alghoritms.

Opeators -> Expressions -> Alghoritms


Types of Operators:
-Arthmetic
-Assignment
-Comparison
-Logical
-Bitwise
*/

let x = 10;
let y = 3;

console.log(x + y); // addition
console.log(x - y); // subtraction
console.log(x * y); // multiplication
console.log(x / y); // division
console.log(x % y); // remainer of division (modulus)
console.log(x ** y); //exponentiation(to the power of)

//increments
console.log(x++); // increments after
console.log(++x); // increments before

//decrement
console.log(y--); // decrements after
console.log(--y); // decrement before

console.log(1 == true);

//Excercise - Swapping Variables:

let a = "red";
let b = "blue";

console.log("A: " + a + " - B: " + b);

//Goal - Swap these.
let saved = a;
a = b;
b = saved;

console.log("A: " + a + " - B: " + b);
