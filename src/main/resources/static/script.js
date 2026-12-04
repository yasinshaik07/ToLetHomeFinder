const PROPERTY_API = "/api/properties";
let allProperties = [];

document.addEventListener("DOMContentLoaded", () => {
    loadProperties();
    updateNavbar();
});

async function loadProperties() {
    const loading = document.getElementById("loadingState");
    try {
        const response = await fetch(PROPERTY_API);
        if (!response.ok) throw new Error("Unable to load");
        allProperties = await response.json();
        loading.style.display = "none";
        renderProperties(allProperties);
    } catch (error) {
        console.error(error);
        loading.innerText = "Unable to load properties.";
    }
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

function renderProperties(properties) {
    const container = document.getElementById("propertyContainer");
    const empty = document.getElementById("emptyState");
    container.innerHTML = "";

    if (!properties.length) {
        empty.style.display = "block";
        return;
    }
    empty.style.display = "none";

    properties.forEach(property => {
        const card = document.createElement("article");
        card.className = "property-card";
        const image = getPropertyImage(property.propertyType);

        card.innerHTML = `
            <div class="property-image">
                <img loading="lazy" src="${image}" alt="${property.title}">
                <span class="type-badge">${property.propertyType || "Property"}</span>
            </div>

            <div class="property-content">
                <h3>${property.title}</h3>
                <p class="property-location">Location: ${property.location}</p>

                <div class="property-features">
                    ${property.sharingType ? `<span>${property.sharingType}</span>` : ""}
                    ${property.furnishing ? `<span>${property.furnishing}</span>` : ""}
                    ${property.parking ? `<span>Parking</span>` : ""}
                    ${property.wifi ? `<span>Wi-Fi</span>` : ""}
                </div>

                <span class="tenant-tag">${property.tenantType || "Anyone"}</span>

                <div class="property-bottom">
                    <div class="property-price">
                        <strong>Rs. ${Number(property.rent || 0).toLocaleString("en-IN")}</strong>
                        <small>per month</small>
                    </div>
                    <button class="view-button" onclick="openProperty(${property.id})">View Details</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function searchProperties() { const sec = document.getElementById("properties"); if (sec) sec.style.display = "block";
    const location = document.getElementById("location").value.trim().toLowerCase();
    const propertyType = document.getElementById("propertyType").value;
    const tenantType = document.getElementById("tenantType").value;
    const maxRent = document.getElementById("maxRent").value;

    const result = allProperties.filter(property => {
        const locationMatch = !location || (property.location || "").toLowerCase().includes(location);
        const typeMatch = !propertyType || property.propertyType === propertyType;
        const tenantMatch = !tenantType || property.tenantType === tenantType;
        const rentMatch = !maxRent || Number(property.rent) <= Number(maxRent);
        return locationMatch && typeMatch && tenantMatch && rentMatch;
    });

    renderProperties(result);
    document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
}

function selectCategory(type) {
    document.getElementById("propertyType").value = type;
    searchProperties();
}

function resetFilters() { const sec = document.getElementById("properties"); if (sec) sec.style.display = "none";
    document.getElementById("location").value = "";
    document.getElementById("propertyType").value = "";
    document.getElementById("tenantType").value = "";
    document.getElementById("maxRent").value = "";
    renderProperties(allProperties);
}

function openProperty(id) {
    window.location.href = `property-details.html?id=${id}`;
}

function updateNavbar() {
    const user = JSON.parse(localStorage.getItem("toletUser") || "null");
    const loginNav = document.getElementById("loginNav");
    if (user && loginNav) {
        loginNav.innerText = `Logout (${user.name || "User"})`;
        loginNav.href = "#";
        loginNav.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem("toletUser");
            window.location.reload();
        };
    }
}
