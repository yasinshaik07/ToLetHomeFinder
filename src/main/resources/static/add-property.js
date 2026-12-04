let selectedFiles = [];

document.addEventListener("DOMContentLoaded", () => {
    const cameraInput = document.getElementById("cameraInput");
    const galleryInput = document.getElementById("galleryInput");
    const form = document.getElementById("propertyForm");
    if (cameraInput) cameraInput.addEventListener("change", (e) => handleFiles(e.target.files));
    if (galleryInput) galleryInput.addEventListener("change", (e) => handleFiles(e.target.files));
    if (form) form.addEventListener("submit", submitProperty);
});

function handleFiles(files) {
    for (const file of files) selectedFiles.push(file);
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

async function submitProperty(e) {
    e.preventDefault();
    const payload = {
        title: document.getElementById("title").value.trim(),
        propertyType: document.getElementById("propertyType").value,
        location: document.getElementById("location").value.trim(),
        rent: Number(document.getElementById("rent").value || 0),
        deposit: Number(document.getElementById("deposit").value || 0),
        tenantType: document.getElementById("tenantType").value,
        sharingType: document.getElementById("sharingType").value,
        furnishing: document.getElementById("furnishing").value,
        ownerName: document.getElementById("ownerName").value.trim(),
        ownerPhone: document.getElementById("ownerPhone").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        status: document.getElementById("status").value,
        wifi: document.getElementById("wifi").checked,
        food: document.getElementById("food").checked,
        parking: document.getElementById("parking").checked,
        ac: document.getElementById("ac").checked,
        water: document.getElementById("water").checked,
        security: document.getElementById("security").checked,
        description: document.getElementById("description").value.trim()
    };

    try {
        const res = await fetch("/api/properties", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Failed to save property");
        const saved = await res.json();

        if (selectedFiles.length > 0 && saved.id) {
            const formData = new FormData();
            selectedFiles.forEach(f => formData.append("images", f));
            await fetch(`/api/property-images/${saved.id}`, { method: "POST", body: formData });
        }

        alert("Property published successfully!");
        window.location.href = "index.html";
    } catch (err) {
        console.error(err);
        alert("Unable to publish property. Please try again.");
    }
}
