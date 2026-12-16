// Shopping Cart
const cart = {};
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartMessage = document.querySelector("#cart-message");
const checkoutButton = document.querySelector("#checkout-button");
const clearButton = document.querySelector("#clear-cart");

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  for (const id in cart) {
    const item = cart[id];
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    itemCount += item.quantity;

    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "cart-remove";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name} from cart`);
    removeButton.addEventListener("click", function () {
      delete cart[id];
      updateCart();
      cartMessage.textContent = `${item.name} removed from your cart.`;
    });

    li.appendChild(removeButton);
    cartItems.appendChild(li);
  }

  if (itemCount === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Your cart is empty.";
    cartItems.appendChild(emptyItem);
  }

  cartTotal.textContent = total.toFixed(2);
  checkoutButton.disabled = itemCount === 0;
  clearButton.disabled = itemCount === 0;
}

document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const id = button.dataset.product;
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (cart[id]) {
      cart[id].quantity += 1;
    } else {
      cart[id] = { name: name, price: price, quantity: 1 };
    }

    updateCart();
    cartMessage.textContent = `${name} added to your cart.`;
  });
});

clearButton.addEventListener("click", function () {
  for (const id in cart) {
    delete cart[id];
  }
  updateCart();
  cartMessage.textContent = "Your cart has been cleared.";
});

checkoutButton.addEventListener("click", function () {
  let totalItems = 0;
  for (const id in cart) {
    totalItems += cart[id].quantity;
  }

  if (totalItems > 0) {
    cartMessage.textContent = `Practice checkout complete! Your order includes ${totalItems} item(s), totaling $${cartTotal.textContent}. No payment was processed.`;
    for (const id in cart) {
      delete cart[id];
    }
    updateCart();
  }
});

updateCart();
