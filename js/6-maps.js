// ============ Requirement 6: Event Participation Using JavaScript Maps ============
const clubMap = new Map([
    ["HUFS Classical Chess Tournament", 15],
    ["Girls Chess Cup", 7],
    ["Seoul Bullet Chess Cup", 11],
])
updateList();


//Display total count
function updateTotalCount() {
    let total = 0;
    clubMap.forEach((count, _) => {
        total += count;

    });
    const eventCount = document.getElementById("participant-count");
    eventCount.textContent = total;
}
updateTotalCount();

// Create options dynamically for Event selection
const eventSelector = document.getElementById("event-select");
clubMap.forEach((_, name) => {
    const opt = document.createElement('option');
    opt.textContent = name;
    eventSelector.appendChild(opt);
})

// Display club events and each participation count
function updateList() {
    const eventList = document.getElementById("participation-list");
    eventList.innerHTML = "";

    clubMap.forEach((count, name) => {
        const li = document.createElement('li');
        li.textContent = name + ": " + count;
        eventList.appendChild(li);
    })

}
// Register button

const registerBtn = document.getElementById("event-register-btn");
registerBtn.addEventListener('click', () => {
    const selected = document.getElementById("event-select").value;
    let selectedCount = clubMap.get(selected);
    clubMap.set(selected, selectedCount + 1);
    updateList();
    updateTotalCount();

});