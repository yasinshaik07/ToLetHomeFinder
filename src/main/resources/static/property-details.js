const params =
    new URLSearchParams(
        window.location.search
    );

const propertyId =
    params.get("id");

const container =
    document.getElementById(
        "propertyDetails"
    );


loadProperty();


async function loadProperty() {

    try {

        const response =
            await fetch(
                `/api/properties/${propertyId}`
            );


        if (!response.ok) {
            throw new Error();
        }


        const property =
            await response.json();


        const image =
            getPropertyImage(
                property.propertyType
            );


        container.innerHTML = `

            <img
                class="details-image"
                src="${image}"
                alt="${property.title}"
            >


            <div class="details-content">

                <div class="details-title-row">

                    <div>

                        <span class="tenant-tag">
                            ${property.propertyType}
                        </span>

                        <h1 style="margin-top:12px;">
                            ${property.title}
                        </h1>

                        <p class="property-location">
                            📍 ${property.location}
                        </p>

                    </div>


                    <div class="details-price">

                        <h2>
                            ₹${Number(
                                property.rent || 0
                            ).toLocaleString("en-IN")}
                        </h2>

                        <small>per month</small>

                    </div>

                </div>


                <div class="details-info-grid">

                    <div class="info-box">
                        <small>Preferred For</small>
                        <strong>
                            ${property.tenantType || "Anyone"}
                        </strong>
                    </div>

                    <div class="info-box">
                        <small>BHK / Sharing</small>
                        <strong>
                            ${property.sharingType || "-"}
                        </strong>
                    </div>

                    <div class="info-box">
                        <small>Furnishing</small>
                        <strong>
                            ${property.furnishing || "-"}
                        </strong>
                    </div>

                    <div class="info-box">
                        <small>Deposit</small>
                        <strong>
                            ₹${Number(
                                property.deposit || 0
                            ).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <div class="info-box">
                        <small>Status</small>
                        <strong>
                            ${property.available
                                ? "Available"
                                : "Occupied"}
                        </strong>
                    </div>

                    <div class="info-box">
                        <small>Owner</small>
                        <strong>
                            ${property.ownerName || "-"}
                        </strong>
                    </div>

                </div>


                <h3>Amenities</h3>

                <div class="property-features"
                     style="margin-top:12px;">

                    ${property.wifi
                        ? "<span>📶 Wi-Fi</span>"
                        : ""}

                    ${property.food
                        ? "<span>🍛 Food</span>"
                        : ""}

                    ${property.parking
                        ? "<span>🚗 Parking</span>"
                        : ""}

                    ${property.ac
                        ? "<span>❄️ AC</span>"
                        : ""}

                    ${property.water
                        ? "<span>💧 24/7 Water</span>"
                        : ""}

                    ${property.security
                        ? "<span>🔐 Security</span>"
                        : ""}

                </div>


                <div style="margin-top:25px;">

                    <h3>Description</h3>

                    <p style="
                        color:#74798c;
                        line-height:1.7;
                        margin-top:10px;
                    ">
                        ${
                            property.description
                            || "No description provided."
                        }
                    </p>

                </div>


                <div class="contact-buttons">

                    <a
                        class="call-button"
                        href="tel:${property.ownerPhone || ""}">
                        📞 Call Owner
                    </a>

                    <a
                        class="whatsapp-button"
                        target="_blank"
                        href="${getWhatsAppLink(property)}">
                        💬 WhatsApp
                    </a>

                </div>

            </div>
        `;


    } catch {

        container.innerHTML =
            "<h2>Property not found.</h2>";
    }
}


function getWhatsAppLink(property) {

    let number =
        property.whatsapp
        || property.ownerPhone
        || "";

    number =
        number.replace(/\D/g, "");


    if (
        number.length === 10
    ) {
        number = "91" + number;
    }


    return `https://wa.me/${number}`;
}


function getPropertyImage(type) {

    const images = {

        House:
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=75",

        Flat:
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=75",

        Room:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=75",

        PG:
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=75",

        Hostel:
            "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=75"
    };

    return images[type]
        || images.House;
}