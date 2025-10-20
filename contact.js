const form = document.getElementById('contactForm');
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const subjectInput = document.getElementById('contact-subject');
const messageInput = document.getElementById('contact-message');
const successMsg = document.getElementById('test-contact-success');

const errorName = document.getElementById('test-contact-error-name');
const errorEmail = document.getElementById('test-contact-error-email');
const errorSubject = document.getElementById('test-contact-error-subject');
const errorMessage = document.getElementById('test-contact-error-message');

const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;

function setFieldValidity(input, isValid, errorEl) {
    input.setAttribute('aria-invalid', String(!isValid));
    errorEl.hidden = isValid;
}

function validateAll() {
    const nameValid = nameInput.value.trim().length > 0;
    setFieldValidity(nameInput, nameValid, errorName);

    const emailValid = emailInput.value.trim().length > 0 && emailRegex.test(emailInput.value);
    setFieldValidity(emailInput, emailValid, errorEmail);

    const subjectValid = subjectInput.value.trim().length > 0;
    setFieldValidity(subjectInput, subjectValid, errorSubject);

    const messageValid = messageInput.value.trim().length >= 10;
    setFieldValidity(messageInput, messageValid, errorMessage);

    return nameValid && emailValid && subjectValid && messageValid;
}

function focusFirstInvalid() {
    const fields = [nameInput, emailInput, subjectInput, messageInput];
    for (const field of fields) {
        if (field.getAttribute('aria-invalid') === 'true') {
            field.focus();
            return;
        }
    }
}


[nameInput, emailInput, subjectInput, messageInput].forEach((el) => {
    el.addEventListener('input', validateAll);
    el.addEventListener('blur', validateAll);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    successMsg.hidden = true;

    const isValid = validateAll();
    if (!isValid) {
        focusFirstInvalid();
        return;
    }

    const honey = document.getElementById('contact-website');
    if (honey && honey.value.trim().length > 0) {
        return;
    }

   
    const recipient = form.getAttribute('data-recipient') || '';
    const subject = encodeURIComponent(subjectInput.value.trim());
    const body = encodeURIComponent(
        `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`
    );

    if (recipient) {
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }

    form.reset();
    [nameInput, emailInput, subjectInput, messageInput].forEach((el) => el.setAttribute('aria-invalid', 'false'));
    successMsg.hidden = false;
});