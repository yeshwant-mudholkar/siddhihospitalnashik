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

