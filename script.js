// Select all Watch Now buttons
const buttons = document.querySelectorAll(".watch-btn");

// Add a click event to each button
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Read the destination URL from this button
        const videoLink = button.getAttribute("data-link");

        // Open the link in a new browser tab
        window.open(videoLink, "_blank", "noopener,noreferrer");
    });
});
