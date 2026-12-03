

// ============ Requirement 5: Club Interests Using JavaScript Sets ============

const interests = [
    "Chess Tournaments",
    "Opening Theory",
    "Endgame Strategy",
    "Chess Puzzles",
    "Casual Matches",
    "Tactical Training",
    "Chess Tournaments",
    "Chess Puzzles"

];

// Initialiaze the unique list + count
var uniqueSet = new Set(interests);
const itemCount = document.getElementById("itemCount");
itemCount.textContent = uniqueSet.size;


function addItem(item) {
    uniqueSet.add(item);
    const interestListDisplay = document.getElementById("interest-list");
    const li = document.createElement('li');
    li.textContent = item;
    interestListDisplay.appendChild(li);
}

// Display each item on list
uniqueSet.forEach(item => {
    addItem(item);
});

// Interest button 
const interestInput = document.getElementById("interest-input");
const addBtn = document.getElementById("add-interest-btn");
addBtn.addEventListener('click', () => {
    const newItem = interestInput.value.trim()

    // No empty strings allowed
    if (newItem === '') return;

    // Add item to list 
    if (!uniqueSet.has(newItem)) {
        addItem(interestInput.value.trim());
        itemCount.textContent = uniqueSet.size;
        interestInput.value = '';
    } else {
        return;
    }
}
);


