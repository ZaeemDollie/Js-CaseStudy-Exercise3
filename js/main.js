const loginForm = document.getElementById("login-form");

function showModal(message) {
    const modal = document.querySelector(".modal");
    if (!modal) return;

    const modalMessage = modal.querySelector("p");
    if (modalMessage) {
        modalMessage.textContent = message;
    }
    modal.style.display = "block";
}

function dismissModal() {
    const modal = document.querySelector(".modal");
    if (modal) {
        modal.style.display = "none";
    }
}

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const unameInput = document.getElementById("uname");
        const pwdInput = document.getElementById("pwd");

        const username = unameInput ? unameInput.value.trim() : "";
        const password = pwdInput ? pwdInput.value : "";

        if (username === "") {
            showModal("Please enter your username.");
            return;
        }

        if (password === "") {
            showModal("Please enter your password.");
            return;
        }

        // Demo-only check: replace with a backend/API request in production
        if (username === "admin" && password === "password123") {
            dismissModal();
            window.location.assign("./index.html");
            return;
        }

        showModal("Incorrect username or password.");
    });
}

function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleButton = document.querySelector(".btn-toggle-nav");

    if (sidebar && toggleButton) {
        const isOpen = sidebar.classList.toggle("active");
        toggleButton.classList.toggle("active", isOpen);
        toggleButton.setAttribute("aria-expanded", String(isOpen));
    }
}