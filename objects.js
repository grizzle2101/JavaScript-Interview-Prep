//Object Literal Syntax:
const circle = {
  raduis: 1,
  location: {
    x: 1,
    y: 2,
  },
  isVisible: true,
  draw: function () {
    console.log("drawww");
  },
};

//use DOT notation to access stuff.
circle.draw();

/*
const circleTwo = {
  raduis: 1,
  location: {
    x: 1,
    y: 2,
  },
  isVisible: true,
  draw: function () {
    console.log("drawww");
  },
};
*/

//How can we avoid this duplication?
//Factory or constructor functions:

function createCircle(radius) {
  return {
    //raduis: radius, OR MATCH the same, will auto map. IF key & value are the same.
    radius,
    isVisible: true,
    draw() {
      console.log("drawww");
    },
  };
}

let circleTwo = createCircle(2);
circleTwo.draw();
console.log(circleTwo);

//Constructor Functions:

//Consructor functions use Pascal Notation, always uppercase.

function Circle(radius) {
  //this refers to the piece of code executing this.
  this.radius = radius; //adding new property to empty object.
  this.draw = function () {
    console.log("drawwwww");
  };
  //return this; happens automatically.
}

const circ = new Circle(19);
console.log(circ);

/*Take Home:*/
