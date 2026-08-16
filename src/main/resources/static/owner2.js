const user =
    JSON.parse(
        localStorage.getItem(
            "toletUser"
        ) || "null"
    );


if (!user) {

    location.href =
        "login.html";
}


loadOwnerProperties();


async function loadOwnerProperties() {

    try {

        const response =
            await fetch(
                `/api/owner/properties?email=${encodeURIComponent(
                    user.email
                )}`
            );


        const properties =
            await response.json();


        document.getElementById(
            "total"
        ).innerText =
            properties.length;


        document.getElementById(
            "available"
        ).innerText =
            properties.filter(
                p => p.available
            ).length;


        document.getElementById(
            "occupied"
        ).innerText =
            properties.filter(
                p => !p.available
            ).length;


        const rows =
            document.getElementById(
                "rows"
            );


        properties.forEach(
            property => {

                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${property.title}
                    </td>

                    <td>
                        ${property.location}
                    </td>

                    <td>
                        ₹${Number(
                            property.rent || 0
                        ).toLocaleString("en-IN")}
                    </td>

                    <td>
                        ${property.available
                            ? "Available"
                            : "Occupied"}
                    </td>

                    <td>

                        <button
                            class="btn btn-dark"
                            onclick="
                                location.href=
                                'view2.html?id=${property.id}'
                            ">

                            View

                        </button>

                        <button
                            class="btn btn-danger"
                            onclick="
                                deleteProperty(
                                    ${property.id}
                                )
                            ">

                            Delete

                        </button>

                    </td>
                `;


                rows.appendChild(row);
            }
        );


    } catch {

        alert(
            "Unable to load properties"
        );
    }
}


async function deleteProperty(id) {

    if (
        !confirm(
            "Delete this property?"
        )
    ) {
        return;
    }


    const response =
        await fetch(
            `/api/owner/properties/${id}`,
            {
                method:
                    "DELETE"
            }
        );


    if (response.ok) {

        location.reload();

    } else {

        alert(
            "Delete failed"
        );
    }
}