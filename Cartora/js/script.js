// =====================================
// CARTORA - PRODUCT AND FOOD DATA
// =====================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        rating: 4.8,
        reviews: 124,
        description: "Enjoy clear sound and comfortable listening.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        rating: 4.6,
        reviews: 98,
        description: "A smart companion for everyday activities.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
    },
    {
        id: 3,
        name: "Casual Shoes",
        price: 1299,
        rating: 4.7,
        reviews: 156,
        description: "Comfortable shoes for everyday wear.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        rating: 4.5,
        reviews: 76,
        description: "A practical backpack for daily use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    }
];

const foods = [
    {
        id: 5,
        name: "Cheese Pizza",
        price: 249,
        rating: 4.8,
        reviews: 210,
        description: "Delicious pizza with cheese and toppings.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
    },
    {
        id: 6,
        name: "Veg Burger",
        price: 149,
        rating: 4.6,
        reviews: 145,
        description: "A tasty burger with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },
    {
        id: 7,
        name: "Creamy Pasta",
        price: 199,
        rating: 4.7,
        reviews: 112,
        description: "Creamy pasta prepared with delicious flavours.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
    },
    {
        id: 8,
        name: "Sandwich",
        price: 129,
        rating: 4.5,
        reviews: 89,
        description: "Fresh sandwich with tasty fillings.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"
    }
];

const allItems = [...products, ...foods];

function formatPrice(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// =====================================
// PRODUCT DISPLAY AND SEARCH
// =====================================

function createProductCard(item) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${item.image}"
                     alt="${item.name}"
                     loading="lazy"
                     onerror="this.style.display='none'">
            </div>

            <div class="product-info">
                <h3>${item.name}</h3>

                <div class="product-rating">
                    <span class="stars">★★★★★</span>
                    <span class="rating-number">${item.rating}</span>
                    <span class="review-count">(${item.reviews} reviews)</span>
                </div>

                <p>${item.description}</p>

                <div class="product-bottom">
                    <span class="product-price">${formatPrice(item.price)}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderList(containerId, items) {
    const container = document.getElementById(containerId);

    if (!items.length) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No results found</h3>
                <p>Try searching with another name.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(createProductCard).join("");
}

function displayProducts() {
    renderList("product-list", products);
    renderList("food-list", foods);
}

function searchProducts() {
    const query = document.getElementById("product-search").value
        .trim().toLowerCase();

    const filtered = products.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );

    renderList("product-list", filtered);
}

function searchFoods() {
    const query = document.getElementById("food-search").value
        .trim().toLowerCase();

    const filtered = foods.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );

    renderList("food-list", filtered);
}

// =====================================
// CART SYSTEM
// =====================================

let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("cartoraCart"));
    cart = Array.isArray(savedCart) ? savedCart : [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("cartoraCart", JSON.stringify(cart));
}

function addToCart(id) {
    const selectedItem = allItems.find(item => item.id === id);
    if (!selectedItem) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...selectedItem, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    displayCart();

    alert(selectedItem.name + " added to your cart!");
}

function updateCartCount() {
    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = count;
}

