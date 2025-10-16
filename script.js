const products = [
  // 30 sample burqas and hijabs
  { id: 1, name: "Elegant Black Burqa", price: 2500, img: "https://i.imgur.com/u1W1XbX.jpg", description: "Classic black burqa with elegant design." },
  { id: 2, name: "Floral Pink Hijab", price: 800, img: "https://i.imgur.com/I8jxf7G.jpg", description: "Bright pink hijab with floral patterns." },
  { id: 3, name: "Navy Blue Burqa", price: 2700, img: "https://i.imgur.com/Nl6N2nQ.jpg", description: "Comfortable navy blue burqa with soft fabric." },
  { id: 4, name: "White Lace Hijab", price: 900, img: "https://i.imgur.com/T65Oi2R.jpg", description: "Elegant white lace hijab for special occasions." },
  { id: 5, name: "Beige Burqa with Embroidery", price: 3000, img: "https://i.imgur.com/V70yOIQ.jpg", description: "Beige burqa featuring intricate embroidery." },
  { id: 6, name: "Turquoise Hijab", price: 850, img: "https://i.imgur.com/HaY9HDP.jpg", description: "Bright turquoise hijab with smooth fabric." },
  { id: 7, name: "Maroon Burqa", price: 2600, img: "https://i.imgur.com/Bd6G7Cm.jpg", description: "Rich maroon burqa perfect for formal wear." },
  { id: 8, name: "Pastel Yellow Hijab", price: 750, img: "https://i.imgur.com/Yk3noX6.jpg", description: "Soft pastel yellow hijab with lightweight fabric." },
  { id: 9, name: "Dark Green Burqa", price: 2800, img: "https://i.imgur.com/FQKZ8XJ.jpg", description: "Dark green burqa made with breathable material." },
  { id: 10, name: "Coral Pink Hijab", price: 820, img: "https://i.imgur.com/jF4b1mA.jpg", description: "Vibrant coral pink hijab with smooth texture." },
  { id: 11, name: "Light Grey Burqa", price: 2400, img: "https://i.imgur.com/LkRrG45.jpg", description: "Simple light grey burqa for everyday use." },
  { id: 12, name: "Lavender Hijab", price: 800, img: "https://i.imgur.com/oiEm6rZ.jpg", description: "Soft lavender hijab for casual wear." },
  { id: 13, name: "Chocolate Brown Burqa", price: 2700, img: "https://i.imgur.com/eazc86r.jpg", description: "Warm chocolate brown burqa with comfy fabric." },
  { id: 14, name: "Red Satin Hijab", price: 900, img: "https://i.imgur.com/36vU2Sp.jpg", description: "Luxurious red satin hijab for parties." },
  { id: 15, name: "Olive Green Burqa", price: 2600, img: "https://i.imgur.com/94Q7NfG.jpg", description: "Olive green burqa with elegant cut." },
  { id: 16, name: "Sky Blue Hijab", price: 780, img: "https://i.imgur.com/ONe7NmZ.jpg", description: "Bright sky blue hijab for summer." },
  { id: 17, name: "Cream Burqa", price: 2500, img: "https://i.imgur.com/89cvTeW.jpg", description: "Classic cream-colored burqa for all occasions." },
  { id: 18, name: "Orange Hijab", price: 770, img: "https://i.imgur.com/wuUYGQN.jpg", description: "Vibrant orange hijab with smooth fabric." },
  { id: 19, name: "Dark Purple Burqa", price: 2800, img: "https://i.imgur.com/ULyUglF.jpg", description: "Elegant dark purple burqa with embroidery." },
  { id: 20, name: "Mint Green Hijab", price: 800, img: "https://i.imgur.com/56PfpEx.jpg", description: "Fresh mint green hijab for daily wear." },
  { id: 21, name: "Peach Burqa", price: 2550, img: "https://i.imgur.com/VWvQrqK.jpg", description: "Soft peach burqa with delicate details." },
  { id: 22, name: "Bright Red Hijab", price: 820, img: "https://i.imgur.com/3q3RUZ6.jpg", description: "Bold bright red hijab to stand out." },
  { id: 23, name: "Sandy Brown Burqa", price: 2600, img: "https://i.imgur.com/lrWr3bY.jpg", description: "Warm sandy brown burqa, perfect for autumn." },
  { id: 24, name: "Electric Blue Hijab", price: 830, img: "https://i.imgur.com/ikAbA0k.jpg", description: "Electric blue hijab for a vibrant look." },
  { id: 25, name: "Mustard Yellow Burqa", price: 2700, img: "https://i.imgur.com/JOL8l0X.jpg", description: "Mustard yellow burqa with stylish design." },
  { id: 26, name: "Soft Pink Hijab", price: 750, img: "https://i.imgur.com/MrYOK3W.jpg", description: "Soft pink hijab for everyday elegance." },
  { id: 27, name: "Midnight Blue Burqa", price: 2800, img: "https://i.imgur.com/e0AtEp3.jpg", description: "Midnight blue burqa with rich fabric." },
  { id: 28, name: "Lilac Hijab", price: 800, img: "https://i.imgur.com/F3gP01M.jpg", description: "Delicate lilac hijab for a soft look." },
  { id: 29, name: "Taupe Burqa", price: 2600, img: "https://i.imgur.com/q3h7Lur.jpg", description: "Neutral taupe burqa with classic style." },
  { id: 30, name: "Bright Yellow Hijab", price: 780, img: "https://i.imgur.com/Mr37Jiy.jpg", description: "Bright yellow hijab for sunny days." },
];

const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElem = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModalBtn = document.getElementById("close-modal");
const checkoutForm = document.getElementById("checkout-form");

let cart = [];

function renderProducts() {
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">₹${product.price}</div>
        <button data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

function updateCartCount() {
  cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
}

function renderCart() {
  cartItemsContainer.innerHTML = "";
  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.textContent = `${product.name} × ${item.quantity} = ₹${product.price * item.quantity}`;
    cartItemsContainer.appendChild(cartItem);
  });
  const total = cart.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.id);
    return acc + product.price * item.quantity;
  }, 0);
  cartTotalElem.textContent = total;
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  updateCartCount();
  renderCart();
}

productsContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const id = parseInt(e.target.dataset.id);
    addToCart(id);
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  checkoutModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for your order, " + checkoutForm.name.value + "!");
  cart = [];
  updateCartCount();
  renderCart();
  checkoutModal.classList.add("hidden");
  checkoutForm.reset();
});

// Initialize
renderProducts();
updateCartCount();
renderCart();
