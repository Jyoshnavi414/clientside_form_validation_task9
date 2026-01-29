document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");

  const fields = {
    name: {
      element: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (value) => value.trim().length >= 3,
      message: "Name must be at least 3 characters long.",
    },
    email: {
      element: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      message: "Enter a valid email address.",
    },
    password: {
      element: document.getElementById("password"),
      error: document.getElementById("passwordError"),
      validate: (value) =>
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(value),
      message: "Password must be at least 6 characters and include letters and numbers.",
    },
    confirmPassword: {
      element: document.getElementById("confirmPassword"),
      error: document.getElementById("confirmPasswordError"),
      validate: (value) =>
        value === document.getElementById("password").value,
      message: "Passwords do not match.",
    },
  };

  const validateField = (field) => {
    const value = field.element.value;
    const isValid = field.validate(value);

    field.error.textContent = isValid ? "" : field.message;
    field.element.classList.toggle("error-border", !isValid);
    field.element.classList.toggle("success", isValid);

    return isValid;
  };

  Object.values(fields).forEach((field) => {
    field.element.addEventListener("blur", () => validateField(field));
    field.element.addEventListener("keyup", () => validateField(field));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = Object.values(fields).every((field) =>
      validateField(field)
    );

    if (allValid) {
      alert("Form submitted successfully!");
      form.reset();
      Object.values(fields).forEach((field) => {
        field.element.classList.remove("success", "error-border");
      });
    }
  });
});
