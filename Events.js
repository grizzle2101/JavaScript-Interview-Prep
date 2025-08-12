/* CallBacks
    Starting with somethimg simple, callbacks.
    Method performs an action, and calls a passed in function on completion.

    Why is this approach bad?
    -Callback hell
    -custom error handling
*/

/*
//Scenario 1 - Simple callback:
function exampleCallback(callback) {
  setTimeout(() => {
    console.log("FAKE API CALL...");
    callback({ name: "concon" });
  }, 2000);
}

let func = function (res) {
  console.log("Perform action with data...", res.name + " smells!");
};

exampleCallback(func);

//Scenario 2 - Callback hell:
function getUser(callback) {
  setTimeout(() => {
    console.log("1. Getting user...");
    callback({ userId: 123 });
  }, 1000);
}

function getPosts(userId, callback) {
  setTimeout(() => {
    console.log("2. Getting posts for user:", userId);
    callback(["Post A", "Post B"]);
  }, 1000);
}

function getComments(post, callback) {
  setTimeout(() => {
    console.log("3. Getting comments for post:", post);
    callback(["Comment 1", "Comment 2"]);
  }, 1000);
}

// This is "callback hell"
getUser((user) => {
  getPosts(user.userId, (posts) => {
    getComments(posts[0], (comments) => {
      console.log("All data fetched:", { user, posts, comments });
    });
  });
});
*/

/*
    Take Home:
    Callback hell is when you have make multiple dependent function calls, creating
    a messy dependent chain of one result pipeing into the next.
    If errors persist here, its difficult to manage and leads to messy code.
*/

//---------------------------------------------------------------------

/* Promises:
    A promise is a JavaScript object that represents the eventual completion or failure of an operation.
    3 status of a promise:
    -pending
    -fulfiled/resolved
    -rejected

    we use .then & .catch to handle these states.

*/

/*
let data;

//Scneario 1 - Simple API promise
await fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => response.json())
  .then((json) => (data = json));

console.log("Test API Call Promise...", data);

//Scenario 2 - Creating my own Promise:

//mock some data
function getMockUsers() {
  if (true) {
    return [
      { id: 1, name: "conor", age: 22 },
      { id: 2, name: "simon", age: 12 },
      { id: 3, name: "bob", age: 44 },
    ];
  } else {
    throw new Error("I blow this joint.");
  }
}

//3 states - pending(currently pending), resolve & reject.
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (true) resolve(getMockUsers());
    else {
      reject(new Error("Promise FAILURE"));
    }
  }, 1000);
});

//Calling the Promise & Error handling:
await myPromise
  .then((value) => {
    console.log("Testing my Promise - ", value); // 'Promise fulfilled with a single value!'
  })
  .catch((error) => {
    console.log("catching error - ", error);
  });

//Function to success or fail
function getMockData(shouldSucceed) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve(getMockUsers());
      } else {
        reject(new Error("I triggered this ERROR"));
      }
    }, 2000);
  });
}

await getMockData(false)
  .then((data) => console.log("captured data:", data))
  .catch((error) => {
    console.log("CATCH ERROR: ", error);
  });
*/

/* Promises V callbacks:
    code structure - callbacks make things messy
    error handling - promises wrap error handling with the .catch
    return value - callbacks dont have a standardized return value
*/

/*Observeables
    Are a way to handle steams of multiple asycronous values over time. They are not natively supported by JavaScript like promises,
    but Observeables are used through importing of RXJS.
    They are 'Lazy' meaning they do nothing until they're subscribed to.
    -emit stream of multiple values
    -lazy loaded by default
    -you can cancel a observeable, but not a promise. observerable.unsubscribe();

    Tasks to use:
    -npm init -y to to create node package.json
    -import RXJS into the file

    */

import { from, generate, Observable } from "rxjs";

