const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right");

function isNonNegativeInt(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = leftInput.value;
    const rightRaw = rightInput.value;
    const op = operatorSelect.value;

    if (!isNonNegativeInt(leftRaw) || !isNonNegativeInt(rightRaw)) {
        alert("Error : (");
        return;
    }

    const left = Number(leftRaw.trim());
    const right = Number(rightRaw.trim());

    if ((op === "/" || op === "%") && right === 0) {
        const msg = "It's over 9000!";
        alert(msg);
        console.log(msg);
        return;
    }

    let result;
    switch (op) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
        default:
            alert("Error : (");
            return;
    }

    alert(result);
    console.log(result);
});

setInterval(() => {
    alert("Please, use me...");
}, 30000);