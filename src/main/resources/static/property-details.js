const params = new URLSearchParams(window.location.search);
const propertyId = params.get("id");
const container = document.getElementById("propertyDetails");

loadProperty();

function getFallbackImage(type) {
    const images = {
        House: "https://unsplash.com",
        Flat: "https://unsplash.com",
        Room: "https://unsplash.com",
        PG: "https://unsplash.com",
        Hostel: "https://unsplash.com"
    };
    return images[type] || images.House;
}

async function resolveDetailImage(property) {
    try {
        const res = await fetch(`/api/property-images/${property.id}`);
        if (res.ok) {
            const imgs = await res.json();
            if (imgs && imgs.length > 0 && imgs[0].fileName) return `/uploads/${imgs[0].fileName}`;
        }
    } catch (e) {}
    return getFallbackImage(property.propertyType);
}

async function loadProperty() {
    try {
        const response = await fetch(`/api/properties/${propertyId}`);
        if (!response.ok) throw new Error();
        const property = await response.json();
        const image = await resolveDetailImage(property);
        const fallback = getFallbackImage(property.propertyType);

        container.innerHTML = `
            <img class="details-image" src="${image}" onerror="this.onerror=null;this.src='${fallback}';" alt="${property.title}">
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
                    <div class="info-box"><small>Status</small><strong>${property.status || "Available"}</strong></div>
                    <div class="info-box"><small>Owner</small><strong>${property.ownerName || "-"}</strong></div>
                </div>
                <div style="margin-top:20px;">
                    <h3>Description</h3>
                    <p style="color:#64748b; line-height:1.7; margin-top:8px;">${property.description || "Verified rental listing."}</p>
                </div>
                <div class="contact-buttons" style="margin-top:24px; display:flex; gap:12px;">
                    <a class="call-button" href="tel:${property.ownerPhone || ""}">Call Owner</a>
                    <a class="whatsapp-button" target="_blank" href="${getWhatsAppLink(property)}">WhatsApp</a>
                </div>
            </div>`;
    } catch {
        container.innerHTML = "<h2>Property not found.</h2>";
    }
}

function getWhatsAppLink(property) {
    let number = (property.whatsapp || property.ownerPhone || "").replace(/\D/g, "");
    if (number.length === 10) number = "91" + number;
    return `https://wa.me{number}`;
}