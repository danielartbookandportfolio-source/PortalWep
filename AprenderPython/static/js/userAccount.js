let queueInterval = null;
let inQueue = false;

// =========================
// FRIENDS
// =========================
function toggleFriends() {
    const drawer = document.getElementById("friendsDrawer");
    if (drawer) drawer.classList.toggle("open");
}

// =========================
// MATCHMAKING
// =========================
function goToGame() {

    const overlay = document.getElementById("matchmaking");
    const timerEl = document.getElementById("queueTimer");

    if (inQueue) return;
    inQueue = true;

    let seconds = 0;

    if (overlay) overlay.classList.remove("hidden");
    if (timerEl) timerEl.textContent = "0s";

    if (queueInterval) clearInterval(queueInterval);

    queueInterval = setInterval(() => {

        seconds++;

        if (timerEl) timerEl.textContent = `${seconds}s`;

    }, 1000);
}

// =========================
// CANCEL QUEUE
// =========================
function cancelQueue() {

    const overlay = document.getElementById("matchmaking");
    const timerEl = document.getElementById("queueTimer");

    inQueue = false;

    if (queueInterval) {
        clearInterval(queueInterval);
        queueInterval = null;
    }

    if (timerEl) timerEl.textContent = "0s";
    if (overlay) overlay.classList.add("hidden");
}

// =========================
// PROFILE LOADER
// =========================
async function loadUserProfile() {

    const token = localStorage.getItem("token");

    const nameEls = document.querySelectorAll(".userName");
    const levelEl = document.getElementById("level");
    const xpTextEl = document.getElementById("xpText");
    const xpBar = document.getElementById("xpBar");
    const coinsEl = document.getElementById("coins");

    if (nameEls.length === 0) return;

    if (!token) {
        nameEls.forEach(el => el.textContent = "Guest");
        return;
    }

    try {

        const response = await fetch("/profile", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token,
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            nameEls.forEach(el => el.textContent = "Error");
            return;
        }

        const data = await response.json();

        // USERNAME
        nameEls.forEach(el => {
            el.textContent = data.name || "Guest";
        });

        // LEVEL
        const level = data.level || 1;
        const xp = data.xp || 0;
        const xpNeeded = level * 100;

        if (levelEl) levelEl.textContent = level;

        if (xpTextEl) {
            xpTextEl.textContent = `${xp} / ${xpNeeded} XP`;
        }

        if (xpBar) {
            const percent = Math.min((xp / xpNeeded) * 100, 100);
            xpBar.style.width = percent + "%";
        }

        // COINS
        if (coinsEl) {
            coinsEl.textContent = data.coins || 0;
        }

    } catch (error) {

        console.error("Profile load error:", error);
        nameEls.forEach(el => el.textContent = "Error");

    }
}

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
    loadUserProfile();
});