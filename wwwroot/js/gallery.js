
/* =====================================================
   SIDDHI HOSPITAL - GALLERY IMAGE CATALOGUE
   ===================================================== */

const IMAGE_BASE_PATH =
    "https://sasiddhihospitalnashik.z29.web.core.windows.net/images/";

const galleryCategories = [

    {
        title: "Hospital Exterior",
        description: "A look at Siddhi Hospital and its surroundings.",
        images: [
            {
                file: "hospital/exterior/hospital-exterior-parking-side.jpg",
                caption: "Hospital Exterior"
            },
            {
                file: "hospital/exterior/hospital-front-exterior.jpg",
                caption: "Hospital Front View"
            }
        ]
    },

    {
        title: "Reception and Waiting Areas",
        description: "Our reception and visitor waiting spaces.",
        images: [
            {
                file: "hospital/reception/hospital-waiting-seating-area.jpg",
                caption: "Waiting Area"
            },
            {
                file: "hospital/reception/reception-area-overview.jpg",
                caption: "Reception Area"
            },
            {
                file: "hospital/reception/reception-counter.jpg",
                caption: "Reception Counter"
            },
            {
                file: "hospital/reception/reception-workstations-overview.jpg",
                caption: "Reception Workstations"
            }
        ]
    },

    {
        title: "Hospital Interiors",
        description: "Hospital corridors, rooms and interior spaces.",
        images: [
            {
                file: "hospital/interior/hospital-corridor-doorway.jpg",
                caption: "Hospital Corridor"
            },
            {
                file: "hospital/interior/hospital-corridor-room-entry.jpg",
                caption: "Room Entrance"
            },
            {
                file: "hospital/interior/hospital-interior-doorway.jpg",
                caption: "Interior Doorway"
            },
            {
                file: "hospital/interior/hospital-room-door-04.jpg",
                caption: "Hospital Room"
            },
            {
                file: "hospital/interior/hospital-room-door-detail.jpg",
                caption: "Room Entrance Detail"
            },
            {
                file: "hospital/interior/hospital-room-entrance-glass-door.jpg",
                caption: "Room Entrance"
            },
            {
                file: "hospital/interior/opd-room-doorway.jpg",
                caption: "OPD Room"
            },
            {
                file: "hospital/interior/opd-room-doorway-02.jpg",
                caption: "OPD Room Entrance"
            },
            {
                file: "hospital/interior/xray-room-entrance.jpg",
                caption: "X-Ray Room Entrance"
            }
        ]
    },

    {
        title: "Consultation Rooms",
        description: "Consultation spaces within the hospital.",
        images: [
            {
                file: "hospital/consultation/consultation-area-people.jpg",
                caption: "Consultation Area"
            },
            {
                file: "hospital/consultation/consultation-room-meeting.jpg",
                caption: "Consultation Room"
            }
        ]
    },

    {
        title: "Departments",
        description: "Department information and hospital service directories.",
        images: [
            {
                file: "hospital/departments/hospital-consultant-directory-board.jpg",
                caption: "Consultant Directory"
            },
            {
                file: "hospital/departments/hospital-services-directory-board.jpg",
                caption: "Hospital Services Directory"
            }
        ]
    },

    {
        title: "Clinical Facilities",
        description: "Clinical rooms and equipment.",
        images: [
            {
                file: "facilities/clinical-room/clinical-equipment-room.jpg",
                caption: "Clinical Equipment Room"
            }
        ]
    },

    {
        title: "Diagnostic Facilities",
        description: "Diagnostic equipment and testing facilities.",
        images: [
            {
                file: "facilities/diagnostic/clinical-workstation-room.jpg",
                caption: "Clinical Workstation"
            },
            {
                file: "facilities/diagnostic/diagnostic-bed-and-monitor.jpg",
                caption: "Diagnostic Bed and Monitor"
            },
            {
                file: "facilities/diagnostic/diagnostic-monitor-equipment.jpg",
                caption: "Diagnostic Monitor"
            },
            {
                file: "facilities/diagnostic/diagnostic-room-equipment.jpg",
                caption: "Diagnostic Equipment"
            },
            {
                file: "facilities/diagnostic/pft-lab-workstation.jpg",
                caption: "PFT Lab Workstation"
            },
            {
                file: "facilities/diagnostic/pulmonary-function-test-room.jpg",
                caption: "Pulmonary Function Test Room"
            }
        ]
    },

    {
        title: "Intensive Care Unit (ICU)",
        description: "An overview of the hospital's ICU facilities.",
        images: [
            {
                file: "facilities/icu/icu-room-bed-01.jpg",
                caption: "ICU Bed"
            },
            {
                file: "facilities/icu/icu-room-bed-02.jpg",
                caption: "ICU Bed"
            },
            {
                file: "facilities/icu/icu-room-beds.jpg",
                caption: "ICU Beds"
            },
            {
                file: "facilities/icu/icu-room-corridor.jpg",
                caption: "ICU Corridor"
            }
        ]
    },

    {
        title: "Operation Theatre",
        description: "An overview of the operation theatre environment.",
        images: [
            {
                file: "facilities/operation-theatre/operation-theatre-room-01.jpg",
                caption: "Operation Theatre"
            },
            {
                file: "facilities/operation-theatre/operation-theatre-room-02.jpg",
                caption: "Operation Theatre"
            },
            {
                file: "facilities/operation-theatre/operation-theatre-room-03.jpg",
                caption: "Operation Theatre"
            }
        ]
    },

    {
        title: "Pathology",
        description: "Pathology laboratory and work areas.",
        images: [
            {
                file: "facilities/pathology/laboratory-work-area.jpg",
                caption: "Laboratory Work Area"
            },
            {
                file: "facilities/pathology/pathology-lab-labelled.jpg",
                caption: "Pathology Laboratory"
            },
            {
                file: "facilities/pathology/pathology-laboratory.jpg",
                caption: "Pathology Laboratory"
            }
        ]
    },

    {
        title: "Research",
        description: "Research and clinical workspace.",
        images: [
            {
                file: "facilities/research/clinical-research-workspace.jpg",
                caption: "Clinical Research Workspace"
            }
        ]
    }

];


