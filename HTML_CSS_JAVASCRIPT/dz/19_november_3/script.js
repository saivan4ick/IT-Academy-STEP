//   1. Числа от 1 до 10
{
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

//   2. Обратный отсчёт
{
  for (let i = 10; i >= 1; i--) {
    console.log(i);
  }
}

//   3. Чётные числа от 2 до 20
{
  for (let i = 2; i <= 20; i += 2) {
    console.log(i);
  }
}

//   4. Нечётные числа от 1 до 45
{
  for (let i = 1; i <= 45; i += 2) {
    console.log(i);
  }
}

//   5. Таблица умножения на 5
{
  for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
  }
}

//   6. Сумма чисел от 1 до 100
{
  let sum = 0;
  for (let i = 1; i <= 100; i++) {
    sum += i;
  }
  console.log("Сумма 1..100 =", sum); // 5050
}

//   7. Сумма чётных чисел от 1 до 50
{
  let sum = 0;
  for (let i = 2; i <= 50; i += 2) {
    sum += i;
  }
  console.log("Сумма чётных 1..50 =", sum); // 650
}

//   8. Квадраты чисел от 1 до 10
{
  for (let i = 1; i <= 10; i++) {
    console.log(`${i} - ${i * i}`);
  }
}

//   9. Таблица умножения для любого числа
{
  let num = +prompt("Введите число:");
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}

//   11. Подсчёт букв "a" в слове "banana"
{
  let word = "banana";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] == "a") count++;
  }
  console.log("Букв 'a' в banana:", count); // 3
}

//   12. Длина строки через for...of
{
  let str = prompt("Введите строку:");
  let len = 0;
  for (let ch of str) {
    len++;
  }
  console.log("Длина строки:", len);
}

//   13. Перебор массива через for...of
{
  let fruits = ["яблоко", "банан", "вишня"];
  for (let fruit of fruits) {
    console.log(fruit);
  }
}

//   14. Сумма чисел в массиве
{
  let numbers = [2, 5, 8, 3, 9];
  let sum = 0;
  for (let n of numbers) {
    sum += n;
  }
  console.log("Сумма массива:", sum); // 27
}

//   15. Максимальное число в массиве
{
  let arr = [4, 12, 7, 19, 3];
  let max = arr[0];
  for (let n of arr) {
    if (n > max) max = n;
  }
  console.log("Максимум:", max); // 19
}

//   16. Пропустить число 5 (continue)
{
  for (let i = 1; i <= 10; i++) {
    if (i == 5) continue;
    console.log(i);
  }
}

//   17. Остановиться на 25 (break)
{
  for (let i = 1; i <= 100; i++) {
    if (i == 25) break;
  }
}
