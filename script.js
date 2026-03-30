function openMenu() {
    document.getElementById("menu").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closeMenu() {
    document.getElementById("menu").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}

function goHome() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMode() {
    document.body.classList.toggle("dark");

    let icon = document.getElementById("modeIcon");

    if (document.body.classList.contains("dark")) {
        icon.src = "assets/svg/light_mode.svg";
    } else {
        icon.src = "assets/svg/dark_mode.svg";
    }
}
document.querySelectorAll(".side-menu a").forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});