const productList = document.getElementById("product-list");
const productView = document.getElementById("product-view");

fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    data.products.forEach(product => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.thumbnail}">
        <h3>${product.title}</h3>
        <p>$${product.price}</p>
        <button onclick="viewProduct(${product.id})">View</button>
      `;

      productList.appendChild(card);
    });
  });

function viewProduct(id) {
  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(product => {
      document.getElementById("view-img").src = product.thumbnail;
      document.getElementById("view-title").innerText = product.title;
      document.getElementById("view-desc").innerText = product.description;
      document.getElementById("view-price").innerText = "$" + product.price;

      productList.classList.add("hidden");
      productView.classList.remove("hidden");
    });
}

function goBack() {
  productView.classList.add("hidden");
  productList.classList.remove("hidden");
}
