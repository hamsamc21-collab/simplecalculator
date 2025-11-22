// Show alert on page load
window.onload = () => {
    alert("Welcome to My Calculator!");
    document.getElementById("year").textContent = new Date().getFullYear();
};

const display = document.getElementById("display");
let currentInput = "";
let lastChar = "";

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("digit") || button.classList.contains("decimal")) {
            if (value === "." && currentInput.endsWith(".")) return;
            currentInput += value;
        } else if (button.classList.contains("operator")) {
            if (["+", "-", "×", "÷"].includes(lastChar)) return;
            currentInput += convertOperator(value);
        } else if (button.classList.contains("clear")) {
            currentInput = "";
        } else if (button.classList.contains("equals")) {
            try {
                const expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
                const result = eval(expression);

                if (!isFinite(result)) {
                    alert("Error: Cannot divide by zero!");
                    currentInput = "";
                } else {
                    currentInput = result.toString();
                }
            } catch {
                alert("Invalid input!");
                currentInput = "";
            }
        }

        lastChar = value;
        display.textContent = currentInput || "0";
    });
});

function convertOperator(op) {
    return {
        "+": "+",
        "-": "-",
        "×": "*",
        "÷": "/"
    }[op];
}
