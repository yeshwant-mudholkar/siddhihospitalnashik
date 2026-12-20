// ==========================================
// 1. CONFIGURATION
// ==========================================

const config = window.SiddhiTourConfig;

const tourAreas = config.areas;

const assetVersion =
    config.settings.assetVersion || "2";

let currentArea =
    tourAreas[config.settings.defaultArea]
        ? config.settings.defaultArea
        : Object.keys(tourAreas)[0];

let currentIndex =
    Math.min(
        Math.max(1, config.settings.defaultPhoto || 1),
        tourAreas[currentArea].count
    );

// Display buttons in the preferred order.

const areaOrder = [
    "outside-area",
    "ground-floor",
    "first-floor"
];

// ==========================================
// 2. SCENE IDENTIFICATION
// ==========================================

function getSceneId(area, index) {

    const number = String(index).padStart(2, "0");

    return `${area}-${number}`;
}

// ==========================================
// 3. HOTSPOT CREATION
// ==========================================

function createHotspot(
    icon,
    tooltip,
    sceneId,
    cssClass
) {

    return {

        pitch: 0,
        yaw: 0,

        type: "scene",
        text: tooltip,
        sceneId: sceneId,

        createTooltipFunc: function (hotSpotDiv) {

            hotSpotDiv.classList.add("custom-hotspot");

            if (cssClass) {
                hotSpotDiv.classList.add(cssClass);
            }

            hotSpotDiv.innerHTML = icon;

            hotSpotDiv.setAttribute(
                "aria-label",
                tooltip
            );

            hotSpotDiv.title = tooltip;
        }
    };
}

// ==========================================
// 4. GENERATE PANORAMA SCENES
// ==========================================

function generateScenes() {

    const scenes = {};

    Object.entries(tourAreas).forEach(
        ([areaKey, area]) => {

            for (let i = 1; i <= area.count; i++) {

                const sceneId =
                    getSceneId(areaKey, i);

                const photoNumber = String(i).padStart(2, "0");

                const hotspots = [];

                // Previous panorama

                if (i > 1) {

                    const hotspot = createHotspot(
                        "&#8592;",
                        "Previous View",
                        getSceneId(areaKey, i - 1),
                        ""
                    );

                    hotspot.yaw = -45;

                    hotspots.push(hotspot);
                }

                // Next panorama

                if (i < area.count) {

                    const hotspot = createHotspot(
                        "&#8594;",
                        "Next View",
                        getSceneId(areaKey, i + 1),
                        ""
                    );

                    hotspot.yaw = 45;

                    hotspots.push(hotspot);
                }

                // Home panorama

                if (i !== 1) {

                    const hotspot = createHotspot(
                        "⌂",
                        `Return to ${area.name} Home`,
                        getSceneId(areaKey, 1),
                        "home"
                    );

                    hotspot.pitch = -15;
                    hotspot.yaw = 180;

                    hotspots.push(hotspot);
                }

                scenes[sceneId] = {

                    // Location description appears
                    // at the bottom-left of the panorama.

                    title:
                        `${config.getLocationLabel(areaKey, i)} | Photo ${photoNumber}`,

                    type: "equirectangular",

                    panorama:
                        `/images/virtual-tour/${area.folder}/${area.prefix}-${photoNumber}.jpg?v=${assetVersion}`,

                    hotSpots: hotspots
                };

            }

        }
    );

    return scenes;
}

// ==========================================
// 5. INITIALIZE PANNELLUM
// ==========================================

const viewer = pannellum.viewer(
    "panorama",
    {

        default: {

            firstScene:
                getSceneId(currentArea, currentIndex),

            autoLoad: true,

            showZoomCtrl: true,
            showFullscreenCtrl: true,

            compass: false,

            mouseZoom: true,
            draggable: true,
            keyboardZoom: true,

            hfov: 100,
            minHfov: 40,
            maxHfov: 120
        },

        scenes: generateScenes()

    }
);

