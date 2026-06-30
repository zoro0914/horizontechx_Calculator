const input = document.getElementById("result");
const preview = document.getElementById("preview");
const buttons = document.querySelectorAll("button");
let expression = "";

const calculate = (expr) => {
  if (!expr) return "";
  try {
    return eval(
      expr
        .replace(/X/g, "*")
        .replace(/%/g, "/100")
    );
  } catch {
    return "";
  }
};

const refresh = () => {
  input.value = expression;
  preview.textContent = calculate(expression) || "0";
};

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const value = e.target.innerText;

    if (value === "=") {
      expression = calculate(expression) || expression;
    } else if (value === "AC") {
      expression = "";
    } else if (value === "DEL") {
      expression = expression.slice(0, -1);
    } else {
      expression += value;
    }

    refresh();
  });
});

input.addEventListener("input", (e) => {
  expression = e.target.value;
  refresh();
});
