const form = document.getElementById("productForm");
const productsDiv = document.getElementById("products");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  await fetch("http://localhost:5000/api/products", {
    method: "POST",
    body: formData
  });

  form.reset();
  loadProducts();
});

async function loadProducts() {
  const res = await fetch("http://localhost:5000/api/products");
  const products = await res.json();

  productsDiv.innerHTML = "";

  products.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="http://localhost:5000/uploads/${p.image}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button class="delete-btn" onclick="deleteProduct('${p._id}')">
          Delete
        </button>
      </div>
    `;
  });
}
async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  await fetch(`http://localhost:5000/api/products/${id}`, {
    method: "DELETE"
  });

  loadProducts();
}

loadProducts();
