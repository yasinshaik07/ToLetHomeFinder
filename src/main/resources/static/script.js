const PROPERTY_API = "/api/properties";
let allProperties = [];

document.addEventListener("DOMContentLoaded", () => {
    loadProperties();
});

async function loadProperties() {
    const loading = document.getElementById("loadingState");
    try {
        const res = await fetch(PROPERTY_API);
        if (!res.ok) throw new Error();
        allProperties = await res.json();
        if (loading) loading.style.display = "none";
    } catch (e) {
        if (loading) loading.innerText = "Unable to load properties.";
    }
}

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

async function resolveCardImage(property) {
    try {
        const res = await fetch(`/api/property-images/${property.id}`);
        if (res.ok) {
            const imgs = await res.json();
            if (imgs && imgs.length > 0 && imgs[0].fileName) {
                return `/uploads/${imgs[0].fileName}`;
            }
        }
    } catch (e) {}
    return getFallbackImage(property.propertyType);
}async function renderProperties(list) {
    const container = document.getElementById("propertyContainer");
    const empty = document.getElementById("emptyState");
    container.innerHTML = "";
    if (!list.length) { empty.style.display = "block"; return; }
    empty.style.display = "none";

    for (const p of list) {
        const card = document.createElement("article");
        card.className = "property-card";
        const imgUrl = await resolveCardImage(p);
        const fallback = getFallbackImage(p.propertyType);

        card.innerHTML = `
            <div class="property-image">
                <img loading="lazy" src="${imgUrl}" onerror="this.onerror=null;this.src='${fallback}';" alt="${p.title}">
                <span class="type-badge">${p.propertyType || "Property"}</span>
            </div>
            <div class="property-content">
                <h3>${p.title}</h3>
                <p class="property-location">${p.location}</p>
                <div class="property-features">
                    ${p.sharingType ? `<span>${p.sharingType}</span>` : ""}
                    ${p.furnishing ? `<span>${p.furnishing}</span>` : ""}
                    ${p.parking ? `<span>Parking</span>` : ""}
                    ${p.wifi ? `<span>Wi-Fi</span>` : ""}
                </div>
                <span class="tenant-tag">${p.tenantType || "Anyone"}</span>
                <div class="property-bottom">
                    <div class="property-price">
                        <strong>Rs. ${Number(p.rent || 0).toLocaleString("en-IN")}</strong>
                        <small>per month</small>
                    </div>
                    <button class="view-button" onclick="window.location.href='property-details.html?id=${p.id}'">View Details</button>
                </div>
            </div>`;
        container.appendChild(card);
    }
}

function searchProperties() {
    const sec = document.getElementById("properties");
    if (sec) sec.style.display = "block";
    const loc = document.getElementById("location").value.trim().toLowerCase();
    const type = document.getElementById("propertyType").value;
    const tenant = document.getElementById("tenantType").value;
    const maxRent = document.getElementById("maxRent").value;

    const result = allProperties.filter(p => {
        return (!loc || (p.location || "").toLowerCase().includes(loc)) &&
               (!type || p.propertyType === type) &&
               (!tenant || p.tenantType === tenant) &&
               (!maxRent || Number(p.rent) <= Number(maxRent));
    });
    renderProperties(result);
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
    document.getElementById("location").value = "";
    document.getElementById("propertyType").value = "";
    document.getElementById("tenantType").value = "";
    document.getElementById("maxRent").value = "";
    const sec = document.getElementById("properties");
    if (sec) sec.style.display = "none";
}