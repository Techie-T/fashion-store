const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 5000,
    description: "Premium cotton t-shirt perfect for casual wear",
    images: {
      White: "./images/whiteshirt.webp",
      Black: "./images/black.jpg",
      Gray: "./images/gray.webp",
    },
    colors: ["White", "Black", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    category: "shirts",
  },

  {
    id: 2,
    name: "Denim Female Jean",
    price: 13000,
    description: "Classic denim Jeans for a timeless look for females",
    images: {
      Blue: "./images/starbud.jpg",
      LightBlue: "./images/starstuded.jpg",
      Black: "./images/denimjean.jpg",
      Ash: "./images/crazyjean.jpg",
    },
    colors: ["Blue", "LightBlue", "Black", "Ash"],
    sizes: ["S", "M", "L", "XL"],
    category: "jeans",
  },

  {
    id: 3,
    name: "Dinner Dress",
    price: 12000,
    description: "Light and comfortable dress for summer days",
    images: {
      Red: "./images/redgown.jpg",
      Green: "./images/greengown.jpg",
      Purple: "./images/purple.jpg",
      Pink: "./images/pink.jpg",
    },
    colors: ["Red", "Green", "Purple", "Pink"],
    sizes: ["XS", "S", "M", "L"],
    category: "dresses",
  },

  {
    id: 4,
    name: "Denim Male Jeans",
    price: 12000,
    description: "Classic denim Jeans for a timeless look for Males",
    images: {
      LightBlue: "./images/jean.jpg",
      Black: "./images/bfsjean.jpg",
      Brown: "./images/bfjean.jpg",
      Carton: "./images/denim2.jpg",
    },
    colors: ["LightBlue", "Black", "Brown", "Carton"],
    sizes: ["S", "M", "L", "XL"],
    category: "jeans",
  },

  {
    id: 5,
    name: "Jersey",
    price: 10000,
    description: "Premium cotton Jersey perfect for casual and sports wear",
    images: {
      Orange: "./images/jersey.jpg",
      Red: "./images/jersey2.jpg",
      Black: "./images/updown.jpg",
    },
    colors: ["Orange", "Red", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "jersey",
  },

  {
    id: 6,
    name: "Jacket",
    price: 15000,
    description: "Premium cotton Jersey perfect for casual and sports wear",
    images: {
      Orange: "./images/jacketo.jpg",
      Red: "./images/jacket.jpg",
      Black: "./images/blouse.jpg",
    },
    colors: ["Orange", "Red", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "jacket",
  },

  {
    id: 7,
    name: "Shirt",
    price: 10500,
    description: "Premium cotton Shirts perfect for casual occasions",
    images: {
      White: "./images/polo7.jpg",
      Black: "./images/polo6.jpg",
    },
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "shirts",
  },

  {
    id: 8,
    name: "Office Shirt",
    price: 12500,
    description: "Premium cotton Office Shirts perfect for work",
    images: {
      White: "./images/whitepolo.jpg",
      Black: "./images/whitepolo.jpg",
    },
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "shirts",
  },
  {
    id: 9,
    name: "Office Dress",
    price: 12500,
    description: "Premium cotton Office Gown perfect for work",
    images: {
      White: "./images/white.jpg",
      Black: "./images/white.jpg",
    },
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "dresses",
  },

  {
    id: 10,
    name: " Bow Dress",
    price: 10500,
    description: "Premium Bow Studded dress available in different colors",
    images: {
      Black: "./images/dblack.jpg",
      Blue: "./images/dblue.jpg",
      Pink: "./images/dpink.jpg",
      Green: "./images/dgreen.jpg",
    },
    colors: ["Black", "Blue", "Pink", "Green"],
    sizes: ["S", "M", "L", "XL"],
    category: "dresses",
  },

  {
    id: 11,
    name: "Small Bow Dress",
    price: 10500,
    description: "Premium Bow Studded dress available in different colors",
    images: {
      Navy: "./images/dnavy.jpg",
      Blue: "./images/dblue2.jpg",
      Purple: "./images/dpurple.jpg",
      Red: "./images/dred.jpg",
    },
    colors: ["Navy", "Blue", "Purple", "Red"],
    sizes: ["S", "M", "L", "XL"],
    category: "dresses",
  },

  {
    id: 12,
    name: "Feather Dress",
    price: 10500,
    description:
      "Premium Big handed feather like comfy dress available in different colors",
    images: {
      Black: "./images/dfblack.jpg",
      Blue: "./images/dfblue.jpg",
      Brown: "./images/dfbrown.jpg",
      LightBlue: "./images/dflightblue.jpg",
      Pink: "./images/dfpink.jpg",
      Red: "./images/dfred.jpg",
      White: "./images/dfwhite.jpg",
    },
    colors: ["Black", "Blue", "Brown", "LightBlue", "Pink", "Red", "White"],
    sizes: ["S", "M", "L", "XL"],
    category: "dresses",
  },

  {
    id: 13,
    name: "Denim Short Skirts",
    price: 10500,
    description: "Comfy denim skirts",
    images: {
      Black: "./images/sblack.jpg",
      Blue: "./images/sblue.jpg",
      Brown: "./images/sbrown.jpg",
      White: "./images/swhite.jpg",
    },
    colors: ["Black", "Blue", "Brown", "White"],
    sizes: ["S", "M", "L", "XL"],
    category: "jeans",
  },

  {
    id: 13,
    name: "Skirt Suite",
    price: 10500,
    description: "Suite up and down short skirt perfect for any occasion",
    images: {
      Black: "./images/updownblack.jpg",
      Blue: "./images/updownblue.jpg",
      Pink: "./images/updownpink.jpg",
      White: "./images/updownwhite.jpg",
    },
    colors: ["Black", "Blue", "Pink", "White"],
    sizes: ["S", "M", "L", "XL"],
    category: "suit",
  },

  {
    id: 14,
    name: "Prom Dress",
    price: 25000,
    description:
      "Dress really magnificently to your prom with our prom dresses light and easy",
    images: {
      Green: "./images/promgreen.jpg",
      Blue: "./images/promblue.jpg",
      Purple: "./images/prompurple.jpg",
      Pink: "./images/prompink.jpg",
    },
    colors: ["Green", "Blue", "Purple", "Pink"],
    sizes: ["S", "M", "L", "XL"],
    category: "dresses",
  },
];

// App state
let currentUser = null;
let cart = [];
let orders = [];
let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let filteredProducts = [...products];

// Initialize app
function initApp() {
  checkAuth();
  loadOrders();
  updateCartDisplay();
}

// Authentication functions
function checkAuth() {
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (user) {
    currentUser = user;
    showSection("home");
    document.getElementById("authModal").classList.add("hidden");
  } else {
    showAuth();
  }
}

function showAuth() {
  document.getElementById("authModal").classList.remove("hidden");
  showLogin();
}

function closeAuth() {
  document.getElementById("authModal").classList.add("hidden");
}

function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
}

