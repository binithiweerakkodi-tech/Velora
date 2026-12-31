const category = document.getElementById("category");

if (category) {
  category.addEventListener("change", function () {
    const products = document.querySelectorAll(".product");

    products.forEach(function (product) {
      const match = category.value === "all" ||
                    product.dataset.category === category.value;
      product.hidden = !match;
    });
  });
}


const item = document.getElementById("item");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");

function updateTotal() {
  const count = Number(quantity.value);

  if (!Number.isInteger(count) || count < 1 || count > 20) {
    total.textContent = "Enter a quantity from 1 to 20.";
    return;
  }

  total.textContent = "Total: Rs. " + Number(item.value) * count;
}

if (item) {
  item.addEventListener("change", updateTotal);
  quantity.addEventListener("input", updateTotal);
}

// Feature 3: Form validation
const form = document.getElementById("enquiry-form");

function showError(id, message) {
  document.getElementById(id + "-error").textContent = message;
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page reloading

    const nameValue = document.getElementById("name").value.trim();
    const emailValue = document.getElementById("email").value.trim();
    const productValue = document.getElementById("product").value;
    const messageValue = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    showError("name", "");
    showError("email", "");
    showError("product", "");
    showError("message", "");
    document.getElementById("success").textContent = "";

    if (nameValue.length < 2) {
      showError("name", "Please enter your name (at least 2 letters).");
      valid = false;
    }
    if (!emailPattern.test(emailValue)) {
      showError("email", "Please enter an email like name@example.com.");
      valid = false;
    }
    if (productValue === "") {
      showError("product", "Please choose a product.");
      valid = false;
    }
    if (messageValue.length < 10) {
      showError("message", "Please write at least 10 characters.");
      valid = false;
    }

    if (valid) {
      document.getElementById("success").textContent =
        "Thank you! Your enquiry passed the check (demo only, nothing is sent).";
      form.reset();
    }
  });
}