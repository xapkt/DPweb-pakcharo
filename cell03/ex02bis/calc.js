$(function () {
    const isNonNegativeInt = (v) => /^\d+$/.test(v.trim());

    $("#calc-form").on("submit", function (e) {
        e.preventDefault();
        const leftRaw = $("#left").val();
        const rightRaw = $("#right").val();
        const op = $("#operator").val();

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

        const ops = {
            "+": (a, b) => a + b,
            "-": (a, b) => a - b,
            "*": (a, b) => a * b,
            "/": (a, b) => a / b,
            "%": (a, b) => a % b
        };

        const result = ops[op](left, right);
        alert(result);
        console.log(result);
    });

    setInterval(function () {
        alert("Please, use me...");
    }, 30000);
});