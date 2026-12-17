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
    count: 3,
    image: "./images/red_toy.png",
  },
  {
    id: 2,
    type: "green",
    size: "small",
    year: "1990",
    description: "зеленая игрушка",
    shape: "ball",
    count: 3,
    image: "./images/green_toy.png",
  },
  {
    id: 3,
    type: "purple",
    size: "small",
    year: "2010",
    description: "фиолетовая игрушка",
    shape: "ball",
    count: 3,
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

let placedCounter = 0;

let currentTree = {
  type: "",
  garland: "",
  toys: [],
  setTree(newType) {
    this.type = newType;
  },
  setGarland(newGarland) {
    this.garland = newGarland;
  },
  addToy(toyObj) {
    this.toys.push(toyObj);
  },
  showInfo() {
    console.log("Ёлка:", this.type);
    console.log("Гирлянда:", this.garland);
    console.log("Игрушки:", this.toys);
  },
};

toys.forEach((toy, index) => {
  const toysGrid = document.querySelector(".toys-grid");
  if (!toysGrid) return;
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
});

const snowflakeBtn = document.getElementById("snowflake-btn");
let snowing = false;
let snowinterval = null;
const treeArea = document.querySelector(".tree-area");
function createSnowflakes() {
  const snowflake = document.createElement("div");
  snowflake.classList.add("snowflake");
  snowflake.textContent = "❄️";
  snowflake.style.left = Math.random() * 100 + "%";
  snowflake.style.fontSize = 16 + Math.random() * 20 + "px";
  snowflake.style.animationDelay = Math.random() * 3 + "s";
  treeArea.appendChild(snowflake);
  setTimeout(() => {
    snowflake.remove();
  }, 11000);
}

snowflakeBtn?.addEventListener("click", () => {
  if (!snowing) {
    snowing = true;
    snowflakeBtn.classList.add("snow-on");
    snowinterval = setInterval(() => {
      for (let i = 0; i < 6; i++) createSnowflakes();
    }, 700);
  } else {
    snowing = false;
    snowflakeBtn.classList.remove("snow-on");
    if (snowinterval) {
      clearInterval(snowinterval);
      snowinterval = null;
    }
    const flakes = treeArea.querySelectorAll(".snowflake");
    flakes.forEach((f) => f.remove());
  }
});

const speakerBtn = document.getElementById("speaker-btn");
const audio = document.getElementById("xmas-audio");
let musicOn = false;
speakerBtn?.addEventListener("click", () => {
    if (!musicOn) {
      audio?.play();
      musicOn = true;
      speakerBtn.classList.add("sound-on");
    } else {
      audio?.pause();
      musicOn = false;
      speakerBtn.classList.remove("sound-on");
    }
  });

treeArea?.addEventListener("dragover", (e) => e.preventDefault());
treeArea?.addEventListener("drop", (e) => {
  e.preventDefault();
  const rect = treeArea.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const toyIndex = e.dataTransfer.getData("toy");
  if (toyIndex !== "") {
    const toyindex = Number(toyIndex);
    const toy = toys[toyindex];
    if (toy.count > 0) {
      toy.count--;
      const xPos = x - 24;
      const yPos = y - 24;
      placedCounter++;
      const placeID = placedCounter;
      const img = document.createElement("img");
      img.src = toy.image;
      img.classList.add("toy-on-tree");
      img.style.left = xPos + "px";
      img.style.top = yPos + "px";
      img.dataset.placeID = placeID;
      treeArea.appendChild(img);
      currentTree.addToy({
        id: toy.id,
        placeID: placeID,
        x: xPos,
        y: yPos,
        image: toy.image,
      });

      console.log("currentTree.toys:", currentTree.toys);

      const toysGrid = document.querySelector(".toys-grid");
      toysGrid.children[toyindex].children[1].textContent = toy.count;

      img.addEventListener("click", () => {
        console.log("Клик по игрушке", img.dataset.placeID);

        img.remove();

        toy.count++;
        toysGrid.children[toyindex].children[1].textContent = toy.count;

        currentTree.toys = currentTree.toys.filter(
          (t) => t.placeID != img.dataset.placeID, // удалить игрушку
        );
      });
    }
  }
});
