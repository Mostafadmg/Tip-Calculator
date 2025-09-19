// Get all the input elements
const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTipInput = document.getElementById("custom-tip");
const tipButtons = document.querySelectorAll(".tip-option");
const errorMsg = document.querySelector(".error-msg");
const amountPersonElements = document.querySelectorAll(".amount-person");
const resetBtn = document.querySelector(".reset-btn");

// Main calculation function
function calculateTip() {
  const billAmount = parseFloat(billInput.value) || 0;
  const numberOfPeople = parseInt(peopleInput.value) || 0;

  let tipPercentage = 0;

  if (customTipInput.value) {
    tipPercentage = parseFloat(customTipInput.value) || 0;
  } else {
    const selectedTipBtn = document.querySelector(".tip-option.selected");
    if (selectedTipBtn) {
      tipPercentage = parseFloat(selectedTipBtn.dataset.tip);
    }
  }

  if (numberOfPeople === 0 && peopleInput.value !== "") {
    showError();
    return;
  } else {
    hideError();
  }

  if (billAmount > 0 && numberOfPeople > 0 && tipPercentage >= 0) {
    const tipAmount = (billAmount * (tipPercentage / 100)) / numberOfPeople;
    const totalAmount =
      (billAmount + billAmount * (tipPercentage / 100)) / numberOfPeople;
    updateDisplay(tipAmount, totalAmount);
  } else {
    updateDisplay(0, 0);
  }
}

// Error handling functions
function showError() {
  errorMsg.classList.remove("hide");
  peopleInput.classList.add("error-input");
  peopleInput.style.animation = "shake 0.5s ease-in-out";
  setTimeout(() => {
    peopleInput.style.animation = "";
  }, 500);
}

function hideError() {
  errorMsg.classList.add("hide");
  peopleInput.classList.remove("error-input");
}

// Display update function
function updateDisplay(tipAmount, totalAmount) {
  amountPersonElements.forEach((element) => {
    if (element.parentElement.parentElement.classList.contains("tip-amount-row")) {
      element.textContent = tipAmount.toFixed(2);
    } else {
      element.textContent = totalAmount.toFixed(2);
    }
  });
}

// Tip button selection
function selectTipButton(button) {
  tipButtons.forEach((btn) => btn.classList.remove("selected"));
  button.classList.add("selected");
  customTipInput.value = "";
  calculateTip();
}

// Event listeners
billInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);
customTipInput.addEventListener("input", () => {
  tipButtons.forEach((btn) => btn.classList.remove("selected"));
  calculateTip();
});

tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectTipButton(button);
  });
});

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";
  tipButtons.forEach((btn) => btn.classList.remove("selected"));
  hideError();
  updateDisplay(0, 0);
});
