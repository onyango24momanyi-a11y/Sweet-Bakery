/* =========================
   CART STORAGE SETUP
   ========================= */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   ADD TO CART
   ========================= */
function addToCart(name, price) {
    const item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

/* =========================
   UPDATE CART COUNT
   ========================= */
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("#cart-count").forEach(el => {
        el.textContent = count;
    });
}

/* =========================
   DISPLAY CART PAGE
   ========================= */
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <article class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: $${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </article>
        `;
    });

    cartTotal.textContent = total.toFixed(2);
}

/* =========================
   REMOVE ITEM
   ========================= */
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

/* =========================
   CLEAR CART
   ========================= */
function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
    updateCartCount();
}

/* =========================
   GREETING & DATE
   ========================= */
const greeting = document.getElementById("greeting");
const dateDisplay = document.getElementById("date");

if (greeting && dateDisplay) {
    const now = new Date();
    const hour = now.getHours();

    let message = "Good evening";
    if (hour < 12) message = "Good morning";
    else if (hour < 18) message = "Good afternoon";

    greeting.textContent = message + "!";
    dateDisplay.textContent = now.toDateString();
}

/* =========================
   FORM VALIDATION
   ========================= */
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (event) {
        const email = document.getElementById("email").value;

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            event.preventDefault();
        }
    });
}

/* =========================
   THEME TOGGLE
   ========================= */
const toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

/* =========================
   INIT
   ========================= */
updateCartCount();
displayCart();