function createObservable() {
  let index = 0;
  const values = ["Hello", "World", "from", "RxJS"];

  return new Observable((subscriber) => {
    const intervalId = setInterval(() => {
      if (index < 5) {
        // Emit the next value in the array
        subscriber.next(index);
        index++;
      } else {
        subscriber.complete();
        // Clear the interval to prevent it from running forever
        clearInterval(intervalId);
      }
    }, 1000);
  });
}

let myObs = createObservable();

let subs = myObs.subscribe((x) => console.log("Observable data: ", x));

//Kill the process after 2 seconds now.
setTimeout(() => {
  subs.unsubscribe();
}, 3000);

/* Take Home:
    Why use Observables over Promises?
    -Observable will allow you to wait for a steam of data
    -Observables are cancelable if needed.
*/

/* What about Subject?
    Subject V Obsevable:
    A subject is much like an observable with some differences.
    -Observables - lazy & unicast
        meaning they only run on subscribe, and unicast (create a unique execution for each subscriber).

    -Subject:
    -Hot(Eager), emits values as soon as its created.
    -multicast, every subscribers gets the same execution. like a radio broadcast.
*/

/* Closure:
   A Closure gives you access to an outer functions scope from within an inner function.
   In this example, the random generator has returned the object its job is done.
   But if we call generateUniqueId we still have access to the seed in the outer functions scope.

   Why?
   -Achieve data privacy
   -private members basically.

*/

function randomGenerator() {
  //Seed stored in outer function:
  const seed = Math.random();
  console.log("seed is -", seed);

  //Factory function:
  return {
    name: "conor",
    //inner function using it:
    generateUniqueId: () => {
      return "XYZ" + seed;
    },
  };
}

const testClosure = randomGenerator();
console.log("Name - ", testClosure.name);
console.log("ID - ", testClosure.generateUniqueId());

//Event Loop?

/*What is a PURE Function?
    Very common in react, given the same input they produce the output.
    -deterministic
    -no side effects
    -reducers, centralize state managemnt
*/

//pure function
function add(a, b) {
  return a + b;
}

console.log("PURE - ", add(1, 3));
console.log("PURE - ", add(1, 3));
console.log("PURE - ", add(1, 3));

//impure function

let total = 0;
function addToTotal(num) {
  return (total += num);
}

console.log("IMPURE - ", addToTotal(4));
console.log("IMPURE - ", addToTotal(4));
console.log("IMPURE - ", addToTotal(4));

/*Function Composition:
    Function composition is way of combining 2 or more functions to produce a new function.
    -why anyone would want do this is beyond me. REACT DEVS!
    -REACT devs can compose components togther and add additional functionality.

*/

const compose = (f, g) => (x) => f(g(x));

const g = (num) => num + 1;
const f = (num) => num + 2;
const h = compose(f, g);

console.log("Composition: ", h(20));

/* Whaat is Function Programming?
    -Object oriented programming uses objects as its unit of composition.
    -procedural prorgramming uses procedures
    -functtional programming uses functions - javascript mostly is, look at react.
    
    Key Concepts:
    -immutability - return a new thing, dont change original.
    -higher order functions - functions that take & return other functions
    -avoid sharing mutable state  (react useState)
*/

/* What is a mixin again? 
   A class like construct for code reuse. Can move behaviors to a mixing, to be assigned through
   composition rather than inheritance.
*/

/*More Promises:
Rather that using the ugly promise syntax, use await & async
*/

const processData = async () => {
  try {
    const data = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    console.log("processed - ", data.json());
    return data;
  } catch (error) {
    console.log("error - ", error);
  }
};

let d = processData();
console.log("MA DATA - ", d);

//What is a Prototype etc
//Inheritance through that etc etc

/* Event Loops:
  Mechanism for handling asychonous operations.
  3 Components:
  -call stack - keeps track of functions being executed
  -Message quque - Queue of pending tasks
  -The heap - where these objects are stored in memory.
  
  Non-blocking event loop.

  Lets code an example.
  Think of it as simple data strcutre, 2 Queues 1 for immediate callstack, then when empty call from the Queue.
*/

