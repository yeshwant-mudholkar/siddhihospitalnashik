
/* =========================================================
   SIDDHI HOSPITAL - INDIVIDUAL DOCTOR PROFILE
   File: wwwroot/doctors/js/doctor-profile.js
   Data Source: /doctors/data/doctors.json
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------
    // 1. Get HTML Elements
    // -----------------------------------------------------

    const doctorName = document.getElementById("doctorName");
    const doctorDepartment = document.getElementById("doctorDepartment");
    const doctorImage = document.getElementById("doctorImage");

    const doctorProfileContent =
        document.getElementById("doctorProfileContent");

    const doctorNotFound =
        document.getElementById("doctorNotFound");


    // -----------------------------------------------------
    // 2. Helper: Safely Display Text or Bullet Lists
    // -----------------------------------------------------

    function setContent(elementId, value) {

        const element = document.getElementById(elementId);

        if (!element) return false;

        // Clear previous content
        element.replaceChildren();

        // Handle arrays: Display as bullet lists
        if (Array.isArray(value)) {

            const items = value
                .filter(item => typeof item === "string" && item.trim())
                .map(item => item.trim());

            if (items.length === 0) return false;

            const ul = document.createElement("ul");

            items.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                ul.appendChild(li);
            });

            element.appendChild(ul);

            return true;
        }

        // Handle strings: Display as normal text
        if (typeof value === "string" && value.trim()) {

            element.textContent = value.trim();

            return true;
        }

        // Null, empty or unsupported values
        return false;
    }

    // -----------------------------------------------------
    // 3. Display Information Only When Available
    // -----------------------------------------------------

    function displaySection(sectionId, textId, value) {

        const section = document.getElementById(sectionId);

        if (!section) return;

        const hasValue = setContent(textId, value);

        section.hidden = !hasValue;
    }

    // -----------------------------------------------------
    // 4. Show Doctor Not Found
    // -----------------------------------------------------

    function showDoctorNotFound() {

        doctorProfileContent.hidden = true;
        doctorNotFound.hidden = false;

        doctorName.textContent = "Doctor Profile Not Found";
        doctorDepartment.textContent = "";

        document.title =
            "Doctor Profile Not Found | Siddhi Hospital Nashik";
    }

    // -----------------------------------------------------
    // 5. Load Selected Doctor Profile
    // -----------------------------------------------------

    async function loadDoctorProfile() {

        try {

            const urlParameters =
                new URLSearchParams(window.location.search);

            const doctorId = urlParameters.get("id");

            if (!doctorId) {
                showDoctorNotFound();
                return;
            }

            const response =
                await fetch("/doctors/data/doctors.json");

            if (!response.ok) {
                throw new Error("Unable to load doctor information.");
            }

            const data = await response.json();

            if (!data || !Array.isArray(data.doctors)) {
                throw new Error("Invalid doctors.json data structure.");
            }

            const doctor = data.doctors.find(
                item => item.id === doctorId
            );

            if (!doctor) {
                showDoctorNotFound();
                return;
            }

            // -------------------------------------------------
            // 6. Doctor Name and Department
            // -------------------------------------------------

            doctorName.textContent = doctor.name || "Doctor Profile";

            doctorDepartment.textContent =
                doctor.department || "";

            document.title =
                `${doctor.name || "Doctor Profile"} | Siddhi Hospital Nashik`;

            // -----------------------------------------------------
            // 7. Doctor Photograph
            // -----------------------------------------------------

            if (doctor.image) {

                const BUILD_VERSION = "__BUILD_VERSION__";

                const imageUrl =
                    `${doctor.image}${doctor.image.includes("?") ? "&" : "?"}v=${BUILD_VERSION}`;

                doctorImage.src = imageUrl;

                doctorImage.alt =
                    doctor.name
                        ? `Photograph of ${doctor.name}`
                        : "Doctor photograph";

                doctorImage.onerror = function () {

                    console.error(
                        "Doctor photograph could not be loaded:",
                        doctor.image
                    );

                    this.style.display = "none";

                };

            } else {

                doctorImage.style.display = "none";

            }

            // -------------------------------------------------
            // 8. Doctor Professional Information
            // -------------------------------------------------

            displaySection(
                "doctorDesignationSection",
                "doctorDesignation",
                doctor.designation
            );

            displaySection(
                "doctorQualificationsSection",
                "doctorQualifications",
                doctor.qualifications
            );

            displaySection(
                "doctorExperienceSection",
                "doctorExperience",
                doctor.experience
            );

            displaySection(
                "doctorTrainingSection",
                "doctorTraining",
                doctor.trainingAndInstitutions
            );

            displaySection(
                "doctorExpertiseSection",
                "doctorExpertise",
                doctor.expertise
            );

            displaySection(
                "doctorProceduresSection",
                "doctorProcedures",
                doctor.conditionsAndProcedures
            );

            displaySection(
                "doctorNotesSection",
                "doctorNotes",
                doctor.otherNotes
            );

            // -------------------------------------------------
            // 9. Display Profile
            // -------------------------------------------------

            doctorNotFound.hidden = true;
            doctorProfileContent.hidden = false;

        } catch (error) {

            console.error("Doctor profile loading error:", error);

            showDoctorNotFound();

        }
    }

    // -----------------------------------------------------
    // 10. Initialize Doctor Profile
    // -----------------------------------------------------

    loadDoctorProfile();

});
