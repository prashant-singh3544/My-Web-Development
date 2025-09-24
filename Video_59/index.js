  function calculate() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let operator = document.getElementById("operator").value;

  let result;
  let isFaulty = Math.random() < 0.1; // 10% chance for faulty calculation

  if (isFaulty) {
    // Perform the faulty (wrong) operation
    switch (operator) {
      case '+':
        result = num1 - num2;
        break;
      case '*':
        result = num1 + num2;
        break;
      case '-':
        result = num1 / num2;
        break;
      case '/':
        result = num1 ** num2;
        break;
      default:
        result = "Invalid Operator";
    }
    document.getElementById("result").innerText =
      `Faulty Result: ${result}`;
  } else {
    // Perform the correct operation
    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '/':
        result = num1 / num2;
        break;
      default:
        result = "Invalid Operator";
    }
    document.getElementById("result").innerText =
      `Correct Result: ${result}`;
  }
}
