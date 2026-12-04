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

async function resolveAllImages(property) {
    try {
        const res = await fetch(`/api/property-images/${property.id}`);
        if (res.ok) {
            const imgs = await res.json();
            if (imgs && imgs.length > 0) return imgs.map(i => `/uploads/${i.fileName}`);
        }
    } catch (e) {}
    return [getFallbackImage(property.propertyType)];
}

function isPropertyOwner(property) {
    const raw = localStorage.getItem("toletUser");
    if (!raw) return false;
    try {
        const user = JSON.parse(raw);
        const uPhone = (user.phone || "").replace(/\D/g, "");
        const pPhone = (property.ownerPhone || "").replace(/\D/g, "");
        const uName = (user.name || "").trim().toLowerCase();
        const pName = (property.ownerName || "").trim().toLowerCase();
        return (uPhone && pPhone && uPhone === pPhone) || (uName && pName && uName === pName);
    } catch {
        return false;
    }
}

async function loadProperty() {
    try {
        const response = await fetch(`/api/properties/${propertyId}`);
        if (!response.ok) throw new Error();
        const property = await response.json();
        const images = await resolveAllImages(property);
        const fallback = getFallbackImage(property.propertyType);

        const thumbs = images.length > 1
            ? `<div style="display:flex; gap:10px; padding:12px 28px; background:#f8fafc; overflow-x:auto;">
                ${images.map(src => `<img src="${src}" onerror="this.src='${fallback}'" onclick="document.getElementById('mainPropImg').src=this.src" style="width:76px; height:60px; object-fit:cover; border-radius:8px; cursor:pointer; border:2px solid #cbd5e1;">`).join("")}
               </div>` : "";

        const deleteBtn = isPropertyOwner(property)
            ? `<button onclick="deleteListing(${property.id})" style="padding:14px 18px; border-radius:12px; border:1px solid #fecaca; background:#fef2f2; color:#dc2626; font-weight:600; cursor:pointer;">Delete Listing</button>`
            : "";

        container.innerHTML = `
            <img id="mainPropImg" class="details-image" src="${images[0]}" onerror="this.onerror=null;this.src='${fallback}';" alt="${property.title}">
            ${thumbs}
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
                <div style="margin-top:24px; display:flex; gap:12px; flex-wrap:wrap;">
                    <a class="call-button" href="tel:${property.ownerPhone || ""}">Call Owner</a>
                    <a class="whatsapp-button" target="_blank" href="${getWhatsAppLink(property)}">WhatsApp</a>
                    ${deleteBtn}
                </div>
            </div>`;
    } catch {
        container.innerHTML = "<div style='padding:40px; text-align:center;'><h2>Property not found.</h2></div>";
    }
}

async function deleteListing(id) {
    if (!confirm("Are you sure you want to delete your property listing?")) return;
    try {
        const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error();
        alert("Property deleted.");
        window.location.href = "index.html";
    } catch {
        alert("Unable to delete property.");
    }
}

function getWhatsAppLink(property) {
    let number = (property.whatsapp || property.ownerPhone || "").replace(/\D/g, "");
    if (number.length === 10) number = "91" + number;
    return `https://wa.me{number}`;
}