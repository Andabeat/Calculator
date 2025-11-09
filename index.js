let sumEl = document.getElementById("sum-el"); // where the result shows
let currentValue = ""; // stores what's typed as a string
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function inputNumber(num) {
    currentValue += num; // Add number pressed to current value
    sumEl.textContent = currentValue;
}

function setOperator(op) {
    if (currentValue !== "") {
        firstNumber = Number(currentValue); // save first number
        operator = op; // store the operator
        currentValue = ""; // start fresh for 2nd number
        waitingForSecondNumber = true;
    }
}

function equals() {
    if (waitingForSecondNumber && currentValue !== "") {
        let secondNumber = Number(currentValue);
        let result;
        // Figure out which operator to use
        if (operator === "+") {
            result = firstNumber + secondNumber;
        } else if (operator === "-") {
            result = firstNumber - secondNumber;
        } else if (operator === "*") {
            result = firstNumber * secondNumber;
        } else if (operator === "/") {
            result = firstNumber / secondNumber;
        } else {
            result = "Error";
        }
        sumEl.textContent = "Sum: " + result;
        // Reset state so calculator can start over
        currentValue = "";
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = false;
    }
}
