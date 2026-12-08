const toys = [
  {
    id: 1,
    name: "Красный шар",
    type: "ball_red",
    color: "red",
    size: "m",
  },
  {
    id: 2,
    name: "Золотой колокольчик",
    type: "bell_gold",
    color: "gold",
    size: "s",
  },
  {
    id: 3,
    name: "Синяя звезда",
    type: "star_blue",
    color: "blue",
    size: "l",
  },
  {
    id: 4,
    name: "Красная шишка",
    type: "cone_red",
    color: "red",
    size: "s",
  },
  {
    id: 5,
    name: "",
    type: "ball_silver",
    color: "silver",
    size: "m",
  },
  {
    id: 6,
    name: "Зелёный бант",
    type: "bow_green",
    color: "green",
    size: "s",
  },
];

const trees = [
  {
    id: 1,
    type: "green",
    size: "big",
    description: "Классическая зелёная ёлка",
  },
  {
    id: 2,
    type: "snowy",
    size: "medium",
    description: "Ёлка в снегу",
  },
  {
    id: 3,
    type: "gold",
    size: "small",
    description: "Золотая ёлка",
  },
];

const garlands = [
  {
    id: 1,
    type: "white",
    length: "long",
    mode: "blink",
  },
  {
    id: 2,
    type: "multi",
    length: "short",
    mode: "static",
  },
  {
    id: 3,
    type: "blue",
    length: "long",
    mode: "blink",
  },
];

const garlandsGrid = document.querySelector(".garlands-grid");
const treesGrid = document.querySelector(".trees-grid");

function renderGarlands() {
  garlands.forEach((garland, index) => {
    const item = document.createElement("div");
    item.classList.add("garland-item");

    const img = document.createElement("img");
    img.src = garland.image;
    img.classList.add("garland");
    img.draggable = true;
    img.dataset.index = index;
    img.dataset.type = "garland";
    img.alt = garland.type;

    const label = document.createElement("p");
    label.textContent = garland.type;

    item.appendChild(img);
    item.appendChild(label);
    garlandsGrid.appendChild(item);
  });
}

function renderTrees() {
  trees.forEach((tree, index) => {
    const item = document.createElement("div");
    item.classList.add("tree-item");

    const img = document.createElement("img");
    img.src = tree.image;
    img.classList.add("tree");
    img.draggable = true;
    img.dataset.index = index;
    img.dataset.type = "tree";
    img.alt = tree.type;

    const label = document.createElement("p");
    label.textContent = tree.description;

    item.appendChild(img);
    item.appendChild(label);
    treesGrid.appendChild(item);
  });
}

renderGarlands();
renderTrees();

console.log("Гирлянды и ёлки загружены в меню");