function showSignup() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupForm").classList.remove("hidden");
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  // Simple authentication
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
    closeAuth();
    showSection("home");
  } else {
    alert("Invalid credentials");
  }
}

function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    alert("Please fill in all fields");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  if (users.find((u) => u.email === email)) {
    alert("Email already exists");
    return;
  }

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  currentUser = newUser;
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  closeAuth();
  showSection("home");
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  cart = [];
  updateCartDisplay();
  showAuth();
}

// Section management
function showSection(section) {
  // Hide all sections
  document.getElementById("homeSection").classList.add("hidden");
  document.getElementById("shopSection").classList.add("hidden");
  document.getElementById("checkoutSection").classList.add("hidden");
  document.getElementById("adminSection").classList.add("hidden");

  // Show selected section
  document.getElementById(section + "Section").classList.remove("hidden");

  if (section === "shop") {
    loadProducts();
  } else if (section === "admin") {
    loadAdminData();
  }
}

// Product functions
function loadProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.onclick = () => showProductDetail(product);

    // Use the first color's image as default
    const defaultImage = product.images[product.colors[0]];

    productCard.innerHTML = `
              <div class="product-image" style="background-image: url('${defaultImage}')"></div>
              <div class="product-info">
                  <div class="product-name">${product.name}</div>
                  <div class="product-price">₦${product.price.toLocaleString()}</div>
                  <div class="product-description">${product.description}</div>
              </div>
          `;

    grid.appendChild(productCard);
  });
}

function searchProducts(query) {
  if (!query.trim()) {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
  }
  loadProducts();
}

function showProductDetail(product) {
  currentProduct = product;
  selectedColor = product.colors[0];
  selectedSize = product.sizes[0];

  document.getElementById("productDetailName").textContent = product.name;
  document.getElementById(
    "productDetailPrice"
  ).textContent = `₦${product.price.toLocaleString()}`;
  document.getElementById("productDetailDescription").textContent =
    product.description;

  // Set initial image based on selected color
  updateProductImage();

  // Color options
  const colorButtons = document.getElementById("colorButtons");
  colorButtons.innerHTML = "";
  product.colors.forEach((color) => {
    const btn = document.createElement("button");
    btn.className = `option-btn ${color === selectedColor ? "active" : ""}`;
    btn.textContent = color;
    btn.onclick = () => selectColor(color);
    colorButtons.appendChild(btn);
  });

  // Size options
  const sizeButtons = document.getElementById("sizeButtons");
  sizeButtons.innerHTML = "";
  product.sizes.forEach((size) => {
    const btn = document.createElement("button");
    btn.className = `option-btn ${size === selectedSize ? "active" : ""}`;
    btn.textContent = size;
    btn.onclick = () => selectSize(size);
    sizeButtons.appendChild(btn);
  });

  // Related products
  loadRelatedProducts(product);

  document.getElementById("productModal").classList.remove("hidden");
}

