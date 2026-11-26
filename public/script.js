// ======================================================
// PRODUCTS
// ======================================================
//Use these codes to run javascript inside the browser

let products = [];

async function loadProducts() {
    try{
        const response= await fetch("/api/products");

        if(!response.ok){
            throw new Error("Failed to load products");

        }
        const data= await response.json();
        products =data;
        renderProducts();

    }

    catch(error){
        console.log("Error:",error.message)
    }


}

// ======================================================
// CART STATE
// ======================================================

let cart = [];

const discountPercent = 10;

const taxPercent = 8;


// ======================================================
// GET PRODUCT
// ======================================================

function getProductById(id) {

    for (let product of products) {

        if (product.id === id) {

            return product;

        }

    }
    

    return null;

    //return products.find(item => item.id === id) || null;

}


// ======================================================
// ADD TO CART
// ======================================================

function addToCart(id) {

    const product = getProductById(id);

    if (product === null) {

        return;

    }

    for (let item of cart) {

        if (item.id === id) {

            item.quantity++;

            updateCartUI();

            return;

        }

    }

    cart.push({

        id: product.id,

        name: product.name,

        price: product.price,

        image: product.image,

        quantity: 1

    });

    updateCartUI();

}


// ======================================================
// INCREASE QUANTITY
// ======================================================

function increaseQuantity(id) {

    for (let item of cart) {

        if (item.id === id) {

            item.quantity++;

            updateCartUI();

            return;

        }

    }

}


// ======================================================
// DECREASE QUANTITY
// ======================================================

function decreaseQuantity(id) {

    for (let item of cart) {

        if (item.id === id) {

            item.quantity--;

            if (item.quantity <= 0) {

                removeFromCart(id);

            }

            else {

                updateCartUI();

            }

            return;

        }

    }

}


// ======================================================
// REMOVE FROM CART
// ======================================================

function removeFromCart(id) {

    const remaining = [];

    for (let item of cart) {

        if (item.id !== id) {

            remaining.push(item);

        }

    }

    cart = remaining;

    updateCartUI();

}


// ======================================================
// CLEAR CART
// ======================================================

function clearCart() {

    if (cart.length === 0) {

        return;

    }

    const confirmed = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (!confirmed) {

        return;

    }

    cart = [];

    updateCartUI();

}


// ======================================================
// CALCULATE SUBTOTAL
// ======================================================

function calculateSubtotal(cart) {

    let subtotal = 0;

    for (let item of cart) {

        subtotal +=
            item.price *
            item.quantity;

    }

    return subtotal;

}


// ======================================================
// CALCULATE DISCOUNT
// ======================================================

function calculateDiscount(
    subtotal,
    discountPercent
) {

    return (
        subtotal *
        discountPercent
    ) / 100;

}


// ======================================================
// CALCULATE TAX
// ======================================================

function calculateTax(
    amount,
    taxPercent
) {

    return (
        amount *
        taxPercent
    ) / 100;

}


// ======================================================
// CALCULATE TOTAL
// ======================================================

function calculateTotal(
    subtotal,
    discount,
    tax
) {

    return (
        subtotal -
        discount +
        tax
    );

}


// ======================================================
// RENDER PRODUCTS
// ======================================================

function renderProducts() {

    const list =
        document.getElementById(
            "productList"
        );

    list.innerHTML = "";

    for (let product of products) {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "product-card";

        card.innerHTML = `

            <div class="photo">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>

            <h3>
                ${product.name}
            </h3>

            <p class="price">
                $${product.price.toFixed(2)}
            </p>

            <button
                onclick="addToCart(${product.id})"
            >
                Add to Cart
            </button>

        `;

        list.appendChild(card);

    }

}


// ======================================================
// UPDATE CART UI
// ======================================================

