const form1 = document.getElementById("form1");
const errorMessages = document.getElementById("errorMessages");

const weakPasswords = ["password", "123456", "admin", "qwerty"];

form1.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMessages.innerHTML = "";

  const username = form1.elements.username.value.trim();
  const email = form1.elements.email.value.trim().toLowerCase();
  const password = form1.elements.password.value;

  // Username validation
  if (username === "") {
    showError("Username is required.");
    return;
  }

  // Email validation
  if (email === "" || !isValidEmail(email)) {
    showError("Please enter a valid email address.");
    return;
  }

  // Weak password check
  if (weakPasswords.includes(password.toLowerCase())) {
    showError("Password is too common. Choose a stronger password.");
    return;
  }

  // Strong password validation
  if (!isStrongPassword(password)) {
    showError(
      "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
    );
    return;
  }

  alert("Registration successful 🎉");
  form1.reset();
});

// -------- REAL-TIME VALIDATION --------
form1.addEventListener("input", () => {
  errorMessages.innerHTML = "";
});

// -------- HELPER FUNCTIONS --------
function showError(message) {
  errorMessages.innerHTML = `<p style="color:red;">${message}</p>`;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(password) {
  return /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/.test(password);
}
