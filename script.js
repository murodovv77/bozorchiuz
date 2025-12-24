let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = null;

const saveToStorage = () =>
  localStorage.setItem("products", JSON.stringify(products));

document.getElementById("search").addEventListener("input", renderProducts);

function saveProduct() {
  const name = nameInput().value;
  const category = categoryInput().value;
  const price = Number(priceInput().value);
  const quantity = Number(quantityInput().value);

  if (!name || price <= 0 || quantity < 0) {
    alert("Invalid input");
    return;
  }

  const product = { name, category, price, quantity };

  if (editIndex === null) {
    products.push(product);
  } else {
    products[editIndex] = product;
    editIndex = null;
  }

  saveToStorage();
  clearForm();
  renderProducts();
}

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const list = document.getElementById("productList");
  list.innerHTML = "";

  let totalValue = 0;
  let lowStock = 0;

  products
    .filter(p => p.name.toLowerCase().includes(search))
    .forEach((p, i) => {
      totalValue += p.price * p.quantity;
      if (p.quantity < 5) lowStock++;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.name}</td>
        <td>${p.category}</td>
        <td>$${p.price}</td>
        <td class="${p.quantity < 5 ? "low" : ""}">${p.quantity}</td>
        <td>$${p.price * p.quantity}</td>
        <td>
          <button class="sell" onclick="sell(${i})">Sell</button>
          <button class="edit" onclick="edit(${i})">Edit</button>
          <button class="delete" onclick="remove(${i})">Delete</button>
        </td>
      `;
      list.appendChild(row);
    });

  document.getElementById("totalProducts").textContent = products.length;
  document.getElementById("totalValue").textContent = `$${totalValue}`;
  document.getElementById("lowStock").textContent = lowStock;
}

function sell(i) {
  if (products[i].quantity > 0) {
    products[i].quantity--;
    saveToStorage();
    renderProducts();
  }
}

function edit(i) {
  const p = products[i];
  nameInput().value = p.name;
  categoryInput().value = p.category;
  priceInput().value = p.price;
  quantityInput().value = p.quantity;
  editIndex = i;
}

function remove(i) {
  if (confirm("Delete this product?")) {
    products.splice(i, 1);
    saveToStorage();
    renderProducts();
  }
}

function clearForm() {
  nameInput().value = "";
  categoryInput().value = "";
  priceInput().value = "";
  quantityInput().value = "";
}

const nameInput = () => document.getElementById("name");
const categoryInput = () => document.getElementById("category");
const priceInput = () => document.getElementById("price");
const quantityInput = () => document.getElementById("quantity");

renderProducts();
