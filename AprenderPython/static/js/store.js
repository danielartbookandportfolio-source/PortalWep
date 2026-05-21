let scrollAmount = 0;
window.addEventListener("load", async () => {
    const grid = document.getElementById("storeGrid");
    if (!grid)
        return;
    setupScroll(grid);
    await loadStoreItems(grid);
    calculateScroll(grid);
});
async function loadStoreItems(grid) {
    try {
        const res = await fetch("/items");
        if (!res.ok) {
            throw new Error("Error HTTP: " + res.status);
        }
        const items = await res.json();
        if (!items || items.length === 0) {
            grid.innerHTML = "<p>No hay items en la tienda</p>";
            return;
        }
        grid.innerHTML = "";
        items.forEach((item) => {
            grid.appendChild(createStoreCard(item));
        });
    }
    catch (err) {
        console.error("ERROR STORE:", err);
        grid.innerHTML = "<p>Error cargando tienda</p>";
    }
}
function createStoreCard(item) {
    const card = document.createElement("div");
    card.className = "store-card";
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    const title = document.createElement("h2");
    title.className = "store-CardText";
    title.textContent = item.name;
    const description = document.createElement("p");
    description.className = "item-description";
    description.textContent = item.description;
    const button = document.createElement("button");
    button.className = "buttonBuy";
    button.textContent = "Buy";
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(button);
    return card;
}
function calculateScroll(grid) {
    const card = grid.querySelector(".store-card");
    if (!card)
        return;
    scrollAmount = card.offsetWidth;
    grid._scrollAmount = scrollAmount;
}
function setupScroll(grid) {
    window.scrollStore = function (direction) {
        const card = grid.querySelector(".store-card");
        if (!card)
            return;
        const base = grid._scrollAmount || card.offsetWidth;
        grid.scrollBy({
            left: direction * base,
            behavior: "smooth"
        });
    };
}
export {};
