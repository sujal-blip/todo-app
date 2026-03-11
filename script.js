function showMood() {
    const moodInput = document.getElementById("mood-input").value.trim().toLowerCase();
    const output = document.getElementById("mood-output");

    if (moodInput === "") {
        output.textContent = "Please type your mood!";
        output.style.color = "black";
        return;
    }

    // Check mood and display message
    if (moodInput.includes("happy") || moodInput.includes("good")) {
        output.textContent = "Yay! Keep smiling 😄";
        output.style.color = "green";
    } else if (moodInput.includes("sad") || moodInput.includes("bad")) {
        output.textContent = "Oh no! Sending you a virtual hug 🤗";
        output.style.color = "blue";
    } else if (moodInput.includes("angry")) {
        output.textContent = "Take a deep breath 😌";
        output.style.color = "red";
    } else {
        output.textContent = "Thanks for sharing! Stay positive ✨";
        output.style.color = "purple";
    }
}