
document.addEventListener("DOMContentLoaded", async function () {

    // Load shared header
    const headerContainer = document.getElementById("site-header");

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
