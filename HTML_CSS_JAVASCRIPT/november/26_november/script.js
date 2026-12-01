let name = "Nikolay";
function sayHi() {
  alert("Hi, " + name);
}
name = "Vasil";
sayHi();

function makeCounter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
let counter = makeCounter();
counter();
counter();

function makeWorker() {
  let name2 = "Nikolay";
  return function () {
    alert(name);
  };
}
let name2 = "Vasya";
let work = makeWorker();
work();

function count2(n) {
  if (n == 0) return;
  console.log(n);
  count(n - 1);
}


function overload(a) {
  if (arguments.length === 1) {
    console.log(параметр)
  }
  if (arguments.length === 2) {
    console.log(два параметра)
  }
}
overload(1);
overload(1, 2);


// Задача 2
function sumThreeNumbers(a, b, c) {
  return a + b + c;
}

const result = sumThreeNumbers(5, 10, 15);
console.log(result);


// Задача 4
const hello = () => {
  console.log("Привет!");
}


const multiply = (a, b) => a * b;
console.log(multiply(4, 5));
