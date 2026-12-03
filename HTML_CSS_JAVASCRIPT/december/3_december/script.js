let tree = {
  type: "green",
  background: "living_room",
  garland: "blue",
  toys: [],
};

let car = { brand: "bmw", year: 2000 };
let car = new Object();
car.brand = "BMW";

function User(name, age) {
  this.name = name;
  this.age = age;
}

let person = {
  name: "Вася",
  age: 16,
  isAdmin: true,
  hobbies: ["техника", "информатика"],
  great() {
    console.log("Привет!");
  },
};
delete user.age;

let key = "name";
console.log(user[key]);
console.log(user.key);

for (let key in user) {
  console.log(key, user[key]);
}

let toyStore = {
  list: ["redball", "blueBall", "star"],
  getToy(index) {
    return this.list[index];
  },
};

let tree = {
  type: "green",
  toys: [],
  changeType(newType) {
    this.type = newType;
  },
  addToy(toy) {
    this.toys.push(toy);
  },
  clearToys() {
    this.toys = [];
  },
};

let snowTree = {
  type: "snow",
  toys: [],
  addToy(toy) {
    this.toys.push(toy);
  },
};
let goldTree = {
  type: "gold",
  toys: [],
  addToy(toy) {
    this.toys.push(toy);
  },
};
let tree = {
  type: "snow",
  height: "big",
  toysCount: 12,
};
Object.keys(tree);
Object.values(tree);
Object.entries(tree);
