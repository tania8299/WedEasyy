
function loadPartial(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
            setActiveNav();
        });
}

loadPartial("nav", "/project/partials/nav.html");
loadPartial("footer", "/project/partials/footer.html");

// Set active nav based on page
function setActiveNav() {
    const page = location.pathname.split("/").pop().replace(".html", "") || "index";

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.remove("active");
        if (link.dataset.page === page) {
            link.classList.add("active");
        }
    });
}
document.addEventListener("click", function (e) {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (!hamburger || !navLinks) return;

    if (e.target === hamburger) {
        navLinks.classList.toggle("show");
        document.body.classList.toggle("no-scroll");
    }
});



