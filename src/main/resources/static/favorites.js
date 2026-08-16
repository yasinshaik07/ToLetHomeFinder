const container =
    document.getElementById(
        "favoriteContainer"
    );

const empty =
    document.getElementById(
        "favoriteEmpty"
    );


loadFavorites();


async function loadFavorites() {

    const ids =
        JSON.parse(
            localStorage.getItem(
                "toletFavorites"
            ) || "[]"
        );


    if (!ids.length) {

        empty.style.display = "block";
        return;
    }


    for (const id of ids) {

        try {

            const response =
                await fetch(
                    `/api/properties/${id}`
                );


            if (!response.ok) {
                continue;
            }


            const property =
                await response.json();


            createCard(property);


        } catch(error) {

            console.error(error);
        }
    }


    if (!container.children.length) {

        empty.style.display = "block";
    }
}


function createCard(property) {

    const card =
        document.createElement("article");

    card.className =
        "property-card";


    card.innerHTML = `

        <div class="property-image">

            <img
                src="${getImage(
                    property.propertyType
                )}"
                alt="${property.title}">

            <span class="type-badge">
                ${property.propertyType}
            </span>

        </div>


        <div class="property-content">

            <h3>
                ${property.title}
            </h3>

            <p class="property-location">
                📍 ${property.location}
            </p>


            <span class="tenant-tag">
                ${property.tenantType || "Anyone"}
            </span>


            <div class="property-bottom">

                <div class="property-price">

                    <strong>
                        ₹${Number(
                            property.rent || 0
                        ).toLocaleString("en-IN")}
                    </strong>

                    <small>per month</small>

                </div>


                <button
                    class="view-button"
                    onclick="
                        location.href=
                        'property-details.html?id=${property.id}'
                    ">

                    View Details

                </button>

            </div>

        </div>
    `;


    container.appendChild(card);
}


function getImage(type) {

    const images = {

        House:
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=70",

        Flat:
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=70",

        Room:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=70",

        PG:
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=70",

        Hostel:
            "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=70"
    };


    return images[type]
        || images.House;
}