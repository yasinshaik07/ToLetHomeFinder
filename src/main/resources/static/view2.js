const propertyId =
    new URLSearchParams(
        window.location.search
    ).get("id");

let mapData = null;


loadProperty();


async function loadProperty() {

    const box =
        document.getElementById("details");

    try {

        const propertyResponse =
            await fetch(
                `/api/properties/${propertyId}`
            );

        if (!propertyResponse.ok) {
            throw new Error();
        }

        const property =
            await propertyResponse.json();


        let images = [];

        try {

            const imageResponse =
                await fetch(
                    `/api/property-images/${propertyId}`
                );

            if (imageResponse.ok) {
                images =
                    await imageResponse.json();
            }

        } catch {}


        try {

            const locationResponse =
                await fetch(
                    `/api/location/${propertyId}`
                );

            if (locationResponse.ok) {

                mapData =
                    await locationResponse.json();
            }

        } catch {}


        let photoHtml = "";

        if (images.length > 0) {

            photoHtml =
                images.map(
                    image => `
                    <img
                        src="/uploads/${image.fileName}"
                        alt="Property Photo">
                    `
                ).join("");

        } else {

            photoHtml = `
                <img
                    src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=75"
                    alt="Property">
            `;
        }


        box.innerHTML = `

            <div class="photo-grid">

                ${photoHtml}

            </div>


            <div class="details-card">

                <div class="title-row">

                    <div>

                        <span class="tenant">

                            ${property.propertyType || "Property"}

                        </span>

                        <h1 style="margin-top:12px">

                            ${property.title || ""}

                        </h1>

                        <div class="location">

                            📍 ${property.location || ""}

                        </div>

                    </div>


                    <div class="details-price">

                        <h2>

                            ₹${Number(
                                property.rent || 0
                            ).toLocaleString("en-IN")}

                        </h2>

                        <small>
                            per month
                        </small>

                    </div>

                </div>


                <div class="info-grid">

                    <div class="info">
                        <small>Preferred</small>
                        <strong>
                            ${property.tenantType || "Anyone"}
                        </strong>
                    </div>

                    <div class="info">
                        <small>BHK / Sharing</small>
                        <strong>
                            ${property.sharingType || "-"}
                        </strong>
                    </div>

                    <div class="info">
                        <small>Furnishing</small>
                        <strong>
                            ${property.furnishing || "-"}
                        </strong>
                    </div>

                    <div class="info">
                        <small>Deposit</small>
                        <strong>
                            ₹${Number(
                                property.deposit || 0
                            ).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <div class="info">
                        <small>Status</small>
                        <strong>
                            ${property.available
                                ? "Available"
                                : "Occupied"}
                        </strong>
                    </div>

                    <div class="info">
                        <small>Available From</small>
                        <strong>
                            ${property.availableFrom || "Now"}
                        </strong>
                    </div>

                </div>


                <h3>Amenities</h3>

                <div class="chips">

                    ${property.wifi
                        ? '<span class="chip">📶 Wi-Fi</span>'
                        : ''}

                    ${property.food
                        ? '<span class="chip">🍛 Food</span>'
                        : ''}

                    ${property.parking
                        ? '<span class="chip">🚗 Parking</span>'
                        : ''}

                    ${property.ac
                        ? '<span class="chip">❄️ AC</span>'
                        : ''}

                    ${property.water
                        ? '<span class="chip">💧 Water</span>'
                        : ''}

                    ${property.security
                        ? '<span class="chip">🔐 Security</span>'
                        : ''}

                </div>


                <h3 style="margin-top:25px">
                    Description
                </h3>

                <p style="
                    color:#74798c;
                    line-height:1.7;
                    margin-top:8px;
                ">

                    ${property.description || "No description"}

                </p>


                <h3 style="margin-top:25px">
                    Exact Google Map Location
                </h3>

                <div id="map"></div>


                <h3 style="margin-top:25px">
                    Owner
                </h3>

                <p>
                    ${property.ownerName || ""}
                </p>


                <div class="contact-row">

                    <a
                        class="btn btn-dark"
                        href="tel:${property.ownerPhone || ''}">

                        📞 Call

                    </a>


                    <a
                        class="btn btn-success"
                        target="_blank"
                        href="${whatsappLink(
                            property.whatsapp
                            || property.ownerPhone
                            || ""
                        )}">

                        💬 WhatsApp

                    </a>

                </div>

            </div>
        `;


        if (
            window.google &&
            mapData
        ) {

            initViewMap();
        }


    } catch {

        box.innerHTML =
            "<h2>Property not found</h2>";
    }
}


async function initViewMap() {

    if (!mapData) {
        return;
    }

    const { Map } =
        await google.maps.importLibrary(
            "maps"
        );

    const { AdvancedMarkerElement } =
        await google.maps.importLibrary(
            "marker"
        );


    const point = {

        lat:
            Number(mapData.latitude),

        lng:
            Number(mapData.longitude)
    };


    const map =
        new Map(
            document.getElementById("map"),
            {
                center: point,
                zoom: 17,
                mapId: "DEMO_MAP_ID"
            }
        );


    new AdvancedMarkerElement({
        map: map,
        position: point
    });
}


function whatsappLink(number) {

    number =
        String(number)
            .replace(/\D/g, "");

    if (number.length === 10) {

        number =
            "91" + number;
    }

    return `https://wa.me/${number}`;
}


window.initViewMap =
    initViewMap;