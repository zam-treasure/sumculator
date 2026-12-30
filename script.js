const firstInput = document.getElementById("first");
const secondInput = document.getElementById("second");
const calculateButton = document.getElementById("calculate");
const result = document.getElementById("result");

function calculate() {
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);
  result.textContent = first + second;
}

calculateButton.addEventListener("click", calculate);
