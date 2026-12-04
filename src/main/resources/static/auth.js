document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector("button[type='submit']");
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            btn.disabled = true;
            btn.innerText = "Signing in...";

            try {
                const res = await fetch("/api/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Invalid credentials");

                localStorage.setItem("toletUser", JSON.stringify(data));
                alert("Login successful!");
                window.location.href = "add-property.html";
            } catch (err) {
                alert(err.message || "Login failed. Please check your email and password.");
                btn.disabled = false;
                btn.innerText = "Login";
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const btn = registerForm.querySelector("button[type='submit']");
            const payload = {
                name: document.getElementById("registerName").value.trim(),
                email: document.getElementById("registerEmail").value.trim(),
                phone: document.getElementById("registerPhone").value.trim(),
                role: "OWNER",
                password: document.getElementById("registerPassword").value
            };

            btn.disabled = true;
            btn.innerText = "Creating account...";

            try {
                const res = await fetch("/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Registration failed");

                alert("Account created successfully! Please login.");
                window.location.href = "login.html";
            } catch (err) {
                alert(err.message || "Unable to create account. Try a different email.");
                btn.disabled = false;
                btn.innerText = "Create Account";
            }
        });
    }
});