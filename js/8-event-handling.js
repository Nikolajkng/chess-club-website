// ============ Requirement 8: JavaScript Timers and Event Handling ============

/*
Feature A – Live Clock
• Display the current time in a suitable location on your webpage.
• Use setInterval() to update it every second.*/
const clock = document.getElementById("clock");
function startTime() {
    function formatTime(i) {
        if (i < 10) { i = "0" + i };
        return i;
    }

    const today = new Date();
    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    m = formatTime(m);
    s = formatTime(s);
    clock.textContent = h + ":" + m + ":" + s;
}
startTime();
setInterval(startTime, 1000);

/*
Feature B – Temporary Notification
• Add a button labeled Show Club Announcement.
• When clicked, display a short announcement.
• Use setTimeout() to hide the announcement automatically after five seconds.
• Use addEventListener() to handle the button click.
 */

const announcementBtn = document.getElementById("announcement-btn");
const announcementMsg = document.getElementById("announcement-msg");

announcementBtn.addEventListener("click", () => {
    announcementMsg.classList.remove("hidden");

    // Hide the announcement after five seconds
    setTimeout(() => {
        announcementMsg.classList.add("hidden");
    }, 5000);

});