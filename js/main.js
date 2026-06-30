// Selectors
const productName = document.querySelector("#product-name");
const productCategory = document.querySelector("#product-category");
const productPrice = document.querySelector("#product-price");
const productDiscount = document.querySelector("#product-discount");
const productTaxes = document.querySelector("#product-taxes");
const createBtn = document.querySelector("#create");
const deleteAll = document.querySelector("#delete-all");
const searchInput = document.querySelector("#search");
const tBody = document.querySelector("tbody");
let productArray;
if (localStorage.getItem("products") != null) {
  productArray = JSON.parse(localStorage.getItem("products"));
} else {
  productArray = [];
}
display();

createBtn.addEventListener("click", () => {
  if (validateInputs()) {
    create();
    clearInputs();
    display();
  }
});

function clearInputs() {
  productName.value = "";
  productCategory.value = "";
  productPrice.value = "";
  productDiscount.value = "";
  productTaxes.value = "";
}
function create() {
  let productObject = {
    name: productName.value,
    category: productCategory.value,
    price: productPrice.value,
    discount: productDiscount.value,
    taxes: productTaxes.value,
  };
  productArray.push(productObject);
  addToLocal(productArray);
}
function addToLocal(productArray) {
  localStorage.setItem("products", JSON.stringify(productArray));
}

function display() {
  let x = "";
  for (let i = 0; i < productArray.length; i++) {
    x += `    <tr>
          <td>${productArray[i].name}</td>
          <td>${productArray[i].category}</td>
          <td>${productArray[i].price}</td>
          <td>${productArray[i].discount}</td>
          <td>${productArray[i].taxes}</td>
          <td><button onclick='update(${i})' id="update">update</button></td>
          <td><button onclick='del(${i})' id="delete">delete</button></td>
        </tr>`;
  }
  tBody.innerHTML = x;
}

deleteAll.addEventListener("click", () => {
  productArray = [];
  localStorage.clear();
  display();
});
let currentIndex;
function update(index) {
  currentIndex = index;

  productName.focus();
  productName.value = productArray[index].name;
  productCategory.value = productArray[index].category;
  productDiscount.value = productArray[index].discount;
  productPrice.value = productArray[index].price;
  productTaxes.value = productArray[index].taxes;

  createBtn.style.display = "none";

  let updateBtn = document.createElement("button");
  updateBtn.textContent = "Update";
  updateBtn.classList.add("up");

  document.querySelector(".buttons").appendChild(updateBtn);

  updateBtn.addEventListener("click", function () {
    productArray[currentIndex].name = productName.value;
    productArray[currentIndex].category = productCategory.value;
    productArray[currentIndex].price = productPrice.value;
    productArray[currentIndex].discount = productDiscount.value;
    productArray[currentIndex].taxes = productTaxes.value;

    localStorage.setItem("products", JSON.stringify(productArray));

    display();
    clearInputs();

    createBtn.style.display = "block";
    updateBtn.remove();
  });
}
function del(index) {
  productArray.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productArray));
  display();
  clearInputs();
}

searchInput.addEventListener("keyup", search);
function search() {
  let term = searchInput.value.toLowerCase();
  let rows = "";

  for (let i = 0; i < productArray.length; i++) {
    if (productArray[i].name.toLowerCase().includes(term)) {
      rows += `
      <tr>
        <td>${productArray[i].name}</td>
        <td>${productArray[i].category}</td>
        <td>${productArray[i].price}</td>
        <td>${productArray[i].discount}</td>
        <td>${productArray[i].taxes}</td>
        <td><button onclick="update(${i})">Update</button></td>
        <td><button onclick="del(${i})">Delete</button></td>
      </tr>`;
    }
  }

  tBody.innerHTML = rows;
}

function validateInputs() {
  if (
    productName.value.trim() === "" ||
    productCategory.value.trim() === "" ||
    productPrice.value.trim() === "" ||
    productDiscount.value.trim() === "" ||
    productTaxes.value.trim() === ""
  ) {
    alert("Please fill in all fields.");
    return false;
  }

  if (isNaN(productPrice.value) || Number(productPrice.value) < 0) {
    alert("Price must be a valid positive number.");
    return false;
  }

  if (isNaN(productDiscount.value) || Number(productDiscount.value) < 0) {
    alert("Discount must be a valid positive number.");
    return false;
  }

  if (isNaN(productTaxes.value) || Number(productTaxes.value) < 0) {
    alert("Taxes must be a valid positive number.");
    return false;
  }

  return true;
}
