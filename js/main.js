document.getElementById("login-form").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("uname").value.trim();
    let password = document.getElementById("pwd").value;

    let modal = document.querySelector(".modal");
    let modalMessage = modal.querySelector("p");

    if (username === "") {
        modalMessage.textContent = "Please enter your username.";
        modal.style.display = "block";
    }
    else if (username.length < 3) {
        modalMessage.textContent = "Username must be at least 3 characters.";
        modal.style.display = "block";
    }
    else if (password === "") {
        modalMessage.textContent = "Please enter your password.";
        modal.style.display = "block";
    }
    else if (password.length < 8) {
        modalMessage.textContent = "Password must be at least 8 characters.";
        modal.style.display = "block";
    }
    else {
        modal.style.display = "none";
        alert("Form validated successfully!");
    }

});

function dismissModal() {
    document.querySelector(".modal").style.display = "none";
}