

let cart = [];
let cartCount = 0;
let totalPrice = 0;

function showMessage(price, name) {
    cart.push({ name: name, price: price });
    updateCart();
    alert("Product added to cart successfully!");
}

function updateCart() {
    cartCount = cart.length;
    totalPrice = 0;

    document.getElementById("cart-count").innerText = cartCount;

    cart.forEach(function(item) {
        totalPrice += item.price;
    });

    document.getElementById("total-price").innerText = totalPrice;

    let cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button></p>
        `;
    });
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
    alert("Cart cleared successfully!");
}

function viewDetails(name, price, description) {
    document.getElementById("product-details").style.display = "block";

    document.getElementById("detail-name").innerText = name;
    document.getElementById("detail-price").innerText = "Price: ₹" + price;
    document.getElementById("detail-description").innerText = description;
}

function closeDetails() {
    document.getElementById("product-details").style.display = "none";
}
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! Total Amount: ₹" + totalPrice);

    cart = [];
    updateCart();
}