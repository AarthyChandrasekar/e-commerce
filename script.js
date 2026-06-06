let cart =
JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cart-count").innerText =
cart.length;

displayCart();

fetch("http://localhost:5000/products")
.then(response => response.json())
.then(products => {

    const productsDiv =
    document.getElementById("products");

    productsDiv.innerHTML = "";

    products.forEach(product => {

        productsDiv.innerHTML += `
            <div class="product-card">

                <img
                    src="images/${product.image}"
                    alt="${product.name}"
                >

                <h2>${product.name}</h2>

                <p>₹${product.price}</p>

                <button
                    onclick="addToCart(
                        '${product.name}',
                        ${product.price}
                    )"
                >
                    Add To Cart
                </button>

            </div>
        `;
    });

})
.catch(error => {
    console.log(error);
});

function addToCart(name, price) {

    cart.push({
        name,
        price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    document.getElementById("cart-count").innerText =
    cart.length;

    displayCart();

    alert(name + " added to cart");
}

function displayCart() {

    const cartItems =
    document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += Number(item.price);

        cartItems.innerHTML += `
            <li>
                ${item.name}
                - ₹${item.price}

                <button
                    onclick="removeItem(${index})"
                >
                    Remove
                </button>
            </li>
        `;
    });

    document.getElementById("total").innerText =
    total;
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    document.getElementById("cart-count").innerText =
    cart.length;

    displayCart();
}

function checkout() {

    if(cart.length === 0){

        alert("Cart is Empty");

        return;
    }

    const email =
    prompt("Enter your email");

    fetch(
        "http://localhost:5000/order",
        {
            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
                email,
                cart
            })
        }
    )
    .then(res => res.text())
    .then(data => {

        alert(data);

        cart = [];

        localStorage.removeItem("cart");

        document.getElementById(
            "cart-count"
        ).innerText = 0;

        document.getElementById(
            "cart-items"
        ).innerHTML = "";

        document.getElementById(
            "total"
        ).innerText = 0;
    });
}

document
.getElementById("search")
.addEventListener(
    "keyup",
    function () {

        let value =
        this.value.toLowerCase();

        let cards =
        document.querySelectorAll(
            ".product-card"
        );

        cards.forEach(card => {

            let name =
            card.querySelector("h2")
            .textContent
            .toLowerCase();

            if(
                name.includes(value)
            ){
                card.style.display =
                "block";
            }
            else{
                card.style.display =
                "none";
            }

        });

    }
);