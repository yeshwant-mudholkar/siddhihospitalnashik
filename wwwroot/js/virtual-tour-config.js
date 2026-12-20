
/*
 * Siddhi Hospital - Virtual Tour Configuration
 * Version: 1.0
 *
 * Original panorama photographs are not modified.
 * Location labels are provisional unless marked confirmed.
 */

window.SiddhiTourConfig = {

    settings: {
        title: "Siddhi Hospital - 360° Virtual Tour",
        defaultArea: "outside-area",
        defaultPhoto: 1,
        navigationMode: "sequential-preview",
        assetVersion: "__BUILD_VERSION__",

        // Scroll-based panorama navigation
        scrollNavigation: {
            enabled: true,
            rightBoundaryOffset: 70,
            leftBoundaryOffset: -70,
            boundaryTolerance: 8,
            wheelCooldownMs: 700
        }
    },

    areas: {
        "outside-area": {
            name: "Outside Area",
            folder: "outside-area",
            prefix: "outside-area",
            count: 7
        },

        "first-floor": {
            name: "First Floor",
            folder: "first-floor",
            prefix: "first-floor",
            count: 18
        },

        "ground-floor": {
            name: "Ground Floor",
            folder: "ground-floor",
            prefix: "ground-floor",
            count: 37
        }
    },

    /*
     * Ground Floor location descriptions.
     * These labels are for internal navigation planning.
     */

    outsideareaLocations: [

        { from: 1, to: 1, label: "Front View Hospital Building", status: "confirmed" },

        { from: 2, to: 2, label: "Hospital Main Entrance (Mahavir Medicals Store)", status: "confirmed" },

        { from: 3, to: 3, label: "Hospital Passage area (Straight)", status: "confirmed" },

        { from: 4, to: 4, label: "Hospital Entrance 2 (Ambulance/OPD/ICU)", status: "confirmed" },

        { from: 5, to: 5, label: "Mahavir Medicals (Chemists)", status: "confirmed" },

        { from: 6, to: 6, label: "Hospital Main Entrance 1 (Reception and Waiting area)", status: "confirmed" },

        { from: 7, to: 7, label: "Hospital Passage area (Left side - 2 Wheelers parking)", status: "confirmed" }

    ],

    groundFloorLocations: [

        {
            from: 1,
            to: 2,
            label: "Entrance, Reception & Waiting Area",
            status: "confirmed"
        },

        {
            from: 3,
            to: 9,
            label: "Entrance, Reception & Waiting Area",
            status: "confirmed"
        },

        {
            from: 10,
            to: 12,
            label: "Ground Floor - Lobby",
            status: "provisional"
        },

        {
            from: 13,
            to: 16,
            label: "Ground Floor - Corridor",
            status: "provisional"
        },

        {
            from: 17,
            to: 19,
            label: "Ground Floor - Office Area",
            status: "provisional"
        },

        {
            from: 20,
            to: 20,
            label: "Reception & Waiting Area",
            status: "confirmed"
        },

        {
            from: 21,
            to: 22,
            label: "Ground Floor - Clinical Area",
            status: "provisional"
        },

        {
            from: 23,
            to: 24,
            label: "Ground Floor - Corridor",
            status: "provisional"
        },

        {
            from: 25,
            to: 25,
            label: "Ground Floor - Consultation Area",
            status: "provisional"
        },


        {
            from: 26,
            to: 28,
            label: "ICU",
            status: "confirmed"
        },

        {
            from: 29,
            to: 29,
            label: "ICU Passage Entrance",
            status: "confirmed"
        },

        {
            from: 30,
            to: 30,
            label: "Patient-care Area",
            status: "provisional"
        },

        {
            from: 31,
            to: 31,
            label: "Ground Floor - Corridor",
            status: "provisional"
        },

        {
            from: 32,
            to: 32,
            label: "Staircase",
            status: "confirmed"
        },

        {
            from: 33,
            to: 33,
            label: "Ground Floor - Corridor",
            status: "provisional"
        },

        {
            from: 34,
            to: 34,
            label: "Ground Floor - LAB",
            status: "provisional"
        },

        {
            from: 35,
            to: 35,
            label: "Ground Floor - Consultation Area - Dr. B. K. Mutha",
            status: "provisional"
        },

        {
            from: 36,
            to: 36,
            label: "Ground Floor - Consultation Area - Dr. Abhinandan Mutha",
            status: "provisional"
        },

        {
            from: 37,
            to: 37,
            label: "Ground Floor - Consultation Area - Dr. Kaustubh Gokhale",
            status: "provisional"
        }
    ],

    firstFloorLocations: [

        { from: 1, to: 2, label: "First Floor & Reception", status: "confirmed" },

        { from: 3, to: 3, label: "Deluxe Room 2 & First Floor Passage", status: "confirmed" },

        { from: 4, to: 4, label: "Deluxe Room 3 & First Floor Passage", status: "confirmed" },

        { from: 5, to: 6, label: "Inside Deluxe Room", status: "confirmed" },

        { from: 7, to: 7, label: "Semi Special Room", status: "confirmed" },

        { from: 8, to: 8, label: "General Ward", status: "confirmed" },

        { from: 9, to: 9, label: "Inside General Ward", status: "confirmed" },

        { from: 10, to: 10, label: "View from First Floor Passage", status: "confirmed" },

        { from: 11, to: 11, label: "Deluxe Room 6", status: "confirmed" },

        { from: 12, to: 12, label: "Inside Deluxe Room 6", status: "confirmed" },

        { from: 13, to: 13, label: "Deluxe Room 7", status: "confirmed" },

        { from: 14, to: 14, label: "Inside Deluxe Room 7", status: "confirmed" },

        { from: 15, to: 15, label: "First Floor Terrace", status: "confirmed" },

        { from: 16, to: 17, label: "Reception", status: "confirmed" },

        { from: 18, to: 18, label: "OPD, OT & Accounts", status: "confirmed" }

    ],

    /*
     * Future verified physical connections.
     * Keep empty until actual directions are established.
     */

    connections: [],

    /*
     * Returns a location label for a photograph.
     */

    getLocationLabel: function (areaKey, photoNumber) {

        if (areaKey === "outside-area") {
            const location = this.outsideareaLocations.find(item =>
                photoNumber >= item.from &&
                photoNumber <= item.to
            );

            return location ? location.label : "Outside Area";
        }

        if (areaKey === "ground-floor") {
            const location = this.groundFloorLocations.find(item =>
                photoNumber >= item.from &&
                photoNumber <= item.to
            );

            return location
                ? location.label : "Ground Floor";
        }

        if (areaKey === "first-floor") {
            const location = this.firstFloorLocations.find(item =>
                photoNumber >= item.from &&
                photoNumber <= item.to
            );

            return location ? location.label : "First Floor";
        }

        if (areaKey === "outside-area") {
            return "Hospital Exterior";
        }

        return "Hospital";
    }

};
