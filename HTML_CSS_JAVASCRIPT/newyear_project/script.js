let trees = [
  {
    id: 1,
    type: "green",
    size: "big",
    description: "зеленая елка",
    image: "./images/green_tree.png",
  },
  {
    id: 2,
    type: "snowy",
    size: "medium",
    description: "елка",
    image: "./images/snowy_tree.png",
  },
  {
    id: 3,
    type: "blue",
    size: "small",
    description: "классик елка",
    image: "./images/blue_tree.png",
  },
];

let toys = [
  {
    id: 1,
    type: "red",
    size: "small",
    year: "2000",
    description: "красная игрушка",
    shape: "ball",
    image: "./images/red_toy.png",
  },
  {
    id: 2,
    type: "green",
    size: "small",
    year: "1990",
    description: "зеленая игрушка",
    shape: "ball",
    image: "./images/green_toy.png",
  },
  {
    id: 3,
    type: "purple",
    size: "small",
    year: "2010",
    description: "фиолетовая игрушка",
    shape: "ball",
    image: "./images/purple_toy.webp",
  },
];
let garlands = [
  {
    id: 1,
    type: "white",
    length: "long",
    mode: "blink",
    image: "./images/white_garlands.png",
  },
  {
    id: 2,
    type: "blue",
    length: "long",
    mode: "blink",
    image: "./images/blue_garlands.png",
  },
  {
    id: 3,
    type: "red",
    length: "long",
    mode: "blink",
    image: "./images/red_garlands.png",
  },
  {
    id: 4,
    type: "yellow",
    length: "long",
    mode: "blink",
    image: "./images/yellow_garlands.png",
  },
];
let tree = {
  type: "",
  toys: [],
  setType(newType) {
    this.type = newType;
  },
  setGarland(newGarland) {
    this.garland = newGarland;
  },
  addToy(toyObj) {
    this.toys.push(toyObj);
  },
};
