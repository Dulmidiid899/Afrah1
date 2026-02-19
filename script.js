// ===== DATA =====
let products = [
  {name:"Smart Phone Waaweyn", price:"$350", img:"phone_big.jpg"},
  {name:"Smart Phone Yar", price:"$200", img:"phone_small.jpg"},
  {name:"Headset Wireless", price:"$25", img:"headset.jpg"},
  {name:"USB Cable", price:"$5", img:"cable.jpg"}
];

let electricity = [
  {name:"LED Bulb", price:"$5", img:"led.jpg"},
  {name:"Switch / Damiye", price:"$12", img:"switch.jpg"},
  {name:"Power Adapter", price:"$20", img:"adapter.jpg"},
  {name:"Extension Cord", price:"$15", img:"extension.jpg"},
  {name:"Socket / Outlet", price:"$8", img:"socket.jpg"}
];

let ads = [
  {name:"New LED Lights", img:"ad_led.jpg", desc:"Koronto tayo leh oo guri ah"},
  {name:"Special Discount Electronics", img:"ad_elec.jpg", desc:"Dalbo hadda qiimo jaban"}
];

let supportImg = "support.jpg";

// ===== GET ELEMENTS =====
const productGrid = document.getElementById("productGrid");
const electricityGrid = document.getElementById("electricityGrid");
const adsGrid = document.getElementById("adsGrid");
const supportContent = document.querySelector(".support-content");
const userList = document.getElementById("userList");

// ===== FUNCTIONS =====

// Render Products
function renderProducts() {
  productGrid.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button onclick="alert('Dalab la diray!')">Dalbo</button>
    `;
    productGrid.appendChild(card);
  });
}

// Render Electricity
function renderElectricity() {
  electricityGrid.innerHTML = "";
  electricity.forEach(e => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${e.img}" alt="${e.name}">
      <h3>${e.name}</h3>
      <p>${e.price}</p>
      <button onclick="alert('Dalab la diray!')">Dalbo</button>
    `;
    electricityGrid.appendChild(card);
  });
}

// Render Ads
function renderAds() {
  adsGrid.innerHTML = "";
  ads.forEach(a => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${a.img}" alt="${a.name}">
      <h3>${a.name}</h3>
      <p>${a.desc}</p>
    `;
    adsGrid.appendChild(card);
  });
}

// Render Support
function renderSupport() {
  supportContent.innerHTML = `
    <img src="${supportImg}" alt="Support Image" class="support-img">
    <p>Haddii aad u baahan tahay caawimaad, dalab, ama macluumaad, nala soo xiriir. Waxaan diyaar u nahay adeeg 24/7.</p>
    <button onclick="alert('Waxaad helaysaa caawimaad hadda!')">Hel Caawimaad</button>
  `;
}

// Users
let users = [
  {name:"Abdi", email:"abdi@email.com"},
  {name:"Hodan", email:"hodan@email.com"}
];

function renderUsers() {
  userList.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = `${u.name} — ${u.email}`;
    userList.appendChild(li);
  });
}

// ===== INITIAL RENDER =====
renderProducts();
renderElectricity();
renderAds();
renderSupport();
renderUsers();

// ===== ADD PRODUCT FORM =====
const productForm = document.getElementById("productForm");
productForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = this[0].value;
  const price = this[1].value;
  const img = this[2].value;
  const category = document.getElementById("productCategory").value;

  const forbidden = ["laptop","desktop","tablet"];
  if (forbidden.some(f => name.toLowerCase().includes(f))) {
    alert("Laptop/desktop/tablet lama ogola in lagu daro Electronics!");
    return;
  }

  if(category === "electronics") {
    products.push({name:name, price:"$"+price, img:img});
    renderProducts();
  } else {
    electricity.push({name:name, price:"$"+price, img:img});
    renderElectricity();
  }

  this.reset();
});

// ===== ADD USER FORM =====
const userForm = document.getElementById("userForm");
userForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = this[0].value;
  const email = this[1].value;
  users.push({name:name, email:email});
  renderUsers();
  this.reset();
});

// ===== MESSAGE FORM =====
const messageForm = document.getElementById("messageForm");
messageForm.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Fariinta waa la diray! Mahadsanid 👍");
  this.reset();
});

// ===== MENU TOGGLE =====
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}