// Function to update product image based on selected color
function updateProductImage() {
  if (currentProduct && selectedColor && currentProduct.images[selectedColor]) {
    document.getElementById(
      "productDetailImage"
    ).style.backgroundImage = `url('${currentProduct.images[selectedColor]}')`;
  }
}

function loadRelatedProducts(product) {
  const relatedGrid = document.getElementById("relatedProducts");
  relatedGrid.innerHTML = "";

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  related.forEach((relatedProduct) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.style.cursor = "pointer";
    productCard.onclick = () => showProductDetail(relatedProduct);
    const defaultImage = relatedProduct.images[relatedProduct.colors[0]];

    productCard.innerHTML = `
              <div class="product-image" style="background-image: url('${defaultImage}'); height: 150px;"></div>
              <div class="product-info" style="padding: 1rem;">
                  <div class="product-name" style="font-size: 1rem;">${
                    relatedProduct.name
                  }</div>
                  <div class="product-price">₦${relatedProduct.price.toLocaleString()}</div>
              </div>
          `;

    relatedGrid.appendChild(productCard);
  });
}

function selectColor(color) {
  selectedColor = color;
  updateProductImage();
  document.querySelectorAll("#colorButtons .option-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.textContent === color);
  });
}

function selectSize(size) {
  selectedSize = size;
  document.querySelectorAll("#sizeButtons .option-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.textContent === size);
  });
}

function closeProductModal() {
  document.getElementById("productModal").classList.add("hidden");
}

// Cart functions
function addToCart() {
  if (!currentProduct || !selectedColor || !selectedSize) {
    alert("Please select color and size");
    return;
  }

  const cartItem = {
    id: Date.now(),
    productId: currentProduct.id,
    name: currentProduct.name,
    price: currentProduct.price,
    image: currentProduct.images[selectedColor], // Use color-specific image
    color: selectedColor,
    size: selectedSize,
    quantity: 1,
  };

  // Check if item already exists in cart
  const existingItem = cart.find(
    (item) =>
      item.productId === cartItem.productId &&
      item.color === cartItem.color &&
      item.size === cartItem.size
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push(cartItem);
  }

  updateCartDisplay();
  closeProductModal();
  alert("Item added to cart!");
}

function updateCartDisplay() {
  const cartCount = document.getElementById("cartCount");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  updateCartModal();
}

function updateCartModal() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; padding: 2rem;">Your cart is empty</p>';
  } else {
    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";

      cartItem.innerHTML = `
                  <div class="cart-item-image" style="background-image: url('${
                    item.image
                  }')"></div>
                  <div class="cart-item-info">
                      <h4>${item.name}</h4>
                      <p>Color: ${item.color}, Size: ${item.size}</p>
                      <p>₦${item.price.toLocaleString()}</p>
                      <div class="quantity-controls">
                          <button class="quantity-btn" onclick="updateQuantity(${
                            item.id
                          }, -1)">-</button>
                          <span style="padding: 0 1rem;">${item.quantity}</span>
                          <button class="quantity-btn" onclick="updateQuantity(${
                            item.id
                          }, 1)">+</button>
                      </div>
                  </div>
                  <button onclick="removeFromCart(${
                    item.id
                  })" style="background: #ff4757; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;">Remove</button>
              `;

      cartItems.appendChild(cartItem);
    });
  }

  // Update totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = cart.length > 0 ? 2000 : 0;
  const total = subtotal + deliveryFee;

  document.getElementById(
    "cartSubtotal"
  ).textContent = `₦${subtotal.toLocaleString()}`;
  document.getElementById(
    "cartDelivery"
  ).textContent = `₦${deliveryFee.toLocaleString()}`;
  document.getElementById(
    "cartTotal"
  ).textContent = `₦${total.toLocaleString()}`;
}

function updateQuantity(itemId, change) {
  const item = cart.find((item) => item.id === itemId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(itemId);
    } else {
      updateCartDisplay();
    }
  }
}

function removeFromCart(itemId) {
  cart = cart.filter((item) => item.id !== itemId);
  updateCartDisplay();
}

function toggleCart() {
  const cartModal = document.getElementById("cartModal");
  cartModal.classList.toggle("hidden");
}

// Checkout functions
function proceedToCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  toggleCart();
  showSection("checkout");
  updateOrderSummary();
}

