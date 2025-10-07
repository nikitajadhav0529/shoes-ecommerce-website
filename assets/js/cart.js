let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
let total = 0;

function displayCart() {
  cartItemsContainer.innerHTML = "";
  total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-details">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>₹${item.price.toFixed(2)}</span>
        </div>
      </div>
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  document.getElementById("total").innerText = total.toFixed(2);
  cartCount.innerText = cart.length;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  document.getElementById("checkout-modal").style.display = "block";
}

function closeModal() {
  document.getElementById("checkout-modal").style.display = "none";
}

function submitOrder(event) {
  event.preventDefault();

  const form = event.target;

  // Extract personal info
  const personalInfo = {
    firstName: form.querySelector('input[placeholder="First Name"]').value.trim(),
    lastName: form.querySelector('input[placeholder="Last Name"]').value.trim(),
    email: form.querySelector('input[type="email"]').value.trim(),
    phone: form.querySelector('input[type="tel"]').value.trim(),
  };

  // Extract shipping address
  const shippingAddress = {
    address1: form.querySelector('input[placeholder="Address Line 1"]').value.trim(),
    address2: form.querySelector('input[placeholder="Address Line 2 (Optional)"]').value.trim(),
    city: form.querySelector('input[placeholder="City/District"]').value.trim(),
    state: form.querySelector('input[placeholder="State/Province/Region"]').value.trim(),
    postalCode: form.querySelector('input[placeholder="Postal/ZIP Code"]').value.trim(),
  };

  // Extract payment method
  const paymentMethodInput = form.querySelector('input[name="payment"]:checked');
  const paymentInfo = {
    method: paymentMethodInput ? paymentMethodInput.value : "Not specified",
  };

  // Compose order object
  const order = {
    personalInfo,
    shippingAddress,
    paymentInfo,
    items: cart,
    total: total.toFixed(2),
    orderDate: new Date().toISOString(),
  };

  // Save order to localStorage with unique key
  const orderKey = "order_" + Date.now();
  localStorage.setItem(orderKey, JSON.stringify(order));

  alert(`Your order of ₹${order.total} has been placed successfully!`);

  closeModal();
  clearCart();
}

displayCart();
