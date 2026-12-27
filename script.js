// 1. Grab the HTML elements we need to read or update
const form = document.getElementById('order-form');
const drinkSelect = document.getElementById('drink');
const sizeRadios = document.querySelectorAll('input[name="size"]');
const addonCheckboxes = document.querySelectorAll('.addon');
const quantityInput = document.getElementById('quantity');
const totalDisplay = document.getElementById('total-price');
const resetBtn = document.getElementById('reset-btn');
const minusBtn = document.getElementById('qty-minus');
const plusBtn = document.getElementById('qty-plus');

// 2. Function that adds everything up
function calculateTotal() {
  // Get the base drink price (Number() converts text "95" into math number 95)
  let drinkPrice = Number(drinkSelect.value);

  // Find which cup size is currently checked
  let sizePrice = 0;
  sizeRadios.forEach((radio) => {
    if (radio.checked) {
      sizePrice = Number(radio.value);
    }
  });

  // Add up any checked add-ons
  let addonsPrice = 0;
  addonCheckboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      addonsPrice += Number(checkbox.value);
    }
  });

  // Multiply one cup's total by the quantity (default to 1 if box is empty)
  let quantity = Number(quantityInput.value) || 1;
  let grandTotal = (drinkPrice + sizePrice + addonsPrice) * quantity;

  // Update the number on screen
  totalDisplay.textContent = grandTotal;
}

// 3. Listen for any changes inside the form
form.addEventListener('change', calculateTotal);
quantityInput.addEventListener('input', calculateTotal);

// 4. Make the Reset button clear everything back to ₱95
resetBtn.addEventListener('click', () => {
  form.reset();
  calculateTotal();
});

// 5. Make the - and + buttons adjust quantity and recalculate
minusBtn.addEventListener('click', () => {
  const min = Number(quantityInput.min) || 1;
  const current = Number(quantityInput.value) || min;
  quantityInput.value = Math.max(min, current - 1);
  calculateTotal();
});

plusBtn.addEventListener('click', () => {
  const current = Number(quantityInput.value) || 0;
  quantityInput.value = current + 1;
  calculateTotal();
});



