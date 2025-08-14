let bank = [1, 2, 3];
let even = [];
let odd = [];

function Bankform() {
  const form = document.createElement("form");
  form.innerHTML = `
        <label>
        Add a number to the bank
        <input name="newstore" type="number" />
        </label>
    `;
  const addButton = document.createElement("button");
  addButton.innerText = "Add number";
  addButton.addEventListener("click", (event) => {
    event.preventDefault();
    let holder = new FormData(form);
    let data = holder.get("newstore");
    addToBank(Number(data));
  });
  const sortButton = document.createElement("button");
  sortButton.innerText = "Sort 1";
  sortButton.addEventListener("click", (event) => {
    event.preventDefault();
    sort1();
  });
  const sortestbutton = document.createElement("button");
  sortestbutton.innerText = "Sort All";
  sortestbutton.addEventListener("click", (event) => {
    event.preventDefault();
    sortAll();
  });
  const randombutton = document.createElement("button");
  randombutton.innerText = "Random Number";
  randombutton.addEventListener("click", (event) => {
    event.preventDefault();
    randomNum();
  });
  form.append(addButton, sortButton, sortestbutton, randombutton);
  return form;
}
function FirstBank() {
  const firstBank = document.createElement("article");
  let name = document.createElement("h2");
  name.innerText = "Bank";
  let display = document.createElement("h3");
  display.innerText = bank.join(" ");
  firstBank.append(name, display);
  return firstBank;
}
function OddBank() {
  const oddBank = document.createElement("article");
  let name = document.createElement("h2");
  name.innerText = "Odds";
  let display = document.createElement("h3");
  display.innerText = odd.join(" ");
  oddBank.append(name, display);
  return oddBank;
}
function EvenBank() {
  const evenBank = document.createElement("article");
  let name = document.createElement("h2");
  name.innerText = "Evens";
  let display = document.createElement("h3");
  display.innerText = even.join(" ");
  evenBank.append(name, display);
  return evenBank;
}
function addToBank(newStore) {
  if (!(newStore === NaN)) {
    bank.unshift(newStore);
    render();
  }
}
function sort1() {
  let sorting = bank.shift();
  if (sorting % 2 === 0) {
    even.unshift(sorting);
  } else {
    odd.unshift(sorting);
  }
  render();
}
function sortAll() {
  bank.forEach((currnum) => {
    if (currnum % 2 === 0) {
      even.unshift(currnum);
    } else {
      odd.unshift(currnum);
    }
  });
  let n = bank.length;
  for (let i = 0; i < n; i++) {
    bank.shift();
  }
  render();
}
function randomNum() {
  let newNum = Math.floor(Math.random() * 100);
  addToBank(newNum);
}
function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
        <h1>Odds and Events</h1>
        <Bankform></Bankform>
        <FirstBank></FirstBank>
        <OddBank></OddBank>
        <EvenBank></EvenBank>
    
    `;
  app.querySelector("Bankform").replaceWith(Bankform());
  app.querySelector("FirstBank").replaceWith(FirstBank());
  app.querySelector("OddBank").replaceWith(OddBank());
  app.querySelector("EvenBank").replaceWith(EvenBank());
}
render();
