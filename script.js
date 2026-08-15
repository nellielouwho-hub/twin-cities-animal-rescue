const interestOptions = [
    {
        id: "adopt",
        label: "Adopt",
        message: "You chose adoption. Visit our Services page to learn how to start the adoption process."
    },
    {
        id: "foster",
        label: "Foster",
        message: "You chose fostering. A temporary home can make a big difference for a rescue animal."
    },
    {
        id: "volunteer",
        label: "Volunteer",
        message: "You chose volunteering. Your time can help with animal care, events, and community outreach."
    }
];

const storageKeys = {
    interest: "tcRescueInterest",
    visitorName: "tcRescueVisitorName"
};

const validationMessages = {
    nameRequired: "Please enter your name.",
    nameShort: "Your name must be at least 2 characters long.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address.",
    messageRequired: "Please enter a short message.",
    messageShort: "Your message must be at least 10 characters long."
};

function findInterestById(id) {
    return interestOptions.find(option => option.id === id);
}

function displayInterest(option, remembered = false) {
    const result = document.getElementById("interest-result");

    if (!result || !option) {
        return;
    }

    const savedText = remembered
        ? '<span class="saved-note">We remembered your choice.</span> '
        : '<span class="saved-note">Choice saved.</span> ';

    result.innerHTML = savedText + option.message;
}

function saveInterest(interestId) {
    localStorage.setItem(storageKeys.interest, interestId);
}

function handleInterestClick(event) {
    const interestId = event.currentTarget.dataset.interest;
    const option = findInterestById(interestId);

    if (!option) {
        return;
    }

    saveInterest(interestId);
    displayInterest(option);
}

function setupInterestTracker() {
    const buttons = document.querySelectorAll(".interest-button");

    if (buttons.length === 0) {
        return;
    }

    buttons.forEach(button => {
        button.addEventListener("click", handleInterestClick);
    });

    const savedInterest = localStorage.getItem(storageKeys.interest);
    const savedOption = findInterestById(savedInterest);

    if (savedOption) {
        displayInterest(savedOption, true);
    }
}

function showFieldError(field, errorElement, message) {
    field.classList.add("input-error");
    errorElement.textContent = message;
}

function clearFieldError(field, errorElement) {
    field.classList.remove("input-error");
    errorElement.textContent = "";
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function validateContactForm(event) {
    const form = event.currentTarget;
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const successMessage = document.getElementById("form-success");

    let isValid = true;

    clearFieldError(nameField, nameError);
    clearFieldError(emailField, emailError);
    clearFieldError(messageField, messageError);
    successMessage.textContent = "";

    const nameValue = nameField.value.trim();
    const emailValue = emailField.value.trim();
    const messageValue = messageField.value.trim();

    if (nameValue === "") {
        showFieldError(nameField, nameError, validationMessages.nameRequired);
        isValid = false;
    } else if (nameValue.length < 2) {
        showFieldError(nameField, nameError, validationMessages.nameShort);
        isValid = false;
    }

    if (emailValue === "") {
        showFieldError(emailField, emailError, validationMessages.emailRequired);
        isValid = false;
    } else if (!isValidEmail(emailValue)) {
        showFieldError(emailField, emailError, validationMessages.emailInvalid);
        isValid = false;
    }

    if (messageValue === "") {
        showFieldError(messageField, messageError, validationMessages.messageRequired);
        isValid = false;
    } else if (messageValue.length < 10) {
        showFieldError(messageField, messageError, validationMessages.messageShort);
        isValid = false;
    }

    if (!isValid) {
        event.preventDefault();
        return;
    }

    event.preventDefault();
    localStorage.setItem(storageKeys.visitorName, nameValue);
    successMessage.textContent = "Thanks, " + nameValue + "! Your form passed the checks and your name was saved for your next visit.";
}

function loadSavedName() {
    const nameField = document.getElementById("name");

    if (!nameField) {
        return;
    }

    const savedName = localStorage.getItem(storageKeys.visitorName);

    if (savedName) {
        nameField.value = savedName;
    }
}

function setupContactForm() {
    const form = document.getElementById("interest-form");

    if (!form) {
        return;
    }

    loadSavedName();
    form.addEventListener("submit", validateContactForm);
}

document.addEventListener("DOMContentLoaded", function () {
    setupInterestTracker();
    setupContactForm();
});
