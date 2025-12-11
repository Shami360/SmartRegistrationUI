const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');

const fnameInput = document.getElementById('fname');
const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const cPassInput = document.getElementById('confirmPassword');
const countryInput = document.getElementById('country');
const termsInput = document.getElementById('terms');
const genderInputs = document.getElementsByName('gender');

const validityState = {
    firstName: false,
    email: false,
    password: false,
    confirmPassword: false,
    country: false,
    gender: false,
    terms: false
};

function updateError(inputGroup, isValid, message) {
    const existingError = inputGroup.querySelector('.error-msg');

    if (!isValid) {
        if (!existingError) {
            const errorSpan = document.createElement('span');
            errorSpan.classList.add('error-msg');
            errorSpan.textContent = message;
            inputGroup.appendChild(errorSpan);
        } else {
            existingError.textContent = message; 
        }
        const input = inputGroup.querySelector('input, select');
        if(input) input.style.borderColor = "#e74c3c";
    } else {
        if (existingError) {
            existingError.remove();
        }
        const input = inputGroup.querySelector('input, select');
        if(input) input.style.borderColor = "#28a745"; 
    }
}

function checkAllFields() {
    const allValid = Object.values(validityState).every(Boolean);
    submitBtn.disabled = !allValid;
}

function validateFirstName() {
    const val = fnameInput.value.trim();
    const isValid = val.length >= 5;
    validityState.firstName = isValid;
    updateError(document.getElementById('group-fname'), isValid, "Minimum 5 characters required");
    checkAllFields();
}

function validateEmail() {
    const val = emailInput.value.trim();
    const isValid = val.includes('@');
    validityState.email = isValid;
    updateError(document.getElementById('group-email'), isValid, "Email must contain '@'");
    checkAllFields();
}

function validatePassword() {
    const val = passInput.value;
    

    const hasUpperCase = /[A-Z]/.test(val);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);
    
    const isValid = val.length >= 6 && hasUpperCase && hasSymbol;

    validityState.password = isValid;
    updateError(document.getElementById('group-pass'), isValid, "Required: 6+ Chars, 1 Uppercase, 1 Symbol");
    
    if (cPassInput.value !== "") validateConfirmPassword();
    checkAllFields();
}

function validateConfirmPassword() {
    const passVal = passInput.value;
    const cPassVal = cPassInput.value;
    const isValid = (cPassVal === passVal && cPassVal !== "");
    
    validityState.confirmPassword = isValid;
    updateError(document.getElementById('group-cpass'), isValid, "Passwords do not match");
    checkAllFields();
}

function validateGender() {
    let isValid = false;
    for (const radio of genderInputs) {
        if (radio.checked) isValid = true;
    }
    validityState.gender = isValid;
    updateError(document.getElementById('group-gender'), isValid, "Please select a gender");
    checkAllFields();
}

function validateCountry() {
    const val = countryInput.value;
    const isValid = val !== "default";
    validityState.country = isValid;
    updateError(document.getElementById('group-country'), isValid, "Please select a country");
    checkAllFields();
}

function validateTerms() {
    const isValid = termsInput.checked;
    validityState.terms = isValid;
    updateError(document.getElementById('group-terms'), isValid, "Required");
    checkAllFields();
}

fnameInput.addEventListener('blur', validateFirstName);
emailInput.addEventListener('blur', validateEmail);
passInput.addEventListener('blur', validatePassword);
cPassInput.addEventListener('blur', validateConfirmPassword);
countryInput.addEventListener('blur', validateCountry);

countryInput.addEventListener('change', validateCountry);
termsInput.addEventListener('change', validateTerms);
genderInputs.forEach(radio => {
    radio.addEventListener('change', validateGender);
});

fnameInput.addEventListener('input', function() {
    if(validityState.firstName) return; // Agar pehle se valid hai to kuch mat karo
    if(fnameInput.value.length >= 5) validateFirstName(); // Jaise hi 5 hue, error hata do
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    document.getElementById('mainContainer').style.display = 'none';
    const summarySection = document.getElementById('summary');
    const summaryContent = document.getElementById('summaryContent');
    summarySection.style.display = 'block';

    const name = fnameInput.value + " " + document.getElementById('lname').value;
    const email = emailInput.value;
    const country = countryInput.options[countryInput.selectedIndex].text;
    let gender = "";
    for (const radio of genderInputs) {
        if (radio.checked) gender = radio.value;
    }

    const dataToShow = [
        { label: "Full Name", value: name },
        { label: "Email", value: email },
        { label: "Gender", value: gender },
        { label: "Country", value: country }
    ];

    dataToShow.forEach(item => {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${item.label}:</strong> ${item.value}`;
        summaryContent.appendChild(p);
    });
});