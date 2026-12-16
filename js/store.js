
/* ============================================
   DAYDREAM DIARIES
   ACCOUNT + SHOPPING BAG + PRICE CALCULATIONS
   FRONT-END DEMO VERSION
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 1. STORAGE KEYS
    // ========================================

    const USER_KEY = "dd_current_user";
    const ACCOUNTS_KEY = "dd_demo_accounts";
    const PENDING_KEY = "dd_pending_product";


    // ========================================
    // 2. PRODUCT PRICES
    // ========================================

    const PRICE_BY_ID = {

        // JUNK JOURNALING
        "junk-kit1": 240,
        "junk-kit2": 280,
        "junk-kit3": 320,
        "junk-kit4": 260,
        "junk-kit5": 300,

        // BULLET JOURNALING
        "bullet-kit1": 220,
        "bullet-kit2": 250,
        "bullet-kit3": 290,
        "bullet-kit4": 270,
        "bullet-kit5": 310,

        // ART JOURNALING
        "art-kit1": 260,
        "art-kit2": 300,
        "art-kit3": 340,
        "art-kit4": 320,
        "art-kit5": 380,

        // TRAVEL JOURNALING
        "travel-kit1": 250,
        "travel-kit2": 290,
        "tavel-kit3": 330,
        "travel-kit4": 310,
        "travel-kit5": 350,

        // DAILY JOURNALING
        "daily-kit1": 200,
        "daily-kit2": 230,
        "daily-kit3": 270,
        "daily-kit4": 250,
        "daily-kit5": 290

    };


    // ========================================
    // 3. CURRENCY FORMAT
    // ========================================

    function formatEGP(amount) {

        return new Intl.NumberFormat("en-EG", {
            style: "currency",
            currency: "EGP",
            maximumFractionDigits: 0
        }).format(amount);

    }


    // ========================================
    // 4. STORAGE HELPERS
    // ========================================

    function getUser() {

        try {

            return JSON.parse(
                localStorage.getItem(USER_KEY)
            );

        } catch (error) {

            return null;

        }

    }


    function getAccounts() {

        try {

            return JSON.parse(
                localStorage.getItem(ACCOUNTS_KEY)
            ) || [];

        } catch (error) {

            return [];

        }

    }


    function saveAccounts(accounts) {

        localStorage.setItem(
            ACCOUNTS_KEY,
            JSON.stringify(accounts)
        );

    }


    function getCartKey(user) {

        return `dd_cart_${user.email.toLowerCase()}`;

    }


    // ========================================
    // 5. SHOPPING BAG STORAGE
    // ========================================

    function getCart(user) {

        if (!user || !user.email) {
            return [];
        }

        try {

            const savedCart = JSON.parse(
                localStorage.getItem(getCartKey(user))
            ) || [];


            // UPDATE OLD PRODUCTS WITH CURRENT PRICES

            const updatedCart = savedCart
                .filter(item => PRICE_BY_ID[item.id] !== undefined)
                .map(item => {

                    return {

                        ...item,

                        price: PRICE_BY_ID[item.id],

                        quantity: Math.max(
                            1,
                            Math.floor(Number(item.quantity) || 1)
                        )

                    };

                });


            localStorage.setItem(
                getCartKey(user),
                JSON.stringify(updatedCart)
            );


            return updatedCart;

        } catch (error) {

            console.error("Could not load shopping bag:", error);

            return [];

        }

    }


    function saveCart(user, cart) {

        localStorage.setItem(
            getCartKey(user),
            JSON.stringify(cart)
        );

        updateBagCount();

    }


    // ========================================
    // 6. BAG COUNTER
    // ========================================

    function updateBagCount() {

        const user = getUser();

        let count = 0;

        if (user) {

            const cart = getCart(user);

            count = cart.reduce(
                (total, item) => total + item.quantity,
                0
            );

        }


        document.querySelectorAll(".bag-count").forEach(badge => {

            badge.textContent = count;

        });

    }


    // ========================================
    // 7. NOTIFICATION
    // ========================================

    function showToast(message) {

        let toast = document.getElementById("dd-toast");


        if (!toast) {

            toast = document.createElement("div");

            toast.id = "dd-toast";

            document.body.appendChild(toast);

        }


        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toast.hideTimer);


        toast.hideTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    // ========================================
    // 8. ADD PRODUCT TO BAG
    // ========================================

    function addToBag(product) {

        const user = getUser();


        // CHECK WHETHER THE PRODUCT EXISTS

        if (PRICE_BY_ID[product.id] === undefined) {

            showToast("Sorry, this product is unavailable.");

            return;

        }


        // ALWAYS USE THE PRICE FROM THE PRICE LIST

        product.price = PRICE_BY_ID[product.id];


        // REQUIRE LOGIN BEFORE ADDING

        if (!user) {

            sessionStorage.setItem(
                PENDING_KEY,
                JSON.stringify(product)
            );


            window.location.href = "login.html?redirect=cart";

            return;

        }


        // GET CURRENT USER'S BAG

        const cart = getCart(user);


        // CHECK IF PRODUCT ALREADY EXISTS

        const existingProduct = cart.find(
            item => item.id === product.id
        );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({

                ...product,

                quantity: 1

            });

        }


        // SAVE CHANGES

        saveCart(user, cart);


        showToast(`${product.title} added to your bag!`);

    }


    // ========================================
    // 9. ADD TO BAG BUTTONS
    // ========================================

    document.addEventListener("click", event => {

        const button = event.target.closest("[data-add-to-bag]");

        if (!button) return;


        const product = {

            id: button.dataset.productId,

            title: button.dataset.productTitle,

            category: button.dataset.productCategory,

            categoryName: button.dataset.productCategoryName,

            image: button.dataset.productImage,

            price: Number(button.dataset.productPrice)

        };


        addToBag(product);

    });


    // ========================================
    // 10. COMPLETE SIGN IN
    // ========================================

    function finishSignIn(account) {

        localStorage.setItem(
            USER_KEY,
            JSON.stringify(account)
        );


        // CHECK FOR A PRODUCT WAITING TO BE ADDED

        const pendingProduct = sessionStorage.getItem(PENDING_KEY);


        if (pendingProduct) {

            try {

                const product = JSON.parse(pendingProduct);

                const price = PRICE_BY_ID[product.id];


                if (price !== undefined) {

                    const cart = getCart(account);

                    const existingProduct = cart.find(
                        item => item.id === product.id
                    );


                    if (existingProduct) {

                        existingProduct.quantity += 1;

                    } else {

                        cart.push({

                            ...product,

                            price: price,

                            quantity: 1

                        });

                    }


                    saveCart(account, cart);

                }

            } catch (error) {

                console.error(
                    "Could not restore selected product:",
                    error
                );

            }


            sessionStorage.removeItem(PENDING_KEY);

            window.location.href = "cart.html";

            return;

        }


        // HANDLE REGULAR LOGIN

        const params = new URLSearchParams(
            window.location.search
        );


        if (params.get("redirect") === "cart") {

            window.location.href = "cart.html";

        } else {

            window.location.href = "index.html#shop";

        }

    }


    // ========================================
    // 11. LOGIN FORM
    // ========================================

    const loginForm = document.getElementById("login-form");


    if (loginForm) {

        loginForm.addEventListener("submit", event => {

            event.preventDefault();


            const email = document
                .getElementById("login-email")
                .value
                .trim()
                .toLowerCase();


            const message = document.getElementById(
                "login-message"
            );


            const accounts = getAccounts();


            // FIND REGISTERED ACCOUNT

            const account = accounts.find(
                item => item.email === email
            );


            if (!account) {

                message.textContent =
                    "Account not found. Please create an account first.";

                message.className = "auth-message error";

                return;

            }


            message.textContent = "Welcome back!";

            message.className = "auth-message success";


            finishSignIn(account);

        });

    }


    // ========================================
    // 12. REGISTER FORM
    // ========================================

    const registerForm = document.getElementById(
        "register-form"
    );


    if (registerForm) {

        registerForm.addEventListener("submit", event => {

            event.preventDefault();


            const name = document
                .getElementById("register-name")
                .value
                .trim();


            const email = document
                .getElementById("register-email")
                .value
                .trim()
                .toLowerCase();


            const message = document.getElementById(
                "register-message"
            );


            const accounts = getAccounts();


            // CHECK REQUIRED INFORMATION

            if (!name || !email) {

                message.textContent =
                    "Please complete all the required fields.";

                message.className = "auth-message error";

                return;

            }


            // CHECK DUPLICATE EMAIL

            const alreadyExists = accounts.some(
                item => item.email === email
            );


            if (alreadyExists) {

                message.textContent =
                    "This email already has an account. Please sign in.";

                message.className = "auth-message error";

                return;

            }


            // CREATE ACCOUNT

            const account = {

                name: name,

                email: email

            };


            accounts.push(account);

            saveAccounts(accounts);


            message.textContent =
                "Your account has been created!";

            message.className = "auth-message success";


            finishSignIn(account);

        });

    }


    // ========================================
    // 13. LOGIN / REGISTER TABS
    // ========================================

    const authTabs = document.querySelectorAll(
        ".auth-tabs [data-auth-tab]"
    );


    function switchAuthMode(mode) {

        const loginForm = document.getElementById("login-form");

        const registerForm = document.getElementById(
            "register-form"
        );


        if (!loginForm || !registerForm) return;


        loginForm.hidden = mode !== "login";

        registerForm.hidden = mode !== "register";


        authTabs.forEach(tab => {

            tab.classList.toggle(
                "active",
                tab.dataset.authTab === mode
            );

        });

    }


    document.querySelectorAll("[data-auth-tab]").forEach(button => {

        button.addEventListener("click", () => {

            switchAuthMode(button.dataset.authTab);

        });

    });


    // ========================================
    // 14. SHOPPING BAG PAGE
    // ========================================

    const cartContainer = document.getElementById("cart-items");

    const cartSummary = document.getElementById("cart-summary");


    // SAFE HTML TEXT

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, char => ({

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#39;"

        })[char]);

    }


    // ========================================
    // 15. DISPLAY SHOPPING BAG
    // ========================================

    function renderCart() {

        if (!cartContainer || !cartSummary) return;


        const user = getUser();


        // REQUIRE LOGIN TO VIEW BAG

        if (!user) {

            cartContainer.innerHTML = `

                <div class="cart-empty">

                    <span>♡</span>

                    <h2>Your bag is waiting.</h2>

                    <p>Sign in to see your shopping bag.</p>

                    <a href="login.html?redirect=cart">
                        Sign in to continue ↗
                    </a>

                </div>

            `;


            cartSummary.innerHTML = "";

            return;

        }


        const cart = getCart(user);


        // EMPTY BAG

        if (cart.length === 0) {

            cartContainer.innerHTML = `

                <div class="cart-empty">

                    <span>✿</span>

                    <h2>Your bag is still dreaming.</h2>

                    <p>
                        You haven't added any creative treasures yet.
                    </p>

                    <a href="index.html#shop">
                        Explore the collection ↗
                    </a>

                </div>

            `;


            cartSummary.innerHTML = "";

            return;

        }


        // DISPLAY PRODUCTS

        cartContainer.innerHTML = cart.map(item => {

            const safeId = escapeHTML(item.id);

            const safeTitle = escapeHTML(item.title);

            const safeCategory = escapeHTML(item.categoryName);

            const safeImage = escapeHTML(item.image);


            return `

                <article class="cart-item">

                    <img
                        src="${safeImage}"
                        alt="${safeTitle}"
                        class="cart-item-image"
                    >


                    <div class="cart-item-info">

                        <p>${safeCategory}</p>

                        <h3>${safeTitle}</h3>

                        <span class="cart-unit-price">
                            ${formatEGP(item.price)} each
                        </span>

                        <strong class="cart-line-total">
                            ${formatEGP(item.price * item.quantity)}
                        </strong>

                    </div>


                    <div class="cart-item-actions">

                        <div class="quantity-control">

                            <button
                                type="button"
                                data-cart-action="decrease"
                                data-product-id="${safeId}"
                                aria-label="Decrease quantity"
                            >−</button>


                            <span>${item.quantity}</span>


                            <button
                                type="button"
                                data-cart-action="increase"
                                data-product-id="${safeId}"
                                aria-label="Increase quantity"
                            >+</button>

                        </div>


                        <button
                            type="button"
                            class="remove-item"
                            data-cart-action="remove"
                            data-product-id="${safeId}"
                        >
                            Remove
                        </button>

                    </div>

                </article>

            `;

        }).join("");


        // ====================================
        // CALCULATE TOTALS
        // ====================================


        // TOTAL QUANTITY

        const totalQuantity = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );


        // SUBTOTAL

        const subtotal = cart.reduce(
            (total, item) => total +
                (item.price * item.quantity),
            0
        );


        // SHIPPING IS NOT SET YET

        const shipping = 0;


        // ESTIMATED TOTAL

        const total = subtotal + shipping;


        // ====================================
        // DISPLAY BAG SUMMARY
        // ====================================

        cartSummary.innerHTML = `

            <div class="cart-summary-inner">

                <p>YOUR BAG SUMMARY</p>


                <div class="cart-summary-row">

                    <span>Total Items</span>

                    <span>${totalQuantity}</span>

                </div>


                <div class="cart-summary-row">

                    <span>Subtotal</span>

                    <span>${formatEGP(subtotal)}</span>

                </div>


                <div class="cart-summary-row">

                    <span>Shipping</span>

                    <span>Calculated later</span>

                </div>


                <div class="cart-summary-row cart-total-row">

                    <strong>Estimated Total</strong>

                    <strong>${formatEGP(total)}</strong>

                </div>


                <button
                    type="button"
                    class="checkout-disabled"
                    disabled
                >
                    Checkout coming soon
                </button>


                <p class="cart-summary-note">

                    Shipping is not included in this estimated total.
                    It will be calculated separately.

                </p>


                <a
                    href="index.html#shop"
                    class="continue-shopping"
                >
                    Continue shopping ↗
                </a>

            </div>

        `;

    }


    // ========================================
    // 16. CHANGE QUANTITY / REMOVE PRODUCTS
    // ========================================

    if (cartContainer) {

        cartContainer.addEventListener("click", event => {

            const button = event.target.closest(
                "[data-cart-action]"
            );


            if (!button) return;


            const user = getUser();


            if (!user) {

                window.location.href = "login.html?redirect=cart";

                return;

            }


            const action = button.dataset.cartAction;

            const productId = button.dataset.productId;


            let cart = getCart(user);


            const item = cart.find(
                product => product.id === productId
            );


            if (!item) return;


            // INCREASE QUANTITY

            if (action === "increase") {

                item.quantity += 1;

            }


            // DECREASE QUANTITY

            if (action === "decrease") {

                item.quantity -= 1;

            }


            // REMOVE PRODUCT

            if (
                action === "remove" ||
                item.quantity <= 0
            ) {

                cart = cart.filter(
                    product => product.id !== productId
                );

            }


            saveCart(user, cart);

            renderCart();

        });

    }


    // ========================================
    // 17. SIGN OUT
    // ========================================

    const logoutButton = document.getElementById(
        "logout-button"
    );


    if (logoutButton) {

        logoutButton.addEventListener("click", () => {

            localStorage.removeItem(USER_KEY);

            updateBagCount();

            window.location.href = "index.html";

        });

    }


    // ========================================
    // 18. INITIALIZE
    // ========================================

    updateBagCount();

    renderCart();

});
