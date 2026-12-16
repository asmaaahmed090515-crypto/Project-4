
/* ============================================
   DAYDREAM DIARIES
   COMPLETE WEBSITE SCRIPT
   NAVIGATION + SHOP + PRODUCTS
============================================ */

document.addEventListener("DOMContentLoaded", () => {


    // ========================================
    // 1. NAVIGATION BAR
    // ========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navPanel = document.querySelector(".nav-panel");

    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownToggle = document.querySelector(".nav-dropdown-toggle");


    // MOBILE MENU

    if (menuToggle && navPanel) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navPanel.classList.toggle("is-open");

            menuToggle.classList.toggle("is-active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });


        // CLOSE MENU AFTER CLICKING A LINK

        navPanel.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navPanel.classList.remove("is-open");

                menuToggle.classList.remove("is-active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

                if (dropdown) {
                    dropdown.classList.remove("is-open");
                }

                if (dropdownToggle) {
                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });

        });


        // CLOSE WHEN CLICKING OUTSIDE

        document.addEventListener("click", event => {

            if (
                !navPanel.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navPanel.classList.remove("is-open");

                menuToggle.classList.remove("is-active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

                if (dropdown) {
                    dropdown.classList.remove("is-open");
                }

                if (dropdownToggle) {
                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }

        });


        // CLOSE USING ESCAPE

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navPanel.classList.remove("is-open");

                menuToggle.classList.remove("is-active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

                if (dropdown) {
                    dropdown.classList.remove("is-open");
                }

                if (dropdownToggle) {
                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }

        });


        // RESET MENU WHEN RETURNING TO DESKTOP

        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {

                navPanel.classList.remove("is-open");

                menuToggle.classList.remove("is-active");

                menuToggle.setAttribute("aria-expanded", "false");

                if (dropdown) {
                    dropdown.classList.remove("is-open");
                }

                if (dropdownToggle) {
                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }

        });

    }


    // JOURNALING DROPDOWN

    if (dropdown && dropdownToggle) {

        dropdownToggle.addEventListener("click", () => {

            const isOpen = dropdown.classList.toggle("is-open");

            dropdownToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });

    }



    // ========================================
    // 2. SHOP ELEMENTS
    // ========================================

    const productGrid = document.getElementById("shop-product-grid");

    const searchInput = document.getElementById("shop-search");

    const filterButtons = document.querySelectorAll(".shop-filter");

    const resultsCount = document.getElementById("shop-results");

    const emptyMessage = document.getElementById("shop-empty");

    const resetButton = document.getElementById("reset-shop");


    // Stop shop code if the page has no shop section.

    if (!productGrid) return;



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
    // 4. PRODUCT COLLECTIONS
    // ========================================

    const collections = [

        // JUNK JOURNALING

        {
            key: "junk",

            name: "Junk Journaling",

            images: [
                "junk-kit1.jpg",
                "junk-kit2.jpg",
                "junk-kit3.jpg",
                "junk-kit4.jpg",
                "junk-kit5.jpg"
            ],

            prices: [240, 280, 320, 260, 300]
        },


        // BULLET JOURNALING

        {
            key: "bullet",

            name: "Bullet Journaling",

            images: [
                "bullet-kit1.jpg",
                "bullet-kit2.jpg",
                "bullet-kit3.jpg",
                "bullet-kit4.jpg",
                "bullet-kit5.jpg"
            ],

            prices: [220, 250, 290, 270, 310]
        },


        // ART JOURNALING

        {
            key: "art",

            name: "Art Journaling",

            images: [
                "art-kit1.jpg",
                "art-kit2.jpg",
                "art-kit3.jpg",
                "art-kit4.jpg",
                "art-kit5.jpg"
            ],

            prices: [260, 300, 340, 320, 380]
        },


        // TRAVEL JOURNALING

        {
            key: "travel",

            name: "Travel Journaling",

            images: [
                "travel-kit1.jpg",
                "travel-kit2.jpg",
                "tavel-kit3.jpg",
                "travel-kit4.jpg",
                "travel-kit5.jpg"
            ],

            prices: [250, 290, 330, 310, 350]
        },


        // DAILY JOURNALING

        {
            key: "daily",

            name: "Daily Journaling",

            images: [
                "daily-kit1.jpg",
                "daily-kit2.jpg",
                "daily-kit3.jpg",
                "daily-kit4.jpg",
                "daily-kit5.jpg"
            ],

            prices: [200, 230, 270, 250, 290]
        }

    ];



    // ========================================
    // 5. CREATE ALL 25 PRODUCTS
    // ========================================

    const products = collections.flatMap(collection => {

        return collection.images.map((image, index) => {

            const number = String(index + 1).padStart(2, "0");


            return {

                id: image.replace(".jpg", ""),

                category: collection.key,

                categoryName: collection.name,

                title: `${collection.name} Kit ${number}`,

                image: `Images/${image}`,

                price: collection.prices[index]

            };

        });

    });



    // ========================================
    // 6. DISPLAY PRODUCTS
    // ========================================

    function displayProducts(productList) {

        productGrid.innerHTML = "";


        // UPDATE RESULT COUNT

        if (resultsCount) {

            resultsCount.textContent =
                `${productList.length} ${
                    productList.length === 1
                        ? "kit"
                        : "creative kits"
                }`;

        }


        // SHOW EMPTY MESSAGE WHEN NO RESULTS

        if (emptyMessage) {
            emptyMessage.hidden = productList.length !== 0;
        }

        productGrid.hidden = productList.length === 0;



        // CREATE PRODUCT CARDS

        productList.forEach(product => {

            const card = document.createElement("article");

            card.className =
                `shop-product-card product-${product.category}`;


            card.innerHTML = `

                <!-- PRODUCT IMAGE -->

                <div class="product-image-wrapper">

                    <img

                        src="${product.image}"

                        alt="${product.title}"

                        loading="lazy"

                    >

                    <span class="product-category-tag">

                        ${product.categoryName}

                    </span>

                </div>



                <!-- PRODUCT INFORMATION -->

                <div class="product-info">

                    <p class="product-category-name">

                        ${product.categoryName.toUpperCase()}

                    </p>


                    <h3>${product.title}</h3>


                    <p class="product-price">

                        ${formatEGP(product.price)}

                    </p>



                    <!-- ADD TO BAG BUTTON -->

                    <button

                        class="product-add"

                        type="button"

                        data-add-to-bag

                        data-product-id="${product.id}"

                        data-product-title="${product.title}"

                        data-product-category="${product.category}"

                        data-product-category-name="${product.categoryName}"

                        data-product-image="${product.image}"

                        data-product-price="${product.price}"

                    >

                        <span>Add to bag</span>

                        <span>↗</span>

                    </button>

                </div>

            `;


            productGrid.appendChild(card);

        });

    }



    // ========================================
    // 7. FILTER PRODUCTS
    // ========================================

    let activeCategory = "all";


    function filterProducts() {

        const searchTerm = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";


        const filteredProducts = products.filter(product => {

            // CATEGORY FILTER

            const matchesCategory =

                activeCategory === "all" ||

                product.category === activeCategory;


            // SEARCH FILTER

            const matchesSearch =

                product.title.toLowerCase().includes(searchTerm) ||

                product.categoryName.toLowerCase().includes(searchTerm);


            return matchesCategory && matchesSearch;

        });


        displayProducts(filteredProducts);

    }



    // ========================================
    // 8. CATEGORY FILTER BUTTONS
    // ========================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.filter;


            // UPDATE ACTIVE BUTTON

            filterButtons.forEach(item => {

                const isActive = item === button;

                item.classList.toggle("active", isActive);

                item.setAttribute("aria-pressed", isActive);

            });


            filterProducts();

        });

    });



    // ========================================
    // 9. PRODUCT SEARCH
    // ========================================

    if (searchInput) {

        searchInput.addEventListener("input", filterProducts);

    }



    // ========================================
    // 10. RESET SHOP FILTERS
    // ========================================

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            activeCategory = "all";


            if (searchInput) {
                searchInput.value = "";
            }


            filterButtons.forEach(button => {

                const isActive = button.dataset.filter === "all";

                button.classList.toggle("active", isActive);

                button.setAttribute("aria-pressed", isActive);

            });


            filterProducts();

        });

    }



    // ========================================
    // 11. INITIAL DISPLAY
    // ========================================

    displayProducts(products);


});