function updateCartUI() {

    const list =
        document.getElementById(
            "cartItems"
        );

    list.innerHTML = "";

    let totalUnits = 0;


    // ==================================================
    // EMPTY CART
    // ==================================================

    if (cart.length === 0) {

        list.innerHTML = `

            <p class="empty">
                Your cart is empty.
            </p>

        `;

    }


    // ==================================================
    // CART ITEMS
    // ==================================================

    for (let item of cart) {

        const lineTotal =
            item.price *
            item.quantity;

        totalUnits +=
            item.quantity;

        const row =
            document.createElement(
                "div"
            );

        row.className =
            "cart-row";

        row.innerHTML = `

            <div class="photo">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>

            <div class="info">

                <div class="name">
                    ${item.name}
                </div>

                <div class="price">
                    $${item.price.toFixed(2)}
                </div>

            </div>

            <div class="stepper">

                <button
                    onclick="decreaseQuantity(${item.id})"
                >
                    -
                </button>

                <span class="qty">
                    ${item.quantity}
                </span>

                <button
                    onclick="increaseQuantity(${item.id})"
                >
                    +
                </button>

            </div>

            <span class="line-total">
                $${lineTotal.toFixed(2)}
            </span>

            <button
                class="remove-btn"
                onclick="removeFromCart(${item.id})"
            >
                Remove
            </button>

        `;

        list.appendChild(row);

    }


    // ==================================================
    // CART COUNT
    // ==================================================

    const cartCount =
        document.getElementById(
            "cartCount"
        );

    cartCount.textContent =
        totalUnits;

    if (totalUnits > 0) {

        cartCount.classList.add(
            "visible"
        );

    }

    else {

        cartCount.classList.remove(
            "visible"
        );

    }


    // ==================================================
    // CALCULATIONS
    // ==================================================

    const subtotal =
        calculateSubtotal(cart);

    const discount =
        calculateDiscount(
            subtotal,
            discountPercent
        );

    const afterDiscount =
        subtotal - discount;

    const tax =
        calculateTax(
            afterDiscount,
            taxPercent
        );

    const total =
        calculateTotal(
            subtotal,
            discount,
            tax
        );


    // ==================================================
    // DISPLAY TOTALS
    // ==================================================

    document.getElementById(
        "subtotal"
    ).textContent =
        "$" +
        subtotal.toFixed(2);

    document.getElementById(
        "discount"
    ).textContent =
        "-$" +
        discount.toFixed(2);

    document.getElementById(
        "tax"
    ).textContent =
        "$" +
        tax.toFixed(2);

    document.getElementById(
        "total"
    ).textContent =
        "$" +
        total.toFixed(2);

}


// ======================================================
// CLEAR CART BUTTON
// ======================================================

document
    .getElementById("clearCartBtn")
    .addEventListener(
        "click",
        clearCart
    );


// ======================================================
// CART ICON
// ======================================================

document
    .getElementById("cartIconBtn")
    .addEventListener(
        "click",
        function () {

            document
                .getElementById("cartPanel")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }
    );


// ======================================================
// HAMBURGER MENU
// ======================================================

const menuBtn =
    document.getElementById("menuBtn");

const closeMenu =
    document.getElementById("closeMenu");

const sideMenu =
    document.getElementById("sideMenu");

const menuOverlay =
    document.getElementById("menuOverlay");


// ======================================================
// OPEN MENU
// ======================================================

function openMenu() {

    sideMenu.classList.add("open");

    menuOverlay.classList.add("open");

}


// ======================================================
// CLOSE MENU
// ======================================================

function closeSideMenu() {

    sideMenu.classList.remove("open");

    menuOverlay.classList.remove("open");

}


// ======================================================
// HAMBURGER CLICK
// ======================================================

menuBtn.addEventListener(
    "click",
    openMenu
);


// ======================================================
// CLOSE BUTTON
// ======================================================

closeMenu.addEventListener(
    "click",
    closeSideMenu
);


// ======================================================
// OVERLAY CLICK
// ======================================================

menuOverlay.addEventListener(
    "click",
    closeSideMenu
);


// ======================================================
// MENU LINKS
// ======================================================

const menuLinks =
    document.querySelectorAll(
        ".menu-links a"
    );

for (let link of menuLinks) {

    link.addEventListener(
        "click",
        function () {

            closeSideMenu();

        }
    );

}


// ======================================================
// ESC KEY
// ======================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeSideMenu();

        }

    }
);


// ======================================================
// INITIAL LOAD
// ======================================================

loadProducts();

updateCartUI();