declare global {

    interface Window {

        scrollStore: (direction: number) => void;
    }
}

interface StoreItem {

    name: string;
    description: string;
    image: string;
}

let scrollAmount = 0;

window.addEventListener("load", async () => {

    const grid = document.getElementById("storeGrid");

    if (!grid) return;

    setupScroll(grid);

    await loadStoreItems(grid);

    calculateScroll(grid);
});

async function loadStoreItems(
    grid: HTMLElement
): Promise<void> {

    try {

        const res = await fetch("/items");

        if (!res.ok) {

            throw new Error("Error HTTP: " + res.status);
        }

        const items: StoreItem[] = await res.json();

        if (!items || items.length === 0) {

            grid.innerHTML = "<p>No hay items en la tienda</p>";
            return;
        }

        grid.innerHTML = "";

        items.forEach((item) => {

            grid.appendChild(createStoreCard(item));
        });

    } catch (err) {

        console.error("ERROR STORE:", err);

        grid.innerHTML = "<p>Error cargando tienda</p>";
    }
}

function createStoreCard(item: StoreItem): HTMLDivElement {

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

function calculateScroll(grid: HTMLElement): void {

    const card = grid.querySelector(".store-card") as HTMLElement | null;

    if (!card) return;

    scrollAmount = card.offsetWidth;
    (grid as any)._scrollAmount = scrollAmount;
}

function setupScroll(grid: HTMLElement): void {

    window.scrollStore = function (direction: number): void {

        const card = grid.querySelector(".store-card") as HTMLElement | null;

        if (!card) return;

        const base =
            (grid as any)._scrollAmount || card.offsetWidth;

        grid.scrollBy({

            left: direction * base,
            behavior: "smooth"
        });
    };
}

export {};