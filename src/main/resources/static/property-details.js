const params = new URLSearchParams(window.location.search);
const propertyId = params.get("id");
const container = document.getElementById("propertyDetails");

loadProperty();

async function loadProperty() {
    try {
        const response = await fetch(`/api/properties/${propertyId}`);
        if (!response.ok) throw new Error();
        const property = await response.json();
        const image = getPropertyImage(property.propertyType);

        container.innerHTML = `
            <img class="details-image" src="${image}" alt="${property.title}">
            <div class="details-content">
                <div class="details-title-row">
                    <div>
                        <span class="tenant-tag">${property.propertyType}</span>
                        <h1 style="margin-top:12px;">${property.title}</h1>
                        <p class="property-location">Location: ${property.location}</p>
                    </div>
                    <div class="details-price">
                        <h2>Rs. ${Number(property.rent || 0).toLocaleString("en-IN")}</h2>
                        <small>per month</small>
                    </div>
                </div>

                <div class="details-info-grid">
                    <div class="info-box"><small>Preferred For</small><strong>${property.tenantType || "Anyone"}</strong></div>
                    <div class="info-box"><small>BHK / Sharing</small><strong>${property.sharingType || "-"}</strong></div>
                    <div class="info-box"><small>Furnishing</small><strong>${property.furnishing || "-"}</strong></div>
                    <div class="info-box"><small>Deposit</small><strong>Rs. ${Number(property.deposit || 0).toLocaleString("en-IN")}</strong></div>
                    <div class="info-box"><small>Status</small><strong>${property.status || (property.available ? "Available" : "Occupied")}</strong></div>
                    <div class="info-box"><small>Owner</small><strong>${property.ownerName || "-"}</strong></div>
                </div>

                <h3>Amenities</h3>
                <div class="property-features" style="margin-top:12px;">
                    ${property.wifi ? "<span>Wi-Fi</span>" : ""}
                    ${property.food ? "<span>Food</span>" : ""}
                    ${property.parking ? "<span>Parking</span>" : ""}
                    ${property.ac ? "<span>AC</span>" : ""}
                    ${property.water ? "<span>24/7 Water</span>" : ""}
                    ${property.security ? "<span>Security</span>" : ""}
                </div>

                <div style="margin-top:25px;">
                    <h3>Description</h3>
                    <p style="color:#64748b; line-height:1.7; margin-top:10px;">
                        ${property.description || "No description provided."}
                    </p>
                </div>

                <div class="contact-buttons">
                    <a class="call-button" href="tel:${property.ownerPhone || ""}">Call Owner</a>
                    <a class="whatsapp-button" target="_blank" href="${getWhatsAppLink(property)}">WhatsApp</a>
                </div>
            </div>
        `;
    } catch {
        container.innerHTML = "<h2>Property not found.</h2>";
    }
}

function getWhatsAppLink(property) {
    let number = property.whatsapp || property.ownerPhone || "";
    number = number.replace(/\D/g, "");
    if (number.length === 10) number = "91" + number;
    return `https://wa.me/${number}`;
}

function getPropertyImage(type) {
    const images = {
        House: "https://unsplash.com",
        Flat: "https://unsplash.com",
        Room: "https://unsplash.com",
        PG: "https://unsplash.com",
        Hostel: "https://unsplash.com"
    };
    return images[type] || images.House;
}
