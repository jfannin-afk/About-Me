const form = document.querySelector("#contact-form");
if (form) {
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  let hasError = false;
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    hasError = true;
  } else {
    nameError.textContent = "";
  }
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Please enter a valid email address.";
    hasError = true;
  } else {
    emailError.textContent = ""; 
  }
  if (hasError) return;
  });
}

const toggleButton = document.querySelector("#toggle-projects");
const projectDetails = document.querySelector("#project-details");
if (toggleButton && projectDetails) {
  toggleButton.addEventListener("click", function () {
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
    projectDetails.hidden = isExpanded;
    toggleButton.setAttribute("aria-expanded", String(!isExpanded) );
    toggleButton.textContent = isExpanded
    ? "Show project details"
      : "Hide project details";
  });
}
