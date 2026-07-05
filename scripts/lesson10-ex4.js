// State tracking variable initialized with an empty string or saved value
let calculation = localStorage.getItem("calculation") || "";

// Call display update instantly on reload to show saved data or default zero state
displayCalculation();

function updateCalculation(value) {
  calculation += value;
  displayCalculation();
  localStorage.setItem("calculation", calculation);
}

function performEvaluation() {
  if (!calculation) return;

  // Using eval() to solve equations mapped across standard strings
  calculation = eval(calculation).toString();
  displayCalculation();
  localStorage.setItem("calculation", calculation);
}

function clearCalculation() {
  calculation = "";
  displayCalculation();
  localStorage.setItem("calculation", calculation);
}

// Interacts with DOM to sync internal application states cleanly to display element
function displayCalculation() {
  const displayElement = document.querySelector(".js-display");

  // Show standard '0' value if calculations have been cleared entirely
  if (calculation === "") {
    displayElement.innerText = "0";
  } else {
    displayElement.innerText = calculation;
  }
}
