/* =====================================================
   SIDDHI HOSPITAL - DYNAMIC OPTIMIZED GALLERY
   Loads category image-mapping.csv files from Azure Storage.
   Yeshwant Mudholkar 08-12-2026
   ===================================================== */

(function () {
    "use strict";

    const OPTIMIZED_BASE = "images/optimized/";

    const galleryGroup =
        document.body.dataset.galleryGroup || "hospital";

    const CATEGORY_CONFIG = [
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "A look at Siddhi Hospital and its surroundings.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "reception", title: "Reception and Waiting Areas", description: "Our reception and visitor waiting spaces.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "interior", title: "Hospital Interiors", description: "Hospital corridors and interior spaces.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "consultation", title: "Consultation Rooms", description: "Consultation spaces within the hospital.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "departments", title: "Departments", description: "Department information and hospital service directories.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "rooms", title: "Hospital Rooms", description: "An overview of the hospital rooms and wards.", details: "", showDetailsPane: 0 },
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "A look at Siddhi Hospital and its surroundings.", details: "", showDetailsPane: 0 },

        {
            group: "facilities",
            folder: "icu",
            title: "Intensive Care Unit (ICU)",
            description: "ICU",
            details: [
                "8-Bedded Medical ICU",
                "4-Bedded Surgical ICU",
                "Central O2",
                "Central Suction",
                "Invasive & Non-Invasive Ventilators",
                "Video Laryngoscope",
                "Infusion Pump",
                "Multipara Monitors",
                "D-Fibrillators",
                "ABG, I-STAT Point of Care",
                "Pacemaker",
                "Positive Ventilation"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "operation-theatre",
            title: "Operation Theatres",
            description: "",
            details: [
                "Major OT – Equipped With",
                "-----",
                "Laminar Air Flow",
                "Positive Air Flow",
                "Automatic Hydraulic Operation Table with Ortho and Neuro Attachments",
                "GE Anaesthesia Work Station",
                "Double Dome High Frequency LED Light System",
                "9-inch High Frequency C-Arm",
                "Anaesthesia Pendant",
                "-----",
                "Minor OT – Equipped With",
                "-----",
                "Laminar Air Flow",
                "Positive Air Flow",
                "Anaesthesia Pendant",
                "Automatic Hydraulic Operation Table",
                "GE Anaesthesia Work Station"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "clinical-room",
            title: "Clinical Rooms",
            description: "",
            details: [
                "Super Deluxe",
                "Deluxe",
                "Special",
                "Semi-Special",
                "General",
                "----",
                "All rooms have a Central Oxygen System"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "diagnostic",
            title: "Diagnostic & Extra Facilities",
            description: "",
            details: [
                "Spirometry / Pulmonary Function Test",
                "Oscillometry – Pending Hospital Confirmation",
                "Digital X-ray",
                "Sonography",
                "2D Echo",
                "Stress Test",
                "Pulmonary Function Test (PFT)",
                "FENO",
                "Diffusion Study (DLCO)",
                "ABG",
                "----",
                "Sleep Study",
                "6 Minute Walk Test",
                "24-Hour Pathology",
                "24-Hour Pharmacy",
                "Patient Stretcher Lift"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "diagnostic",
            title: "Interventional Pulmonology",
            description: "",
            details: [
                "Video Bronchoscopy",
                "Rigid Bronchoscopy",
                "EBUS – Radial and Curvilinear",
                "Cryo Biopsy – Pending Hospital Confirmation",
                "Thoracoscopy",
                "Sleep Study",
                "6 Minute Walk Test"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "pathology",
            title: "Pathology",
            description: "",
            details: [
                "Pathology laboratory and work areas",
                "Diagnostic laboratory testing"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "clinical-room",
            title: "Other Procedures",
            description: "",
            details: [
                "Gastroscopy",
                "Colonoscopy",
                "Cystoscopy",
                "Laparoscopy",
                "Thoracoscopy"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "icu",
            title: "Emergency & Supporting Infrastructure",
            description: "",
            details: [
                "24-Hour Emergency Service",
                "24-Hour Generator Backup",
                "24-Hour Pathology",
                "24-Hour Pharmacy",
                "Patient Stretcher Lift",
                "Trained and Patient-Friendly Staff"
            ],
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "dialysis",
            title: "Dialysis",
            description: "",
            details: "",
            showDetailsPane: 1
        },
        {
            group: "facilities",
            folder: "research",
            title: "Clinical Research",
            description: "",
            details: "",
            showDetailsPane: 1
        }
    ];

    document.addEventListener("DOMContentLoaded", initializeGallery);

    function shouldShowDetailsPane(config) {
        if (config.showDetailsPane === 0) return false;
        if (config.showDetailsPane === 1) return true;

        return Array.isArray(config.details) &&
            config.details.some(item =>
                typeof item === "string" && item.trim() !== ""
            );
    }

    async function initializeGallery() {
        const container = document.getElementById("gallery-content");
        if (!container) return;

        container.setAttribute("aria-live", "polite");
        container.innerHTML = '<p class="gallery-status">Loading hospital gallery…</p>';

        const results = await Promise.all(CATEGORY_CONFIG.map(loadCategory));
        const categories = results.filter(category => category.images.length > 0);

        if (!categories.length) {
            container.innerHTML = '<p class="gallery-status gallery-error">The gallery could not be loaded. Please refresh the page or try again later.</p>';
            return;
        }

        showCategories(container, categories);

        async function loadCategory(config) {
            const categoryPath = `${OPTIMIZED_BASE}${config.group}/${config.folder}/`;
            const csvUrl = `${categoryPath}image-mapping.csv`;

            try {
                const response = await fetch(csvUrl, { cache: "no-cache" });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const csvText = await response.text();
                const rows = parseCSV(csvText);
                if (rows.length < 2) throw new Error("CSV contains no image records.");

                const header = rows[0].map(value => value.trim().toLowerCase());
                const images = rows.slice(1)
                    .filter(row => row.some(value => value.trim() !== ""))
                    .map(row => mapImageRow(header, row, categoryPath))
                    .filter(image => image && image.thumbnailUrl && image.largeUrl);

                return { ...config, images };
            } catch (error) {
                console.warn(`Gallery category could not be loaded: ${config.title}`, error);
                return { ...config, images: [] };
            }
        }

        function showCategories(target, items) {
            const selectedCategories = items.filter(
                category => category.group === galleryGroup
            );

            const groupConfig = {
                hospital: {
                    group: "hospital",
                    title: "Hospital Gallery",
                    description: "Explore our hospital exterior, reception, interiors, consultation rooms, departments and patient rooms."
                },

                facilities: {
                    group: "facilities",
                    title: "Hospital Facilities",
                    description: "Explore Siddhi Hospital's facilities, equipment and specialised services."
                }
            };

            const selectedGroup = groupConfig[galleryGroup];

            if (!selectedGroup) {
                console.error("Invalid gallery group:", galleryGroup);
                return;
            }

            showGroupCategories(
                target,
                selectedGroup,
                selectedCategories,
                selectedCategories,
                false
            );
        }

        function showGroupCategories(
            target,
            section,
            sectionCategories,
            allCategories,
            showBack = true
        ) {
            target.innerHTML = "";

            if (showBack) {
                const backButton = document.createElement("button");
                backButton.type = "button";
                backButton.className = "gallery-back-button";
                backButton.textContent = "← Back to Categories";
                backButton.addEventListener("click", () =>
                    showCategories(target, allCategories)
                );

                target.appendChild(backButton);
            }

            const heading = document.createElement("h2");
            heading.className = "gallery-detail-heading";
            heading.textContent = section.title;

            const description = document.createElement("p");
            description.className = "gallery-detail-description";
            description.textContent = section.description;

            const grid = document.createElement("div");
            grid.className = "gallery-category-grid";

            sectionCategories.forEach((category, index) => {
                const card = document.createElement("button");
                card.type = "button";
                card.className = "gallery-category-card";
                card.setAttribute(
                    "aria-label",
                    `${category.title}, ${category.images.length} photos`
                );

                const image = document.createElement("img");
                image.src = category.images[0].thumbnailUrl;
                image.alt = category.images[0].caption;
                image.loading = index < 3 ? "eager" : "lazy";
                image.decoding = "async";
                image.addEventListener("error", () =>
                    image.classList.add("gallery-image-unavailable"),
                    { once: true }
                );

                const details = document.createElement("div");
                details.className = "gallery-category-details";

                const title = document.createElement("h2");
                title.textContent = category.title;

                const summary = document.createElement("p");
                summary.textContent = category.description;

                const count = document.createElement("span");
                count.className = "gallery-photo-count";
                count.textContent =
                    `${category.images.length} ${category.images.length === 1 ? "Photo" : "Photos"}`;

                details.append(title, summary, count);
                card.append(image, details);

                card.addEventListener("click", () => {
                    if (shouldShowDetailsPane(category)) {
                        openFacilityDetails(target, category, 0, sectionCategories);
                    } else {
                        showCategory(target, category, sectionCategories);
                    }
                });

                grid.appendChild(card);
            });

            target.append(heading, description, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function showCategory(target, category, allCategories) {
            target.innerHTML = "";

            const backButton = document.createElement("button");
            backButton.type = "button";
            backButton.className = "gallery-back-button";
            backButton.textContent = "← Back to Categories";

            backButton.addEventListener("click", () => {
                showCategories(target, categories);
            });

            const heading = document.createElement("h2");
            heading.className = "gallery-detail-heading";
            heading.textContent = category.title;

            const description = document.createElement("p");
            description.className = "gallery-detail-description";
            description.textContent = category.description;

            const grid = document.createElement("div");
            grid.className = "gallery-grid";

            category.images.forEach((item, index) => {
                const card = document.createElement("button");
                card.type = "button";
                card.className = "gallery-item";
                card.setAttribute("aria-label", `Open ${item.caption}`);

                const image = document.createElement("img");
                image.src = item.thumbnailUrl;
                image.alt = item.caption;
                image.loading = "lazy";
                image.decoding = "async";
                image.addEventListener("error", () =>
                    image.classList.add("gallery-image-unavailable"),
                    { once: true }
                );

                const caption = document.createElement("span");
                caption.className = "gallery-caption";
                caption.textContent = item.caption;

                card.append(image, caption);

                // The details pane is opened only when an individual
                // facility photo is clicked. Hospital photos retain
                // the existing full-screen viewer behaviour.
                card.addEventListener("click", () => {
                    if (shouldShowDetailsPane(category)) {
                        openFacilityDetails(target, category, index, allCategories);
                    } else {
                        openViewer(category, index);
                    }
                });

                grid.appendChild(card);
            });

            backButton.textContent = galleryGroup === "facilities"
                ? "← Back to Hospital Facilities"
                : "← Back to Hospital Gallery";

            target.append(backButton, heading, description, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openFacilityDetails(target, category, selectedIndex, allCategories) {
            target.innerHTML = "";

            const backButton = document.createElement("button");
            backButton.type = "button";
            backButton.className = "gallery-back-button";
            backButton.textContent = "← Back to Facility Photos";

            backButton.addEventListener("click", () => {
                showCategories(target, categories);
            });
            const heading = document.createElement("h2");
            heading.className = "gallery-detail-heading";
            heading.textContent = category.title;

            const experience = document.createElement("div");
            experience.className = "facility-gallery-experience";

            // LEFT SIDE: Main photo and thumbnails
            const photosPanel = document.createElement("section");
            photosPanel.className = "facility-gallery-photos";
            photosPanel.setAttribute("aria-label", `${category.title} photos`);

            const mainPhotoButton = document.createElement("button");
            mainPhotoButton.type = "button";
            mainPhotoButton.className = "facility-gallery-main-photo";
            mainPhotoButton.setAttribute(
                "aria-label",
                "Open selected photo in full-screen viewer"
            );

            const mainPhoto = document.createElement("img");
            mainPhoto.alt = category.images[selectedIndex].caption;
            mainPhoto.loading = "eager";
            mainPhoto.decoding = "async";
            mainPhoto.src = category.images[selectedIndex].largeUrl;

            mainPhoto.addEventListener("error", () => {
                mainPhoto.classList.add("gallery-image-unavailable");
            }, { once: true });

            mainPhotoButton.appendChild(mainPhoto);

            // Clicking the large photo opens the existing full-screen viewer.
            mainPhotoButton.addEventListener("click", () => {
                openViewer(category, selectedIndex);
            });

            const thumbnailsHeading = document.createElement("h3");
            thumbnailsHeading.className = "facility-gallery-thumbnails-heading";
            thumbnailsHeading.textContent = "More Photos";

            const thumbnails = document.createElement("div");
            thumbnails.className = "facility-gallery-thumbnails";
            thumbnails.setAttribute("aria-label", "Select a photo");

            function selectPhoto(index) {
                selectedIndex = index;

                const selectedImage = category.images[index];

                mainPhoto.src = selectedImage.largeUrl;
                mainPhoto.alt = selectedImage.caption;
                mainPhoto.classList.remove("gallery-image-unavailable");

                mainPhotoButton.setAttribute(
                    "aria-label",
                    `Open ${selectedImage.caption} in full-screen viewer`
                );

                // Update the selected thumbnail state.
                Array.from(thumbnails.children).forEach(
                    (thumbnail, thumbnailIndex) => {
                        thumbnail.setAttribute(
                            "aria-pressed",
                            thumbnailIndex === selectedIndex ? "true" : "false"
                        );
                    }
                );
            }

            category.images.forEach((item, index) => {
                const thumbnailButton = document.createElement("button");
                thumbnailButton.type = "button";
                thumbnailButton.className = "facility-gallery-thumbnail";
                thumbnailButton.setAttribute("aria-label", `View ${item.caption}`);
                thumbnailButton.setAttribute(
                    "aria-pressed",
                    index === selectedIndex ? "true" : "false"
                );

                const thumbnailImage = document.createElement("img");
                thumbnailImage.src = item.thumbnailUrl;
                thumbnailImage.alt = item.caption;
                thumbnailImage.loading = "lazy";
                thumbnailImage.decoding = "async";

                thumbnailImage.addEventListener("error", () => {
                    thumbnailImage.classList.add("gallery-image-unavailable");
                }, { once: true });

                thumbnailButton.appendChild(thumbnailImage);

                thumbnailButton.addEventListener("click", () => {
                    selectPhoto(index);
                });

                thumbnails.appendChild(thumbnailButton);
            });

            photosPanel.append(
                mainPhotoButton,
                thumbnailsHeading,
                thumbnails
            );

            // RIGHT SIDE: Facility information
            const detailsPanel = document.createElement("aside");
            detailsPanel.className = "facility-gallery-details";

            const detailsTitle = document.createElement("h3");
            detailsTitle.className = "facility-gallery-details-title";
            detailsTitle.textContent = category.title;

            const detailsHeading = document.createElement("h4");
            detailsHeading.className = "facility-gallery-details-heading";
            detailsHeading.textContent = "Facility Details";

            const detailsList = document.createElement("div");
            detailsList.className = "facility-gallery-details-list";

            const detailItems = Array.isArray(category.details)
                ? category.details
                : [];

            const validDetails = detailItems.filter(item =>
                typeof item === "string" && item.trim() !== ""
            );

            if (validDetails.length) {
                validDetails.forEach(item => {
                    // Display separator markers as horizontal rules.
                    if (/^-{3,}$/.test(item.trim())) {
                        const separator = document.createElement("hr");
                        separator.className = "facility-gallery-details-separator";
                        detailsList.appendChild(separator);
                        return;
                    }

                    const detail = document.createElement("p");
                    detail.textContent = item;
                    detailsList.appendChild(detail);
                });
            } else {
                const emptyMessage = document.createElement("p");
                emptyMessage.className = "facility-gallery-details-empty";
                emptyMessage.textContent =
                    "Facility details will be updated soon.";

                detailsList.appendChild(emptyMessage);
            }

            detailsPanel.append(
                detailsTitle,
                detailsHeading,
                detailsList
            );

            experience.append(photosPanel, detailsPanel);

            target.append(
                backButton,
                heading,
                experience
            );

            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openViewer(category, imageIndex) {

            const viewerImages = category.images.map(item => ({
                src: item.largeUrl,
                alt: item.caption
            }));

            window.SiddhiGalleryEngine.open(viewerImages, imageIndex);
        }
    }

    // CSV parser supporting quoted fields, commas and escaped double quotes.
    function parseCSV(text) {
        const rows = [];
        let row = [];
        let field = "";
        let quoted = false;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];

            if (quoted) {
                if (char === '"' && text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else if (char === '"') {
                    quoted = false;
                } else {
                    field += char;
                }
            } else if (char === '"') {
                quoted = true;
            } else if (char === ",") {
                row.push(field);
                field = "";
            } else if (char === "\n") {
                row.push(field.replace(/\r$/, ""));
                rows.push(row);
                row = [];
                field = "";
            } else {
                field += char;
            }
        }

        if (field.length || row.length) {
            row.push(field.replace(/\r$/, ""));
            rows.push(row);
        }

        return rows;
    }

    function mapImageRow(headers, values, categoryPath) {
        const row = {};
        headers.forEach((header, index) =>
            row[header] = (values[index] || "").trim()
        );

        // Identify paths by their folder prefixes rather than relying only on column
        // positions. This tolerates older CSV rows with combined dimensions or shifted
        // metadata while still requiring both optimized image paths.
        const cells = values.map(value => (value || "").trim());
        const largePath = cells.find(value => /^large\/+.+\.webp$/i.test(value));
        const thumbnailPath = cells.find(value => /^thumbnails\/+.+\.webp$/i.test(value));

        if (!largePath || !thumbnailPath) return null;

        const originalPath = cells.find(value => /\.jpe?g$/i.test(value)) || "";
        const reviewIndex = headers.indexOf("publication_review");
        let review = reviewIndex >= 0 ? (values[reviewIndex] || "").trim() : "";

        // If the row was shifted and the review field landed elsewhere, retain trailing
        // non-path text as the review note rather than dropping it.
        if (!review) {
            const pathAndHeaderValues = new Set([largePath, thumbnailPath, originalPath]);

            review = cells.filter(value =>
                value && !pathAndHeaderValues.has(value) &&
                !/^\d+$/.test(value) &&
                !/^\d+\s*[xX]\s*\d+$/.test(value)
            ).filter(value =>
                !/^large\/|^thumbnails\//i.test(value)
            ).slice(-1)[0] || "";
        }

        const fileName = (
            originalPath.split("/").pop() ||
            largePath.split("/").pop()
        ).replace(/\.[^.]+$/, "");

        const caption = fileName
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, char => char.toUpperCase());

        const normalizeRelative = value =>
            value.replace(/\/{2,}/g, "/").replace(/^\/+/, "");

        return {
            caption,
            largeUrl: categoryPath + normalizeRelative(largePath),
            thumbnailUrl: categoryPath + normalizeRelative(thumbnailPath),
            publicationReview: review
        };
    }
})();