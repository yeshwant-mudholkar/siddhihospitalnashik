
document.addEventListener("DOMContentLoaded", async function () {

    // Load shared header
    const headerContainer = document.getElementById("site-header");

    // =========================================
    // Floating Contact Panel
    // =========================================

    const CONTACT_PANEL_DEFAULT_OPEN = false;

    document.addEventListener("headerLoaded", function () {

        const contactRoot = document.getElementById("floatingContact");
        const contactToggle = document.getElementById("contactToggle");
        const contactPanel = document.getElementById("contactPanel");

        if (!contactRoot || !contactToggle || !contactPanel) {
            return;
        }

        let isOpen = CONTACT_PANEL_DEFAULT_OPEN;

        function setContactPanelState(open) {
            isOpen = open;

            contactPanel.hidden = !isOpen;
            contactToggle.setAttribute("aria-expanded", String(isOpen));
            contactRoot.classList.toggle("is-open", isOpen);
        }

        // Apply the configured initial state
        setContactPanelState(isOpen);

        // Toggle on click
        contactToggle.addEventListener("click", function () {
            setContactPanelState(!isOpen);
        });

    });

    if (headerContainer) {
        try {
            const response = await fetch("/components/header.html");

            if (!response.ok) {
                throw new Error("Unable to load shared header.");
            }

            headerContainer.innerHTML = await response.text();
            document.dispatchEvent(new Event("headerLoaded"));
        }
        catch (error) {
            console.error("Header loading error:", error);
        }
    }

    // Load shared footer
    const footerContainer = document.getElementById("site-footer");

    if (footerContainer) {
        try {
            const response = await fetch("/components/footer.html");

            if (!response.ok) {
                throw new Error("Unable to load shared footer.");
            }

            footerContainer.innerHTML = await response.text();
        }
        catch (error) {
            console.error("Footer loading error:", error);
        }
    }

});
