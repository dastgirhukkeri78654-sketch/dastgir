const products = [
  { name: "Laptop", price: 1200, desc: "High-performance laptop", img: "laptop.jpg" },
  { name: "Phone", price: 800, desc: "Latest smartphone", img: "phone.jpg" },
  { name: "Watch", price: 200, desc: "Smart watch", img: "smart.jpg" },
  { name: "Headphone", price: 200, desc: "Wireless Headphone", img: "hp.jpg" },
  { name: "DSLR Camera", price: 1200, desc: "High-Quality Camera", img: "camera.jpg" },
  { name: "Tablet", price: 500, desc: "Portable Tablet", img: "tablet.jpg" },
  { name: "Speaker", price: 150, desc: "Bluetooth Speaker", img: "speaker.jpg" }
];

const homeBackgrounds = ["home1.jpg", "home2.jpg"];
const productBackgrounds = ["product1.jpg", "product2.jpg"];

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Set random background
function setRandomBackground() {
  const body = document.body;
  if (body.classList.contains("home")) {
    const img = homeBackgrounds[Math.floor(Math.random() * homeBackgrounds.length)];
    body.style.background = `url('${img}') no-repeat center center fixed`;
    body.style.backgroundSize = "cover";
  } else if (body.classList.contains("product")) {
    const img = productBackgrounds[Math.floor(Math.random() * productBackgrounds.length)];
    body.style.background = `url('${img}') no-repeat center center fixed`;
    body.style.backgroundSize = "cover";
  }
}

// Display products
function displayProducts(productList = products) {
  const container = document.querySelector(".products");
  if (!container) return;
  container.innerHTML = "";
  productList.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}" class="product-img" />
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
    `;
    div.onclick = (e) => {
      if(e.target.tagName !== 'BUTTON') {
        showProduct(product.name, product.price, product.desc, product.img);
      }
    };
    container.appendChild(div);
  });
}

// Search function
function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = products.filter(product => 
    product.name.toLowerCase().includes(query)
  );
  displayProducts(filtered);
}

// Add to cart
function addToCart(product) {
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  document.getElementById('cartCount').innerText = `Cart: ${cart.length}`;
}

// Show cart
function showCart() {
  const cartContainer = document.getElementById('cartContainer');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartContainer.style.display = 'none';
    alert("Cart is empty");
    return;
  }

  cartContainer.style.display = cartContainer.style.display === 'block' ? 'none' : 'block';
  cartList.innerHTML = '';

  let total = 0;
  cart.forEach((product, index) => {
    total += product.price;
    const li = document.createElement('li');
    li.textContent = `${product.name} - $${product.price} `;
    const removeBtn = document.createElement('button');
    removeBtn.className = 'removeBtn';
    removeBtn.innerText = 'X';
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      removeFromCart(index);
    });
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });

  cartTotal.innerText = `Total: $${total}`;
}

// Remove single item
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  document.getElementById('cartCount').innerText = `Cart: ${cart.length}`;
  showCart();
}

// Remove all items
function removeAllFromCart() {
  if(cart.length === 0) return;
  if(confirm("Are you sure you want to remove all items from the cart?")) {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cartCount').innerText = `Cart: 0`;
    showCart();
  }
}

// Hide cart
function hideCart() {
  document.getElementById('cartContainer').style.display = 'none';
}

// Show product details
function showProduct(name, price, desc, img) {
  localStorage.setItem('productName', name);
  localStorage.setItem('productPrice', price);
  localStorage.setItem('productDesc', desc);
  localStorage.setItem('productImg', img);
  window.location.href = 'product.html';
}

// Load product details
function loadProductDetails() {
  if (document.getElementById('productName')) {
    document.getElementById('productName').innerText = localStorage.getItem('productName');
    document.getElementById('productPrice').innerText = 'Price: $' + localStorage.getItem('productPrice');
    document.getElementById('productDesc').innerText = 'Description: ' + localStorage.getItem('productDesc');
    const imgSrc = localStorage.getItem('productImg');
    if (imgSrc && document.getElementById('productImg')) {
      const imgElement = document.getElementById('productImg');
      imgElement.src = imgSrc;
      imgElement.alt = localStorage.getItem('productName');
    }
  }
}

// Go back to home
function goBack() {
  window.location.href = 'index.html';
}

// On load
window.onload = function () {
  setRandomBackground();
  displayProducts();
  loadProductDetails();
  document.getElementById('cartCount').innerText = `Cart: ${cart.length}`;
};
