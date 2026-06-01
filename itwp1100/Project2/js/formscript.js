
//create a function to get current time
function getCurrentDateTime() {
    var currentDate = new Date();
    var currentHour = currentDate.getHours();
    var greeting;

    // Determine appropriate message based on time of day
    if (currentHour < 12) {
        greeting = "Welcome! Have a good morning!";
    } else if (currentHour < 16) {
        greeting = "Welcome! Have a good afternoon!";
    } else if (currentHour < 19) {
        greeting = "Welcome! Have a good evening!";
    } else {
        greeting = "Welcome! Have a good night!";
    }

    // Format the date
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    var formattedDate = currentDate.toLocaleDateString('en-US', options);

    // Display date and message above the form
    var dateMessageContainer = document.getElementById("dateMessage");
    dateMessageContainer.innerHTML = "<p>" + greeting + " Today is " + formattedDate + "</p>";
    }

// Call the function to display current date and message
getCurrentDateTime();

// Optionally, update the message periodically
setInterval(getCurrentDateTime, 60000); // Update every minute

//create function to validate form
function validateForm() {
    var errorText = document.getElementById("errorText");
    var numErrorText = document.getElementById("numErrorText");
    
    // Clear previous error messages
    errorText.innerHTML = "";
    numErrorText.innerHTML = "";
    
    // Check if first name is empty
    var firstNameInput = document.getElementById("firstNameInput");
    if (firstNameInput.value.trim() === "") {
        errorText.innerHTML = "Please enter your first name.";
        return false;
    }

    //check if last name is empty
    var lastNameInput = document.getElementById("lastNameInput");
    if (lastNameInput.value.trim() === "") {
        errorText.innerHTML = "Please enter your last name.";
        return false;
    }
    
    //check if phone number is empty or not in correct format
    var phoneInput = document.getElementById("phoneInput");
    var phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
    if (!phoneRegex.test(phoneInput.value)) {
        errorText.innerText = "Please enter a valid phone number (XXX-XXX-XXXX).";
        return false;
    }

    //check if email is empty or not in correct format
    var emailInput = document.getElementById("emailInput");
    var emailRegex = /^[\w.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailInput.value)) {
        errorText.innerText = "Please enter a valid email address.";
        return false;
    }

    //check if options are selected
    var options = document.getElementById("genreOptions");
    if (options.selectedOptions.length === 0) {
        errorText.innerText = "Please choose at least one option.";
        return false;
    }

    //check if comments are empty
    var comments = document.getElementById("comments");
    if (comments.value.trim() === "") {
        errorText.innerText = "Please enter your comments.";
        return false;
    }
    return true;
}