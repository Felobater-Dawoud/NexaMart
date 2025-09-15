// ===== User Login State =====
const UserName = localStorage.getItem("UserName");
const IsLoggedIn = localStorage.getItem("IsLoggedIn");

const LoginBtn = document.getElementById("LoginBtn");
const RegisterBtn = document.getElementById("RegisterBtn");
const LogoutBtn = document.getElementById("LogoutBtn");
const UserInfo = document.getElementById("UserInfo");
const UsernameText = document.getElementById("UserNameText");
const CartCount = document.getElementById("CartCount");
const CartIcon = document.getElementById("CartIcon");

if (IsLoggedIn === "true" && UserName) {
  LoginBtn.classList.add("d-none");
  RegisterBtn.classList.add("d-none");
  UserInfo.classList.remove("d-none");
  UsernameText.textContent = `Hello, ${UserName}`;
} else {
  LoginBtn.classList.remove("d-none");
  RegisterBtn.classList.remove("d-none");
  UserInfo.classList.add("d-none");
}

let CartCountValue = localStorage.getItem("CartCount") || 0;
CartCount.textContent = CartCountValue;

LogoutBtn.addEventListener("click", function () {
  localStorage.setItem("IsLoggedIn", "false");
  LoginBtn.classList.remove("d-none");
  RegisterBtn.classList.remove("d-none");
  UserInfo.classList.add("d-none");
});

/////////////////////////////////////////////////////////////////////////////////////////////
// ===== Products List =====
let AllProducts = [
  { name: "Golden Watch", price: "$120", category: "Watches", image: "../images/Golden watch .jpg" },
  { name: "Silver Watch", price: "$90", category: "Watches", image: "../images/Silver watch.jpg" },
  { name: "Gefilily Perfume", price: "$45", category: "Perfumes", image: "../images/perfum1.jpg" },
  { name: "Black Perfume", price: "$60", category: "Perfumes", image: "../images/perfum2.jpg" },
  { name: "Visconti Perfume", price: "$50", category: "Perfumes", image: "../images/perfum3.jpg" },
  { name: "Silver Necklace", price: "$30", category: "Necklaces", image: "../images/necklace1.jpg" },
  { name: "Gold Necklace", price: "$25", category: "Necklaces", image: "../images/necklace2.jpg" },
  { name: "Golden Ring", price: "$80", category: "Rings", image: "../images/ring.jpg" },
  { name: "Luxury Offer", price: "$110", category: "Offers", image: "../images/like1.jpg" }
];

let ProductsRow = document.getElementById("ProductsRow");
let SearchInput = document.getElementById("SearchInput");
let SearchChecking = document.getElementById("SearchChecking");
let SearchBtn = document.getElementById("SearchBtn");

