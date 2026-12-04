let propertyMap = null;
let propertyMarker = null;


// ===============================
// SAVE PHOTO + LOCATION
// ===============================
async function savePropertyMedia() {

    const propertyId =
        document.getElementById("propertyId").value;

    const imageInput =
        document.getElementById("propertyCamera");

    if (!propertyId) {
        alert("Please enter Property ID");
        return;
    }

    if (!navigator.geolocation) {
        alert("Location is not supported by this browser");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            const formData =
                new FormData();

            formData.append(
                "propertyId",
                propertyId
            );

            formData.append(
                "latitude",
                latitude
            );

            formData.append(
                "longitude",
                longitude
            );

            if (
                imageInput.files &&
                imageInput.files.length > 0
            ) {
                formData.append(
                    "image",
                    imageInput.files[0]
                );
            }

            try {

                const response =
                    await fetch(
                        "/api/property-media/upload",
                        {
                            method: "POST",
                            body: formData
                        }
                    );

                const result =
                    await response.text();

                if (response.ok) {

                    alert(result);

                    showPropertyImage(
                        propertyId
                    );

                    loadPropertyMap(
                        latitude,
                        longitude
                    );

                } else {

                    alert(
                        "Upload failed: " +
                        result
                    );
                }

            } catch (error) {

                console.error(error);

                alert(
                    "Server connection failed"
                );
            }
        },

        function (error) {

            alert(
                "Location permission allow cheyyi."
            );

            console.error(error);
        }
    );
}


// ===============================
// SHOW PROPERTY IMAGE
// ===============================
function showPropertyImage(propertyId) {

    const image =
        document.getElementById(
            "propertyImage"
        );

    image.src =
        "/api/property-media/" +
        propertyId +
        "/image";

    image.style.display =
        "block";
}


// ===============================
// LOAD PROPERTY MAP
// ===============================
function loadPropertyMap(
    latitude,
    longitude
) {

    if (!propertyMap) {

        propertyMap =
            L.map("map").setView(
                [latitude, longitude],
                15
            );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution:
                    "&copy; OpenStreetMap"
            }
        ).addTo(propertyMap);

    } else {

        propertyMap.setView(
            [latitude, longitude],
            15
        );

        if (propertyMarker) {
            propertyMap.removeLayer(
                propertyMarker
            );
        }
    }

    propertyMarker =
        L.marker(
            [latitude, longitude]
        )
        .addTo(propertyMap)
        .bindPopup(
            "🏠 Property Location"
        )
        .openPopup();
}