// ============ Requirement 1: Objects fetch data in About us section ============
const club = {
    name: "HUFS Chess Club",
    category: "strategy",
    foundingYear: 2025,
    university: "Hankuk University of Foreign Studies",
    memberCount: 20,

    formatDescription() {
        return "The " + this.name + " was founded in "
            + this.foundingYear + " by students from "
            + this.university + " with the goal of promoting chess as a fun and "
            + this.category + " game. Our club has grown to include "
            + this.memberCount + " members from various academic backgrounds.";
    }
};

function displayClubInfo() {
    document.getElementById("about-us-intro").textContent = club.formatDescription();
    document.getElementById("club-title").textContent = club.name;
}
displayClubInfo();

