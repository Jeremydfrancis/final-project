// Bootstrap form validation
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (form.checkValidity()) {
    success.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  } else {
    form.classList.add("was-validated");
  }
});
