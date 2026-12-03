// ============ Requirement 2.1: Switch between dark mode and light mode ============
const modeBtn = document.getElementById("modeBtn");
let darkMode = true;
function changeTheme() {
    document.body.classList.toggle("light-mode");
    darkMode = !darkMode;
    if (darkMode) {
        modeBtn.textContent = "Dark Mode";
    } else {
        modeBtn.textContent = "Light Mode";
    }
}
modeBtn.addEventListener("click", changeTheme);


// ============ Requirement 2.2: Change font size of club description in About Us ============
const increaseFontBtn = document.getElementById("increase-font");
const decreaseFontBtn = document.getElementById("decrease-font");
const clubDescriptions = document.querySelectorAll(".club-description");
var fontSizeSelect = document.querySelector("#font-size");

function changeFontSize() {
    const selectedSize = fontSizeSelect.value;
    clubDescriptions.forEach(dsc => {
        dsc.style.fontSize = selectedSize + "px";
    });
}
function increaseFontSize() {
    if (fontSizeSelect.selectedIndex < fontSizeSelect.options.length - 1) {
        fontSizeSelect.selectedIndex++;
        changeFontSize();
    }
}
function decreaseFontSize() {
    if (fontSizeSelect.selectedIndex > 0) {
        fontSizeSelect.selectedIndex--;
        changeFontSize();
    }
}
fontSizeSelect.addEventListener("change", changeFontSize);
increaseFontBtn.addEventListener("click", increaseFontSize);
decreaseFontBtn.addEventListener("click", decreaseFontSize);

// ============ Requirement 2.3: Hide and show content membership/benefits ============
const benefitsBtn = document.getElementById("benefitsBtn");
const highlightsBtn = document.getElementById("highlightsBtn");
const benefitsContent = document.getElementById("benefits-content");
const highlightsContent = document.getElementById("highlights-content");

benefitsBtn.addEventListener("click", function () {
    let hidden = benefitsContent.classList.toggle("hidden");
    if (hidden) {
        benefitsBtn.textContent = "🎁 Member Benefits ▶";
    } else {
        benefitsBtn.textContent = "🎁 Member Benefits ▼";
    }
});

highlightsBtn.addEventListener("click", function () {
    let hidden = highlightsContent.classList.toggle("hidden");
    if (hidden) {
        highlightsBtn.textContent = "✨ Club Highlights ▶";
    } else {
        highlightsBtn.textContent = "✨ Club Highlights ▼";
    }
});

// ============ Requirement 2.4: Display a short welcome message that changes after clicking a button ============
const welcomes = [
    "Welcome to HUFS Chess Club for all levels! ",
    "Ready to improve your chess skills?",
    "New and experienced players are all welcome!",
    "Challenge yourself and meet fellow chess players!",
    "When you see a good move, look for a better one.",
    "No game was ever won by resigning."
];
const quoteBtn = document.getElementById("quoteBtn");
quoteBtn.addEventListener("click", function () {
    let qText = document.getElementById("quote-id");
    let currentQuote = qText.textContent;
    let currentIndex = welcomes.indexOf(currentQuote);
    let nextIndex = (currentIndex + 1) % welcomes.length;
    qText.textContent = welcomes[nextIndex];
});




// ============ Optional 2: Change frontpage image when clicking the button ============
var flag;
function onChangeImage() {
    let introImage = document.getElementById('intro-image');
    let changeBtn = document.getElementById('change-image');

    if (flag) {
        introImage.src = './images/cute-chess-pieces.png';
        changeBtn.style.background = '#1e2d4e';
        changeBtn.style.color = 'white';
        flag = false;
    } else {
        introImage.src = './images/cute-chess-pieces_inverted.png';
        changeBtn.style.background = '#edf0f7';
        changeBtn.style.color = 'black';
        flag = true;
    }
}

