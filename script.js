// MOBILE NAVIGATION

const menuBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(open));

    menuBtn.textContent = open ? "×" : "☰";

});


// CLOSE MOBILE MENU WHEN LINK IS CLICKED

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// EXPAND DESTINATION ATTRACTIONS

document.querySelectorAll(".expand").forEach(button => {

    button.addEventListener("click", () => {

        const panel = button.nextElementSibling;

        const open = panel.classList.toggle("open");

        button.setAttribute("aria-expanded", String(open));

        button.innerHTML = open
            ? 'Hide Attractions <span>−</span>'
            : 'View Attractions <span>＋</span>';

    });

});


// COUNTDOWN TIMER

const deadline = new Date(
    "2026-12-15T23:59:59+01:00"
).getTime();


function updateCountdown() {

    let difference = Math.max(0, deadline - Date.now());

    const units = [
        ["days", 86400000],
        ["hours", 3600000],
        ["minutes", 60000],
        ["seconds", 1000]
    ];

    units.forEach(([id, size]) => {

        const element = document.getElementById(id);

        element.textContent = String(
            Math.floor(difference / size)
        ).padStart(2, "0");

        difference %= size;

    });

}


updateCountdown();

setInterval(updateCountdown, 1000);


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const formData = new FormData(bookingForm);

    const name = formData.get("name");

    const destination = formData.get("destination");

    const guests = formData.get("guests");

    const success = document.getElementById("success");

    success.textContent =
        `Thank you, ${name}! Your enquiry for ${destination} ` +
        `for ${guests} guest(s) has been prepared. ` +
        `This demo does not send or store your information. ` +
        `Connect a secure booking backend to receive enquiries.`;

    success.classList.add("show");

    success.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});