
document.getElementById("contactForm").addEventListener("submit", function(event) {

    let details = document.getElementById("details").value;
    let error = document.getElementById("error");

    if (details.trim().length < 10) {

        event.preventDefault();

        error.textContent = "Please enter at least 10 characters in Additional Details.";

    } else {

        event.preventDefault();

        error.textContent = "";

        alert("Your form has been completed successfully!");

    }

});
