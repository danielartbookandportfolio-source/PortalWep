async function register() {

    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;

    if (!name || !password) {
        document.getElementById("result").innerText = "Completa todos los campos";
        return;
    }

    try {

        const response = await fetch("/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, password })
        });

        const data = await response.json();

        document.getElementById("result").innerText =
            data.message || data.detail || "Registro OK";

    } catch (error) {
        console.log(error);
        document.getElementById("result").innerText = "Error servidor";
    }
}


async function login() {

    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;

    if (!name || !password) {
        document.getElementById("result").innerText = "Completa todos los campos";
        return;
    }

    try {

        const response = await fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, password })
        });

        const data = await response.json();

        console.log("LOGIN RESPONSE:", data);

        if (!response.ok) {
            document.getElementById("result").innerText =
                data.message || data.detail || "Error login";
            return;
        }

        const token = data.access_token;

        if (!token) {
            document.getElementById("result").innerText = "No llegó token";
            return;
        }

        localStorage.setItem("token", token);

        console.log("TOKEN GUARDADO:", localStorage.getItem("token"));

        document.getElementById("result").innerText = "Login exitoso";

        setTimeout(() => {
            window.location.href = "/userAccount.html";
        }, 500);

    } catch (error) {
        console.log(error);
        document.getElementById("result").innerText = "Error servidor";
    }
}


async function getProfile() {

    const token = localStorage.getItem("token");

    console.log("TOKEN EN PROFILE:", token);

    if (!token) {
        console.log("NO HAY TOKEN");
        return;
    }

    try {

        const response = await fetch("/profile", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        console.log("PROFILE:", data);

        const result = document.getElementById("result");

        if (result) {
            result.innerText = JSON.stringify(data, null, 2);
        }

    } catch (error) {
        console.log(error);
    }
}


window.logout = function () {

    localStorage.removeItem("token");

    const result = document.getElementById("result");
    if (result) {
        result.innerText = "Cerrando sesión...";
    }

    setTimeout(() => {
        window.location.href = "/";
    }, 300);
};