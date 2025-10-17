// --- Helper Functions (these are useful, so we'll keep them) ---

function formatPrice(n) {
  // Adds " $" to a number, e.g., 150 becomes "150 $"
  return n + " $";
}

function parsePrice(text) {
  // Extracts the number from a price string, e.g., "150 $" becomes 150
  return Number(text.replace(/[^0-9.-]+/g, "")) || 0;
}


// --- Main Function to Calculate Total ---

function updateTotal() {
  const productCards = document.querySelectorAll('.card-body');
  const totalEl = document.querySelector('.total');
  let sum = 0;

  // Loop through each product card
  productCards.forEach(function(card) {
    const unitPriceEl = card.querySelector('.unit-price');
    const quantityEl = card.querySelector('.quantity');

    // Make sure the price and quantity elements exist on this card
    if (unitPriceEl && quantityEl) {
      const unitPrice = parsePrice(unitPriceEl.textContent);
      const quantity = Number(quantityEl.textContent);
      sum += unitPrice * quantity; // Add (price * quantity) to the total sum
    }
  });

  // Display the final total on the page
  totalEl.textContent = formatPrice(sum);
}


// --- Find All Products and Make Their Buttons Work ---

// Get all the product cards from the page
const allProducts = document.querySelectorAll('.list-products > .card-body');

// Loop through each product card one by one
allProducts.forEach(function(product) {
  // Find the buttons and quantity display for THIS specific product
  const plusBtn = product.querySelector('.fa-plus-circle');
  const minusBtn = product.querySelector('.fa-minus-circle');
  const trashBtn = product.querySelector('.fa-trash-alt');
  const heartBtn = product.querySelector('.fa-heart');
  const quantityEl = product.querySelector('.quantity');

  // --- Make the Plus Button work ---
  plusBtn.onclick = function() {
    let currentQuantity = Number(quantityEl.textContent);
    quantityEl.textContent = currentQuantity + 1;
    updateTotal(); // Recalculate the total price
  };

  // --- Make the Minus Button work ---
  minusBtn.onclick = function() {
    let currentQuantity = Number(quantityEl.textContent);
    if (currentQuantity > 0) {
      quantityEl.textContent = currentQuantity - 1;
      updateTotal(); // Recalculate the total price
    }
  };

  // --- Make the Trash Button work ---
  trashBtn.onclick = function() {
    product.remove(); // Remove the entire product card from the page
    updateTotal(); // Recalculate the total price
  };

  // --- Make the Heart Button work ---
  heartBtn.onclick = function() {
    // This just adds/removes the "liked" style to change the color
    heartBtn.classList.toggle('liked');
  };
});

// Finally, calculate the total once when the page first loads
updateTotal();