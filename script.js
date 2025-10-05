let cart = [];
let products = [];

async function loadProducts() {
  const container = document.getElementById("productList");
  container.innerHTML = "Loading products...";

  try {
    const res = await fetch("https://fakestoreapi.com/products");
    products = await res.json();
    displayProducts(products);
  } catch (error) {
    container.innerHTML = "Failed to load products.";
    console.error(error);
  }
}

function displayProducts(productArray) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  productArray.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: ₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    updateCartUI();
  }
}

function updateCartUI() {
  document.getElementById("cartCount").textContent = cart.length;

  const cartSummary = document.getElementById("cartSummary");
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");

  if (cart.length === 0) {
    cartSummary.style.display = "none";
    return;
  }

  cartSummary.style.display = "block";
  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.title} - ₹${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  totalPrice.textContent = total.toFixed(2);
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("🎉 Order placed successfully!\nThank you for shopping with us.");
  cart = [];
  updateCartUI();
}

function scrollToCart() {
  document.getElementById("cartSummary").scrollIntoView({ behavior: "smooth" });
}

// ✅ Live Search Function
function searchProducts() {
  const query = document.getElementById("searchBar").value.toLowerCase();

  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    document.getElementById("productList").innerHTML = "<p>No products found.</p>";
  } else {
    displayProducts(filtered);
  }
}

window.onload = loadProducts;
