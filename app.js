// ===============================
// StudyHub Task 1 JavaScript
// ===============================

// Welcome Button Function
function welcomeMessage() {
    alert("Welcome to StudyHub! Start your learning journey today.");
}

// Display Current Date
window.onload = function() {

    const dateElement = document.getElementById("date");

    if(dateElement){

        const today = new Date();

        dateElement.innerHTML =
        "📅 Today: " + today.toDateString();
    }

};

// Change Hero Title Color When Clicked
function changeTitleColor() {

    const title = document.getElementById("main-title");

    title.style.color = "#facc15";
}