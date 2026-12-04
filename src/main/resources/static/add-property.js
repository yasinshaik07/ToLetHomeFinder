let selectedFiles = [];

document.addEventListener("DOMContentLoaded", () => {
    const cam = document.getElementById("cameraInput");
    const gal = document.getElementById("galleryInput");
    if (cam) cam.addEventListener("change", e => handleFiles(e.target.files));
    if (gal) gal.addEventListener("change", e => handleFiles(e.target.files));
});

function handleFiles(files) {
    for (const f of files) selectedFiles.push(f);
    renderPreview();
}

function renderPreview() {
    const preview = document.getElementById("photoPreview");
    const count = document.getElementById("selectedCount");
    preview.innerHTML = "";
    count.innerText = selectedFiles.length ? `${selectedFiles.length} photo(s) selected` : "No photos selected";
    selectedFiles.forEach((file, idx) => {
        const box = document.createElement("div");
        box.className = "preview-box";
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "remove-image";
        btn.innerText = "x";
        btn.onclick = () => { selectedFiles.splice(idx, 1); renderPreview(); };
        box.append(img, btn);
        preview.appendChild(box);
    });
}

async function submitProperty() {
    const btn = document.getElementById("publishBtn");
    const title = document.getElementById("title").value.trim();
    const location = document.getElementById("location").value.trim();
    const rent = document.getElementById("rent").value;
    const ownerName = document.getElementById("ownerName").value.trim();
    const ownerPhone = document.getElementById("ownerPhone").value.trim();

    if (!title || !location || !rent || !ownerName || !ownerPhone) {
        alert("Please fill all required (*) fields: Title, City/Area, Rent, Owner Name, and Phone.");
        return;
    }

    btn.disabled = true;
    btn.innerText = "Publishing...";

    const payload = {
        title,
        propertyType: document.getElementById("propertyType").value,
        location,
        rent: Number(rent),
        deposit: 0,
        tenantType: document.getElementById("tenantType").value,
        sharingType: document.getElementById("sharingType").value,
        furnishing: "Semi Furnished",
        ownerName,
        ownerPhone,
        whatsapp: ownerPhone,
        status: "Available",
        available: true,
        wifi: true,
        food: false,
        parking: true,
        ac: false,
        water: true,
        security: true,
        description: `${title} available for rent in ${location}. Contact ${ownerName} for details.`
    };

    try {
        const res = await fetch("/api/properties", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Save failed");
        const saved = await res.json();

        if (selectedFiles.length > 0 && saved.id) {
            const fd = new FormData();
            selectedFiles.forEach(f => fd.append("images", f));
            await fetch(`/api/property-images/${saved.id}`, { method: "POST", body: fd });
        }

        alert("Property published successfully!");
        window.location.href = "index.html";
    } catch (err) {
        alert("Unable to publish property. Please try again.");
        btn.disabled = false;
        btn.innerText = "Publish Property";
    }
}