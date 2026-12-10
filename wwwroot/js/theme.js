
(function () {

    const validThemes = ["teal", "blue", "green", "purple"];
    let initialized = false;

    function applyTheme(theme, options) {

        if (!validThemes.includes(theme)) return;

        if (theme === "teal") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme", theme);
        }

        localStorage.setItem("siddhi-hospital-theme", theme);

        options.forEach(option => {
            const active = option.dataset.theme === theme;
            option.classList.toggle("active", active);
            option.setAttribute("aria-pressed", String(active));
        });
    }

    function initializeThemePicker() {

        if (initialized) return;

        const picker = document.getElementById("themePicker");
        const toggle = document.getElementById("themePickerToggle");
        const palette = document.getElementById("themePalette");

        if (!picker || !toggle || !palette) return;

        const options = picker.querySelectorAll(".theme-option");

        if (!options.length) return;

        initialized = true;

        const savedTheme = localStorage.getItem("siddhi-hospital-theme");
        const initialTheme = validThemes.includes(savedTheme)
            ? savedTheme
            : "teal";

        toggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen =
                toggle.getAttribute("aria-expanded") === "true";

            toggle.setAttribute("aria-expanded", String(!isOpen));
            palette.style.display = isOpen ? "none" : "block";
        });

        options.forEach(option => {
            option.addEventListener("click", function (event) {
                event.stopPropagation();

                applyTheme(option.dataset.theme, options);

                toggle.setAttribute("aria-expanded", "false");
                palette.style.display = "none";
            });
        });

        document.addEventListener("click", function (event) {
            if (!picker.contains(event.target)) {
                toggle.setAttribute("aria-expanded", "false");
                palette.style.display = "none";
            }
        });

        applyTheme(initialTheme, options);
    }

    // Wait for the dynamically loaded shared header.
    document.addEventListener("headerLoaded", initializeThemePicker);

    // Also initialize if the header already exists.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeThemePicker);
    } else {
        initializeThemePicker();
    }

})();
