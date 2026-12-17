// ЧАСТЬ 1. Event Loop
// Задача 1
// Асинхронная: да (промис)
// Вывод: A, C, B
console.log("A");
Promise.resolve().then(() => console.log("B"));
console.log("C");

// Задача 2
// Асинхронная: да (setTimeout)
// Вывод: 1, 3, 2
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");

// Задача 3
// Асинхронная: да (промисы)
// Вывод: X, W, Y, Z
console.log("X");
Promise.resolve().then(() => console.log("Y"));
Promise.resolve().then(() => console.log("Z"));
console.log("W");

// Задача 4
// Асинхронная: да (setTimeout + промис)
// Вывод: A, D, C, B
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");

// Задача 5
// Асинхронная: да (промис)
// Вывод: B, A
Promise.resolve().then(() => console.log("A"));
console.log("B");

// Задача 6
// Асинхронная: да (промис)
// Вывод: 1, 3, 2
console.log("1");
Promise.resolve().then(() => {
  console.log("2");
});
console.log("3");

// Задача 7
// Асинхронная: да (промис)
// Вывод: C, A, B
Promise.resolve()
  .then(() => console.log("A"))
  .then(() => console.log("B"));
console.log("C");

// Задача 8
// Асинхронная: да (промис)
// Вывод: End, Error, Finally
Promise.reject()
  .catch(() => console.log("Error"))
  .finally(() => console.log("Finally"));
console.log("End");

// Задача 9
// Асинхронная: да (промис + setTimeout)
// Вывод: Start, End, Then, Timeout
console.log("Start");
Promise.resolve().then(() => {
  console.log("Then");
});
setTimeout(() => console.log("Timeout"), 0);
console.log("End");

// Задача 10
// Асинхронная: да (промис)
// Вывод: C, A, B
Promise.resolve().then(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
});
console.log("C");

// Задача 11
// Асинхронная: да (промис)
// Вывод: 1, 4, 2, 3
console.log("1");
Promise.resolve()
  .then(() => {
    console.log("2");
    throw new Error();
  })
  .catch(() => {
    console.log("3");
  });
console.log("4");

// Задача 12
// Асинхронная: да (промис)
// Вывод: C, A, B
Promise.resolve()
  .then(() => console.log("A"))
  .finally(() => console.log("B"));
console.log("C");

// Задача 13
// Асинхронная: да (промис)
// Вывод: X, Z, Y
console.log("X");
Promise.reject().catch(() => console.log("Y"));
console.log("Z");

// Задача 14
// Асинхронная: да (промисы)
// Вывод: 3, 1, 2
Promise.resolve().then(() => console.log("1"));
Promise.resolve().then(() => console.log("2"));
console.log("3");

// Задача 15
// Асинхронная: да (промисы)
// Вывод: D, A, B, C
Promise.resolve().then(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
  Promise.resolve().then(() => console.log("C"));
});
console.log("D");

// ЧАСТЬ 2. Таймеры
// Задача 1
// Асинхронная: да (setTimeout)
// Вывод: A, C, потом через ~1 сек B
console.log("A");
setTimeout(() => console.log("B"), 1000);
console.log("C");

// Задача 2
// Асинхронная: да (setTimeout + промис)
// Вывод: 2, 1 (микрозадача раньше макрозадачи)
setTimeout(() => console.log("1"), 0);
Promise.resolve().then(() => console.log("2"));

// Задача 3
// Асинхронная: да (setInterval)
// Вывод: 1, 2, 3 (каждую секунду)
let count = 1;
const timer3 = setInterval(() => {
  console.log(count);
  if (count === 3) clearInterval(timer3);
  count++;
}, 1000);

// Задача 4
// Асинхронная: да (setTimeout)
// Вывод: Таймер отменён (через 1 сек)
const timer4 = setTimeout(() => {
  console.log("Прошло 3 секунды");
}, 3000);

setTimeout(() => {
  clearTimeout(timer4);
  console.log("Таймер отменён");
}, 1000);

// Задача 5
// Асинхронная: да (setInterval)
// Вывод: 3, 2, 1, Go! (каждую секунду)
let countDown = 3;
const timer5 = setInterval(() => {
  console.log(countDown);
  countDown--;
  if (countDown === 0) {
    clearInterval(timer5);
    console.log("Go!");
  }
}, 1000);
