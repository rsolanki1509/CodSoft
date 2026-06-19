// keep track of what's currently shown on the display
let display = document.getElementById("display");

function appendNumber(num) {
  display.value += num;
}

function appendOperator(op) {
  // avoid putting two operators next to each other
  let lastChar = display.value[display.value.length - 1];
  if (lastChar === "+" || lastChar === "-" || lastChar === "*" || lastChar === "/") {
    return;
  }
  display.value += op;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  let expression = display.value;

  // very basic check so it doesn't crash on empty input
  if (expression === "") {
    return;
  }

  // find which operator was used and split the numbers around it
  let result;
  let firstNum, secondNum, operator;

  if (expression.includes("+")) {
    operator = "+";
  } else if (expression.includes("-")) {
    operator = "-";
  } else if (expression.includes("*")) {
    operator = "*";
  } else if (expression.includes("/")) {
    operator = "/";
  }

  let parts = expression.split(operator);
  firstNum = parseFloat(parts[0]);
  secondNum = parseFloat(parts[1]);

  if (operator === "+") {
    result = firstNum + secondNum;
  } else if (operator === "-") {
    result = firstNum - secondNum;
  } else if (operator === "*") {
    result = firstNum * secondNum;
  } else if (operator === "/") {
    if (secondNum === 0) {
      display.value = "Error";
      return;
    }
    result = firstNum / secondNum;
  } else {
    result = "Error";
  }

  display.value = result;
}