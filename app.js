// form submission validation
document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();
  // Input values
  const name = document.getElementById("name").value.trim();
  const password = document.getElementById("password").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // Error message elements
  const nameError = document.getElementById("nameError");
  const passwordError = document.getElementById("passwordError");
  const phoneError = document.getElementById("phoneError");

  let isValid = true;

  // Clear previous error messages
  nameError.textContent = "";
  passwordError.textContent = "";
  phoneError.textContent = "";

  // Name validation
  if (name.length < 5) {
    nameError.textContent = "Name must be at least 5 characters long.";
    isValid = false;
  }

  // Password validation
  const passwordPattern =
    /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
  if (!passwordPattern.test(password)) {
    passwordError.textContent =
      "Password must be above 6 characters long and include letters, numbers, and special characters.";
    isValid = false;
  }

  // Phone number validation
  const phonePattern = /^\d{8}$/;
  if (!phonePattern.test(phone)) {
    phoneError.textContent = "Phone number must be exactly 8 digits.";
    isValid = false;
  }
  // If all validations pass, submit the form
  if (isValid) {
    alert("Form submitted successfully!");
    this.reset();
  }
});