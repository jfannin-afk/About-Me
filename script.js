const form = document.querySelector("#contact-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameIsValid = nameInput.value.trim() !== "";
    const emailIsValid =
      emailInput.value.trim() !== "" && emailInput.checkValidity();

    nameError.textContent = nameIsValid
      ? ""
      : "Please enter your name.";

    if (emailInput.value.trim() === "") {
      emailError.textContent = "Please enter your email address.";
    } else if (!emailIsValid) {
      emailError.textContent = "Please enter a valid email address.";
    } else {
      emailError.textContent = "";
    }

    nameInput.setAttribute("aria-invalid", String(!nameIsValid));
    emailInput.setAttribute("aria-invalid", String(!emailIsValid));

    if (!nameIsValid) {
      nameInput.focus();
    } else if (!emailIsValid) {
      emailInput.focus();
    }
  });

  nameInput.addEventListener("input", function () {
    if (nameInput.value.trim() !== "") {
      nameError.textContent = "";
      nameInput.setAttribute("aria-invalid", "false");
    }
  });

  emailInput.addEventListener("input", function () {
    const emailIsValid =
      emailInput.value.trim() !== "" && emailInput.checkValidity();

    if (emailIsValid) {
      emailError.textContent = "";
      emailInput.setAttribute("aria-invalid", "false");
    }
  });
}

const toggleButton = document.querySelector("#toggle-projects");
const projectDetails = document.querySelector("#project-details");

if (toggleButton && projectDetails) {
  toggleButton.addEventListener("click", function () {
    const isExpanded =
      toggleButton.getAttribute("aria-expanded") === "true";

    projectDetails.hidden = isExpanded;
    toggleButton.setAttribute("aria-expanded", String(!isExpanded));
    toggleButton.textContent = isExpanded
      ? "Show project details"
      : "Hide project details";
  });
}
const messageButton = document.querySelector("#message-button");

if (messageButton) {
  messageButton.addEventListener("click", function () {
    document.querySelector("#message-copy").textContent =
      "Thanks for exploring my portfolio!";
  });
}

const styleInput = document.querySelector("#style-input");

if (styleInput) {
  const stylePreview = document.querySelector("#style-preview");

  styleInput.addEventListener("input", function () {
    const hasText = styleInput.value.trim() !== "";
    styleInput.style.backgroundColor = hasText ? "#E0FFFF" : "white";
    styleInput.style.border = hasText
      ? "3px solid #243447"
      : "1px solid #243447";
    stylePreview.textContent = hasText
      ? styleInput.value
      : "Your text preview will appear here.";
  });
}

const ideaForm = document.querySelector("#idea-form");

if (ideaForm) {
  const ideaInput = document.querySelector("#idea-input");
  const ideaList = document.querySelector("#idea-list");

  ideaForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const ideaText = ideaInput.value.trim();
    if (ideaText === "") return;

    const item = document.createElement("li");
    item.textContent = ideaText;
    ideaList.appendChild(item);

    ideaInput.value = "";
    ideaInput.focus();
  });
}
