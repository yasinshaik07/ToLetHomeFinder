loadAdmin();


async function loadAdmin() {

    try {

        const summaryResponse =
            await fetch(
                "/api/admin/summary"
            );


        const propertyResponse =
            await fetch(
                "/api/admin/properties"
            );


        const summary =
            await summaryResponse.json();


        const properties =
            await propertyResponse.json();


        document.getElementById(
            "users"
        ).innerText =
            summary.users || 0;


        document.getElementById(
            "properties"
        ).innerText =
            summary.properties || 0;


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
                        ${property.title || ""}
                    </td>

                    <td>
                        ${property.ownerName || ""}
                    </td>

                    <td>
                        ${property.location || ""}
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
                `;


                rows.appendChild(row);
            }
        );


    } catch {

        alert(
            "Admin data loading failed"
        );
    }
}