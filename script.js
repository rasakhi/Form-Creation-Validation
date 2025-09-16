document.addEventListener("DOMContentLoaded", function () {
    // Select Form
    const form = document.getElementById("registration-form");
    // Select Feedback Div
    const feedbackDiv = document.getElementById("form-feedback");

    // Listen for submit event
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get user's username
        const username = document.getElementById("username").value.trim();
        // Get user's email
        const email = document.getElementById("email").value.trim();
        // Get user's password
        const password = document.getElementById("password").value.trim();

        // Validation Section
        let isValid = true;
        // Declare array for validation error messages
        const messages = [];
        
        // Username Validation
        if (username.length < 3) {
            isValid = false;
            messages.push("Username is less than 3 characters");
        }

        // Email Validation
        if (!email.includes("@") || !email.includes(".")) {
            isValid = false;
            messages.push("Enter a valid email address");
        }

        // Password Validation
        if (password.length < 8) {
            isValid = false;
            messages.push("Password is too short");
        }

        // Display Feedback
        feedbackDiv.style.display = "block"; // Makes div visible

        if (isValid) {
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.color = "#28a745";
        } else {
            feedbackDiv.innerHTML = messages.join("<br>");
            feedbackDiv.style.color = "#dc3545";
        }
    });
})