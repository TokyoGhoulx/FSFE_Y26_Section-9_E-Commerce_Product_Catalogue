const products = [
  {
    name: "Bluetooth Earphones",
    category: "Electronics",
    price: 1299,
    description: "Lightweight wireless earphones for music and calls."
  },
  {
    name: "Cotton T-Shirt",
    category: "Clothing",
    price: 599,
    description: "Comfortable everyday t-shirt in breathable fabric."
  },
  {
    name: "Analog Wrist Watch",
    category: "Accessories",
    price: 1499,
    description: "Simple classic watch with leather strap."
  },
  {
    name: "USB Desk Fan",
    category: "Electronics",
    price: 799,
    description: "Compact fan for study desks and small rooms."
  }
];

const searchBox = document.getElementById("searchBox");
const categoryBox = document.getElementById("categoryBox");
const catalogueGrid = document.getElementById("catalogueGrid");

function showProducts() {
  const searchText = searchBox.value.toLowerCase();
  const selectedCategory = categoryBox.value;

  const filtered = products.filter(function (item) {
    const matchesName = item.name.toLowerCase().includes(searchText);
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  if (filtered.length === 0) {
    catalogueGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  catalogueGrid.innerHTML = filtered
    .map(function (item) {
      return `
        <div class="card">
          <span class="card-tag">${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="price">₹${item.price}</div>
        </div>
      `;
    })
    .join("");
}

searchBox.addEventListener("input", showProducts);
categoryBox.addEventListener("change", showProducts);

showProducts();