let Queue = [];
let callStack = [];

function executeFunction(func) {
  Queue.push(func);

  //If there are items in the callstack process.
  if (callStack.length > 0) callStack.forEach(async (f) => await f());
  //Otherwise process whats in the queue;
  else {
    console.log("popping off Queue: ");

    callStack.push(Queue.pop());
  }
}

let testFunc = () => {
  setTimeout(() => {
    console.log("task 1");
  }, 2000);
};

executeFunction(testFunc);
executeFunction(testFunc);
executeFunction(testFunc);

/*Event Bubbling:
  Event bubbling is where the container DIV is also triggered onClick/
  
  Example:
  By clicking child, you trigger the child first, then parent, then grandparent
  <div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div>

Solution:
To stop this, you call stopPropagation() inside the event handler of click me.


Event Capturing is the Reverse:
Where child elements get triggered from the Parent.
Eg a table function, triggers down in the table rows etc.

Additional Note:
addEventListener method: addEventListener('click', handler, true) for capturing and 
addEventListener('click', handler, false) for bubbling.

Take Home:
Event Bubbling is where the parent is triggered by an event in the child. Clicking a button inside a div.
Event Capture is where an event in the parent, triggers the child (the reverse.)
-use stopPropagation() in the event handler to stop this.

*/

/*What is Prototype?
  A prototype is a blueprint object from which other objects inherit properties & methods.
  Its a mechanism to enable inheritance in JavaScript.

  -prototype chain - the objects the JavaScript engine walks up until it finds its method.

*/

const shape = {
  draw() {
    console.log("Drawing Circle");
  },
  render() {
    console.log("rendering");
  },
};

const circle = Object.create(shape);
circle.radius = 2;

console.log("Circle - ", circle);
circle.draw();
circle.render();

// A simple prototype object
const animal = {
  eats: true,
  walks() {
    console.log("Animal is walking");
  },
};

// A new object that inherits from 'animal'
const dog = Object.create(animal);
dog.barks = true;

console.log(dog.eats); // true (inherited from animal)
dog.walks();

/*What is a Module?
  A module is a self-contained, reuseable block of code that encapsulates related functionality.
  Key Features
  -encapsulation
  -reuseability
  -dependencies

  they work with the import & export keywords.
*/

/*
export function addidition(a, b) {
  return a + b;
}

export const pi = 3.14;

Common Module systems:
-ES6 Modules (ESM) - import & export keywords
-CommonJS - require() & module.exports

Take Home:
Use Import & export keywords to take in reuseable, self contained blocks of code as modules.
-ES6(ESM) - import & export keywords
-CommonJS - require * module.exports sytax.

*/

/*
import { addidition, pi } from "./math.js";

console.log(addidition(pi + pi));
*/

/*Exampe of Shadow DOM? */

/* Reference Types V Primitives?
  Main difference between primtives & reference types is how they're stored & assined to a new variables.
  Primitive types:
  -store value directly.
  -passed by value
  -immutable

  Reference types 
  -store a reference to its location in memory.
  -passed by reference


  primitive types:
  -string
  -number
  -boolean
  -undefined
  -symbol
  -null

  Reference Types:
  -obect
  -array
  -function
*/

//Example Reference types:

let array1 = [1, 2, 3];
let array2 = array1;

console.log("Before - ", array2);
array1[0] = 100;

console.log("After - ", array2);

/* What is a web component?
A web component is a set of APIs that allow you to create reuseable HTML tags with with own functionality & style.
Just like native HTML elements like <VIDEO> or <BUTTON>.

-Custom elements <my-greeting>
-shadow DOM - provides a way to encapsulate style into a component
-HTML - <template> tag to contain all our markup


Tasks:
-Create a template
-Attach Shadow DOM to component
-define custom element
-use it in HTML.



 */

/* What is a react hook? */
