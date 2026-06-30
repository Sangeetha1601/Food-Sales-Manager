function login() {

    const username =
        document.getElementById("username");

    const password =
        document.getElementById("password");

    if (!username || !password) {
        alert("Input fields not found");
        return;
    }

    if (
        username.value === "admin" &&
        password.value === "admin123"
    ) {
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Username or Password");
    }
}