const AUTH_API =
    "/api/auth";


const registerForm =
    document.getElementById(
        "registerForm"
    );


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const user = {

                name:
                    document
                    .getElementById(
                        "registerName"
                    )
                    .value
                    .trim(),

                email:
                    document
                    .getElementById(
                        "registerEmail"
                    )
                    .value
                    .trim(),

                phone:
                    document
                    .getElementById(
                        "registerPhone"
                    )
                    .value
                    .trim(),

                role:
                    document
                    .getElementById(
                        "registerRole"
                    )
                    .value,

                password:
                    document
                    .getElementById(
                        "registerPassword"
                    )
                    .value
            };


            try {

                const response =
                    await fetch(
                        `${AUTH_API}/register`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(user)
                        }
                    );


                if (!response.ok) {

                    throw new Error(
                        "Registration failed"
                    );
                }


                alert(
                    "Account created successfully"
                );


                window.location.href =
                    "login.html";


            } catch (error) {

                alert(
                    "Unable to create account. Email may already be registered."
                );
            }
        }
    );
}



const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const loginData = {

                email:
                    document
                    .getElementById(
                        "loginEmail"
                    )
                    .value
                    .trim(),

                password:
                    document
                    .getElementById(
                        "loginPassword"
                    )
                    .value
            };


            try {

                const response =
                    await fetch(
                        `${AUTH_API}/login`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    loginData
                                )
                        }
                    );


                if (!response.ok) {

                    throw new Error();
                }


                const user =
                    await response.json();


                localStorage.setItem(
                    "toletUser",
                    JSON.stringify(user)
                );


                window.location.href =
                    "index.html";


            } catch {

                alert(
                    "Invalid email or password"
                );
            }
        }
    );
}