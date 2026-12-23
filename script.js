
let password = "";
const correctPassword = "0613";

function press(number) {
    if (password.length >= 4) return;

    password += number;
    updatePassword();

    if (password.length === 4) {
        setTimeout(checkPassword, 300);
    }
}

function updatePassword() {
    document.getElementById("passwordBox").textContent =
        "● ".repeat(password.length);
}

function clearPass() {
    password = "";
    updatePassword();
    document.getElementById("error").textContent = "";
}

function checkPassword() {
    if (password === correctPassword) {
        document.getElementById("lockScreen").classList.add("hidden");
        document.getElementById("homeScreen").classList.remove("hidden");
    } else {
        document.getElementById("error").textContent =
            "Wrong password! Try again ❤️";
        password = "";
        updatePassword();
    }
}

function showSection(section) {
    document.getElementById("homeScreen").classList.add("hidden");
    document.getElementById(section).classList.remove("hidden");
}

function goHome() {
    document.getElementById("message").classList.add("hidden");
    document.getElementById("gallery").classList.add("hidden");
    document.getElementById("homeScreen").classList.remove("hidden");
}
