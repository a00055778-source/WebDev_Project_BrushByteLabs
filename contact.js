
function validateForm(event) {

    event.preventDefault();   // Stop page reload

    // retrieving form values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let service = document.getElementById("service").value;
    let inquiry = document.getElementById("inquiry").value;
    let details = document.getElementById("details").value;

    let error = document.getElementById("error");

    // avoiding blank input
    if (name == "" || email == "" || service == "" || inquiry == "" || details == "") {

        error.textContent = "Please complete all fields.";

    }
    else {

        // validating email format using a simple regular expression
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            error.textContent = "Please enter a valid email address.";

        }
        else {

            // checking additional details
            if (details.trim().length < 10) {

                error.textContent = "Please enter at least 10 characters in Additional Details.";

            }
            else {

                error.textContent = "";

                alert("Your form has been completed successfully!");

            }
        }
    }
}
