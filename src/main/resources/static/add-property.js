const propertyForm =
    document.getElementById("propertyForm");

propertyForm.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const property = {

            title:
                document.getElementById("title").value.trim(),

            propertyType:
                document.getElementById("propertyTypeInput").value,

            location:
                document.getElementById("propertyLocation").value.trim(),

            rent:
                Number(document.getElementById("rent").value),

            deposit:
                Number(document.getElementById("deposit").value || 0),

            tenantType:
                document.getElementById("tenantTypeInput").value,

            sharingType:
                document.getElementById("sharingType").value,

            furnishing:
                document.getElementById("furnishing").value,

            wifi:
                document.getElementById("wifi").checked,

            food:
                document.getElementById("food").checked,

            parking:
                document.getElementById("parking").checked,

            ac:
                document.getElementById("ac").checked,

            water:
                document.getElementById("water").checked,

            security:
                document.getElementById("security").checked,

            ownerName:
                document.getElementById("ownerName").value.trim(),

            ownerPhone:
                document.getElementById("ownerPhone").value.trim(),

            whatsapp:
                document.getElementById("whatsapp").value.trim(),

            available:
                document.getElementById("available").value === "true",

            description:
                document.getElementById("description").value.trim()
        };

        try {

            const response =
                await fetch("/api/properties", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(property)
                });


            if (!response.ok) {
                throw new Error();
            }


            const saved =
                await response.json();


            alert(
                "Property published successfully"
            );


            window.location.href =
                `property-details.html?id=${saved.id}`;


        } catch {

            alert(
                "Unable to publish property"
            );
        }
    }
);