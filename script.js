document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Menu category filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            menuCards.forEach(card => {
                const category = card.dataset.category;

                if (selectedFilter === "all" || category === selectedFilter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // Order buttons select the chosen menu item
    const orderButtons = document.querySelectorAll(".order-btn");
    const orderItem = document.getElementById("orderItem");
    const preorderSection = document.getElementById("preorder");

    orderButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedItem = button.dataset.item;

            if (orderItem && selectedItem) {
                const matchingOption = Array.from(orderItem.options).find(
                    option => option.value === selectedItem
                );

                if (matchingOption) {
                    orderItem.value = selectedItem;
                }
            }

            if (preorderSection) {
                preorderSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Set today's date as the earliest selectable date
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    ["orderDate", "reservationDate"].forEach(id => {
        const dateInput = document.getElementById(id);

        if (dateInput) {
            dateInput.min = localDate;
        }
    });

    // Pre-order form: demonstration only
    const preorderForm = document.getElementById("preorderForm");
    const orderMessage = document.getElementById("orderMessage");

    if (preorderForm) {
        preorderForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!preorderForm.checkValidity()) {
                preorderForm.reportValidity();
                return;
            }

            if (orderMessage) {
                orderMessage.textContent =
                    "Thank you! This is a demo form. Your pre-order has not been sent to the café.";
            }
        });
    }

    // Table reservation form: demonstration only
    const reservationForm = document.getElementById("reservationForm");
    const reservationMessage = document.getElementById("reservationMessage");

    if (reservationForm) {
        reservationForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!reservationForm.checkValidity()) {
                reservationForm.reportValidity();
                return;
            }

            if (reservationMessage) {
                reservationMessage.textContent =
                    "Thank you! This is a demo form. Your table reservation has not been sent to the café.";
            }
        });
    }

    // Automatically update footer year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Handle unavailable menu images gracefully
    document.querySelectorAll(".menu-card img").forEach(image => {
        image.addEventListener("error", () => {
            image.style.display = "none";
            image.parentElement.classList.add("image-fallback");
        });
    });
});