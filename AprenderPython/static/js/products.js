window.loadProducts = function () {

    const container = document.getElementById("products");

    if (!container) {
        console.log("[loadProducts] No existe #products en esta pagina");
        return;
    }

    const products = [
        { name: "Fire Wand", price: 120, image: "/static/images/objetosCompras/mana_01.png" },
        { name: "Mana Crystal", price: 250, image: "/static/images/objetosCompras/mana_01.png" },
        { name: "Dragon Egg", price: 999, image: "/static/images/objetosCompras/mana_01.png" }
    ];

    container.innerHTML = "";

    const html = products.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.name}">
            <div class="card-content">
                <h3>${p.name}</h3>
                <p>${p.price} gold</p>
                <button onclick="console.log('Buying ${p.name}')">Buy</button>
            </div>
        </div>
    `).join("");

    container.innerHTML = html;

    console.log("[loadProducts] Productos cargados:", products.length);
};