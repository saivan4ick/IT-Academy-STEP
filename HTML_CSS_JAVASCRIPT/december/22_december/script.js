const car = {
  color: "red",
  speed: 0,
  drive() {
    this.speed += 10;
  },
};

const user = {
  name: "Alex",
  getName() {
    return this.name;
  },
};

class Animal {
  move() {
    console.log("I am moving");
  }
  speak() {
    console.log("Animal sound");
  }
}
class Cat extends Animal {
  speak() {
    console.log("Meow");
  }
}

function Human(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}
const chris = new Human("Chris", "Coyier");
console.log(chris.firstName);
console.log(chris.lastName);
const zell = new Human("Zell", "Liew");
console.log(zell.firstName);
console.log(zell.lastName);

class Human {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

const Human = {
  init(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  },
};

const chris = Object.create(Human);
chris.init("Chris", "Coyier");
console.log(chris.firstName);
console.log(chris.lastName);

function Human(firstName, lastName) {
  return {
    firstName,
    lastName,
  };
}
function Human(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.sayHello = function () {
    console.log(`Hello, I'm ${firstName}`);
  };
}
function Human(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}
// Определяют метод в прототипе
Human.prototype.sayHello = function () {
  console.log(`Hello, i'm ${this.firstName}`);
};
сlass Humann(firstName,lastName) {
    constructor(firstName,lastName){}
    sayHello(){
        console.log(`Hello, i'm ${this.firstName}`)
    }
}

class Box {
    open() {
        console.log("Box opened");
    }
}