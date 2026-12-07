﻿/* =====================================================
   SIDDHI HOSPITAL - DYNAMIC OPTIMIZED GALLERY
   Loads category image-mapping.csv files from Azure Storage.
   Yeshwant Mudholkar 08-12-2026
   ===================================================== */

(function () {
    "use strict";

    const OPTIMIZED_BASE = "images/optimized/";

    const CATEGORY_CONFIG = [
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "A look at Siddhi Hospital and its surroundings." },
        { group: "hospital", folder: "reception", title: "Reception and Waiting Areas", description: "Our reception and visitor waiting spaces." },
        { group: "hospital", folder: "exterior", title: "Hospital Exterior", description: "Hospital Front View, Entrance, Parking area, Medical Store." },
        { group: "hospital", folder: "interior", title: "Hospital Interiors", description: "Hospital corridors and interior spaces." },
        { group: "hospital", folder: "consultation", title: "Consultation Rooms", description: "Consultation spaces within the hospital." },
        { group: "hospital", folder: "departments", title: "Departments", description: "Department information and hospital service directories." },
        { group: "hospital", folder: "rooms", title: "Hospital Rooms", description: "An overview of the hospital rooms and wards." },

        { group: "facilities", folder: "clinical-room", title: "Clinical Facilities", description: "Clinical rooms and equipment." },
        { group: "facilities", folder: "diagnostic", title: "Diagnostic Facilities", description: "Diagnostic equipment and testing facilities." },
        { group: "facilities", folder: "dialysis", title: "Dialysis Facilities", description: "Dialysis facilities and equipment." },
        { group: "facilities", folder: "icu", title: "Intensive Care Unit (ICU)", description: "An overview of the hospital's ICU facilities." },
        { group: "facilities", folder: "operation-theatre", title: "Operation Theatre", description: "An overview of the operation theatre environment." },
        { group: "facilities", folder: "pathology", title: "Pathology", description: "Pathology laboratory and work areas." },
        { group: "facilities", folder: "research", title: "Research", description: "Research and clinical workspace." }
    ];

    document.addEventListener("DOMContentLoaded", initializeGallery);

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
        createViewer();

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
            target.innerHTML = "";

            const intro = document.createElement("div");
            intro.className = "gallery-landing-intro";

            const heading = document.createElement("h2");
            heading.textContent = "Explore Our Hospital";

            const description = document.createElement("p");
            description.textContent = "Browse photographs of our hospital, infrastructure and clinical facilities.";

            intro.append(heading, description);

            const grid = document.createElement("div");
            grid.className = "gallery-section-grid";

            const sections = [
                {
                    group: "hospital",
                    title: "Hospital Gallery",
                    description: "Explore our hospital exterior, reception, interiors, consultation rooms, departments and patient rooms.",
                    imageAlt: "Siddhi Hospital building and premises"
                },
                {
                    group: "facilities",
                    title: "Facilities Gallery",
                    description: "Explore our clinical, diagnostic, dialysis, ICU, operation theatre, pathology and research facilities.",
                    imageAlt: "Siddhi Hospital clinical facilities"
                }
            ];

            sections.forEach(section => {
                const sectionCategories = items.filter(category => category.group === section.group);
                if (!sectionCategories.length) return;

                const firstImage = sectionCategories[0].images[0];
                const card = document.createElement("button");
                card.type = "button";
                card.className = "gallery-section-card";
                card.setAttribute("aria-label", `${section.title}, ${sectionCategories.length} categories`);

                const image = document.createElement("img");
                image.src = firstImage.thumbnailUrl;
                image.alt = section.imageAlt;
                image.loading = "lazy";
                image.decoding = "async";
                image.addEventListener("error", () => image.classList.add("gallery-image-unavailable"), { once: true });

                const details = document.createElement("div");
                details.className = "gallery-section-card-details";

                const title = document.createElement("h2");
                title.textContent = section.title;

                const summary = document.createElement("p");
                summary.textContent = section.description;

                const count = document.createElement("span");
                count.className = "gallery-photo-count";
                count.textContent = `${sectionCategories.length} ${sectionCategories.length === 1 ? "Category" : "Categories"}`;

                details.append(title, summary, count);
                card.append(image, details);
                card.addEventListener("click", () => showGroupCategories(target, section, sectionCategories, items));
                grid.appendChild(card);
            });

            target.append(intro, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function showGroupCategories(target, section, sectionCategories, allCategories) {
            target.innerHTML = "";

            const backButton = document.createElement("button");
            backButton.type = "button";
            backButton.className = "gallery-back-button";
            backButton.textContent = "← Back to Photo Gallery";
            backButton.addEventListener("click", () => showCategories(target, allCategories));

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

            target.append(backButton, heading, description, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function showCategory(target, category, allCategories) {
            target.innerHTML = "";

            const backButton = document.createElement("button");
            backButton.type = "button";
            backButton.className = "gallery-back-button";
            backButton.textContent = "← Back to Categories";
            backButton.addEventListener("click", () => {
                const section = allCategories[0]?.group === "hospital"
                    ? { title: "Hospital Gallery", description: "Explore our hospital exterior, reception, interiors, consultation rooms, departments and patient rooms." }
                    : { title: "Facilities Gallery", description: "Explore our clinical, diagnostic, dialysis, ICU, operation theatre, pathology and research facilities." };
                showGroupCategories(target, section, allCategories, categories);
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
                image.addEventListener("error", () => image.classList.add("gallery-image-unavailable"), { once: true });

                const caption = document.createElement("span");
                caption.className = "gallery-caption";
                caption.textContent = item.caption;

                card.append(image, caption);
                card.addEventListener("click", () => openViewer(category, index));
                grid.appendChild(card);
            });

            target.append(backButton, heading, description, grid);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        function openViewer(category, imageIndex) {
            const viewer = document.getElementById("gallery-viewer");
            viewer.hidden = false;
            viewer.setAttribute("aria-label", `${category.title} photo viewer`);
            viewer.dataset.categoryIndex = String(categories.indexOf(category));
            viewer.dataset.imageIndex = String(imageIndex);
            document.body.classList.add("gallery-viewer-open");
            renderViewerImage(category, imageIndex);
            viewer.querySelector(".gallery-viewer-close").focus();
        }

        function renderViewerImage(category, imageIndex) {
            const viewer = document.getElementById("gallery-viewer");
            const item = category.images[imageIndex];
            const image = viewer.querySelector(".gallery-viewer-image");
            const caption = viewer.querySelector(".gallery-viewer-caption");
            const counter = viewer.querySelector(".gallery-viewer-counter");

            image.style.transform = "scale(1)";
            image.src = item.largeUrl;
            image.alt = item.caption;
            image.classList.remove("gallery-viewer-image-error");
            image.onerror = () => image.classList.add("gallery-viewer-image-error");

            caption.textContent = item.caption;
            counter.textContent = `${imageIndex + 1} / ${category.images.length}`;
            viewer.querySelector(".gallery-zoom-level").textContent = "100%";
            viewer.dataset.zoom = "1";
            viewer.querySelector(".gallery-viewer-prev").disabled = imageIndex === 0;
            viewer.querySelector(".gallery-viewer-next").disabled = imageIndex === category.images.length - 1;
        }

        function moveViewer(step) {
            const viewer = document.getElementById("gallery-viewer");
            const categoryIndex = Number(viewer.dataset.categoryIndex);
            const imageIndex = Number(viewer.dataset.imageIndex);
            const category = categories[categoryIndex];
            const nextIndex = imageIndex + step;
            if (nextIndex < 0 || nextIndex >= category.images.length) return;
            viewer.dataset.imageIndex = String(nextIndex);
            renderViewerImage(category, nextIndex);
        }

        function closeViewer() {
            const viewer = document.getElementById("gallery-viewer");
            viewer.hidden = true;
            document.body.classList.remove("gallery-viewer-open");
        }

        function setZoom(delta) {
            const viewer = document.getElementById("gallery-viewer");
            const image = viewer.querySelector(".gallery-viewer-image");
            const current = Number(viewer.dataset.zoom || "1");
            const next = Math.min(3, Math.max(1, current + delta));
            viewer.dataset.zoom = String(next);
            image.style.transform = `scale(${next})`;
            viewer.querySelector(".gallery-zoom-level").textContent = `${Math.round(next * 100)}%`;
        }

        function createViewer() {
            if (document.getElementById("gallery-viewer")) return;

            const viewer = document.createElement("div");
            viewer.id = "gallery-viewer";
            viewer.className = "gallery-viewer";
            viewer.hidden = true;
            viewer.setAttribute("role", "dialog");
            viewer.setAttribute("aria-modal", "true");

            viewer.innerHTML = `
                <div class="gallery-viewer-toolbar">
                    <span class="gallery-viewer-counter"></span>
                    <div class="gallery-viewer-tools">
                        <button type="button" class="gallery-zoom-out" aria-label="Zoom out">−</button>
                        <span class="gallery-zoom-level">100%</span>
                        <button type="button" class="gallery-zoom-in" aria-label="Zoom in">+</button>
                        <button type="button" class="gallery-viewer-close" aria-label="Close photo viewer">×</button>
                    </div>
                </div>
                <button type="button" class="gallery-viewer-nav gallery-viewer-prev" aria-label="Previous photo">‹</button>
                <div class="gallery-viewer-stage">
                    <img class="gallery-viewer-image" alt="">
                </div>
                <button type="button" class="gallery-viewer-nav gallery-viewer-next" aria-label="Next photo">›</button>
                <p class="gallery-viewer-caption"></p>
            `;

            document.body.appendChild(viewer);
            viewer.querySelector(".gallery-viewer-close").addEventListener("click", closeViewer);
            viewer.querySelector(".gallery-viewer-prev").addEventListener("click", () => moveViewer(-1));
            viewer.querySelector(".gallery-viewer-next").addEventListener("click", () => moveViewer(1));
            viewer.querySelector(".gallery-zoom-in").addEventListener("click", () => setZoom(0.25));
            viewer.querySelector(".gallery-zoom-out").addEventListener("click", () => setZoom(-0.25));
            viewer.addEventListener("click", event => {
                if (event.target === viewer) closeViewer();
            });

            document.addEventListener("keydown", event => {
                if (viewer.hidden) return;
                if (event.key === "Escape") closeViewer();
                if (event.key === "ArrowLeft") moveViewer(-1);
                if (event.key === "ArrowRight") moveViewer(1);
            });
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
