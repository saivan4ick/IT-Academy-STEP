console.log(document);
console.log(document.title);
console.log(document.body);

document.querySelector("селектор");
querySelector(selectors);
const title = document.querySelector("h1");
const buttons = document.querySelectorAll(".btn");

Element.innerHTML = "<b>Привет!</b>";

img.src = "example.png";

Element.classlist.add("active");
Element.classlist.remove("error");

const toy = document.querySelector(".toy");
console.log(toy.dataset.type);
console.log(toy.dataset.size);

const elem = document.querySelector("селектор");
const firstRedBook = document.querySelector(".book.red");
const redBooks = document.querySelectorAll(".book.red");
redBooks.forEach((book) => {
  console.log("Нашли красную книгу");
});

const div = document.createElement("div");

div.textContent = "Я новый блок";

document.body.appendChild(div);

Element.remove();

Element.style.color = "red";

const toysGrid = document.querySelector(".toys-grid");

const toyBox = document.createElement("div");

const img = document.createElement("img");
img.src = toy.image;
img.classList.add("toy");
img.draggable = true;
img.dataset.index = index;

const countbox = document.createElement("div");
countbox.textContent = toy.count;
countbox.style.color = "white";
countbox.style.textAlign = "center";
countbox.style.fontSize = "14px";

toyBox.appendChild(img);
toyBox.appendChild(countbox);

toysGrid.appendChild(toyBox);

img.addEventListener("dragstart", (e) => {
  if (toy.count === 0) {
    e.preventDefault();
    return;
  }
  e.dataTransfer.setData("toy", index);
});
