let fruits = ["яблоко", "банан"];
let last = fruits.pop();
console.log(fruits);
console.log(last);

let numbers = [2, 3];
numbers.unshift(1);
console.log(numbers);

// 1 практическое
let letters = ["a", "b", "c"];
letters.shift();
console.log(letters);

let items = ["a", "b", "c"];
console.log(items.length);

let colors = ["red", "green", "blue"];
console.log(colors.indexOf("green"));
console.log(colors.indexOf("black"));

let pets = ["кот", "пес", "попугай"];
console.log(pets.includes("пес"));
console.log(pets.includes("хомяк"));

// 2 практическое
let nums = ["1", "3", "5", "7"];
console.log(pets.includes("3"));
console.log(pets.includes("4"));

let numss = [10, 20, 30, 40];
let part = numss.slice(1, 3);
console.log(part);
console.log(numss);

let numsss = [10, 20, 30, 40, 50];
let removed = nums.splice(1, 2);
console.log(nums);
console.log(removed);

let arr = [1, 4, 5];
arr.splice(1, 0, 2, 3);
console.log(arr);

let words = ["Привет", "мир"];
let message = words.join(" ");
console.log(message);

let numssss = [1, 2, 3];
numssss.reverse();
console.log(numssss);

let names = ["вася", "настя", "юра"];
names.sort();
console.log(names);

let numsssss = [10, 2, 30];
numsssss.sort((a, b) => a - b);
console.log(numsssss);

// 3 практическое
let numsssssss = [10, 20, 30];
let newNums = numsssssss.map((n) => n + 5);
console.log(newNums);

let numssssssss = [1, 2, 3, 4, 5, 6];
let even = numssssssss.filter((n) => n % 2 === 0);
console.log(even);

let boxes = [
  { weight: 2, label: "Легкая" },
  { weight: 5, label: "Средняя" },
  { weight: 12, label: "Тяжелая" },
  { weight: 15, label: "Очень Тяжелая" },
];
let heavyBox = boxes.find((box) => box.weight > 10);
console.log(heavyBox);

let innerPlanets = ["Меркурий", "Земля", "Луна"];
let outerPlanets = ["Юпитер", "Уран"];
let allPlanets = innerPlanets.concat(outerPlanets);
console.log(allPlanets);

let toys = ["шар", "звезда", "колокольчик"];
let list = toys.join(",");
console.log(list);

let toySpring = "шар,звезда,колокольчик";
let toyss = toySpring.split(",");
console.log(toyss);

toys.forEach((toy, i) => {
  console.log(i, toy);
});

toys.forEach((toy) => {
  console.log(
    toy.name +
      " - " +
      toy.color +
      ", форма: " +
      toy.shape +
      ", кол-во: " +
      toy.count,
  );
});
