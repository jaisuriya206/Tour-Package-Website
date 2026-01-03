function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all the fields");
    } else {
        alert("Signup Successful! Welcome to TravelGo ✈️");
        window.location.href = "login.html"; 
    }
}
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("loginpassword").value;

    if (username === "" || password === "") {
        alert("Please enter username and password");
    } else {
        alert("Login Successful! Enjoy your holiday");
        window.location.href = "index.html"; 
    }
}
