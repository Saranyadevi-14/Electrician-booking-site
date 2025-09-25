// ------------------- HAMBURGER MENU -------------------
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ------------------- DROPDOWN MENU -------------------
const servicesMenu = document.getElementById("servicesMenu");
if (servicesMenu) {
  const dropdownToggle = servicesMenu.querySelector(".dropdown-toggle");

  if (dropdownToggle) {
    // Arrow click → open/close dropdown
    dropdownToggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      servicesMenu.classList.toggle("active");
    });
  }

  // Click outside → close dropdown
  document.addEventListener("click", function (e) {
    if (!servicesMenu.contains(e.target)) {
      servicesMenu.classList.remove("active");
    }
  });
}

// ------------------- CART SYSTEM -------------------
const addBtns = document.querySelectorAll(".add-btn");
const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");
const cartContent = document.getElementById("cartContent");
const cartLink = document.getElementById("cartLink");
const cartCount = document.getElementById("cartCount");

let cart = [];

addBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    renderCart();
    updateCartCount();

    cartSidebar.classList.add("open");
    overlay.classList.add("show");
  });
});

if (cartLink) {
  cartLink.addEventListener("click", (e) => {
    e.preventDefault();
    cartSidebar.classList.add("open");
    overlay.classList.add("show");
  });
}

if (closeCart) {
  closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
    overlay.classList.remove("show");
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
    overlay.classList.remove("show");
  });
}

function renderCart() {
  if (cart.length === 0) {
    cartContent.innerHTML = "<p>No items yet</p>";
    return;
  }

  cartContent.innerHTML = "";
  cart.forEach(item => {
    cartContent.innerHTML += `
      <div class="cart-item">
        <p><b>${item.name}</b></p>
        <div class="qty-controls">
          <button onclick="updateQty('${item.name}', -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.name}', 1)">+</button>
        </div>
        <p>Amount: ₹${item.price * item.qty}</p>
        <hr>
      </div>`;
  });
}

function updateQty(name, change) {
  const item = cart.find(i => i.name === name);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
    renderCart();
    updateCartCount();
  }
}

function updateCartCount() {
  let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
}






