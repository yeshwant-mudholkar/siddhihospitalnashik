/* Siddhi Hospital Facilities data and page controller. */
document.addEventListener("DOMContentLoaded", () => {
    const facilities = [
        {
            "id": 0,
            "title": "Intensive Care Unit (ICU)",
            "description": "Critical care facilities, monitoring and life-support equipment.",
            "thumbnail": "/images/facilities/icu/icu-room-bed-01.webp",
            "images": [
                "/images/facilities/icu/icu-room-bed-01.webp",
                "/images/facilities/icu/icu-room-bed-02.webp",
                "/images/facilities/icu/icu-room-beds.webp",
                "/images/facilities/icu/icu-room-collage.webp",
                "/images/facilities/icu/icu-room-corridor.webp"
            ],
            "details": [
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
            ]
        },
        {
            "id": 1,
            "title": "EECP (Enhanced External Counterpulsation) - Cardiac Care",
            "description": "Enhanced External Counterpulsation (EECP) is a non-invasive, FDA-approved treatment used mainly for patients suffering from chronic stable angina and certain cardiovascular conditions.",
            "thumbnail": "/images/facilities/eecp/eecp-machine-overview.jpg",
            "images": [
                "/images/facilitieseecp/eecp-machine-overview.jpg"
            ],
            "details": [
                "Importance of EECP",
                "--------------------------",
                "Improves Blood Circulation: Enhances blood flow to the heart muscle.",
                "Reduces Chest Pain: Helps reduce the frequency and severity of angina (chest pain)",
                "Non-Invasive Treatment: Does not require surgery, injections, or catheterization.",
                "Improves Heart Function: Helps improve the efficiency of the cardiovascular system.",
                "Reduces Heart Workload: Decreases the workload of the heart by improving blood circulation.",
                "Promotes Collateral Circulation: May encourage the development of alternative small blood vessels around blocked coronary arteries.",
                "Improves Exercise Capacity: Helps patients perform daily activities with less discomfort.",
                "Enhances Quality of Life: May improve physical activity, energy levels, and overall well-being.",
                "Useful for Selected Cardiac Patients: Can be considered for patients with chronic stable angina who have persistent symptoms despite optimal medical therapy.",
                "No Hospitalization Usually Required: EECP is generally performed as an outpatient treatment.",
                "--------------------------"]
        }
        {
            "id": 2,
            "title": "Operation Theatres",
            "description": "Major and minor operation theatre facilities and equipment.",
            "thumbnail": "/images/facilities/operation-theatre/operation-theatre-room-01.webp",
            "images": [
                "/images/facilities/operation-theatre/operation-theatre-room-01.webp",
                "/images/facilities/operation-theatre/operation-theatre-room-02.webp",
                "/images/facilities/operation-theatre/operation-theatre-room-03.webp"
            ],
            "details": [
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
            ]
        },
        {
            "id": 3,
            "title": "Clinical Rooms",
            "description": "Room categories and inpatient accommodation facilities.",
            "thumbnail": "/images/facilities/clinical-room/clinical-treatment-room.webp",
            "images": [
                "/images/facilities/clinical-room/clinical-treatment-room.webp",
                "/images/facilities/clinical-room/clinical-equipment-room.webp"
            ],
            "details": [
                "Super Deluxe",
                "Deluxe",
                "Special",
                "Semi-Special",
                "General",
                "----",
                "All rooms have a Central Oxygen System"
            ]
        },
        {
            "id": 4,
            "title": "Diagnostic & Extra Facilities",
            "description": "Diagnostic equipment, investigations and supporting services.",
            "thumbnail": "/images/facilities/diagnostic/diagnostic-room-equipment.webp",
            "images": [
                "/images/facilities/diagnostic/diagnostic-room-equipment.webp",
                "/images/facilities/diagnostic/diagnostic-monitor-equipment.webp",
                "/images/facilities/diagnostic/diagnostic-bed-and-monitor.webp",
                "/images/facilities/diagnostic/clinical-workstation-room.webp"
            ],
            "details": [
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
            ]
        },
        {
            "id": 5,
            "title": "Interventional Pulmonology",
            "description": "Specialised pulmonary procedures and respiratory investigations.",
            "thumbnail": "/images/facilities/diagnostic/pulmonary-function-test-room.webp",
            "images": [
                "/images/facilities/diagnostic/pulmonary-function-test-room.webp",
                "/images/facilities/diagnostic/pft-lab-workstation.webp"
            ],
            "details": [
                "Video Bronchoscopy",
                "Rigid Bronchoscopy",
                "EBUS – Radial and Curvilinear",
                "Cryo Biopsy – Pending Hospital Confirmation",
                "Thoracoscopy",
                "Sleep Study",
                "6 Minute Walk Test"
            ]
        },
        {
            "id": 6,
            "title": "Pathology",
            "description": "Pathology laboratory and testing facilities.",
            "thumbnail": "/images/facilities/pathology/laboratory-work-area.webp",
            "images": [
                "/images/facilities/pathology/laboratory-work-area.webp",
                "/images/facilities/pathology/pathology-lab-labelled.webp",
                "/images/facilities/pathology/pathology-laboratory.webp"
            ],
            "details": [
                "Pathology laboratory and work areas",
                "Diagnostic laboratory testing"
            ]
        },
        {
            "id": 7,
            "title": "Other Procedures",
            "description": "Endoscopic and minimally invasive procedures.",
            "thumbnail": "/images/facilities/clinical-room/clinical-equipment-room.webp",
            "images": [
                "/images/facilities/clinical-room/clinical-equipment-room.webp",
                "/images/facilities/diagnostic/diagnostic-room-equipment.webp"
            ],
            "details": [
                "Gastroscopy",
                "Colonoscopy",
                "Cystoscopy",
                "Laparoscopy",
                "Thoracoscopy"
            ]
        },
        {
            "id": 8,
            "title": "Emergency & Supporting Infrastructure",
            "description": "Emergency services and essential hospital infrastructure.",
            "thumbnail": "/images/facilities/icu/icu-room-corridor.webp",
            "images": [
                "/images/facilities/icu/icu-room-corridor.webp",
                "/images/facilities/clinical-room/clinical-treatment-room.webp"
            ],
            "details": [
                "24-Hour Emergency Service",
                "24-Hour Generator Backup",
                "24-Hour Pathology",
                "24-Hour Pharmacy",
                "Patient Stretcher Lift",
                "Trained and Patient-Friendly Staff"
            ]
        },
        {
            "id": 9,
            "title": "Dialysis",
            "description": "Dialysis facilities and equipment.",
            "thumbnail": "/images/facilities/dialysis/dialysis-room-patient.webp",
            "images": [
                "/images/facilities/dialysis/dialysis-room-patient.webp"
            ],
            "details": ""
        },
        {
            "id": 10,
            "title": "Clinical Research",
            "description": "Clinical research facilities and workspace.",
            "thumbnail": "/images/facilities/research/clinical-research-workspace.webp",
            "images": [
                "/images/facilities/research/clinical-research-workspace.webp"
            ],
            "details": ""
        },
    ];

    const grid = document.getElementById("facilityCards");
    const modal = document.getElementById("facilityModal");
    const title = document.getElementById("facilityTitle");
    const description = document.getElementById("facilityDescription");
    const details = document.getElementById("facilityDetails");
    const photoHost = document.getElementById("facilityPhotos");
    let activeTrigger = null;

    facilities.forEach(item => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "facility-card";
        card.innerHTML = `<span class="facility-card-image"><img src="${item.thumbnail}" alt="" loading="lazy"></span>
      <span class="facility-card-content"><span class="facility-card-title"></span><span class="facility-card-link">View Details →</span></span>`;
        card.querySelector(".facility-card-title").textContent = item.title;
        card.addEventListener("click", () => openFacility(item, card));
        grid.appendChild(card);
    });

    function openFacility(item, trigger) {
        activeTrigger = trigger;
        title.textContent = item.title;
        description.textContent = item.description;
        details.replaceChildren();
        details.replaceChildren();

        const facilityDetails = Array.isArray(item.details)
            ? item.details
            : [];

        facilityDetails
            .filter(text => typeof text === "string" && text.trim().length > 0)
            .forEach(text => {
                const li = document.createElement("li");
                li.textContent = text;
                details.appendChild(li);
            });

        window.SiddhiGalleryEngine.render(photoHost, item.images, item.title);
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("facility-modal-open");
        modal.querySelector(".facility-modal-close").focus();
    }
    function closeFacility() {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("facility-modal-open");
        photoHost.replaceChildren();
        if (activeTrigger) activeTrigger.focus();
    }
    modal.querySelectorAll("[data-close-facility]").forEach(el => el.addEventListener("click", closeFacility));
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !modal.hidden) closeFacility();
    });
});
