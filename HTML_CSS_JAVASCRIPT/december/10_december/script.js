setTimeout(() => {
  console.log("Привет!");
}, 2000);

// Практика 1
setTimeout(() => {
  console.log("Loading...");
}, 5000);

const name = "Vasya";
setTimeout(() => {
  console.log("привет, " + name);
}, 1000);

function sayHello() {
  console.log("Hello!");
}
setTimeout(sayHello, 1500);

/* let timerId = setTimeout(...);
clearTimeout(timerId);*/

let timerId = setTimeout(() => alert("ничего"), 1000);
alert(timerId);
clearTimeout(timerId);
alert(timerId);

setInterval(() => {
  console.log("прошла 1 секунда");
}, 1000);

// практика 2
setInterval(() => {
  console.log("Tick");
}, 3000);

const timeoutID = setTimeout(() => {
  console.log("Boom");
}, 5000);
clearTimeout(timeoutID);

// Практика 3
let count = 1;
const timerId = setInterval(() => {
  console.log(count);
  if (count === 5) {
    clearInterval(timerId);
    return;
  }
  count++;
}, 1000);

// Практика 4
const timerId = setTimeout(() => {
  console.log("Прошло 5 секунд");
}, 5000);
const cancelTimerId = setTimeout(() => {
  clearTimeout(timerId);
  console.log("Первый таймер отменён");
}, 2000);

const btn = documnet.querySelector("button");
btn.addeventlistener("click", () => {
  setTimeout(() => {
    alert("Готово!");
  }, 2000);
});

setTimeout(() => console.log("A"), 1000);
console.log("B");

// Практика 5
const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  let count = 5;
  console.log(count);
  const timerId = setInterval(() => {
    count--;
    if (count > 0) {
      console.log(count);
    } else {
      clearInterval(timerId);
      console.log("Старт!");
    }
  }, 1000);
});

console.log("A");
Promise.resolve()
  .then(() => {
    console.log("B");
    throw new Error("Ошибка");
  })
  .catch(() => {
    console.log("C");
  });
console.log("D");
