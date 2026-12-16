
// Mengambil elemen hamburger dan menu navigasi
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

// Membuka dan menutup menu hamburger
hamburger.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");

    // Mengubah status aksesibilitas
    hamburger.setAttribute("aria-expanded", isOpen);

    // Mengubah ikon hamburger menjadi X dan sebaliknya
    hamburger.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
});

// Menutup menu setelah salah satu navigasi diklik
navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Buka menu navigasi");

        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });

});


// const hamburger = document.getElementById("hamburger");
// const navMenu = document.getElementById("nav-mennu");
// const header = document.querySelector(".header");
// const navLinks = navMenu.querySelectorAll("a");

// function setMenu(open) {
//     navMenu.classList.toggle("active", open);
//     hamburger.setAttribute("aria-expanded", String(open));
//     hamburger.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
// }

// hamburger.addEventListener("click", () => {
//     setMenu(!navMenu.classList.contains("active"));
// });

// navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

// document.addEventListener("keydown", (e) => {
//     if (e.key === "Escape") setMenu(false);
// });

// // Bayangan pada header saat halaman di-scroll
// window.addEventListener("scroll", () => {
//     header.classList.toggle("scrolled", window.scrollY > 10);
// }, { passive: true });

// // Tandai menu yang sedang aktif sesuai section yang terlihat
// const sections = document.querySelectorAll("main section[id], .skills[id]");

// const observer = new IntersectionObserver((entries) => {
//     entries.forEach((entry) => {
//         if (!entry.isIntersecting) return;
//         navLinks.forEach((link) => {
//             link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
//         });
//     });
// }, { rootMargin: "-40% 0px -55% 0px" });

// sections.forEach((section) => observer.observe(section));
