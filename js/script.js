// ===== DATA PRODUK (Dummy) =====
let products = [
  { name: "Kopi Hitam", price: 12000, stock: 15 },
  { name: "Cappuccino", price: 18000, stock: 10 },
  { name: "Latte", price: 20000, stock: 7 }
];


// ===== LOAD PRODUCT TABLE =====
function loadProductTable() {
  const table = document.getElementById("product-table-body");
  if (!table) return;

  table.innerHTML = "";
  products.forEach((p, i) => {
    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>Rp ${p.price}</td>
        <td>${p.stock}</td>
        <td>
          <button class="btn-edit" onclick="editProduct(${i})">Edit</button>
          <button class="btn-delete" onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>
    `;
  });

  updateDashboard();
}


// ===== DASHBOARD UPDATE =====
function updateDashboard() {
  if (document.getElementById("produk-count")) {
    document.getElementById("produk-count").innerText = products.length;
  }
  if (document.getElementById("penjualan-count")) {
    document.getElementById("penjualan-count").innerText = 40;
  }
  if (document.getElementById("revenue-count")) {
    document.getElementById("revenue-count").innerText = "Rp " + (40 * 12000);
  }
}


// ===== EDIT PRODUK =====
function editProduct(i) {
  let name = prompt("Edit Nama Produk:", products[i].name);
  if (name) {
    products[i].name = name;
    loadProductTable();
  }
}


// ===== DELETE PRODUK =====
function deleteProduct(i) {
  if (confirm("Yakin ingin menghapus produk?")) {
    products.splice(i, 1);
    loadProductTable();
  }
}


// ===== LOGIN BEBAS =====
function login() {
  const email = document.getElementById("email").value;
  const nim = document.getElementById("nim").value;

  if (email && nim) {
    alert("Login Berhasil!");
    location.href = "dashboard.html";
  } else {
    alert("Isi Email dan NIM terlebih dahulu!");
  }
}


// ===== LOGOUT =====
function logout() {
  alert("Logout Berhasil!");
  location.href = "index.html";
}


// ===== SOCIAL LOGIN SIMULATION =====
function socialLogin(platform) {
  alert("Login menggunakan " + platform + " (simulasi)");
}


// ===== AUTO RENDER SAAT HALAMAN NYA SESUAI =====
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("product-table-body")) {
    loadProductTable();
  }
  if (document.getElementById("produk-count")) {
    updateDashboard();
  }
});
