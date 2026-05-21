document.getElementById("homeButton").addEventListener("click", goHome);

document.getElementById("storeButton").addEventListener("click", goStore);

document.getElementById("profileButton").addEventListener("click", goProfile);


function goStore() {
    window.location.href = "/store.html";
}

function goHome() {
    window.location.href = "/";
}

function goProfile() {
    window.location.href = "/userAccount.html";
}