/* ---------- RENDER GALLERY ---------- */

document.addEventListener("DOMContentLoaded", function () {

    const galleryContainer = document.getElementById("gallery-content");

    if (!galleryContainer) {
        return;
    }

    function showCategories() {

        galleryContainer.innerHTML = "";

        const grid = document.createElement("div");
        grid.className = "gallery-category-grid";

        galleryCategories.forEach(function (category, index) {

            const card = document.createElement("button");
            card.type = "button";
            card.className = "gallery-category-card";

            const image = document.createElement("img");
            image.src = IMAGE_BASE_PATH + category.images[0].file;
            image.alt = category.title;
            image.loading = "lazy";

            const details = document.createElement("div");
            details.className = "gallery-category-details";

            const heading = document.createElement("h2");
            heading.textContent = category.title;

            const description = document.createElement("p");
            description.textContent = category.description;

            const count = document.createElement("span");
            count.className = "gallery-photo-count";
            count.textContent = category.images.length + " Photos";

            details.appendChild(heading);
            details.appendChild(description);
            details.appendChild(count);

            card.appendChild(image);
            card.appendChild(details);

            card.addEventListener("click", function () {
                showCategory(index);
            });

            grid.appendChild(card);

        });

        galleryContainer.appendChild(grid);
    }

    function showCategory(index) {

        const category = galleryCategories[index];

        galleryContainer.innerHTML = "";

        const backButton = document.createElement("button");
        backButton.type = "button";
        backButton.className = "gallery-back-button";
        backButton.textContent = "← Back to Gallery";

        backButton.addEventListener("click", showCategories);

        const heading = document.createElement("h2");
        heading.className = "gallery-detail-heading";
        heading.textContent = category.title;

        const description = document.createElement("p");
        description.textContent = category.description;

        const grid = document.createElement("div");
        grid.className = "gallery-grid";

        category.images.forEach(function (item) {

            const card = document.createElement("div");
            card.className = "gallery-item";

            const image = document.createElement("img");
            image.src = IMAGE_BASE_PATH + item.file;
            image.alt = item.caption;
            image.loading = "lazy";

            const caption = document.createElement("div");
            caption.className = "gallery-caption";
            caption.textContent = item.caption;

            card.appendChild(image);
            card.appendChild(caption);

            grid.appendChild(card);

        });

        galleryContainer.appendChild(backButton);
        galleryContainer.appendChild(heading);
        galleryContainer.appendChild(description);
        galleryContainer.appendChild(grid);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    showCategories();

});
