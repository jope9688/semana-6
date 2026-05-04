// 1. PROTECCIÓN DE RUTA Y CARGA INICIAL
document.addEventListener("DOMContentLoaded", () => {
    const user = sessionStorage.getItem("user");
    const path = window.location.pathname;

    // Si intenta entrar a la tienda sin login
    if (path.includes("store.html") && !user) {
        window.location.href = "index.html";
    }

    // Si está en la tienda, mostrar saludo y carrito
    if (path.includes("store.html") && user) {
        document.getElementById("welcome").textContent = `Hola, ${user}`;
        showCart();
    }
});

// 2. FUNCIÓN LOGIN
function login() {
    const user = document.getElementById("user").value.trim();
    const pass = document.getElementById("pass").value.trim();

    if (user === "admin" && pass === "1234") {
        sessionStorage.setItem("user", user);
        window.location.href = "store.html";
    } else {
        alert("Credenciales incorrectas. Intenta con admin / 1234");
    }
}

// 3. FUNCIÓN LOGOUT
function logout() {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("cart"); // Opcional: limpiar carrito al salir
    window.location.href = "index.html";
}

// 4. GESTIÓN DEL CARRITO
function addProduct(productName) {
    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
    cart.push(productName);
    sessionStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function removeProduct(index) {
    let cart = JSON.parse(sessionStorage.getItem("cart"));
    cart.splice(index, 1);
    sessionStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function showCart() {
    const list = document.getElementById("cart");
    const emptyMsg = document.getElementById("empty-msg");
    if (!list) return;

    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
    list.innerHTML = "";

    // Mostrar u ocultar mensaje de carrito vacío
    if (cart.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
        
        cart.forEach((product, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${product}</span>
                <button onclick="removeProduct(${index})">Eliminar</button>
            `;
            list.appendChild(li);
        });
    }
}
