const buttons = document.querySelectorAll(".button-container button");
const display = document.querySelector(".display-container");

function evaluateExpression(expr) {
  expr = expr.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
  return eval(expr);
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      display.textContent = "";
    } else if (value === "=") {
      try {
        display.textContent = evaluateExpression(display.textContent);
      } catch {
        display.textContent = "Error";
      }
    } else if (value === "+/-") {
      let expr = display.textContent;
      if (!expr) return;

      const match = expr.match(/(-?\d+\.?\d*%?)$/);
      if (match) {
        let lastNum = match[0];
        if (lastNum.endsWith("%")) {
          let base = lastNum.slice(0, -1);
          let toggled = (-Number(base)) + "%";
          display.textContent = expr.slice(0, match.index) + toggled;
        } else {
          let toggled = String(-Number(lastNum));
          display.textContent = expr.slice(0, match.index) + toggled;
        }
      }
    } else {
      display.textContent += value;
    }
  });
});