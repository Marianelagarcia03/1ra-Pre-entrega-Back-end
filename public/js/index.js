const socket = io();

const formNewProduct = document.getElementById("formNewProduct");
const productsList = document.getElementById("productsList");

formNewProduct.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(formNewProduct);
  const productData = {};

  formData.forEach((value, key) => {
    productData[key] = value;
  });

  socket.emit("newProduct", productData);
  formNewProduct.reset();
});

socket.on("products", (products) => {
  productsList.innerHTML = "";

  products.forEach((p) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${p.title}</strong> $${p.price}
      <button class="btn-delete">x</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      socket.emit("deleteProduct", p.id);
    });

    productsList.appendChild(li);
  });
});
