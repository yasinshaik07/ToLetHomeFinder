let map;
let marker;
let selectedPhotos = [];

const defaultLocation = {
    lat: 14.4426,
    lng: 79.9865
};

async function initMap() {

    const { Map } =
        await google.maps.importLibrary("maps");

    const { AdvancedMarkerElement } =
        await google.maps.importLibrary("marker");

    map = new Map(
        document.getElementById("map"),
        {
            center: defaultLocation,
            zoom: 13,
            mapId: "DEMO_MAP_ID"
        }
    );

    marker = new AdvancedMarkerElement({
        map: map,
        position: defaultLocation,
        gmpDraggable: true
    });

    updateCoordinates(defaultLocation);

    map.addListener("click", function(event) {

        const point = {
            lat: event.latLng.lat(),
            lng: event.latLng.lng()
        };

        marker.position = point;

        updateCoordinates(point);
    });

    marker.addListener("dragend", function() {

        const point = marker.position;

        updateCoordinates({
            lat: Number(point.lat),
            lng: Number(point.lng)
        });
    });
}

function useMyLocation() {

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const point = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            map.setCenter(point);
            map.setZoom(17);

            marker.position = point;

            updateCoordinates(point);
        },

        function() {

            alert("Please allow location permission.");
        }
    );
}

function updateCoordinates(point) {

    document.getElementById("latitude").value =
        Number(point.lat).toFixed(6);

    document.getElementById("longitude").value =
        Number(point.lng).toFixed(6);
}

function openCamera() {

    document.getElementById("cameraInput").click();
}

function openGallery() {

    document.getElementById("galleryInput").click();
}

document
    .getElementById("cameraInput")
    .addEventListener("change", function() {

        if (this.files.length === 0) {
            return;
        }

        addPhotos(
            Array.from(this.files)
        );

        this.value = "";
    });

document
    .getElementById("galleryInput")
    .addEventListener("change", function() {

        if (this.files.length === 0) {
            return;
        }

        addPhotos(
            Array.from(this.files)
        );

        this.value = "";
    });

function addPhotos(files) {

    files.forEach(function(file) {

        if (!file.type.startsWith("image/")) {
            return;
        }

        if (file.size > 10 * 1024 * 1024) {

            alert(
                file.name +
                " is larger than 10 MB"
            );

            return;
        }

        selectedPhotos.push(file);
    });

    renderPhotoPreview();
}

function renderPhotoPreview() {

    const preview =
        document.getElementById("photoPreview");

    const count =
        document.getElementById("selectedCount");

    preview.innerHTML = "";

    if (selectedPhotos.length === 0) {

        count.innerText =
            "No photos selected";

        return;
    }

    count.innerText =
        selectedPhotos.length +
        " photo(s) selected";

    selectedPhotos.forEach(
        function(file, index) {

            const reader =
                new FileReader();

            reader.onload =
                function(event) {

                    const item =
                        document.createElement("div");

                    item.className =
                        "preview-item";

                    item.innerHTML = `
                        <img src="${event.target.result}">
                        <button
                            type="button"
                            class="remove-photo"
                            onclick="removePhoto(${index})">
                            ×
                        </button>
                    `;

                    preview.appendChild(item);
                };

            reader.readAsDataURL(file);
        }
    );
}

function removePhoto(index) {

    selectedPhotos.splice(index, 1);

    renderPhotoPreview();
}

document
    .getElementById("postForm")
    .addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const button =
                document.getElementById("publishBtn");

            button.disabled = true;
            button.innerText = "Publishing...";

            try {

                const property = {

                    title: value("title"),
                    propertyType: value("propertyType"),
                    location: value("locationName"),
                    rent: Number(value("rent")),
                    deposit: Number(value("deposit") || 0),
                    tenantType: value("tenantType"),
                    sharingType: value("sharingType"),
                    furnishing: value("furnishing"),

                    ownerName: value("ownerName"),
                    ownerPhone: value("ownerPhone"),
                    whatsapp: value("whatsapp"),
                    ownerEmail: value("ownerEmail"),

                    wifi: checked("wifi"),
                    food: checked("food"),
                    parking: checked("parking"),
                    ac: checked("ac"),
                    water: checked("water"),
                    security: checked("security"),

                    available: true,

                    description: value("description")
                };

                const propertyResponse =
                    await fetch(
                        "/api/properties",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(property)
                        }
                    );

                if (!propertyResponse.ok) {

                    throw new Error(
                        "Property save failed"
                    );
                }

                const savedProperty =
                    await propertyResponse.json();

                if (selectedPhotos.length > 0) {

                    const formData =
                        new FormData();

                    selectedPhotos.forEach(
                        function(file) {

                            formData.append(
                                "images",
                                file
                            );
                        }
                    );

                    const photoResponse =
                        await fetch(
                            `/api/property-images/${savedProperty.id}`,
                            {
                                method: "POST",
                                body: formData
                            }
                        );

                    if (!photoResponse.ok) {

                        throw new Error(
                            "Photo upload failed"
                        );
                    }
                }

                const locationResponse =
                    await fetch(
                        `/api/location/${savedProperty.id}`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify({
                                    latitude:
                                        Number(
                                            value("latitude")
                                        ),

                                    longitude:
                                        Number(
                                            value("longitude")
                                        )
                                })
                        }
                    );

                if (!locationResponse.ok) {

                    throw new Error(
                        "Location save failed"
                    );
                }

                alert(
                    "Property Published Successfully!"
                );

                window.location.href =
                    `view2.html?id=${savedProperty.id}`;

            } catch(error) {

                alert(error.message);

                button.disabled = false;
                button.innerText =
                    "🚀 Publish Property";
            }
        }
    );

function value(id) {

    return document
        .getElementById(id)
        .value
        .trim();
}

function checked(id) {

    return document
        .getElementById(id)
        .checked;
}

window.initMap = initMap;
window.useMyLocation = useMyLocation;
window.openCamera = openCamera;
window.openGallery = openGallery;
window.removePhoto = removePhoto;