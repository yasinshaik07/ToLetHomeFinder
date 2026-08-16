let map;
let marker;

const startPoint = {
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
            center: startPoint,
            zoom: 13,
            mapId: "DEMO_MAP_ID"
        }
    );


    marker =
        new AdvancedMarkerElement({
            map: map,
            position: startPoint,
            gmpDraggable: true
        });


    saveCoordinates(startPoint);


    map.addListener(
        "click",
        event => {

            const point = {
                lat: event.latLng.lat(),
                lng: event.latLng.lng()
            };

            marker.position = point;

            saveCoordinates(point);
        }
    );


    marker.addListener(
        "dragend",
        () => {

            const point =
                marker.position;

            saveCoordinates({
                lat: point.lat,
                lng: point.lng
            });
        }
    );
}


function myLocation() {

    navigator.geolocation.getCurrentPosition(

        position => {

            const point = {

                lat:
                    position.coords.latitude,

                lng:
                    position.coords.longitude
            };


            map.setCenter(point);

            map.setZoom(17);

            marker.position = point;

            saveCoordinates(point);
        },

        () => {

            alert("Location permission allow cheyyi");
        }
    );
}


function saveCoordinates(point) {

    document.getElementById("latitude").value =
        Number(point.lat).toFixed(6);

    document.getElementById("longitude").value =
        Number(point.lng).toFixed(6);
}


const imageInput =
    document.getElementById("images");

const preview =
    document.getElementById("preview");


imageInput.addEventListener(
    "change",
    () => {

        preview.innerHTML = "";

        Array.from(
            imageInput.files
        ).forEach(file => {

            const reader =
                new FileReader();

            reader.onload =
                event => {

                    const img =
                        document.createElement("img");

                    img.src =
                        event.target.result;

                    preview.appendChild(img);
                };

            reader.readAsDataURL(file);
        });
    }
);


document
    .getElementById("homeForm")
    .addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const button =
                document.getElementById(
                    "saveButton"
                );

            button.disabled = true;
            button.innerText = "Publishing...";


            try {

                const property = {

                    title:
                        value("title"),

                    propertyType:
                        value("type"),

                    location:
                        value("location"),

                    rent:
                        Number(value("rent")),

                    deposit:
                        Number(
                            value("deposit") || 0
                        ),

                    tenantType:
                        value("tenant"),

                    sharingType:
                        value("sharing"),

                    furnishing:
                        value("furnishing"),

                    ownerName:
                        value("ownerName"),

                    ownerEmail:
                        value("ownerEmail"),

                    ownerPhone:
                        value("ownerPhone"),

                    whatsapp:
                        value("whatsapp"),

                    availableFrom:
                        value("availableFrom"),

                    available:
                        value("available") === "true",

                    wifi:
                        checked("wifi"),

                    food:
                        checked("food"),

                    parking:
                        checked("parking"),

                    ac:
                        checked("ac"),

                    water:
                        checked("water"),

                    security:
                        checked("security"),

                    description:
                        value("description")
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


                const saved =
                    await propertyResponse.json();


                if (
                    imageInput.files.length > 0
                ) {

                    const formData =
                        new FormData();


                    Array.from(
                        imageInput.files
                    ).forEach(file => {

                        formData.append(
                            "images",
                            file
                        );
                    });


                    const imageResponse =
                        await fetch(

                            `/api/property-images/${saved.id}`,

                            {
                                method: "POST",
                                body: formData
                            }
                        );


                    if (!imageResponse.ok) {

                        throw new Error(
                            "Photo upload failed"
                        );
                    }
                }


                const locationData = {

                    latitude:
                        Number(
                            value("latitude")
                        ),

                    longitude:
                        Number(
                            value("longitude")
                        )
                };


                const locationResponse =
                    await fetch(

                        `/api/location/${saved.id}`,

                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    locationData
                                )
                        }
                    );


                if (!locationResponse.ok) {

                    throw new Error(
                        "Location save failed"
                    );
                }


                alert(
                    "Property published successfully"
                );


                window.location.href =
                    `view2.html?id=${saved.id}`;


            } catch(error) {

                console.error(error);

                alert(error.message);


                button.disabled = false;

                button.innerText =
                    "Publish Property";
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