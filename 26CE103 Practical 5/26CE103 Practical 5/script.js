document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let dob = document.getElementById("dob").value;

    let valid = true;

    // Regular Expressions
    let namePattern = /^[A-Za-z ]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[0-9]{10}$/;

    // Name validation
    if (name === "" || !namePattern.test(name)) {
        document.getElementById("nameError").innerHTML =
            "Please enter a valid name";
        valid = false;
    } else {
        document.getElementById("nameError").innerHTML = "";
    }

    // Email validation
    if (email === "" || !emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email";
        valid = false;
    } else {
        document.getElementById("emailError").innerHTML = "";
    }

    // Mobile validation
    if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").innerHTML =
            "Enter a valid 10-digit mobile number";
        valid = false;
    } else {
        document.getElementById("mobileError").innerHTML = "";
    }
    // Date validation
    if (dob === "") {
        document.getElementById("dobError").innerHTML =
            "Please select your date of birth";
        valid = false;
    } else {
        document.getElementById("dobError").innerHTML = "";
    }

    // Final result
    if (valid) {
        alert("Registration successful!");
        document.getElementById("registrationForm").reset();
    }
});