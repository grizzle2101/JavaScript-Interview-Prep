//Excercises
//MAX of 2 numbers:

function maxOfTwo(one, two) {
  return one < two ? two : one;
}

console.log("result - " + maxOfTwo(8, 6));

function isLandscape(width, height) {
  //landspace width > height;
  return width > height;
}

console.log("is landscape - " + isLandscape(800, 600));

//FizzBuzz:
// divisible by 3 fizz
// divisible by 5 buzz
//both = fizz buzz

console.log("----------------------------");
console.log("FizzBuzz");

function fizzBuzz(input) {
  console.log(typeof input);

  if (typeof input != "number") throw new Error("Must be a number!");

  if (input % 3 === 0 && input % 5 === 0) return "FizzBuzz";

  if (input % 3 === 0) return "Fizz";

  if (input % 5 === 0) return "Buzz";

  return input;
}

//loop
for (let i = 1; i <= 30; i++) {
  console.log(fizzBuzz(i));
}
//fizzBuzz(undefined);

console.log("----------------------------");
console.log("Dermit Points");

//Dermit Points:
//For every 5 above the speedlimit they get 1 point!

function checkSpeed(speed) {
  const speedLimit = 70;

  //Approach 2 - more efficent.
  let remainder = speed - speedLimit;
  return Math.floor(remainder / 5);

  //Approach 1 - O(n) n being difference of speed to limit.
  let i = 0;
  while (speed > speedLimit && speed % speedLimit >= 5) {
    speed -= 5;
    i++;
  }

  return i;
}

console.log("points - " + checkSpeed(84));

console.log("----------------------------");
console.log("Even or Odd");

function evenOrOdd(number) {
  return number % 2 === 0 ? "even" : "odd";
}

for (let i = 1; i <= 20; i++) {
  console.log(i, " - ", evenOrOdd(i));
}

console.log("----------------------------");
console.log("Count Truthy:");

//Revise truthy & Falsey.

//non booleans being converted to Truthy or Falsey.
let name = "conor"; //truthy, will execue
if (name) console.log("hello");

name = ""; //falsey, wont execute!
if (name) console.log("hello");

function countTruthy(array) {
  let count = 0;
  array.forEach((element) => {
    if (element) count++;
  });
  return count;
}

console.log("expect 2 - ", countTruthy(["one", "two"]));
console.log("expect 0 - ", countTruthy([null, undefined]));

console.log("----------------------------");
console.log("Show Properties:");

function showProperties(obj) {
  let keys = Object.keys(obj);

  keys.forEach((key) => {
    console.log(key, " - ", obj[key]);
  });
}

const movie = {
  title: "goldeneye",
  releaseDate: 1998,
  genre: "action",
  actors: ["piece brosnan", "oddjob"],
};

showProperties(movie);

console.log("----------------------------");
console.log("Count Muptiples:");

//3: 3, 6, 9 = 18
//5: 5, 10 = 15
//sum those values 18 + 15 = 33

function sum(limit) {
  let total = 0;

  let i = 1;
  while (i <= limit) {
    console.log(i);
    if (i % 3 === 0) total += i;
    if (i % 5 === 0) total += i;
    i++;
  }

  return total;
}

console.log("multiples - ", sum(10));

console.log("----------------------------");
console.log("Grades:");

//compute the average of grades provided, then Grade it.
//A > 90, B > 80 etc
function calcuateGrade(marks) {
  let average =
    marks.reduce((total, current) => {
      return total + current;
    }) / marks.length;

  switch (true) {
    case average < 50:
      return "F";
    case average < 60:
      return "D";
    case average < 70:
      return "C";
    case average < 80:
      return "B";
    case average < 90:
      return "A";
  }
}

const marks = [20, 20, 50];

console.log("Grade - " + calcuateGrade(marks));

console.log("----------------------------");
console.log("Stars:");
//Christmas tree of Starts, based on value provided.

function showStars(rows) {
  let count = 1;

  while (count <= rows) {
    //for the count, add star to List. then Print.
    console.log(getStars(count));

    count++;
  }
}

function getStars(count) {
  //given a count, formatted array
  let stars = [];
  while (count > 0) {
    stars.push("*");
    count--;
  }
  return stars;
}

showStars(5);

console.log("----------------------------");
console.log("Prime Numbers:");
//Prime number - whos factors are only 1 and itself
//12 = 1, 2, 3, 4, 6, 12 - this is composite.
//3 - 1, 3
//11 - 1, 11
//13 - 1, 13

function checkPrime(value) {
  let divisibleValues = [];
  let count = 1;

  //Iterate & If we have more then 2 we already know the answer.
  while (count <= value && divisibleValues.length <= 3) {
    if (value % count === 0) {
      divisibleValues.push(count);
    }
    count++;
  }
  return divisibleValues.length <= 2;
}

//showPrimes(20);
console.log("isPrime - ", checkPrime(11));
