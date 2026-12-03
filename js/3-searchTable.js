
// ============ Requirement 3: Dynamic Club Activities and Search ============
const activities = [
    {
        name: "Chess Tournament",
        category: "Tournament",
        date: "Every Saturday",
        time: "13:00 - 15:00",
        description: "Join our annual chess tournament and compete with fellow members."
    },
    {
        name: "Strategy Workshop",
        category: "Workshop",
        date: "Every Wednesday",
        time: "18:00 - 20:00",
        description: "Learn advanced strategies from experienced players."
    },
    {
        name: "Friendly Matches",
        category: "Match",
        date: "All weekdays",
        time: "16:00 - 20:00",
        description: "Participate in friendly matches to improve your skills."
    },
    {
        name: "Chess Puzzle Night",
        category: "Puzzle",
        date: "Every Thursday",
        time: "18:00 - 20:00",
        description: "Solve challenging chess puzzles and test your problem-solving abilities."
    },
    {
        name: "End-of-Year Celebration",
        category: "Event",
        date: "December 19th 2026",
        time: "17:00 - 21:00",
        description: "Celebrate the year's achievements with games, food, and fun activities."
    }
];

const tbody = document.getElementById("table-body");
activities.forEach(a => {
    const row = tbody.insertRow();
    row.insertCell().textContent = a.name;
    row.insertCell().textContent = a.category;
    row.insertCell().textContent = a.description;
    row.insertCell().textContent = a.date;
    row.insertCell().textContent = a.time;
});

// Search function
const searchInput = document.getElementById('tableSearch');
const tableRows = document.querySelectorAll('#activities-table tbody tr');
const noResults = document.getElementById('no-results');

searchInput.addEventListener('input', function () {
    const filter = this.value.toLowerCase().trim();
    let foundMatch = false;

    // Only activty name
    tableRows.forEach(row => {
        const firstColumn = row.cells[0];
        if (firstColumn) {
            const text = firstColumn.textContent.toLowerCase();
            if (text.includes(filter)) {
                row.style.display = '';
                foundMatch = true;
            } else {
                row.style.display = 'none';
            }
        }
    });

    // Display a message if no activities match
    if (foundMatch) {
        noResults.classList.add("hidden");
    } else {
        noResults.classList.remove("hidden");
    }
})
