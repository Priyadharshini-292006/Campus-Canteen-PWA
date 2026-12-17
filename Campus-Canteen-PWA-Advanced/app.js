const menuItems = [
  {id:1,name:"Veg Sandwich",category:"Snacks",price:40,emoji:"🥪",description:"Toasted sandwich with fresh vegetables."},
  {id:2,name:"Masala Dosa",category:"Meals",price:60,emoji:"🥞",description:"Crispy dosa served with chutney and sambar."},
  {id:3,name:"Lemon Rice",category:"Meals",price:40,emoji:"🍋",description:"South Indian lemon rice with a fresh flavour."},
  {id:4,name:"Veg Fried Rice",category:"Meals",price:70,emoji:"🍚",description:"Rice tossed with vegetables and mild spices."},
  {id:5,name:"Veg Burger",category:"Snacks",price:55,emoji:"🍔",description:"Vegetable patty with fresh lettuce."},
  {id:6,name:"Samosa",category:"Snacks",price:20,emoji:"🥟",description:"Crispy pastry with spiced potato filling."},
  {id:7,name:"Tea",category:"Drinks",price:15,emoji:"☕",description:"Freshly brewed hot tea."},
  {id:8,name:"Fresh Lime Juice",category:"Drinks",price:30,emoji:"🥤",description:"Refreshing lime drink."},
  {id:9,name:"Idli (2 pcs)",category:"Meals",price:30,emoji:"🍘",description:"Soft idlis served with chutney."}
];

const $ = id => document.getElementById(id);
let cart = loadJSON("canteenCart", {});
let orders = loadJSON("canteenOrders", []);
let deferredInstallPrompt = null;
const SERVICE_FEE = 0;

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}
function saveState() {
  localStorage.setItem("canteenCart", JSON.stringify(cart));
  localStorage.setItem("canteenOrders", JSON.stringify(orders));
}
function money(value) { return "₹" + value; }
function getCartCount() { return Object.values(cart).reduce((sum, item) => sum + item.quantity, 0); }
function getSubtotal() { return Object.entries(cart).reduce((sum, [id, item]) => sum + item.price * item.quantity, 0); }

function renderMenu() {
  const query = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  const sort = $("sortFilter").value;
  let items = menuItems.filter(item =>
    (category === "All" || item.category === category) &&
    (item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
  );
  if (sort === "low") items.sort((a,b) => a.price-b.price);
  if (sort === "high") items.sort((a,b) => b.price-a.price);
  if (sort === "name") items.sort((a,b) => a.name.localeCompare(b.name));
  $("resultCount").textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;
  $("emptyMenu").classList.toggle("hidden", items.length !== 0);
  $("menuGrid").replaceChildren();
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "food-card";
    const top = document.createElement("div"); top.className = "food-top";
    const emoji = document.createElement("div"); emoji.className = "food-emoji"; emoji.textContent = item.emoji;
    const tag = document.createElement("span"); tag.className = "category-tag"; tag.textContent = item.category;
    top.append(emoji, tag);
    const name = document.createElement("h3"); name.textContent = item.name;
    const desc = document.createElement("p"); desc.textContent = item.description;
    const bottom = document.createElement("div"); bottom.className = "food-bottom";
    const price = document.createElement("span"); price.className = "price"; price.textContent = money(item.price);
    const button = document.createElement("button"); button.className = "add-button"; button.textContent = "＋ Add";
    button.addEventListener("click", () => updateCart(item.id, 1));
    bottom.append(price, button); card.append(top, name, desc, bottom); $("menuGrid").append(card);
  });
}