// ==========================================
// 6. GENERATE FLOOR / AREA BUTTONS
// ==========================================

function createAreaButtons() {

    const container =
        document.getElementById("areaButtons");

    container.innerHTML = "";

    areaOrder
        .filter(areaKey => tourAreas[areaKey])
        .forEach(areaKey => {

            const area = tourAreas[areaKey];

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "area-btn";

            button.textContent = area.name;

            button.dataset.area = areaKey;

            button.addEventListener("click", function () {

                currentArea = areaKey;

                currentIndex = 1;

                showPhoto();

            });

            container.appendChild(button);

        });

    updateAreaButtons();
}

// ==========================================
// 7. UPDATE ACTIVE AREA BUTTON
// ==========================================

function updateAreaButtons() {

    document.querySelectorAll(".area-btn")
        .forEach(button => {

            const active =
                button.dataset.area === currentArea;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });
}

// ==========================================
// 8. UPDATE NAVIGATION BUTTONS
// ==========================================

function updateNavigation() {

    const area = tourAreas[currentArea];

    document.getElementById("previousBtn").disabled =
        currentIndex === 1;

    document.getElementById("nextBtn").disabled =
        currentIndex === area.count;

    updateAreaButtons();
}

// ==========================================
// 9. LOAD SELECTED PANORAMA
// ==========================================

function showPhoto() {

    viewer.loadScene(
        getSceneId(currentArea, currentIndex)
    );

    updateNavigation();
}

// ==========================================
// 10. PREVIOUS PANORAMA
// ==========================================

document.getElementById("previousBtn")
    .addEventListener("click", function () {

        if (currentIndex > 1) {

            currentIndex--;

            showPhoto();
        }

    });

// ==========================================
// 11. NEXT PANORAMA
// ==========================================

document.getElementById("nextBtn")
    .addEventListener("click", function () {

        if (
            currentIndex <
            tourAreas[currentArea].count
        ) {

            currentIndex++;

            showPhoto();
        }

    });

// ==========================================
// 12. TRACK HOTSPOT NAVIGATION
// ==========================================

viewer.on("scenechange", function (sceneId) {

    for (
        const [areaKey, area]
        of Object.entries(tourAreas)
    ) {

        for (
            let i = 1;
            i <= area.count;
            i++
        ) {

            if (
                sceneId === getSceneId(areaKey, i)
            ) {

                currentArea = areaKey;

                currentIndex = i;

                updateNavigation();

                return;
            }

        }

    }

});

// ==========================================
// 13. INITIALIZE PAGE
// ==========================================
const hint = document.getElementById("tourHint");

// Reset visibility whenever the page loads
if (hint) {

    hint.classList.remove("hide");

    // Keep visible for 10 seconds
    setTimeout(() => {
        hint.classList.add("hide");
    }, 5000);
}

// Hide immediately when visitor interacts
function hideTourHint() {
    hint?.classList.add("hide");
}

document.addEventListener("pointerdown", hideTourHint);
document.addEventListener("touchstart", hideTourHint);
document.addEventListener("wheel", hideTourHint);

createAreaButtons();

updateNavigation();

// ==========================================
// 14. BOUNDARY-BASED PANORAMA NAVIGATION
// ==========================================

const panoramaElement = document.getElementById("panorama");

const scrollSettings =
    config.settings.scrollNavigation || {};

const scrollEnabled =
    scrollSettings.enabled === true;

const rightBoundary =
    Number(scrollSettings.rightBoundaryOffset ?? 70);

const leftBoundary =
    Number(scrollSettings.leftBoundaryOffset ?? -70);

const boundaryTolerance =
    Number(scrollSettings.boundaryTolerance ?? 8);

const wheelCooldown =
    Number(scrollSettings.wheelCooldownMs ?? 700);

let wheelLocked = false;

// Create subtle navigation arrows.

const arrowStyle = document.createElement("style");

