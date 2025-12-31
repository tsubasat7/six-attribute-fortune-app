let NUMBERS = {};
let ATTRIBUTES = {};
let ACTIONS = {};

async function loadBaseData() {
  NUMBERS = await fetch("assets/data/numbers.json").then(r => r.json());
  ATTRIBUTES = await fetch("assets/data/attributes.json").then(r => r.json());
  ACTIONS = await fetch("assets/data/actions.json").then(r => r.json());
}

function calcNumber(birthdate) {
  const sum = birthdate
    .replace(/-/g, "")
    .split("")
    .reduce((a, b) => a + Number(b), 0);

  let num = sum;
  while (num > 60) {
    num = num.toString().split("").reduce((a, b) => a + Number(b), 0);
  }
  return num;
}

function getAttribute(number) {
  return ATTRIBUTES[number % 6 || 6];
}

function getActionType(number) {
  return ACTIONS[number % Object.keys(ACTIONS).length + 1];
}
