
console.log("Welcome to HACKATHON!!!!");

// Store multiple complaints
let complaints = [];

// Report button click event
let reportButton = document.getElementById("reportBtn");

reportButton.addEventListener("click", function() {
    alert("Let's report your issue!");
});

// Complaint form submission
let complaintForm = document.getElementById("complaintForm");

complaintForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get values entered by the user
    let title = document.getElementById("issueTitle").value;
    let description = document.getElementById("issueDescription").value;
    let location = document.getElementById("location").value;

    // Validate the form
    if (title === "" || description === "" || location === "") {
        alert("Please fill all the fields!");
        return;
    }

    // Create a complaint object
    let complaint = {
        title: title,
        description: description,
        location: location,
        status: "Pending"
    };

    // Add complaint to array
    complaints.push(complaint);

    // Display complaints in browser console
    console.log(complaints);
    let complaintList = document.getElementById("complaintList");

complaintList.innerHTML += `
    <div>
        <h3>${complaint.title}</h3>
        <p>${complaint.description}</p>
        <p>Location: ${complaint.location}</p>
        <p>Status: ${complaint.status}</p>
    </div>
`;

    alert("Complaint added successfully!");

});