arrowStyle.textContent = `
    .tour-boundary-arrow {
        position: absolute;
        top: 50%;
        z-index: 1000;
        transform: translateY(-50%);
        width: 48px;
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        background: rgba(15, 35, 55, 0.55);
        border-radius: 12px;
        font-size: 38px;
        font-weight: 300;
        opacity: 0;
        visibility: hidden;
        transition: opacity .25s ease, visibility .25s ease;
        pointer-events: none;
    }

    .tour-boundary-arrow.visible {
        opacity: 1;
        visibility: visible;
    }

    .tour-boundary-arrow.left {
        left: 16px;
    }

    .tour-boundary-arrow.right {
        right: 16px;
    }

    @media (max-width: 600px) {
        .tour-boundary-arrow {
            width: 38px;
            height: 54px;
            font-size: 30px;
        }
    }
`;

document.head.appendChild(arrowStyle);

function createBoundaryArrow(direction, symbol) {

    const arrow = document.createElement("div");

    arrow.className =
        `tour-boundary-arrow ${direction}`;

    arrow.textContent = symbol;
    arrow.setAttribute("aria-hidden", "true");

    panoramaElement.appendChild(arrow);

    return arrow;
}

const previousBoundaryArrow =
    createBoundaryArrow("left", "‹");

const nextBoundaryArrow =
    createBoundaryArrow("right", "›");

// Normalize yaw to the range -180 to +180.

function normalizeYaw(yaw) {
    return ((yaw + 180) % 360 + 360) % 360 - 180;
}

// Check the current viewing direction.

function updateBoundaryArrows() {

    if (!scrollEnabled) return;

    const yaw = normalizeYaw(viewer.getYaw());

    const canGoPrevious = currentIndex > 1;

    const canGoNext =
        currentIndex < tourAreas[currentArea].count;

    const rightThreshold =
        Math.max(0, rightBoundary - boundaryTolerance);

    const leftThreshold =
        Math.min(0, leftBoundary + boundaryTolerance);

    const atRightBoundary = yaw >= rightThreshold;

    const atLeftBoundary = yaw <= leftThreshold;

    nextBoundaryArrow.classList.toggle(
        "visible",
        atRightBoundary && canGoNext
    );

    previousBoundaryArrow.classList.toggle(
        "visible",
        atLeftBoundary && canGoPrevious
    );
}

// Update arrows whenever the visitor rotates the panorama.

viewer.on("viewchange", updateBoundaryArrows);

viewer.on("scenechange", function () {
    wheelLocked = false;
    updateBoundaryArrows();
});

// Scroll UP at the right boundary: NEXT panorama.
// Scroll DOWN at the left boundary: PREVIOUS panorama.

panoramaElement.addEventListener(
    "wheel",
    function (event) {

        if (!scrollEnabled) return;

        const yaw = normalizeYaw(viewer.getYaw());

        const rightThreshold =
            Math.max(0, rightBoundary - boundaryTolerance);

        const leftThreshold =
            Math.min(0, leftBoundary + boundaryTolerance);

        const atRightBoundary = yaw >= rightThreshold;
        const atLeftBoundary = yaw <= leftThreshold;

        const goNext =
            event.deltaY < 0 &&
            atRightBoundary &&
            currentIndex < tourAreas[currentArea].count;

        const goPrevious =
            event.deltaY > 0 &&
            atLeftBoundary &&
            currentIndex > 1;

        // Allow normal Pannellum zoom away from boundaries.

        if (!goNext && !goPrevious) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        if (wheelLocked) return;

        wheelLocked = true;

        if (goNext) {
            currentIndex++;
        } else if (goPrevious) {
            currentIndex--;
        }

        showPhoto();

        setTimeout(function () {
            wheelLocked = false;
        }, wheelCooldown);

    },
    { passive: false, capture: true }
);

// Initial arrow state.

updateBoundaryArrows();