function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cart.length) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Explore CARTORA and add something you love!</p>
            </div>
        `;

        cartTotal.textContent = "₹0";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price * item.quantity)}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");

    cartTotal.textContent = formatPrice(getCartTotal());
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCartCount();
    displayCart();
}

function toggleCart() {
    document.getElementById("cart-overlay")
        .classList.toggle("active");
}

function closeCartOutside(event) {
    if (event.target.id === "cart-overlay") {
        document.getElementById("cart-overlay")
            .classList.remove("active");
    }
}

// =====================================
// CHECKOUT - DEMO ONLY
// =====================================

function checkout() {
    if (!cart.length) {
        alert("Your cart is empty. Please add some items first.");
        return;
    }

    document.getElementById("checkout-items").innerHTML =
        cart.map(item => `
            <div class="checkout-line">
                <span>${item.name} × ${item.quantity}</span>
                <strong>${formatPrice(item.price * item.quantity)}</strong>
            </div>
        `).join("");

    document.getElementById("checkout-total").textContent =
        formatPrice(getCartTotal());

    document.getElementById("order-message").textContent = "";
    document.getElementById("checkout-form").reset();

    document.getElementById("cart-overlay")
        .classList.remove("active");

    document.getElementById("checkout-overlay")
        .classList.add("active");
}

function closeCheckout() {
    document.getElementById("checkout-overlay")
        .classList.remove("active");
}

function placeDemoOrder(event) {
    event.preventDefault();

    if (!cart.length) return;

    const orderNumber = "CRT" + Date.now().toString().slice(-7);

    document.getElementById("order-message").textContent =
        "Demo order " + orderNumber +
        " created successfully! No real order or payment was placed.";

    cart = [];

    saveCart();
    updateCartCount();
    displayCart();

    document.getElementById("checkout-form").reset();
}

// =====================================
// LOGIN AND SIGNUP - DEMO
// =====================================

function openAuth(type) {
    const title = document.getElementById("auth-title");
    const description = document.getElementById("auth-description");
    const submit = document.getElementById("auth-submit");
    const switchText = document.getElementById("auth-switch");
    const nameInput = document.getElementById("auth-name");
    const nameLabel = document.getElementById("name-label");

    document.getElementById("auth-form").reset();
    document.getElementById("auth-message").textContent = "";

    if (type === "signup") {
        title.textContent = "Create Account";
        description.textContent = "Join the CARTORA experience.";
        submit.textContent = "Sign Up";

        nameInput.classList.remove("hidden");
        nameLabel.classList.remove("hidden");
        nameInput.required = true;

        switchText.innerHTML =
            `Already have an account?
             <button type="button" onclick="openAuth('login')">Login</button>`;
    } else {
        title.textContent = "Login";
        description.textContent = "Access your CARTORA experience.";
        submit.textContent = "Login";

        nameInput.classList.add("hidden");
        nameLabel.classList.add("hidden");
        nameInput.required = false;

        switchText.innerHTML =
            `Don't have an account?
             <button type="button" onclick="openAuth('signup')">Sign up</button>`;
    }

    document.getElementById("auth-overlay")
        .classList.add("active");
}

function closeAuth() {
    document.getElementById("auth-overlay")
        .classList.remove("active");

    document.getElementById("auth-form").reset();
    document.getElementById("auth-message").textContent = "";
}

function closeAuthOutside(event) {
    if (event.target.id === "auth-overlay") {
        closeAuth();
    }
}

function handleAuth(event) {
    event.preventDefault();

    const title = document.getElementById("auth-title").textContent;
    const name = document.getElementById("auth-name").value.trim();
    const email = document.getElementById("auth-email").value.trim();
    const message = document.getElementById("auth-message");

    if (title === "Create Account" && !name) {
        message.textContent = "Please enter your name.";
        return;
    }

    if (title === "Create Account") {
        message.textContent =
            "Welcome, " + name +
            "! Signup demo completed. Real account creation is not connected.";
    } else {
        message.textContent =
            "Login demo completed for " + email +
            ". Real authentication is not connected.";
    }
}

// =====================================
// CHATBOT
// =====================================

function toggleChat() {
    document.getElementById("chat-box")
        .classList.toggle("active");
}

function addChatMessage(message, type) {
    const chatMessages = document.getElementById("chat-messages");
    const messageElement = document.createElement("div");

    messageElement.className =
        type === "user" ? "user-message" : "bot-message";

    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
        return "Hello! Welcome to CARTORA. How can I help you today?";
    }

    if (text.includes("product") || text.includes("shop") || text.includes("shopping")) {
        return "Explore our Shop section for headphones, smart watches, shoes and backpacks.";
    }

    if (text.includes("food") || text.includes("pizza") ||
        text.includes("burger") || text.includes("pasta")) {
        return "Visit our Food section to explore pizza, burgers, pasta and sandwiches!";
    }

    if (text.includes("cart") || text.includes("order")) {
        return "Click the Cart button at the top to view selected items and check the total.";
    }

    if (text.includes("price") || text.includes("cost")) {
        return "Each product card displays its price. Add items to your cart to calculate the total.";
    }

    if (text.includes("rating") || text.includes("review") || text.includes("star")) {
        return "Our product cards display sample star ratings and review counts.";
    }

    if (text.includes("search")) {
        return "Use the search boxes in the Shop and Food sections to find items.";
    }

    if (text.includes("payment")) {
        return "CARTORA currently uses a demo checkout. Real payment processing is not connected.";
    }

    if (text.includes("about") || text.includes("cartora")) {
        return "CARTORA is a demo shopping and food ordering platform designed to bring everyday needs together.";
    }

    if (text.includes("thank")) {
        return "You're welcome! Thank you for exploring CARTORA.";
    }

    return "You can explore our Shop, Food and About sections to learn more about CARTORA.";
}

function sendMessage(event) {
    event.preventDefault();

    const input = document.getElementById("chat-input");
    const message = input.value.trim();

    if (!message) return;

    addChatMessage(message, "user");
    input.value = "";

    const reply = getBotReply(message);

    setTimeout(() => {
        addChatMessage(reply, "bot");
    }, 350);
}

// =====================================
// RUNNING SNOWFALL BACKGROUND
// =====================================

const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let snowflakes = [];
let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

function resizeCanvas() {
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;

    canvas.style.width = canvasWidth + "px";
    canvas.style.height = canvasHeight + "px";

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    createSnowflakes();
}

function createSnowflakes() {
    snowflakes = [];

    const numberOfFlakes = Math.min(
        Math.floor(canvasWidth / 5),
        180
    );

    for (let i = 0; i < numberOfFlakes; i++) {
        snowflakes.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            radius: Math.random() * 2.5 + 0.8,
            speed: Math.random() * 1.2 + 0.4,
            wind: Math.random() * 0.7 - 0.35,
            opacity: Math.random() * 0.55 + 0.25
        });
    }
}

function animateSnow() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    snowflakes.forEach(flake => {
        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(135, 105, 190, ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > canvasHeight + 5) {
            flake.y = -5;
            flake.x = Math.random() * canvasWidth;
        }

        if (flake.x > canvasWidth + 5) flake.x = -5;
        if (flake.x < -5) flake.x = canvasWidth + 5;
    });

    requestAnimationFrame(animateSnow);
}

// =====================================
// INITIALIZE CARTORA
// =====================================

displayProducts();
updateCartCount();
displayCart();

resizeCanvas();
animateSnow();

window.addEventListener("resize", resizeCanvas);