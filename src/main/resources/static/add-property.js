let map;
let marker;

let selectedPhotos = [];


const defaultPoint = {

    lat: 14.4426,
    lng: 79.9865

};



/* =========================================
   GOOGLE MAP
   ========================================= */

async function initMap() {

    const { Map } =
        await google.maps.importLibrary(
            "maps"
        );


    const { AdvancedMarkerElement } =
        await google.maps.importLibrary(
            "marker"
        );


    map =
        new Map(
            document.getElementById("map"),
            {

                center:
                    defaultPoint,

                zoom:
                    13,

                mapId:
                    "DEMO_MAP_ID"

            }
        );


    marker =
        new AdvancedMarkerElement({

            map:
                map,

            position:
                defaultPoint,

            gmpDraggable:
                true

        });


    setCoordinates(
        defaultPoint
    );


    map.addListener(
        "click",
        function(event) {

            const point = {

                lat:
                    event.latLng.lat(),

                lng:
                    event.latLng.lng()

            };


            marker.position =
                point;


            setCoordinates(
                point
            );

        }
    );


    marker.addListener(
        "dragend",
        function() {

            const position =
                marker.position;


            setCoordinates({

                lat:
                    Number(position.lat),

                lng:
                    Number(position.lng)

            });

        }
    );

}



/* =========================================
   CURRENT LOCATION
   ========================================= */

function useCurrentLocation() {


    if (
        !navigator.geolocation
    ) {

        alert(
            "Location is not supported on this device."
        );

        return;

    }


    navigator.geolocation
        .getCurrentPosition(


            function(position) {


                const point = {

                    lat:
                        position.coords.latitude,

                    lng:
                        position.coords.longitude

                };


                map.setCenter(
                    point
                );


                map.setZoom(
                    17
                );


                marker.position =
                    point;


                setCoordinates(
                    point
                );

            },


            function() {

                alert(
                    "Please allow location permission."
                );

            },


            {

                enableHighAccuracy:
                    true,

                timeout:
                    10000

            }

        );

}



function setCoordinates(point) {


    document
        .getElementById(
            "latitude"
        )
        .value =
        Number(
            point.lat
        ).toFixed(6);


    document
        .getElementById(
            "longitude"
        )
        .value =
        Number(
            point.lng
        ).toFixed(6);

}



/* =========================================
   CAMERA
   ========================================= */

function openCamera() {

    document
        .getElementById(
            "cameraInput"
        )
        .click();

}



/* =========================================
   GALLERY
   ========================================= */

function openGallery() {

    document
        .getElementById(
            "galleryInput"
        )
        .click();

}



/* =========================================
   CAMERA INPUT
   ========================================= */

document
    .getElementById(
        "cameraInput"
    )
    .addEventListener(
        "change",
        function() {


            if (
                this.files.length === 0
            ) {

                return;

            }


            addPhotos(
                Array.from(
                    this.files
                )
            );


            this.value =
                "";

        }
    );



/* =========================================
   GALLERY INPUT
   ========================================= */

document
    .getElementById(
        "galleryInput"
    )
    .addEventListener(
        "change",
        function() {


            if (
                this.files.length === 0
            ) {

                return;

            }


            addPhotos(
                Array.from(
                    this.files
                )
            );


            this.value =
                "";

        }
    );



/* =========================================
   ADD PHOTOS
   ========================================= */

function addPhotos(files) {


    files.forEach(
        function(file) {


            if (
                !file.type
                    .startsWith(
                        "image/"
                    )
            ) {

                return;

            }


            const maxSize =
                10 *
                1024 *
                1024;


            if (
                file.size > maxSize
            ) {

                alert(
                    file.name +
                    " is larger than 10 MB"
                );

                return;

            }


            selectedPhotos
                .push(
                    file
                );

        }
    );


    renderPhotos();

}



/* =========================================
   PREVIEW
   ========================================= */

function renderPhotos() {


    const preview =
        document
            .getElementById(
                "photoPreview"
            );


    const count =
        document
            .getElementById(
                "selectedCount"
            );


    preview.innerHTML =
        "";


    if (
        selectedPhotos.length === 0
    ) {


        count.innerText =
            "No photos selected";


        return;

    }


    count.innerText =
        selectedPhotos.length +
        " photo(s) selected";


    selectedPhotos
        .forEach(
            function(file,index) {


                const reader =
                    new FileReader();


                reader.onload =
                    function(event) {


                        const box =
                            document
                                .createElement(
                                    "div"
                                );


                        box.className =
                            "preview-box";


                        box.innerHTML = `

                            <img
                                src="${event.target.result}"
                                alt="Property photo">


                            <button
                                type="button"
                                class="remove-image"
                                onclick="removePhoto(${index})">

                                ×

                            </button>

                        `;


                        preview
                            .appendChild(
                                box
                            );

                    };


                reader
                    .readAsDataURL(
                        file
                    );

            }
        );

}



