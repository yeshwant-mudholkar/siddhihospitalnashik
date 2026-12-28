/* =====================================================
   SIDDHI HOSPITAL - DYNAMIC OPTIMIZED GALLERY
   Loads category image-mapping.csv files from Azure Storage.
   Yeshwant Mudholkar 08-12-2026 / 26/12/2026
   ===================================================== */

(function () {
    "use strict";

    const OPTIMIZED_BASE = "images/optimized/";

    const galleryGroup =
        document.body.dataset.galleryGroup || "hospital";

    const CATEGORY_CONFIG = [
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "A look at Siddhi Hospital and its surroundings.", details: "", showDetailsPane: 0, showDetailsSection: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "reception", title: "Reception and Waiting Areas", description: "Our reception and visitor waiting spaces.", details: "", showDetailsPane: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "interior", title: "Hospital Interiors", description: "Hospital corridors and interior spaces.", details: "", showDetailsPane: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "consultation", title: "Consultation Rooms", description: "Consultation spaces within the hospital.", details: "", showDetailsPane: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "departments", title: "Departments", description: "Department information and hospital service directories.", details: "", showDetailsPane: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "rooms", title: "Hospital Rooms", description: "An overview of the hospital rooms and wards.", details: "", showDetailsPane: 0, showDetailsSection: 0 },
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "A look at Siddhi Hospital and its surroundings.", details: "", showDetailsPane: 0, showDetailsSection: 0 },

        {
            group: "facilities", folder: "icu", title: "Intensive Care Unit (ICU)", description: "ICU", "details": [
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
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        {
            group: "facilities", folder: "operation-theatre", title: "Operation Theatres", description: "", "details": [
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
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        {
            group: "facilities",
            folder: "eecp",
            title: "EECP (Enhanced External Counterpulsation) - Cardiac Care",
            description: "Advanced Non-Invasive Cardiac Therapy",
            details: "",
            detailsHtml: `
                <div class="eecp-content">
                    <section class="eecp-section eecp-contributor">
                        <h3>Medical Information</h3>
                        <strong>Dr. Nitin Ghaisas</strong>
                    </section>
                    <section class="eecp-section">
                        <h3>Introduction to EECP</h3>
                        <p>
                            Enhanced External Counterpulsation (EECP) is a
                            non-invasive cardiac therapy used mainly for
                            selected patients with chronic stable angina
                            and certain cardiovascular conditions.
                        </p>
                        <p>
                            The treatment uses specially designed inflatable
                            cuffs placed around the calves, thighs and
                            buttocks. These cuffs inflate and deflate in
                            synchronization with the patient's heartbeat.
                        </p>
                    </section>
                    <section class="eecp-section">
                        <h3>How Does EECP Work?</h3>
                        <ul>
                            <li>
                                <strong>During Diastole:</strong>
                                The cuffs inflate sequentially to help
                                increase blood flow towards the heart.
                            </li>
                            <li>
                                <strong>Before Systole:</strong>
                                The cuffs deflate rapidly, helping reduce
                                resistance against which the heart pumps.
                            </li>
                        </ul>
                    </section>
                    <section class="eecp-section">
                        <h3>Importance & Benefits of EECP</h3>
                        <ul>
                            <li>
                                <strong>Improves Blood Circulation:</strong>
                                Supports blood flow to the heart muscle.
                            </li>
                            <li>
                                <strong>Reduces Chest Pain:</strong>
                                May reduce the frequency and severity
                                of angina symptoms.
                            </li>
                            <li>
                                <strong>Non-Invasive Treatment:</strong>
                                Does not require surgery, injections
                                or catheterization.
                            </li>
                            <li>
                                <strong>Supports Heart Function:</strong>
                                May improve cardiovascular efficiency
                                in selected patients.
                            </li>
                            <li>
                                <strong>Reduces Heart Workload:</strong>
                                Helps reduce the workload of the heart.
                            </li>
                            <li>
                                <strong>Promotes Collateral Circulation:</strong>
                                May encourage the development of
                                alternative small blood vessels.
                            </li>
                            <li>
                                <strong>Improves Exercise Capacity:</strong>
                                May help patients perform daily activities
                                with less discomfort.
                            </li>
                            <li>
                                <strong>Enhances Quality of Life:</strong>
                                May improve physical activity and
                                overall well-being.
                            </li>
                            <li>
                                <strong>Additional Cardiac Care Option:</strong>
                                Can be considered for selected patients
                                with persistent angina symptoms.
                            </li>
                            <li>
                                <strong>Outpatient Treatment:</strong>
                                Generally performed without requiring
                                hospital admission.
                            </li>
                        </ul>
                    </section>
                    <section class="eecp-section">
                        <h3>Who May Benefit From EECP?</h3>
                        <ul>
                            <li>Patients experiencing chronic stable angina.</li>
                            <li>
                                Patients with persistent symptoms despite
                                appropriate medical treatment.
                            </li>
                            <li>
                                Patients who are not suitable candidates
                                for certain invasive cardiac procedures.
                            </li>
                        </ul>
                    </section>
                    <section class="eecp-section">
                        <h3>Why Is EECP Important?</h3>
                        <p>
                            EECP provides an additional non-invasive
                            treatment option for selected patients with
                            chronic heart-related chest pain. It aims to
                            improve blood circulation, reduce angina
                            symptoms and support everyday activities.
                        </p>
                    </section>
                    <section class="eecp-section eecp-medical-note">
                        <h3>Important Medical Information</h3>
                        <p>
                            EECP is not a replacement for prescribed cardiac
                            medicines, angioplasty or bypass surgery when
                            these are medically indicated.
                        </p>
                        <p>
                            Its suitability must be assessed individually
                            by a qualified cardiologist.
                        </p>
                    </section>
                </div>
            `,
            showDetailsPane: 1,
            showDetailsSection: 1
        },
        {
            group: "facilities", folder: "clinical-room", title: "Clinical Rooms", description: "", "details": [
                "Super Deluxe",
                "Deluxe",
                "Special",
                "Semi-Special",
                "General",
                "----",
                "All rooms have a Central Oxygen System"
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        {
            group: "facilities", folder: "diagnostic",
            title: "Diagnostic & Extra Facilities", description: "", "details": [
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
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        {
            group: "facilities", folder: "diagnostic", title: "Interventional Pulmonology", description: "", "details": [
                "Video Bronchoscopy",
                "Rigid Bronchoscopy",
                "EBUS – Radial and Curvilinear",
                "Cryo Biopsy – Pending Hospital Confirmation",
                "Thoracoscopy",
                "Sleep Study",
                "6 Minute Walk Test"
            ], showDetailsPane: 1, showDetailsSection: 0
        }, {
            group: "facilities", folder: "pathology", title: "Pathology", description: "", "details": [
                "Pathology laboratory and work areas",
                "Diagnostic laboratory testing"
            ], showDetailsPane: 1, showDetailsSection: 0
        }, {
            group: "facilities", folder: "clinical-room", title: "Other Procedures", description: "", "details": [
                "Gastroscopy",
                "Colonoscopy",
                "Cystoscopy",
                "Laparoscopy",
                "Thoracoscopy"
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        {
            group: "facilities", folder: "icu", title: "Emergency & Supporting Infrastructure", description: "", "details": [
                "24-Hour Emergency Service",
                "24-Hour Generator Backup",
                "24-Hour Pathology",
                "24-Hour Pharmacy",
                "Patient Stretcher Lift",
                "Trained and Patient-Friendly Staff"
            ], showDetailsPane: 1, showDetailsSection: 0
        },
        { group: "facilities", folder: "dialysis", title: "Dialysis", description: "", "details": "", showDetailsPane: 1 },
        {
            group: "facilities",
            folder: "research",
            title: "Clinical Research",
            description: "", "details": "",
            showDetailsPane: 1, showDetailsSection: 0
        },
    ];

    document.addEventListener("DOMContentLoaded", initializeGallery);

    function shouldShowDetailsPane(config) {
        if (config.showDetailsPane === 0) return false;
        if (config.showDetailsPane === 1) return true;

        return (
            (typeof config.detailsHtml === "string" &&
                config.detailsHtml.trim() !== "") ||
            (Array.isArray(config.details) &&
                config.details.some(item =>
                    typeof item === "string" &&
                    item.trim() !== ""
                ))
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
                false // Hide Back to Categories on the initial Hospital/Facilities screen.
            );
        }
        function showGroupCategories(target, section, sectionCategories, allCategories, showBack = true) {
            target.innerHTML = "";

            if (showBack) {
                const backButton = document.createElement("button");
                backButton.type = "button";
                backButton.className = "gallery-back-button";
                backButton.textContent = "← Back to Categories";
                backButton.addEventListener("click", () => showCategories(target, allCategories));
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
                card.setAttribute("aria-label", `${category.title}, ${category.images.length} photos`);

                const image = document.createElement("img");
                image.src = category.images[0].thumbnailUrl;
                image.alt = category.images[0].caption;
                image.loading = index < 3 ? "eager" : "lazy";
                image.decoding = "async";
                image.addEventListener("error", () => image.classList.add("gallery-image-unavailable"), { once: true });

                const details = document.createElement("div");
                details.className = "gallery-category-details";

                const title = document.createElement("h2");
                title.textContent = category.title;

                const summary = document.createElement("p");
                summary.textContent = category.description;

                const count = document.createElement("span");
                count.className = "gallery-photo-count";
                count.textContent = `${category.images.length} ${category.images.length === 1 ? "Photo" : "Photos"}`;

                details.append(title, summary, count);
                card.append(image, details);
                card.addEventListener("click", () => showCategory(target, category, sectionCategories));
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
            backButton.textContent = galleryGroup === "facilities"
                ? "← Back to Facilities"
                : "← Back to Categories";
            backButton.addEventListener("click", () => {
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
                showGroupCategories(target, groupConfig[galleryGroup], allCategories, allCategories, false);
            });

            const heading = document.createElement("h2");
            heading.className = "gallery-detail-heading";
            heading.textContent = category.title;

            const description = document.createElement("p");
            description.className = "gallery-detail-description";
            description.textContent = category.description || "";

            if (shouldShowDetailsPane(category)) {
                renderFacilityExperience(target, category, backButton, heading, description);
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            // Original Hospital Gallery presentation remains unchanged.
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
                image.addEventListener("error", () => image.classList.add("gallery-image-unavailable"), { once: true });

                const caption = document.createElement("span");
                caption.className = "gallery-caption";
                caption.textContent = item.caption;

                card.append(image, caption);
                card.addEventListener("click", () => openViewer(category, index));
                grid.appendChild(card);
            });

            backButton.textContent = "← Back to Photo Gallery";
            target.append(backButton, heading, description, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function renderFacilityExperience(target, category, backButton, heading, description) {
            // Facility detail screens show the facility title in the details pane,
            // so keep the back control compact and omit the duplicate outer heading.
            backButton.classList.add("facility-gallery-back-button");

            const experience = document.createElement("div");
            experience.className = "facility-gallery-experience";

            const photoPanel = document.createElement("section");
            photoPanel.className = "facility-gallery-photos";
            photoPanel.setAttribute("aria-label", `${category.title} photographs`);

            const mainPhotoButton = document.createElement("button");
            mainPhotoButton.type = "button";
            mainPhotoButton.className = "facility-gallery-main-photo";
            mainPhotoButton.setAttribute("aria-label", "Enlarge selected photograph");

            const mainImage = document.createElement("img");
            mainImage.src = category.images[0].largeUrl;
            mainImage.alt = category.images[0].caption;
            mainImage.decoding = "async";
            mainPhotoButton.appendChild(mainImage);

            const thumbnailsHeading = document.createElement("h3");
            thumbnailsHeading.className = "facility-gallery-thumbnails-heading";
            thumbnailsHeading.textContent = "Facility photographs";

            const thumbnails = document.createElement("div");
            thumbnails.className = "facility-gallery-thumbnails";
            thumbnails.setAttribute("aria-label", "Select a photograph");

            let selectedIndex = 0;

            category.images.forEach((item, index) => {
                const thumbnailButton = document.createElement("button");
                thumbnailButton.type = "button";
                thumbnailButton.className = "facility-gallery-thumbnail";
                thumbnailButton.setAttribute("aria-label", `Show photograph ${index + 1}: ${item.caption}`);
                thumbnailButton.setAttribute("aria-pressed", String(index === 0));

                const thumbnailImage = document.createElement("img");
                thumbnailImage.src = item.thumbnailUrl;
                thumbnailImage.alt = "";
                thumbnailImage.loading = index < 4 ? "eager" : "lazy";
                thumbnailImage.decoding = "async";
                thumbnailButton.appendChild(thumbnailImage);

                thumbnailButton.addEventListener("click", () => {
                    selectedIndex = index;
                    mainImage.src = item.largeUrl;
                    mainImage.alt = item.caption;

                    thumbnails.querySelectorAll(".facility-gallery-thumbnail").forEach((button, buttonIndex) => {
                        button.setAttribute("aria-pressed", String(buttonIndex === selectedIndex));
                    });
                });

                thumbnails.appendChild(thumbnailButton);
            });

            mainPhotoButton.addEventListener("click", () => openViewer(category, selectedIndex));

            const photoHint = document.createElement("p");
            photoHint.className = "facility-gallery-photo-hint";
            photoHint.textContent = "Click a photograph to enlarge";

            if (category.showDetailsSection === 1) {
                if (category.showDetailsSection === 1) {
                    photoPanel.appendChild(mainPhotoButton);

                    const detailsButton = document.createElement("button");
                    detailsButton.type = "button";
                    detailsButton.className = "eecp-details-button";
                    detailsButton.textContent = "Discover EECP Treatment ↓";

                    detailsButton.addEventListener("click", (event) => {
                        event.stopPropagation();

                        detailsPanel.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    });

                    photoPanel.appendChild(detailsButton);

                } else {
                    photoPanel.append(
                        mainPhotoButton,
                        thumbnailsHeading,
                        thumbnails,
                        photoHint
                    );
                }

            } else {
                photoPanel.append(
                    mainPhotoButton,
                    thumbnailsHeading,
                    thumbnails,
                    photoHint
                );
            }

            const detailsPanel = document.createElement("aside");
            detailsPanel.className = "facility-gallery-details";
            detailsPanel.setAttribute("aria-label", `${category.title} details`);

            const detailsHeading = document.createElement("h2");
            detailsHeading.className = "facility-gallery-details-title";
            detailsHeading.textContent = category.title;

            const detailsDescription = document.createElement("p");
            detailsDescription.className = "facility-gallery-details-description";
            detailsDescription.textContent = category.description || "";


            const detailItems = Array.isArray(category.details)
                ? category.details.filter(item =>
                    typeof item === "string" && item.trim() !== ""
                )
                : [];

            // EECP and other facilities with custom HTML presentation
            if (typeof category.detailsHtml === "string" &&
                category.detailsHtml.trim() !== "") {

                const customDetails = document.createElement("div");
                customDetails.className = "facility-custom-details";

                // Only use trusted, developer-authored HTML from CATEGORY_CONFIG.
                customDetails.innerHTML = category.detailsHtml;

                detailsPanel.append(customDetails);

            } else if (detailItems.length) {

                // Existing presentation for all other facilities
                const listHeading = document.createElement("h3");
                listHeading.className = "facility-gallery-details-heading";
                listHeading.textContent = "Facilities";

                const list = document.createElement("ul");
                list.className = "facility-gallery-details-list";

                detailItems.forEach(item => {
                    const listItem = document.createElement("li");
                    listItem.textContent = item;

                    if (/^-{3,}$/.test(item.trim())) {
                        listItem.className = "facility-gallery-details-separator";
                        listItem.setAttribute("aria-hidden", "true");
                    }

                    list.appendChild(listItem);
                });

                detailsPanel.append(listHeading, list);

            } else {

                const emptyMessage = document.createElement("p");
                emptyMessage.className = "facility-gallery-details-empty";
                emptyMessage.textContent =
                    "";

                detailsPanel.append(emptyMessage);
            }

            // Apply vertical layout only to categories configured for it
            if (category.showDetailsSection === 1) {
                experience.classList.add("facility-details-below-layout");
            }

            experience.append(photoPanel, detailsPanel);
            target.append(backButton, experience);
        }

        function openViewer(category, imageIndex) {
            window.SiddhiGalleryEngine.open(category.images, imageIndex);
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
        headers.forEach((header, index) => row[header] = (values[index] || "").trim());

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
            ).filter(value => !/^large\/|^thumbnails\//i.test(value)).slice(-1)[0] || "";
        }

        const fileName = (originalPath.split("/").pop() || largePath.split("/").pop()).replace(/\.[^.]+$/, "");
        const caption = fileName.replace(/[-_]+/g, " ").replace(/\b\w/g, char => char.toUpperCase());

        const normalizeRelative = value => value.replace(/\/{2,}/g, "/").replace(/^\/+/, "");
        return {
            caption,
            largeUrl: categoryPath + normalizeRelative(largePath),
            thumbnailUrl: categoryPath + normalizeRelative(thumbnailPath),
            publicationReview: review
        };
    }
})();