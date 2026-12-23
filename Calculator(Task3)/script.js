
const result = document.getElementById("result");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll(".btn");

let current = "0";
let previous = "";
let operator = "";
let shouldReset = false;

function updateDisplay() {
    result.textContent = current;
}

function inputNumber(value) {
    if (current === "Error") current = "0";

    if (shouldReset) {
        current = value === "." ? "0." : value;
        shouldReset = false;
    } else if (value === ".") {
        if (!current.includes(".")) current += ".";
    } else {
        current = current === "0" ? value : current + value;
    }

    updateDisplay();
}

function chooseOperator(op) {
    if (current === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previous = current;
    operator = op;
    shouldReset = true;

    expression.textContent = `${previous} ${op}`;
}

function calculate() {
    if (!operator || previous === "") return;

    const a = Number(previous);
    const b = Number(current);
    let answer;

    switch (operator) {
        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":
            answer = b === 0 ? "Error" : a / b;
            break;

        case "%":
            answer = a % b;
            break;
    }

    if (typeof answer === "number") {
        answer = Number(answer.toPrecision(12));
    }

    expression.textContent = `${previous} ${operator} ${current} =`;

    current = String(answer);
    previous = "";
    operator = "";
    shouldReset = true;

    updateDisplay();
}

function clearAll() {
    current = "0";
    previous = "";
    operator = "";
    shouldReset = false;

    expression.textContent = "Ready to calculate";
    updateDisplay();
}

function deleteLast() {
    if (shouldReset || current === "Error") {
        current = "0";
        shouldReset = false;
    } else {
        current = current.length > 1
            ? current.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

function toggleSign() {
    if (current === "0" || current === "Error") return;

    current = String(-Number(current));
    updateDisplay();
}

// Button click events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            if ("0123456789.".includes(value)) {
                inputNumber(value);
            } else {
                chooseOperator(value);
            }
        }

        if (action === "clear") clearAll();
        if (action === "delete") deleteLast();
        if (action === "calculate") calculate();
        if (action === "sign") toggleSign();
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        inputNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearAll();
    }
});

updateDisplay();
