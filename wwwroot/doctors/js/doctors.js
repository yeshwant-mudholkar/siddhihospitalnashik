
/* =========================================================
   SIDDHI HOSPITAL - DOCTORS DIRECTORY
   File: wwwroot/doctors/js/doctors.js
   Data Source: /doctors/data/doctors.json
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const doctorsGrid = document.getElementById("doctorsGrid");
    const doctorSearch = document.getElementById("doctorSearch");
    const departmentFilter = document.getElementById("departmentFilter");
    const doctorCount = document.getElementById("doctorCount");
    const noDoctorsFound = document.getElementById("noDoctorsFound");

    let doctors = [];

    // -----------------------------------------------------
    // 1. Safely encode text before inserting into HTML
    // -----------------------------------------------------

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (character) {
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

    // -----------------------------------------------------
    // 2. Load Doctor Data from JSON
    // -----------------------------------------------------

    async function loadDoctors() {

        try {

            const response = await fetch("/doctors/data/doctors.json");

            if (!response.ok) {
                throw new Error("Unable to load doctor information.");
            }

            const data = await response.json();

            if (!data || !Array.isArray(data.doctors)) {
                throw new Error("Invalid doctors.json data structure.");
            }

            doctors = data.doctors;

            populateDepartmentFilter();
            displayDoctors(doctors);

        } catch (error) {

            console.error("Doctors loading error:", error);

            doctorsGrid.innerHTML = `
                <div class="doctors-loading">
                    Unable to load doctor profiles.
                    Please try again later.
                </div>
            `;

            doctorCount.textContent = "Doctor information is currently unavailable.";

        }
    }

    // -----------------------------------------------------
    // 3. Populate Department Dropdown
    // -----------------------------------------------------

    function populateDepartmentFilter() {

        const departments = [
            ...new Set(
                doctors
                    .map(doctor => doctor.department)
                    .filter(department =>
                        typeof department === "string" &&
                        department.trim() !== ""
                    )
            )
        ].sort((a, b) => a.localeCompare(b));

        departments.forEach(department => {

            const option = document.createElement("option");

            option.value = department;
            option.textContent = department;

            departmentFilter.appendChild(option);

        });
    }

    // -----------------------------------------------------
    // 4. Create Individual Doctor Card
    // -----------------------------------------------------

    function createDoctorCard(doctor) {

        const name = escapeHtml(doctor.name);

        const BUILD_VERSION = "__BUILD_VERSION__";

        const imageUrl = `${doctor.image}${doctor.image.includes("?") ? "&" : "?"}v=${BUILD_VERSION}`;

        const image = escapeHtml(imageUrl);

        const department = escapeHtml(doctor.department);

        const qualifications = escapeHtml(doctor.qualifications);
        const doctorId = encodeURIComponent(doctor.id);

        return `
            <article class="doctor-card">

                <div class="doctor-card-image">
                    <img
                        src="${image}"
                        alt="${name}"
                        loading="lazy">
                </div>

                <div class="doctor-card-content">

                    <h3>${name}</h3>

                    ${department ? `
                        <span class="doctor-card-department">
                            ${department}
                        </span>
                    ` : ""}

                    ${qualifications ? `
                        <p class="doctor-card-qualification">
                            ${qualifications}
                        </p>
                    ` : ""}

                    <a
                        href="doctor-profile.html?id=${doctorId}"
                        class="doctor-profile-link">
                        View Profile
                        <span aria-hidden="true">→</span>
                    </a>

                </div>

            </article>
        `;
    }

    // -----------------------------------------------------
    // 5. Display Doctors
    // -----------------------------------------------------

    function displayDoctors(filteredDoctors) {

        doctorsGrid.innerHTML = "";

        doctorCount.textContent =
            `Showing ${filteredDoctors.length} of ${doctors.length} doctors`;

        if (filteredDoctors.length === 0) {

            noDoctorsFound.hidden = false;
            return;

        }

        noDoctorsFound.hidden = true;

        doctorsGrid.innerHTML = filteredDoctors
            .map(doctor => createDoctorCard(doctor))
            .join("");

    }

    // -----------------------------------------------------
    // 6. Search and Department Filtering
    // -----------------------------------------------------

    function filterDoctors() {

        const searchText = doctorSearch.value
            .trim()
            .toLowerCase();

        const selectedDepartment = departmentFilter.value;

        const filteredDoctors = doctors.filter(doctor => {

            const searchableText = [
                doctor.name,
                doctor.department,
                doctor.qualifications,
                doctor.expertise,
                doctor.designation
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                searchableText.includes(searchText);

            const matchesDepartment =
                !selectedDepartment ||
                doctor.department === selectedDepartment;

            return matchesSearch && matchesDepartment;

        });

        displayDoctors(filteredDoctors);

    }

    // -----------------------------------------------------
    // 7. Register Search and Filter Events
    // -----------------------------------------------------

    doctorSearch.addEventListener("input", filterDoctors);

    departmentFilter.addEventListener("change", filterDoctors);

    // -----------------------------------------------------
    // 8. Initialize Doctors Directory
    // -----------------------------------------------------

    loadDoctors();

});
