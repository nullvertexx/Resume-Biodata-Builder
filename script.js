
// ============================================
// RESUME & BIODATA BUILDER
// JavaScript Functionality
// ============================================

// Get HTML elements
const resumeForm = document.getElementById("resumeForm");
const resumePreview = document.getElementById("resumePreview");
const downloadBtn = document.getElementById("downloadBtn");

// Store the current document type
let currentDocument = "";

// Safely convert user input into displayable HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Convert multiple lines into readable text
function formatText(value) {
    return escapeHTML(value).replace(/\r?\n/g, "<br>");
}

// Get information entered by the user
function getUserDetails() {
    return {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        objective: document.getElementById("objective").value.trim(),
        education: document.getElementById("education").value.trim(),
        skills: document.getElementById("skills").value.trim(),
        projects: document.getElementById("projects").value.trim(),
        experience: document.getElementById("experience").value.trim()
    };
}

// Create a document section
function createSection(title, content) {
    if (!content) {
        return "";
    }

    return `
        <section>
            <h3>${title}</h3>
            <p>${formatText(content)}</p>
        </section>
    `;
}

// Generate Resume
function generateResume(details) {

    return `
        <div class="generated-document">

            <h1>${escapeHTML(details.name)}</h1>

            <p>
                ${escapeHTML(details.email)}
                ${details.phone ? " | " + escapeHTML(details.phone) : ""}
            </p>

            ${createSection("Address", details.address)}

            ${createSection("Career Objective", details.objective)}

            ${createSection("Education", details.education)}

            ${createSection("Technical Skills", details.skills)}

            ${createSection("Projects", details.projects)}

            ${createSection("Work Experience", details.experience)}

        </div>
    `;
}

// Generate Biodata
function generateBiodata(details) {

    return `
        <div class="generated-document">

            <h1 style="text-align:center;">BIODATA</h1>

            <h2 style="text-align:center;">
                ${escapeHTML(details.name)}
            </h2>

            ${createSection("Contact Information",
                "Email: " + details.email +
                "\nPhone: " + details.phone +
                "\nAddress: " + details.address
            )}

            ${createSection("Educational Qualification", details.education)}

            ${createSection("Skills", details.skills)}

            ${createSection("Career Objective", details.objective)}

            ${createSection("Projects", details.projects)}

            ${createSection("Work Experience", details.experience)}

        </div>
    `;
}

// Display the generated document
function displayDocument(type) {

    const details = getUserDetails();

    if (!details.name || !details.email) {
        alert("Please enter your name and email address.");
        return;
    }

    currentDocument = type;

    if (type === "resume") {
        resumePreview.innerHTML = generateResume(details);
    } else {
        resumePreview.innerHTML = generateBiodata(details);
    }

    // Show the generated document
    resumePreview.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Handle Resume Form Submission
resumeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    displayDocument("resume");

});

// Add Biodata Button
const biodataBtn = document.createElement("button");

biodataBtn.type = "button";
biodataBtn.textContent = "Generate Biodata";

biodataBtn.addEventListener("click", function () {

    if (!resumeForm.reportValidity()) {
        return;
    }

    displayDocument("biodata");

});

// Insert Biodata Button after Resume Button
const submitBtn = resumeForm.querySelector(
    'button[type="submit"]'
);

submitBtn.insertAdjacentElement("afterend", biodataBtn);

// Print or Save as PDF
downloadBtn.addEventListener("click", function () {

    if (!currentDocument) {
        alert("Please generate a resume or biodata first.");
        return;
    }

    window.print();

});

console.log("Resume & Biodata Builder loaded successfully!");
