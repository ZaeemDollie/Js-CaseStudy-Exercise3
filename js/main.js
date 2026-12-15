
let loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let username = document.getElementById("uname").value.trim();
        let password = document.getElementById("pwd").value;

        let modal = document.querySelector(".modal");
        let modalMessage = modal.querySelector("p");

        if (username === "") {
            modalMessage.textContent = "Please enter your username.";
            modal.style.display = "block";
        }

        else if (password === "") {
            modalMessage.textContent = "Please enter your password.";
            modal.style.display = "block";
        }

       else if (username === "admin" && password === "password123") {

       modal.style.display = "none";

       window.location.assign("./index.html");

        }

        else {

            modalMessage.textContent = "Incorrect username or password.";
            modal.style.display = "block";

        }

    });

}

function dismissModal() {

    let modal = document.querySelector(".modal");

    if (modal) {
        modal.style.display = "none";
    }

}

function toggleNav() {

    let sidebar = document.querySelector(".nav-sidebar");
    let toggleButton = document.querySelector(".btn-toggle-nav");

    if (sidebar && toggleButton) {

        sidebar.classList.toggle("active");
        toggleButton.classList.toggle("active");

    }

}
