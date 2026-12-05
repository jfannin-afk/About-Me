const form = document.querySelector("#contact-form");

if (form) {
  const fields = [
    { input: document.querySelector("#name"), error: document.querySelector("#name-error"), label: "your name" },
    { input: document.querySelector("#email"), error: document.querySelector("#email-error"), label: "your email address" },
    { input: document.querySelector("#subject"), error: document.querySelector("#subject-error"), label: "a subject" },
    { input: document.querySelector("#message"), error: document.querySelector("#message-error"), label: "a message" }
  ];
  const status = document.querySelector("#form-status");

  function validateField(field) {
    const { input, error, label } = field;
    let message = "";
    if (input.value.trim() === "") {
      message = "Please enter " + label + ".";
    } else if (!input.checkValidity()) {
      message = "Please enter a valid email address.";
    }
    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return message === "";
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.value.trim() !== "" || field.error.textContent !== "") validateField(field);
      status.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    const invalidFields = fields.filter((field) => !validateField(field));
    if (invalidFields.length > 0) {
      invalidFields[0].input.focus();
      return;
    }
    status.textContent = "Thanks! This portfolio demo does not send messages yet.";
    form.reset();
    fields.forEach(({ input }) => input.removeAttribute("aria-invalid"));
  });
}

const toggleButton = document.querySelector("#toggle-projects");
const projectDetails = document.querySelector("#project-details");
if (toggleButton && projectDetails) {
  toggleButton.addEventListener("click", function () {
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
    projectDetails.hidden = isExpanded;
    toggleButton.setAttribute("aria-expanded", String(!isExpanded));
    toggleButton.textContent = isExpanded ? "Show project details" : "Hide project details";
  });
}

const messageButton = document.querySelector("#message-button");
if (messageButton) {
  messageButton.addEventListener("click", function () {
    document.querySelector("#message-copy").textContent = "Thanks for exploring my portfolio!";
  });
}

const styleInput = document.querySelector("#style-input");
if (styleInput) {
  const stylePreview = document.querySelector("#style-preview");
  styleInput.addEventListener("input", function () {
    const hasText = styleInput.value.trim() !== "";
    styleInput.style.backgroundColor = hasText ? "#E0FFFF" : "white";
    styleInput.style.border = hasText ? "3px solid #243447" : "1px solid #243447";
    stylePreview.textContent = hasText ? styleInput.value : "Your text preview will appear here.";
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

const catFactButton = document.querySelector("#cat-fact-button");
if (catFactButton) {
  const catFactResult = document.querySelector("#cat-fact-result");
  catFactButton.addEventListener("click", async () => {
    catFactButton.disabled = true;
    catFactResult.textContent = "Loading a cat fact…";
    try {
      const response = await fetch("https://catfact.ninja/fact?max_length=150");
      if (!response.ok) throw new Error("The cat fact service is unavailable.");
      const data = await response.json();
      catFactResult.textContent = data.fact;
    } catch (error) {
      catFactResult.textContent = "Sorry, I couldn't load a cat fact. Please try again.";
    } finally {
      catFactButton.disabled = false;
    }
  });
}