function updateOrderSummary() {
  const orderSummary = document.getElementById("orderSummary");
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 2000;
  const total = subtotal + deliveryFee;

  let summaryHTML = "<h3>Order Summary</h3>";
  cart.forEach((item) => {
    summaryHTML += `
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                  <span>${item.name} (${item.color}, ${item.size}) x${
      item.quantity
    }</span>
                  <span>₦${(item.price * item.quantity).toLocaleString()}</span>
              </div>
          `;
  });

  summaryHTML += `
          <hr style="margin: 1rem 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>Subtotal</span>
              <span>₦${subtotal.toLocaleString()}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span>Delivery Fee</span>
              <span>₦${deliveryFee.toLocaleString()}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem;">
              <span>Total</span>
              <span>₦${total.toLocaleString()}</span>
          </div>
      `;

  orderSummary.innerHTML = summaryHTML;
}

function toggleBankDetails() {
  const bankDetails = document.getElementById("bankDetails");
  const bankRadio = document.getElementById("bank");

  if (bankRadio.checked) {
    bankDetails.classList.remove("hidden");
  } else {
    bankDetails.classList.add("hidden");
  }
}

function placeOrder() {
  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("customerPhone").value;
  const address = document.getElementById("customerAddress").value;
  const paymentMethod = document.querySelector(
    'input[name="payment"]:checked'
  ).value;

  if (!name || !phone || !address) {
    alert("Please fill in all fields");
    return;
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 2000;
  const total = subtotal + deliveryFee;

  const order = {
    id: Date.now(),
    customer: { name, phone, address },
    items: [...cart],
    subtotal,
    deliveryFee,
    total,
    paymentMethod,
    status: "pending",
    date: new Date().toISOString(),
  };

  orders.push(order);
  saveOrders();

  // Clear cart
  cart = [];
  updateCartDisplay();

  // Clear form
  document.getElementById("customerName").value = "";
  document.getElementById("customerPhone").value = "";
  document.getElementById("customerAddress").value = "";

  alert("Order placed successfully! Order ID: " + order.id);
  showSection("shop");
}

// Admin functions
function loadAdminData() {
  loadOrdersTable();
}

function showAdminTab(tab) {
  document
    .querySelectorAll(".admin-tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelector(`[onclick="showAdminTab('${tab}')"]`)
    .classList.add("active");

  document
    .getElementById("ordersTab")
    .classList.toggle("hidden", tab !== "orders");
  document
    .getElementById("productsTab")
    .classList.toggle("hidden", tab !== "products");
}

function loadOrdersTable() {
  const tbody = document.getElementById("ordersTableBody");
  tbody.innerHTML = "";

  orders.forEach((order) => {
    const row = document.createElement("tr");

    const itemsText = order.items
      .map(
        (item) => `${item.name} (${item.color}, ${item.size}) x${item.quantity}`
      )
      .join(", ");

    row.innerHTML = `
              <td>#${order.id}</td>
              <td>
                  <strong>${order.customer.name}</strong><br>
                  ${order.customer.phone}<br>
                  ${order.customer.address}
              </td>
              <td>${itemsText}</td>
              <td>₦${order.total.toLocaleString()}</td>
              <td>${order.paymentMethod.toUpperCase()}</td>
              <td>${new Date(order.date).toLocaleDateString()}</td>
          `;

    tbody.appendChild(row);
  });
}

// Storage functions
function saveOrders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

function loadOrders() {
  orders = JSON.parse(localStorage.getItem("orders") || "[]");
}

// Initialize app when page loads
document.addEventListener("DOMContentLoaded", initApp);

// Close modals when clicking outside
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("auth-modal")) {
    closeAuth();
  }
  if (e.target.classList.contains("product-modal")) {
    closeProductModal();
  }
  if (e.target.classList.contains("cart-modal")) {
    toggleCart();
  }
});

//COntact js
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = this;
  const submitButton = form.querySelector(".auth-buttons");
  const successMessage = document.getElementById("successMessage");

  submitButton.textContent = "Sending...";
  submitButton.disabled = true;

  setTimeout(() => {
    successMessage.classList.add("show");

    form.reset();

    submitButton.textContent = "Send Message";
    submitButton.disabled = false;

    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 5000);
  }, 1000);
});

const inputs = document.querySelectorAll("input, textarea");
inputs.forEach((input) => {
  input.addEventListener("blur", function () {
    if (this.hasAttribute("required") && !this.value.trim()) {
      this.style.borderColor = "var(--error-red)";
    } else if (this.type === "email" && this.value && !this.checkValidity()) {
      this.style.borderColor = "var(--error-red)";
    } else {
      this.style.borderColor = "var(--border-color)";
    }
  });

  input.addEventListener("focus", function () {
    this.style.borderColor = "var(--primary-blue)";
  });
});
