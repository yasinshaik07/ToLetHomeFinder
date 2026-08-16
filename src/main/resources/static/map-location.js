let map;
let marker;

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


    marker =
        new AdvancedMarkerElement({
            map: map,
            position: defaultLocation,
            title: "Property Location",
            gmpDraggable: true
        });


    updateLocation(defaultLocation);


    map.addListener(
        "click",
        function(event) {

            const position = {
                lat: event.latLng.lat(),
                lng: event.latLng.lng()
            };

            marker.position = position;

            updateLocation(position);
        }
    );


    marker.addListener(
        "dragend",
        function() {

            const position = marker.position;

            updateLocation({
                lat: position.lat,
                lng: position.lng
            });
        }
    );
}


function useMyLocation() {

    if (!navigator.geolocation) {

        alert("Location support ledu");

        return;
    }


    navigator.geolocation.getCurrentPosition(

        function(position) {

            const location = {

                lat:
                    position.coords.latitude,

                lng:
                    position.coords.longitude
            };


            map.setCenter(location);

            map.setZoom(17);

            marker.position = location;

            updateLocation(location);
        },


        function() {

            alert(
                "Browser lo location permission Allow cheyyi"
            );
        }
    );
}


function updateLocation(position) {

    document
        .getElementById("latitude")
        .value =
        Number(position.lat).toFixed(6);


    document
        .getElementById("longitude")
        .value =
        Number(position.lng).toFixed(6);


    document
        .getElementById("locationText")
        .innerHTML =
        `
        Latitude: ${Number(position.lat).toFixed(6)}
        <br>
        Longitude: ${Number(position.lng).toFixed(6)}
        `;
}


window.initMap = initMap;