function updateCart(id, change) {
  const item = menuItems.find(food => food.id === id);
  if (!item) return;
  if (!cart[id]) cart[id] = {name:item.name, price:item.price, quantity:0};
  cart[id].quantity += change;
  if (cart[id].quantity <= 0) delete cart[id];
  saveState(); renderCart();
  $("appMessage").textContent = `${item.name} ${change > 0 ? "added to" : "updated in"} your cart.`;
}
function renderCart() {
  const container = $("cartItems"); container.replaceChildren();
  const entries = Object.entries(cart);
  if (!entries.length) {
    const empty = document.createElement("p"); empty.className = "muted"; empty.textContent = "Your cart is empty. Add something tasty."; container.append(empty);
  }
  entries.forEach(([id,item]) => {
    const row = document.createElement("div"); row.className = "cart-row";
    const info = document.createElement("div");
    const name = document.createElement("div"); name.className = "cart-name"; name.textContent = item.name;
    const sub = document.createElement("div"); sub.className = "cart-sub"; sub.textContent = `${money(item.price)} each · ${money(item.price*item.quantity)}`;
    info.append(name,sub);
    const qty = document.createElement("div"); qty.className = "qty";
    const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label",`Remove one ${item.name}`);
    minus.addEventListener("click", () => updateCart(Number(id),-1));
    const number = document.createElement("strong"); number.textContent = item.quantity;
    const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label",`Add one ${item.name}`);
    plus.addEventListener("click", () => updateCart(Number(id),1));
    qty.append(minus,number,plus); row.append(info,qty); container.append(row);
  });
  const subtotal = getSubtotal();
  $("cartCount").textContent = getCartCount();
  $("subtotal").textContent = money(subtotal);
  $("serviceFee").textContent = money(SERVICE_FEE);
  $("grandTotal").textContent = money(subtotal + SERVICE_FEE);
  $("checkoutBtn").disabled = subtotal === 0;
}
function clearCart() {
  cart = {}; saveState(); renderCart(); $("appMessage").textContent = "Cart cleared.";
}
function openDialog(id) { $(id).showModal(); }
function closeDialog(id) { $(id).close(); }

$("searchInput").addEventListener("input", renderMenu);
$("categoryFilter").addEventListener("change", renderMenu);
$("sortFilter").addEventListener("change", renderMenu);
$("clearCartBtn").addEventListener("click", clearCart);
$("checkoutBtn").addEventListener("click", () => {
  if (!getSubtotal()) return;
  $("checkoutTotal").textContent = money(getSubtotal() + SERVICE_FEE);
  openDialog("checkoutDialog");
});
$("historyBtn").addEventListener("click", () => { renderHistory(); openDialog("historyDialog"); });

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeDialog(button.dataset.close));
});

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!getCartCount()) return;
  const name = $("studentName").value.trim();
  const studentId = $("studentId").value.trim();
  const pickup = $("pickupTime").value;
  if (!name || !studentId || !pickup) return;

  const order = {
    number: "CC" + Date.now().toString().slice(-6),
    name, studentId, pickup,
    items: Object.values(cart).map(item => ({...item})),
    total: getSubtotal() + SERVICE_FEE,
    date: new Date().toLocaleString()
  };
  orders.unshift(order);
  cart = {};
  saveState(); renderCart();
  $("checkoutForm").reset();
  closeDialog("checkoutDialog");
  $("successOrderNumber").textContent = order.number;
  $("successDetails").textContent = `${order.name} · Pickup: ${order.pickup} · Total: ${money(order.total)}. Pay at the counter.`;
  openDialog("successDialog");
  $("appMessage").textContent = "Your order has been saved in this browser.";
});

function renderHistory() {
  const list = $("orderHistory"); list.replaceChildren();
  if (!orders.length) {
    const empty = document.createElement("p"); empty.className = "muted"; empty.textContent = "You have not placed any orders yet."; list.append(empty); return;
  }
  orders.forEach(order => {
    const card = document.createElement("article"); card.className = "history-card";
    const heading = document.createElement("strong"); heading.textContent = `${order.number} · ${money(order.total)}`;
    const detail = document.createElement("p"); detail.textContent = `${order.date} · Pickup ${order.pickup}`;
    const itemNames = document.createElement("p"); itemNames.textContent = order.items.map(item => `${item.name} × ${item.quantity}`).join(", ");
    card.append(heading,detail,itemNames); list.append(card);
  });
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); deferredInstallPrompt = event; $("installBtn").classList.remove("hidden");
});
$("installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null; $("installBtn").classList.add("hidden");
});
window.addEventListener("appinstalled", () => { $("installBtn").classList.add("hidden"); });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("Campus Canteen service worker registered."))
      .catch(error => console.error("Service worker registration failed:", error));
  });
}

renderMenu();
renderCart();
