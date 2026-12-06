function changeImage(image, description) {
    document.getElementById("main-image").src = image;
    document.getElementById("main-image").alt = description;
}



function updatePrice() {
    let size = document.getElementById("size").value;

    document.getElementById("price").textContent =
        "$" + Number(size).toFixed(2);
}



function addToCart() {
    let quantity = document.getElementById("quantity");
    let size = document.getElementById("size").value;

    if (!quantity.reportValidity() || quantity.value === "") {
        return;
    }

    let total = Number(quantity.value) * Number(size);

    document.getElementById("cart-message").textContent =
        quantity.value + " item(s) added to your demo cart. Total: $" +
        total.toFixed(2);
}




function openTab(tabName, button) {
    let content = document.querySelectorAll(".tab-content");
    let tabs = document.querySelectorAll(".tab");

    content.forEach(function(section) {
        section.hidden = true;
    });

    tabs.forEach(function(tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).hidden = false;
    button.classList.add("active");
}




let form = document.getElementById("signup-form");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("form-message").textContent =
            "Thank you for joining the Malloy list! This is a demo signup.";

        form.reset();
    });
}