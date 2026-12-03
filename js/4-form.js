

// ============ Requirement 4: Interactive Membership Application Form ============
// *Personal Information
const fname = document.getElementById('fname_id');
const lname = document.getElementById('lname_id');
const phone = document.getElementById('phone_id');
const email = document.getElementById('email_id');
const ids = [fname, lname, phone, email]
const dropdown = document.getElementById('skill_level_id');
const major = document.getElementById('major_id');
const interest = document.getElementById("membership_interest");
const date = document.getElementById('date_id');
const time = document.getElementById('time_id');
const comments = document.getElementById('comments_id');
const preview = document.querySelector('.preview');


// Buttons
const submitBtn = document.getElementById('submit_input');
const resetBtn = document.getElementById('reset_input');
const previewBtn = document.getElementById('preview_input');

// Error messages
const fnameMsg = document.getElementById("fname_msg");
const lnameMsg = document.getElementById("lname_msg");
const phoneMsg = document.getElementById("phone_msg");
const emailMsg = document.getElementById("email_msg");
const confirmationMsg = document.getElementById("confirmation-msg");
const submitMsg = document.getElementById("submit-msg");


ids.forEach((input) => {
    input.addEventListener("input", (event) => {
        fnameMsg.textContent = "";
        lnameMsg.textContent = "";
        phoneMsg.textContent = "";
        emailMsg.textContent = "";
    });
});
function validate_empty(fname, lname, email, phone) {
    if (!fname.value.trim()) {
        const msg = "Please fill out your first name";
        fnameMsg.textContent = msg;
        submitMsg.textContent = msg;
        confirmationMsg.textContent = "";
        return false;
    } else if (!lname.value.trim()) {
        const msg = "Please fill out your last name";
        lnameMsg.textContent = msg;
        submitMsg.textContent = msg;
        confirmationMsg.textContent = "";
        return false;
    } else if (!phone.value.trim()) {
        const msg = "Please fill out your phone number";
        phoneMsg.textContent = msg;
        submitMsg.textContent = msg;
        confirmationMsg.textContent = "";
        return false;
    } else if (!email.value.trim()) {
        const msg = "Please fill out your email";
        emailMsg.textContent = msg;
        submitMsg.textContent = msg;
        confirmationMsg.textContent = "";
        return false;
    } else {
        return true;
    }

}

function validate_email_format(email) {
    if (!email.value.trim()) {
        emailMsg.textContent = "Please fill out your email";
        emailMsg.style.color = '#ff6b6b';
        return false;
    } else if (email.validity.typeMismatch) {
        emailMsg.textContent = "Please enter a valid email";
        emailMsg.style.color = '#ff6b6b';
        return false;
    } else {
        return true;
    }
}

// Word counter
const wordCounter = document.getElementById('wordcount');
let count;
comments.addEventListener('input', (event) => {
    let text = event.target.value;
    let words = text.split("");
    wordCounter.textContent = String(words.length);

})

// On Submit 
submitBtn.addEventListener('click', () => {
    if (validate_empty(fname, lname, email, phone) && validate_email_format(email)) {
        submitMsg.textContent = "";
        alert("Successfully Submitted.\nThank you "
            + fname.value + " " + lname.value
            + ".\nYour membership interest is: " + interest.value);
    } else {
    }
});

// On Reset
function clearForm() {
    const form = document.querySelector("#form-section form");
    form.reset();

    const errorMessages = [fnameMsg, lnameMsg, phoneMsg, emailMsg, confirmationMsg, submitMsg];
    errorMessages.forEach((msg) => {
        msg.textContent = "";
    });
    wordCounter.textContent = "0";
}

function clearPreview() {
    const previewValues = document.querySelectorAll(".preview span");
    previewValues.forEach((span) => {
        span.textContent = "";
    });
}

resetBtn.addEventListener('click', () => {
    clearPreview();
    clearForm();
});

// On Preview
previewBtn.addEventListener('click', () => {
    if (validate_empty(fname, lname, email, phone) && validate_email_format(email)) {
        submitMsg.textContent="";
        document.getElementById("preview-section").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        document.getElementById("preview-fname").textContent = fname.value;
        document.getElementById("preview-lname").textContent = lname.value;
        document.getElementById("preview-phone").textContent = phone.value;
        document.getElementById("preview-email").textContent = email.value;
        document.getElementById("preview-skill").textContent = dropdown.value;
        document.getElementById("preview-major").textContent = major.value;
        document.getElementById("preview-interest").textContent = interest.value;
        document.getElementById("preview-date").textContent = date.value;
        document.getElementById("preview-time").textContent = time.value;
        document.getElementById("preview-comments").textContent = comments.value;
        confirmationMsg.textContent = "Preview successful. All required fields are valid.";

        confirmationMsg.style.color = "#4ade80";
    } else {
        clearPreview();
    }
});