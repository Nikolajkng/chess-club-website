// ============ Requirement 7: Club Event Countdown Using the Date Object ============
/*
• Define at least one future club event with a specific date and time.
• Calculate the time remaining before that event using the JavaScript Date object.
• Display the remaining days, hours, minutes, and seconds.
• Use conditional statements to display an appropriate message after the event has passed.
• Update the countdown automatically every second */


const events = [
    {
        name: " HUFS Classical Chess Tournament",
        datetime: "September 5, 2027 16:00:00",
        countdown: "",
    }, {
        name: " Girls Chess Cup",
        datetime: "March 5, 2027 18:00:00",
        countdown: "",
    }, {
        name: " Seoul Bullet Chess",
        datetime: "December 15, 2026 19:00:00",
        countdown: "",
    },
];

const currentDateTime = document.getElementById("current-date-time");


// Assign value to each objects countdown property
function assignCountdown(object) {
    const now = new Date();
    const target = new Date(object.datetime);
    const distance = target - now;

    // Check if event has passed
    if (distance <= 0) {
        object.countdown = "Event has passed";
        return;
    }


    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    let formattedCountdown = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
    object.countdown = formattedCountdown;
}

// Display on everyhing on table
const table = document.getElementById("table-events-body");
events.forEach(e => {
    const row = table.insertRow();
    row.insertCell().textContent = e.name;
    row.insertCell().textContent = e.datetime;
    row.insertCell().textContent = e.countdown;

})

// Update countdown
function updateCountdown() {
    // Update the current date and time
    currentDateTime.textContent = new Date().toLocaleString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
    
    // Update each event countdown
    events.forEach((e, index) => {
        assignCountdown(e);
        table.rows[index].cells[2].textContent = e.countdown;
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);

