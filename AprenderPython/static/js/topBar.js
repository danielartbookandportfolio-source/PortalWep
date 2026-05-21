window.goHome = function () {
    window.location.href = "/";
};

window.goToLogin = function () {
    window.location.href = "/login-page";
};

window.logout = function () {
    localStorage.removeItem("token");
};