const toys = [
  { name: "Мяч", color: "красный", year: 2020, count: 3, shape: "шар" },
  { name: "Кукла", color: "розовый", year: 2018, count: 2, shape: "человек" },
  {
    name: "Машинка",
    color: "синий",
    year: 2019,
    count: 5,
    shape: "прямоугольник",
  },
  { name: "Мишка", color: "коричневый", year: 1995, count: 1, shape: "овал" },
  {
    name: "Робот",
    color: "серебряный",
    year: 2021,
    count: 2,
    shape: "прямоугольник",
  },
  {
    name: "Пазл",
    color: "разноцветный",
    year: 2017,
    count: 4,
    shape: "квадрат",
  },
  { name: "Конструктор", color: "зелёный", year: 2015, count: 1, shape: "куб" },
  { name: "Шар", color: "зелёный", year: 2022, count: 6, shape: "шар" },
  { name: "Пирамидка", color: "жёлтый", year: 1998, count: 2, shape: "конус" },
  { name: "Кубик", color: "красный", year: 2016, count: 8, shape: "куб" },
  { name: "Юла", color: "синий", year: 2020, count: 3, shape: "конус" },
  {
    name: "Солдатик",
    color: "зелёный",
    year: 2014,
    count: 10,
    shape: "человек",
  },
  {
    name: "Кораблик",
    color: "белый",
    year: 2019,
    count: 2,
    shape: "прямоугольник",
  },
  {
    name: "Самолёт",
    color: "серый",
    year: 2021,
    count: 1,
    shape: "прямоугольник",
  },
  { name: "Зайка", color: "белый", year: 1999, count: 3, shape: "овал" },
];

console.log(" 2. Сортировка по названию ");
toys.sort((a, b) => a.name.localeCompare(b.name));
console.log(toys);

console.log("\n 3. Сортировка по цвету ");
toys.sort((a, b) => a.color.localeCompare(b.color));
console.log(toys);

console.log("\n 4. Проверка наличия зелёных игрушек ");
let hasGreen = toys.some((toy) => toy.color.includes("зел"));
console.log(hasGreen ? "Есть зелёные игрушки" : "Нет зелёных игрушек");

console.log("\n 5. Поиск игрушки ");
let search = "шар";
let result = toys.find((toy) => toy.name.toLowerCase().includes(search));
console.log("Найдено:", result);

console.log("\n 6. Проверка старых игрушек (some) ");
let hasOld = toys.some((toy) => toy.year < 2000);
console.log("Есть старые игрушки:", hasOld);

console.log("\n 7. Проверка всех игрушек (every) ");
let allBalls = toys.every((toy) => toy.shape == "шар");
console.log("Все игрушки - шары:", allBalls);

let allAfter1950 = toys.every((toy) => toy.year > 1950);
console.log("Все куплены после 1950:", allAfter1950);

console.log("\n 8. Фильтрация по цвету ");
function filterByColor(color) {
  return toys.filter((toy) => toy.color == color);
}
console.log("Красные:", filterByColor("красный"));
console.log("Зелёные:", filterByColor("зелёный"));

console.log("\n 9. Добавление игрушек ");
function addToy(toy) {
  toys.push(toy);
}
addToy({
  name: "Динозавр",
  color: "зелёный",
  year: 2023,
  count: 1,
  shape: "овал",
});
addToy({
  name: "Лего",
  color: "разноцветный",
  year: 2022,
  count: 5,
  shape: "куб",
});
console.log("Добавлено 2 игрушки. Всего:", toys.length);

console.log("\n 10. Увеличение количества (map) ");
function increaseCount(arr) {
  return arr.map((toy) => ({ ...toy, count: toy.count + 1 }));
}
let updatedToys = increaseCount(toys);
console.log("Первые 5 игрушек с увеличенным количеством:");
updatedToys.slice(0, 5).forEach((t) => console.log(`${t.name}: ${t.count}`));
