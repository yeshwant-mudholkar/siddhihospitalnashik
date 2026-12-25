
/* =====================================================
   SIDDHI HOSPITAL - HOMEPAGE DOCTORS SLIDESHOW
   Data Source: /doctors/data/doctors.json
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("homeDoctorsSlider");

    if (!slider) return;

    const doctorImage = document.getElementById("homeDoctorImage");
    const doctorName = document.getElementById("homeDoctorName");
    const doctorDepartment =
        document.getElementById("homeDoctorDepartment");

    const indicators =
        document.getElementById("homeDoctorIndicators");

    let doctors = [];
    let currentIndex = 0;
    let timer = null;
    let paused = false;

    const INTERVAL = 4000;

    // -------------------------------------------------
    // 1. Load doctors with actual photographs
    // -------------------------------------------------

    async function loadDoctors() {

        try {

            const response = await fetch(
                "/doctors/data/doctors.json"
            );

            if (!response.ok) {
                throw new Error("Unable to load doctors.json");
            }

            const data = await response.json();

            if (!Array.isArray(data.doctors)) {
                throw new Error("Invalid doctors data");
            }

            console.table(data.doctors.map(doctor => ({
                name: doctor.name,
                image: doctor.image,
                imageStatus: doctor.imageStatus
            })));

            doctors = data.doctors.filter(doctor =>
                doctor.imageStatus === "available" &&
                typeof doctor.image === "string" &&
                doctor.image.trim() !== ""
            )
                .sort((a, b) =>
                    (a.displayPriority ?? 999) -
                    (b.displayPriority ?? 999)
                );

            if (doctors.length === 0) {
                console.warn("No doctor photographs available.");
                return;
            }

            // Start with the first available photograph
            currentIndex = 0;

            displayDoctor(currentIndex);
            createIndicators();

            if (doctors.length > 1) {
                startSlideshow();
            }

        } catch (error) {

            console.error("Doctor slideshow error:", error);

        }
    }

    // -------------------------------------------------
    // 2. Display doctor
    // -------------------------------------------------

    function displayDoctor(index) {

        const doctor = doctors[index];

        if (!doctor) return;

        const image = new Image();

        image.onload = function () {

            doctorImage.classList.add("fade-out");

            setTimeout(() => {

                doctorImage.src = image.src;

                doctorImage.alt =
                    "Photograph of " + doctor.name;

                doctorName.textContent =
                    doctor.name || "Our Medical Team";

                doctorDepartment.textContent =
                    doctor.department || "";

                doctorImage.classList.remove("fade-out");

                updateIndicators(index);

            }, 300);

        };

        image.onerror = function () {

            console.warn(
                "Unable to load photograph:",
                doctor.image
            );

            skipBrokenImage(index);

        };

        image.src = doctor.image;
    }

    // -------------------------------------------------
    // 3. Skip missing photographs
    // -------------------------------------------------

    function skipBrokenImage(index) {

        if (doctors.length <= 1) return;

        doctors.splice(index, 1);

        if (doctors.length === 0) return;

        currentIndex = currentIndex % doctors.length;

        createIndicators();
        displayDoctor(currentIndex);

    }

    // -------------------------------------------------
    // 4. Create indicators
    // -------------------------------------------------

    function createIndicators() {

        indicators.replaceChildren();

        doctors.forEach(() => {

            const dot = document.createElement("span");

            indicators.appendChild(dot);

        });

    }

    function updateIndicators(index) {

        const dots = indicators.children;

        Array.from(dots).forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === index
            );

        });

    }

    // -------------------------------------------------
    // 5. Next doctor
    // -------------------------------------------------

    function nextDoctor() {

        if (doctors.length <= 1) return;

        currentIndex =
            (currentIndex + 1) % doctors.length;

        displayDoctor(currentIndex);

    }

    // -------------------------------------------------
    // 6. Automatic slideshow
    // -------------------------------------------------

    function startSlideshow() {

        stopSlideshow();

        timer = setInterval(() => {

            if (!paused &&
                !document.hidden &&
                !window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches) {

                nextDoctor();

            }

        }, INTERVAL);

    }

    function stopSlideshow() {

        if (timer) {
            clearInterval(timer);
            timer = null;
        }

    }

    // -------------------------------------------------
    // 7. Pause on hover and when tab is hidden
    // -------------------------------------------------

    slider.addEventListener("mouseenter", () => {
        paused = true;
    });

    slider.addEventListener("mouseleave", () => {
        paused = false;
    });

    slider.addEventListener("focusin", () => {
        paused = true;
    });

    slider.addEventListener("focusout", () => {
        paused = false;
    });

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopSlideshow();
        } else if (doctors.length > 1) {
            startSlideshow();
        }

    });

    // -------------------------------------------------
    // 8. Initialize
    // -------------------------------------------------

    loadDoctors();

});
