const form = document.getElementById("applicationForm");
const steps = document.querySelectorAll(".form-step");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const dynamicFields = document.getElementById("dynamicFields");
const dynamicStepText = document.getElementById("dynamicStepText");
const summaryBox = document.getElementById("summaryBox");

let currentStep = 1;
let stepThreeData = {
  motivation: "",
  passportNumber: "",
  travelPurpose: "",
  budgetConfirmed: false
};

function showStep(stepNumber) {
  steps.forEach((step, index) => {
    if (index === stepNumber - 1) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });

  progressText.textContent = `Step ${stepNumber} of 4`;
  progressFill.style.width = `${stepNumber * 25}%`;

  if (stepNumber === 1) {
    prevBtn.classList.add("hidden");
  } else {
    prevBtn.classList.remove("hidden");
  }

  if (stepNumber === 4) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }

  if (stepNumber === 3) {
    renderDynamicFields();
  }

  if (stepNumber === 4) {
    renderSummary();
  }
}

function getSelectedCategory() {
  const selectedOption = document.querySelector('input[name="category"]:checked');
  return selectedOption ? selectedOption.value : "";
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateStepOne() {
  let isValid = true;
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const countryInput = document.getElementById("country");
  const fullNameError = document.getElementById("fullNameError");
  const emailError = document.getElementById("emailError");
  const countryError = document.getElementById("countryError");
  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const country = countryInput.value;

  fullNameInput.classList.remove("input-error");
  emailInput.classList.remove("input-error");
  countryInput.classList.remove("input-error");

  fullNameError.textContent = "";
  emailError.textContent = "";
  countryError.textContent = "";

  if (!fullName) {
    fullNameInput.classList.add("input-error");
    fullNameError.textContent = "Full name is required.";
    isValid = false;
  }

  if (!email) {
    emailInput.classList.add("input-error");
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!isEmailValid(email)) {
    emailInput.classList.add("input-error");
    emailError.textContent = "Enter a valid email address, for example name@email.com.";
    isValid = false;
  }

  if (!country) {
    countryInput.classList.add("input-error");
    countryError.textContent = "Please select your country.";
    isValid = false;
  }

  return isValid;
}

function validateStepTwo() {
  const category = getSelectedCategory();
  const categoryError = document.getElementById("categoryError");

  categoryError.textContent = "";

  if (!category) {
    categoryError.textContent = "Please select one category to continue.";
    return false;
  }

  return true;
}

function saveStepThreeData() {
  const motivation = document.getElementById("motivation");
  const passportNumber = document.getElementById("passportNumber");
  const travelPurpose = document.getElementById("travelPurpose");
  const budgetConfirmed = document.getElementById("budgetConfirmed");

  if (motivation) {
    stepThreeData.motivation = motivation.value;
  }

  if (passportNumber) {
    stepThreeData.passportNumber = passportNumber.value;
  }

  if (travelPurpose) {
    stepThreeData.travelPurpose = travelPurpose.value;
  }

  if (budgetConfirmed) {
    stepThreeData.budgetConfirmed = budgetConfirmed.checked;
  }
}

function renderDynamicFields() {
  const category = getSelectedCategory();
  saveStepThreeData();
  dynamicFields.innerHTML = "";

  if (category === "Fully Funded") {
    dynamicStepText.textContent = "Write a short reason for requesting funding.";
    dynamicFields.innerHTML = `
      <div class="field-group full-width">
        <label for="motivation">Motivation</label>
        <textarea id="motivation" name="motivation" placeholder="Why are you applying for full support?">${stepThreeData.motivation}</textarea>
        <p class="error-message" id="motivationError"></p>
      </div>
    `;
  }

  if (category === "Invitation Letter") {
    dynamicStepText.textContent = "Add the details needed for the invitation letter.";
    dynamicFields.innerHTML = `
      <div class="field-group">
        <label for="passportNumber">Passport Number</label>
        <input type="text" id="passportNumber" name="passportNumber" value="${stepThreeData.passportNumber}">
        <p class="error-message" id="passportNumberError"></p>
      </div>
      <div class="field-group">
        <label for="travelPurpose">Purpose of travel</label>
        <input type="text" id="travelPurpose" name="travelPurpose" value="${stepThreeData.travelPurpose}">
        <p class="error-message" id="travelPurposeError"></p>
      </div>
    `;
  }

  if (category === "Self-Funded") {
    dynamicStepText.textContent = "Confirm that you can cover your own costs.";
    dynamicFields.innerHTML = `
      <div class="field-group full-width">
        <label class="checkbox-row">
          <input type="checkbox" id="budgetConfirmed" name="budgetConfirmed" ${stepThreeData.budgetConfirmed ? "checked" : ""}>
          <span>I confirm that I will manage my own budget for this trip.</span>
        </label>
        <p class="error-message" id="budgetConfirmedError"></p>
      </div>
    `;
  }
}

function validateStepThree() {
  const category = getSelectedCategory();
  let isValid = true;
  saveStepThreeData();

  if (category === "Fully Funded") {
    const motivationInput = document.getElementById("motivation");
    const motivationError = document.getElementById("motivationError");

    motivationInput.classList.remove("input-error");
    motivationError.textContent = "";

    if (!stepThreeData.motivation.trim()) {
      motivationInput.classList.add("input-error");
      motivationError.textContent = "Please add a short motivation.";
      isValid = false;
    }
  }

  if (category === "Invitation Letter") {
    const passportInput = document.getElementById("passportNumber");
    const travelPurposeInput = document.getElementById("travelPurpose");
    const passportError = document.getElementById("passportNumberError");
    const travelPurposeError = document.getElementById("travelPurposeError");

    passportInput.classList.remove("input-error");
    travelPurposeInput.classList.remove("input-error");
    passportError.textContent = "";
    travelPurposeError.textContent = "";

    if (!stepThreeData.passportNumber.trim()) {
      passportInput.classList.add("input-error");
      passportError.textContent = "Passport number is required.";
      isValid = false;
    }

    if (!stepThreeData.travelPurpose.trim()) {
      travelPurposeInput.classList.add("input-error");
      travelPurposeError.textContent = "Please enter the purpose of travel.";
      isValid = false;
    }
  }

  if (category === "Self-Funded") {
    const errorText = document.getElementById("budgetConfirmedError");

    if (errorText) {
      errorText.textContent = "";
    }

    if (!stepThreeData.budgetConfirmed) {
      if (errorText) {
        errorText.textContent = "Please confirm that you can cover your budget.";
      }
      isValid = false;
    }
  }

  return isValid;
}

function collectFormData() {
  const category = getSelectedCategory();

  const formData = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    country: document.getElementById("country").value,
    category
  };

  if (category === "Fully Funded") {
    formData.motivation = stepThreeData.motivation.trim();
  }

  if (category === "Invitation Letter") {
    formData.passportNumber = stepThreeData.passportNumber.trim();
    formData.travelPurpose = stepThreeData.travelPurpose.trim();
  }

  if (category === "Self-Funded") {
    formData.budgetConfirmed = stepThreeData.budgetConfirmed;
  }

  return formData;
}