// ===== Display Products =====
function displayProducts(list) {
  ProductsRow.innerHTML = list.map(product => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card text-center" style="width: 22rem;">
        <img src="${product.image}" class="card-img-top" style="height: 300px; object-fit: cover;" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title mt-1 mb-2">${product.name}</h5>
          <p class="card-text mt-1 mb-1">Price: ${product.price}</p>
          <p class="card-text">Category: ${product.category}</p>
          <i class="fas fa-heart heart-icon me-4 fs-5"></i>
          <a href="#" class="btn btn-primary" id="AddToCartBtn">Add To Cart</a>
        </div>
      </div>
    </div>
  `).join("");
}

displayProducts(AllProducts);

// ===== Search Function =====
function searchProducts() {
  const query = SearchInput.value.trim().toLowerCase();
  const option = SearchChecking.value;

  if (!option) {
    ProductsRow.innerHTML = `<p class="text-warning text-center fs-5">Please select search type first</p>`;
    return;
  }

  let filteredProducts = [];

  if (option === "SearchByProductName") {
    filteredProducts = AllProducts.filter(p =>
      p.name.toLowerCase().includes(query)
    );
  } else if (option === "SearchByCategory") {
    filteredProducts = AllProducts.filter(p =>
      p.category.toLowerCase().includes(query)
    );
  }

  if (filteredProducts.length > 0) {
    displayProducts(filteredProducts);
  } else {
    ProductsRow.innerHTML = `<p class="text-danger text-center fs-5">No products found</p>`;
  }

  refreshHeartStates();
}

SearchInput.addEventListener("input", searchProducts);
SearchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    searchProducts();
  }
});
SearchBtn.addEventListener("click", searchProducts);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ===== Cart =====
let Cart = JSON.parse(localStorage.getItem("Cart")) || [];

function updateCartCount() {
  if (Cart.length === 0) {
    CartCount.classList.add("d-none");
  } else {
    CartCount.classList.remove("d-none");
    CartCount.textContent = Cart.length;
  }
  localStorage.setItem("CartCount", Cart.length);
}

function renderCartItems() {
  const cartContainer = document.getElementById("ChoosenProducts");
  if (!cartContainer) return;

  if (Cart.length === 0) {
    cartContainer.innerHTML = `<p class="text-muted mb-0">No products yet</p>`;
    return;
  }

  cartContainer.innerHTML = Cart.map(
    (item, index) => {
      let totalPrice = parseFloat(item.price.replace("$", "")) * item.qty;
      return `
        <div class="d-flex justify-content-between align-items-center border-bottom py-2 d-none d-md-flex">
          <div class="d-flex align-items-center">
            <img src="${item.image}" style="width:50px;height:50px;object-fit:cover;margin-right:10px;" alt="${item.name}">
            <div>
              <p class="m-0 fw-bold">${item.name}</p>
              <p class="m-0 text-muted">$${totalPrice.toFixed(2)}</p>
            </div>
          </div>
          <div class="d-flex align-items-center">
            <button class="btn btn-sm btn-outline-secondary me-1" onclick="decreaseQty(${index})">-</button>
            <span class="mx-1">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary me-2" onclick="increaseQty(${index})">+</button>
            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">x</button>
          </div>
        </div>
      `;
    }
  ).join("");

  cartContainer.innerHTML += `
    <div class="text-center mt-2">
      <a href="cart.html" class="btn btn-success w-100">View All Products</a>
    </div>
  `;
}

// ===== Cart Operations =====
function increaseQty(index) { Cart[index].qty++; saveCart(); }
function decreaseQty(index) {
  if (Cart[index].qty > 1) Cart[index].qty--; else Cart.splice(index, 1);
  saveCart();
}
function removeFromCart(index) { Cart.splice(index, 1); saveCart(); }

function saveCart() {
  localStorage.setItem("Cart", JSON.stringify(Cart));
  updateCartCount();
  renderCartItems();
  refreshProductButtons();
}

// ===== Add To Cart Button =====
document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "AddToCartBtn") {
    e.preventDefault();
    const card = e.target.closest(".card-body");
    const productName = card.querySelector(".card-title").textContent;
    
    // جلب بيانات المنتج من AllProducts
    const productData = AllProducts.find(p => p.name === productName);
    if (!productData) return;

    const productIndex = Cart.findIndex(item => item.name === productName);

    if (productIndex === -1) {
      Cart.push({ 
        name: productData.name, 
        price: productData.price, 
        qty: 1, 
        image: productData.image 
      });
      e.target.textContent = "Remove From Cart";
      e.target.classList.remove("btn-primary");
      e.target.classList.add("btn-danger");
    } else {
      Cart.splice(productIndex, 1);
      e.target.textContent = "Add To Cart";
      e.target.classList.remove("btn-danger");
      e.target.classList.add("btn-primary");
    }

    saveCart();
  }
});

// Toggle Dropdown
CartIcon.addEventListener("click", () => {
  document.getElementById("ChoosenProducts").classList.toggle("d-block");
});

// ===== Update Add/Remove Buttons =====
function refreshProductButtons() {
  document.querySelectorAll("#AddToCartBtn").forEach(btn => {
    const card = btn.closest(".card-body");
    const productName = card.querySelector(".card-title").textContent;
    const inCart = Cart.some(item => item.name === productName);
    if (inCart) {
      btn.textContent = "Remove From Cart";
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-danger");
    } else {
      btn.textContent = "Add To Cart";
      btn.classList.remove("btn-danger");
      btn.classList.add("btn-primary");
    }
  });
}

// ===== Wishlist =====
function getWishlist() { return JSON.parse(localStorage.getItem('Wishlist'))||[]; }
function saveWishlist(list) { localStorage.setItem('Wishlist', JSON.stringify(list)); }

function refreshHeartStates(){
  document.querySelectorAll('.heart-icon').forEach(icon=>{
    const card = icon.closest('.card');
    const name = card?.querySelector('.card-title')?.textContent?.trim();
    if(!name) return;
    icon.classList.toggle('liked', getWishlist().some(p=>p.name===name));
  });
}

document.addEventListener('click', (e)=>{
  const heart = e.target.closest('.heart-icon');
  if(!heart) return;
  e.preventDefault();
  const card = heart.closest('.card');
  const name = card.querySelector('.card-title').textContent.trim();
  const price = card.querySelector('.card-text').textContent.replace(/^Price:\s*/i,'').trim();
  const img = card.querySelector('img')?.src || '';

  let list = getWishlist();
  const idx = list.findIndex(p=>p.name===name);
  if(idx === -1){
    list.push({name, price, image: img});
    heart.classList.add('liked');
  } else {
    list.splice(idx,1);
    heart.classList.remove('liked');
  }
  saveWishlist(list);
});

document.addEventListener('DOMContentLoaded', () => {
  refreshHeartStates();
  renderCartItems();
  refreshProductButtons();
  updateCartCount();
});
