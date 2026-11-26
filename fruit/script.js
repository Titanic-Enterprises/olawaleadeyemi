// ===== PRODUCT DATA =====
// Each fruit has a name, price, category and colour for its picture.
const fruits = [
  { id: 1, name: "Apples", unit: "per kg", price: 1500, category: "local", color: "#e8442e", shape: "round" },
  { id: 2, name: "Oranges", unit: "per kg", price: 1200, category: "citrus", color: "#ff922b", shape: "round" },
  { id: 3, name: "Bananas", unit: "per bunch", price: 900, category: "local", color: "#ffd43b", shape: "long" },
  { id: 4, name: "Pineapple", unit: "each", price: 1800, category: "tropical", color: "#fab005", shape: "tall" },
  { id: 5, name: "Lemons", unit: "per kg", price: 1400, category: "citrus", color: "#ffe066", shape: "oval" },
  { id: 6, name: "Watermelon", unit: "each", price: 2500, category: "tropical", color: "#2f9e44", shape: "big" },
  { id: 7, name: "Grapes", unit: "per pack", price: 2200, category: "tropical", color: "#7b2ea8", shape: "bunch" },
  { id: 8, name: "Pawpaw", unit: "each", price: 1000, category: "local", color: "#f76707", shape: "oval" }
];

// Simple SVG picture for each fruit shape
function fruitPicture(fruit) {
  const c = fruit.color;
  let art = "";

  if (fruit.shape === "round") {
    art = `<circle cx="50" cy="56" r="32" fill="${c}"/>
           <circle cx="40" cy="46" r="7" fill="#fff" opacity=".35"/>
           <path d="M50 24 q4 -12 14 -14" stroke="#5c361d" stroke-width="4" fill="none"/>`;
  } else if (fruit.shape === "long") {
    art = `<path d="M18 40 q32 52 70 10 q-36 26 -70 -10z" fill="${c}" stroke="#c99a00" stroke-width="2"/>`;
  } else if (fruit.shape === "tall") {
    art = `<ellipse cx="50" cy="62" rx="24" ry="30" fill="${c}"/>
           <path d="M50 32 l-14 -20 l10 6 l4 -14 l4 14 l10 -6z" fill="#2f9e44"/>`;
  } else if (fruit.shape === "oval") {
    art = `<ellipse cx="50" cy="55" rx="34" ry="26" fill="${c}"/>
           <ellipse cx="40" cy="46" rx="8" ry="5" fill="#fff" opacity=".35"/>`;
  } else if (fruit.shape === "big") {
    art = `<ellipse cx="50" cy="56" rx="40" ry="30" fill="${c}"/>
           <path d="M22 44 q28 -14 56 0 M18 58 q32 -12 64 0" stroke="#1f6f30" stroke-width="4" fill="none"/>`;
  } else {
    // grapes
    art = [[38, 38], [56, 38], [30, 54], [48, 54], [66, 54], [40, 70], [58, 70], [49, 85]]
      .map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${c}"/>`).join("") +
      `<path d="M48 28 q2 -12 12 -16" stroke="#5c361d" stroke-width="4" fill="none"/>`;
  }

  return `<svg viewBox="0 0 100 100" aria-hidden="true">${art}</svg>`;
}

// Format a number as Naira, e.g. 1500 -> ₦1,500
function naira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

// ===== SHOW PRODUCTS =====
const productsBox = document.getElementById("products");

function showProducts(category) {
  const list = category === "all" ? fruits : fruits.filter(f => f.category === category);

  productsBox.innerHTML = list.map(fruit => `
    <div class="card">
      ${fruitPicture(fruit)}
      <h3>${fruit.name}</h3>
      <p class="unit">${fruit.unit}</p>
      <p class="price">${naira(fruit.price)}</p>
      <button class="btn btn-primary" data-id="${fruit.id}">Add to cart</button>
    </div>
  `).join("");
}

showProducts("all");

// ===== FILTER BUTTONS =====
const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    showProducts(button.dataset.filter);
  });
});

// ===== CART =====
let cart = []; // items look like { id, name, price, qty }

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function addToCart(id) {
  const fruit = fruits.find(f => f.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: fruit.id, name: fruit.name, price: fruit.price, qty: 1 });
  }

  updateCart();

  // little bounce on the cart number
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");
}

function changeQty(id, amount) {
  const item = cart.find(i => i.id === id);
  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCart();
}

function updateCart() {
  let count = 0;
  let total = 0;

  cart.forEach(item => {
    count += item.qty;
    total += item.qty * item.price;
  });

  cartCount.textContent = count;
  cartTotal.textContent = naira(total);

  if (cart.length === 0) {
    cartItems.innerHTML = `<li class="empty">Your cart is empty.</li>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <li>
      <div>
        <strong>${item.name}</strong><br>
        <small>${naira(item.price * item.qty)}</small>
      </div>
      <div class="qty">
        <button data-change="-1" data-id="${item.id}" aria-label="Remove one">−</button>
        <span>${item.qty}</span>
        <button data-change="1" data-id="${item.id}" aria-label="Add one">+</button>
      </div>
    </li>
  `).join("");
}

updateCart();

// "Add to cart" buttons (one listener for all cards)
productsBox.addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (button) addToCart(Number(button.dataset.id));
});

// + and − buttons inside the cart
cartItems.addEventListener("click", event => {
  const button = event.target.closest("button[data-change]");
  if (button) changeQty(Number(button.dataset.id), Number(button.dataset.change));
});

document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  updateCart();
});

// ===== OPEN / CLOSE CART PANEL =====
const cartPanel = document.getElementById("cart");
const overlay = document.getElementById("overlay");

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// ===== MOBILE MENU =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// close the menu after clicking a link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== CONTACT FORM VALIDATION =====
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let valid = true;

  [name, email, message].forEach(field => field.classList.remove("error"));

  if (name.value.trim() === "") { name.classList.add("error"); valid = false; }
  if (!emailPattern.test(email.value.trim())) { email.classList.add("error"); valid = false; }
  if (message.value.trim().length < 5) { message.classList.add("error"); valid = false; }

  if (valid) {
    formNote.textContent = `Thank you, ${name.value.trim()}! This is a demo form, so no message was actually sent.`;
    formNote.className = "form-note success";
    form.reset();
  } else {
    formNote.textContent = "Please fill in all fields correctly.";
    formNote.className = "form-note fail";
  }
});

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
