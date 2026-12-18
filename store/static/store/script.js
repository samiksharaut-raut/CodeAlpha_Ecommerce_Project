
let cart = [];
let totalPrice = 0;

function showMessage(id, price, name) {
    cart.push({
        product_id: id,
        name: name,
       price: parseFloat(price),
        quantity: 1
    });

    updateCart();
    alert("Product added to cart successfully!");
}

function updateCart() {
    totalPrice = 0;

    document.getElementById("cart-count").innerText = cart.length;

    cart.forEach(function(item) {
        totalPrice += item.price * item.quantity;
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

function prepareOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return false;
    }

    document.getElementById("order-cart").value =
        JSON.stringify(cart.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity
        })));

    return true;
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
