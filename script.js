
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