function renderSummary() {
  const formData = collectFormData();
  const summaryItems = [
    { label: "Full Name", value: formData.fullName },
    { label: "Email", value: formData.email },
    { label: "Country", value: formData.country },
    { label: "Category", value: formData.category }
  ];

  if (formData.category === "Fully Funded") {
    summaryItems.push({ label: "Motivation", value: formData.motivation });
  }

  if (formData.category === "Invitation Letter") {
    summaryItems.push({ label: "Passport Number", value: formData.passportNumber });
    summaryItems.push({ label: "Purpose of Travel", value: formData.travelPurpose });
  }

  if (formData.category === "Self-Funded") {
    summaryItems.push({
      label: "Budget Confirmation",
      value: formData.budgetConfirmed ? "Confirmed" : "Not confirmed"
    });
  }

  summaryBox.innerHTML = summaryItems
    .map((item) => {
      return `
        <div class="summary-item">
          <strong>${item.label}</strong>
          <span>${item.value || "-"}</span>
        </div>
      `;
    })
    .join("");
}

nextBtn.addEventListener("click", () => {
  if (currentStep === 1) {
    if (!validateStepOne()) {
      return;
    }
  }

  if (currentStep === 2) {
    if (!validateStepTwo()) {
      return;
    }
  }

  if (currentStep === 3) {
    if (!validateStepThree()) {
      return;
    }
  }

  if (currentStep < 4) {
    currentStep += 1;
    showStep(currentStep);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentStep > 1) {
    currentStep -= 1;
    showStep(currentStep);
  }
});

document.querySelectorAll('input[name="category"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.getElementById("categoryError").textContent = "";
  });
});

["fullName", "email", "country"].forEach((fieldId) => {
  const field = document.getElementById(fieldId);
  field.addEventListener("input", () => {
    const errorText = document.getElementById(`${fieldId}Error`);
    field.classList.remove("input-error");
    errorText.textContent = "";
  });

  field.addEventListener("change", () => {
    const errorText = document.getElementById(`${fieldId}Error`);
    field.classList.remove("input-error");
    errorText.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateStepThree()) {
    currentStep = 3;
    showStep(currentStep);
    return;
  }

  const formData = collectFormData();

  // Save form data in browser
  localStorage.setItem("applicationFormData", JSON.stringify(formData));

  // Go to thank you page
  window.location.href = "thank-you.html";
});

showStep(currentStep);