/* =========================================
   REMOVE IMAGE
   ========================================= */

function removePhoto(index) {


    selectedPhotos
        .splice(
            index,
            1
        );


    renderPhotos();

}



/* =========================================
   PUBLISH PROPERTY
   ========================================= */

document
    .getElementById(
        "propertyForm"
    )
    .addEventListener(
        "submit",
        async function(event) {


            event.preventDefault();


            const button =
                document
                    .getElementById(
                        "publishButton"
                    );


            button.disabled =
                true;


            button.innerText =
                "Publishing...";


            try {


                const property = {


                    title:
                        value(
                            "title"
                        ),


                    propertyType:
                        value(
                            "propertyTypeInput"
                        ),


                    location:
                        value(
                            "propertyLocation"
                        ),


                    rent:
                        Number(
                            value(
                                "rent"
                            )
                        ),


                    deposit:
                        Number(
                            value(
                                "deposit"
                            ) || 0
                        ),


                    tenantType:
                        value(
                            "tenantTypeInput"
                        ),


                    sharingType:
                        value(
                            "sharingType"
                        ),


                    furnishing:
                        value(
                            "furnishing"
                        ),


                    ownerName:
                        value(
                            "ownerName"
                        ),


                    ownerPhone:
                        value(
                            "ownerPhone"
                        ),


                    whatsapp:
                        value(
                            "whatsapp"
                        ),


                    available:
                        value(
                            "available"
                        ) === "true",


                    wifi:
                        checked(
                            "wifi"
                        ),


                    food:
                        checked(
                            "food"
                        ),


                    parking:
                        checked(
                            "parking"
                        ),


                    ac:
                        checked(
                            "ac"
                        ),


                    water:
                        checked(
                            "water"
                        ),


                    security:
                        checked(
                            "security"
                        ),


                    description:
                        value(
                            "description"
                        )

                };


                /* SAVE PROPERTY */

                const propertyResponse =
                    await fetch(

                        "/api/properties",

                        {

                            method:
                                "POST",


                            headers: {

                                "Content-Type":
                                    "application/json"

                            },


                            body:
                                JSON.stringify(
                                    property
                                )

                        }

                    );


                if (
                    !propertyResponse.ok
                ) {

                    throw new Error(
                        "Property could not be saved."
                    );

                }


                const savedProperty =
                    await propertyResponse
                        .json();



                /* SAVE PHOTOS */

                if (
                    selectedPhotos.length > 0
                ) {


                    const formData =
                        new FormData();


                    selectedPhotos
                        .forEach(
                            function(file) {


                                formData
                                    .append(

                                        "images",

                                        file

                                    );

                            }
                        );


                    const imageResponse =
                        await fetch(

                            `/api/property-images/${savedProperty.id}`,

                            {

                                method:
                                    "POST",

                                body:
                                    formData

                            }

                        );


                    if (
                        !imageResponse.ok
                    ) {

                        throw new Error(
                            "Property saved but photo upload failed."
                        );

                    }

                }



                /* SAVE LOCATION */

                const locationResponse =
                    await fetch(

                        `/api/location/${savedProperty.id}`,

                        {

                            method:
                                "POST",


                            headers: {

                                "Content-Type":
                                    "application/json"

                            },


                            body:
                                JSON.stringify({

                                    latitude:
                                        Number(
                                            value(
                                                "latitude"
                                            )
                                        ),

                                    longitude:
                                        Number(
                                            value(
                                                "longitude"
                                            )
                                        )

                                })

                        }

                    );


                if (
                    !locationResponse.ok
                ) {

                    throw new Error(
                        "Property saved but map location failed."
                    );

                }



                alert(
                    "Property Published Successfully!"
                );


                window.location.href =
                    `view2.html?id=${savedProperty.id}`;


            }
            catch(error) {


                console.error(
                    error
                );


                alert(
                    error.message
                );


                button.disabled =
                    false;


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



window.initMap =
    initMap;


window.useCurrentLocation =
    useCurrentLocation;


window.openCamera =
    openCamera;


window.openGallery =
    openGallery;


window.removePhoto =
    removePhoto;