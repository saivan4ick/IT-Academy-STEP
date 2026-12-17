button.addEventListener("click", () => {
  console.log("кнопку нажали!");
});

box.addEventListener("mousemove", () => {
  box.textContent = "Двигаешь мышью!";
});

input.addEventListener("keydown", (e) => {
  console.log("нажата клавиша:", e.key);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Форма отправлена!");
});

window.addEventListener("scroll", () => {
  console.log("Прокручиваем!");
});

button.addEventListener("click", (event) => {
  console.log(event);
});

event.preventDefault();

document.querySelector(".big").addEventListener("click", () => {
  console.log("большой див");
});
document.querySelector(".small").addEventListener("click", (event) => {
  event.stopPropagation(); // Остановка
  console.log("Маленький див");
});

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("done");
  }
});

Element.removeEventListener("click", handler);
function hello() {
  console.log("HI");
}
btn.addEventListener("click", hello);
btn.removeEventListener("click", hello);
