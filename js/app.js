// Main Application Logic

// State Management
const cart = JSON.parse(localStorage.getItem("nexaCart")) || []

// DOM Elements
const cartCount = document.querySelector(".cart-count")

// Declare products variable
// The 'products' variable is now loaded globally from data/products.js
const products = [] // Ensure products variable is declared

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount()

  // Check which page we are on to run specific logic
  if (document.querySelector(".product-grid")) {
    renderProducts(products)
  }
})

// Update Cart Count in Header
function updateCartCount() {
  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
    cartCount.textContent = totalItems
  }
}

// Add to Cart Function
function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      ...product,
      quantity: 1,
    })
  }

  // Save to LocalStorage
  localStorage.setItem("nexaCart", JSON.stringify(cart))

  // Update UI
  updateCartCount()
  showNotification(`Added ${product.name} to cart!`)
}

// Render Products Grid
function renderProducts(productsToRender) {
  const grid = document.querySelector(".product-grid")
  if (!grid) return

  grid.innerHTML = productsToRender
    .map(
      (product) => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${getStarRating(product.rating)}
                </div>
                <span class="product-price">$${product.price}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Helper: Generate Star Rating HTML
function getStarRating(rating) {
  const stars = Math.round(rating)
  let html = ""
  for (let i = 0; i < 5; i++) {
    html += `<i class="${i < stars ? "fas" : "far"} fa-star" style="color: var(--neon-cyan)"></i>`
  }
  return html
}

// Notification System
function showNotification(message) {
  const notification = document.createElement("div")
  notification.className = "notification"
  notification.textContent = message

  // Style the notification dynamically
  Object.assign(notification.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "var(--neon-purple)",
    color: "white",
    padding: "15px 25px",
    borderRadius: "10px",
    boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)",
    zIndex: "1000",
    animation: "slideIn 0.5s ease forwards",
  })

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.5s ease forwards"
    setTimeout(() => notification.remove(), 500)
  }, 3000)
}

// Add keyframes for notification
const styleSheet = document.createElement("style")
styleSheet.innerText = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`
document.head.appendChild(styleSheet)
