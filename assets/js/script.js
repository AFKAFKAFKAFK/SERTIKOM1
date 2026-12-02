const navbar = document.querySelector(".navbar-container");
// Begitu halaman bergeser sedikit, background pill navbar langsung muncul
const STICKY_THRESHOLD = 8;
let navbarFrameRequested = false;

function updateNavbarPosition() {
    navbarFrameRequested = false;
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > STICKY_THRESHOLD);
}

function requestNavbarUpdate() {
    if (navbarFrameRequested) return;
    navbarFrameRequested = true;
    window.requestAnimationFrame(updateNavbarPosition);
}

window.addEventListener("scroll", requestNavbarUpdate, { passive: true });
window.addEventListener("resize", requestNavbarUpdate);
updateNavbarPosition();

if (window.AOS) {
    AOS.init({
        duration: 800,
        once: true,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
}

document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("page-hidden", document.hidden);
});

if (window.Swiper) {
    new Swiper(".destination-slider", {
    loop: true,
    spaceBetween: 24,
    slidesPerGroup: 1,
    grabCursor: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: ".destination-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        },
        768: {
        slidesPerView: 2,
        slidesPerGroup: 1,
        },
        1024: {
        slidesPerView: 3,
        slidesPerGroup: 3,
        },
        1200: {
        slidesPerView: 3,
        slidesPerGroup: 3,
        },
    },
});
}

const packages = {
    bali: { name: "Bali", duration: "3 Hari 2 Malam", price: 3500000, image: "assets/images/bali-monument.jpg", description: "Jelajahi pantai, budaya Ubud, dan panorama indah Pulau Dewata.", route: "Uluwatu → Jimbaran → Kintamani → Ubud → Oleh-oleh Bali" },
    "raja-ampat": { name: "Raja Ampat", duration: "2 Hari 1 Malam", price: 1350000, image: "assets/images/raja-ampat-beach.jpg", description: "Nikmati gugusan pulau karst dan pesona bawah laut Papua Barat.", route: "Sorong → Waisai → Piaynemo → Yenbuba → Pasir Timbul" },
    bromo: { name: "Bromo", duration: "4 Hari 3 Malam", price: 5750000, image: "assets/images/bromo-sunrise.jpg", description: "Saksikan matahari terbit dan jelajahi alam pegunungan Jawa Timur.", route: "Kota Batu → Sunrise Bromo → Tumpak Sewu → Kuliner Malang" },
    "labuan-bajo": { name: "Labuan Bajo", duration: "3 Hari 2 Malam", price: 3950000, image: "assets/images/labuan-bajo-beach.jpg", description: "Berlayar ke Pulau Padar, Pink Beach, dan habitat Komodo.", route: "Kelor → Padar → Pink Beach → Pulau Komodo → Kanawa" },
    yogyakarta: { name: "Yogyakarta", duration: "3 Hari 2 Malam", price: 3200000, image: "assets/images/yogyakarta-prambanan-temple.jpg", description: "Temukan candi bersejarah, suasana keraton, dan Malioboro.", route: "Borobudur → Prambanan → Keraton → Malioboro" },
    lombok: { name: "Lombok", duration: "4 Hari 3 Malam", price: 3500000, image: "assets/images/mount-lombok.jpg", description: "Jelajahi pantai Mandalika, budaya Sasak, dan Gili yang memikat.", route: "Mandalika → Desa Sade → Gili Trawangan → Senggigi" },
    wakatobi: { name: "Wakatobi", duration: "4 Hari 3 Malam", price: 6800000, image: "assets/images/day-1-wakatobi.jpg", description: "Rasakan snorkeling dan keindahan terumbu karang kelas dunia.", route: "Wangi-Wangi → Tomia → Hoga → Desa Bajo Mola" },
    "danau-toba": { name: "Danau Toba", duration: "3 Hari 2 Malam", price: 4200000, image: "assets/images/mount-danau-toba.jpg", description: "Nikmati panorama danau vulkanik dan budaya Pulau Samosir.", route: "Parapat → Tomok → Ambarita → Simanindo" },
    bunaken: { name: "Bunaken", duration: "3 Hari 2 Malam", price: 4600000, image: "assets/images/bunaken-island.jpg", description: "Jelajahi surga bawah laut dengan terumbu karang yang kaya.", route: "Manado → Bunaken → Siladen → Pantai Liang" },
};

const bookingModalElement = document.querySelector("#paket");
if (!window.bootstrap || !bookingModalElement) {
    console.warn("Bootstrap tidak tersedia; fitur modal pemesanan tidak dapat dijalankan.");
} else {
const bookingModal = new bootstrap.Modal(bookingModalElement);
const invoiceModal = new bootstrap.Modal(document.querySelector(".invoice"));
const printInvoiceButton = document.querySelector("#print-invoice");
const navbarCollapseElement = document.querySelector("#navbarNav");
const chooser = document.querySelector("#package-chooser");
const packageOptions = document.querySelector("#package-options");
const bookingDetails = document.querySelector("#booking-details");
const changePackageButton = document.querySelector("#change-package-button");
const bookingForm = document.querySelector("#booking-form");
const travelDate = document.querySelector("#travel-date");
const nameInput = document.querySelector("#customer-name");
const peopleInput = document.querySelector("#traveler-count");
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const currency = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
});
let selectedPackage = null;
let bookingSubmitted = false;
let contactSubmitted = false;
let packageSwiper = null;

printInvoiceButton.addEventListener("click", () => window.print());

const bookingFields = [
    {
        input: nameInput,
        feedback: document.querySelector("#customer-name-error"),
        getError() {
            const name = nameInput.value.trim();
            if (!name) return "Nama pemesan wajib diisi.";
            if (name.length < 3) return "Nama pemesan minimal 3 karakter.";
            return "";
        },
    },
    {
        input: peopleInput,
        feedback: document.querySelector("#traveler-count-error"),
        getError() {
            if (!peopleInput.value) return "Jumlah orang wajib diisi.";
            const people = Number(peopleInput.value);
            if (!Number.isInteger(people)) return "Jumlah orang harus berupa bilangan bulat.";
            if (people < 1) return "Jumlah orang minimal 1 orang.";
            if (people > 20) return "Jumlah orang maksimal 20 orang.";
            return "";
        },
    },
    {
        input: travelDate,
        feedback: document.querySelector("#travel-date-error"),
        getError() {
            if (!travelDate.value) return "Tanggal perjalanan wajib diisi.";
            if (travelDate.value < travelDate.min) return "Tanggal perjalanan minimal hari ini.";
            return "";
        },
    },
];

const contactFields = [
    {
        input: document.querySelector("#contact-name"),
        feedback: document.querySelector("#contact-name-error"),
        getError() {
            return this.input.value.trim() ? "" : "Nama lengkap wajib diisi.";
        },
    },
    {
        input: document.querySelector("#contact-email"),
        feedback: document.querySelector("#contact-email-error"),
        getError() {
            if (!this.input.value.trim()) return "Email wajib diisi.";
            if (!this.input.validity.valid) return "Masukkan alamat email yang valid.";
            return "";
        },
    },
    {
        input: document.querySelector("#contact-subject"),
        feedback: document.querySelector("#contact-subject-error"),
        getError() {
            return this.input.value.trim() ? "" : "Subjek wajib diisi.";
        },
    },
    {
        input: document.querySelector("#contact-message"),
        feedback: document.querySelector("#contact-message-error"),
        getError() {
            return this.input.value.trim() ? "" : "Pesan wajib diisi.";
        },
    },
];

function validateBookingField(field) {
    const error = field.getError();
    field.input.classList.toggle("is-invalid", Boolean(error));
    if (error) {
        field.input.setAttribute("aria-invalid", "true");
    } else {
        field.input.removeAttribute("aria-invalid");
    }
    field.feedback.textContent = error;
    return !error;
}

bookingFields.forEach((field) => {
    field.input.addEventListener("blur", () => validateBookingField(field));
    field.input.addEventListener("input", () => {
        if (bookingSubmitted || field.input.classList.contains("is-invalid")) {
            validateBookingField(field);
        }
    });
});

function validateContactField(field) {
    const error = field.getError();
    field.input.classList.toggle("is-invalid", Boolean(error));
    if (error) {
        field.input.setAttribute("aria-invalid", "true");
    } else {
        field.input.removeAttribute("aria-invalid");
    }
    field.feedback.textContent = error;
    return !error;
}

contactFields.forEach((field) => {
    field.input.addEventListener("blur", () => validateContactField(field));
    field.input.addEventListener("input", () => {
        if (contactSubmitted || field.input.classList.contains("is-invalid")) {
            validateContactField(field);
        }
        contactStatus.hidden = true;
        contactStatus.textContent = "";
    });
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactSubmitted = true;
    const fieldsAreValid = contactFields.map(validateContactField).every(Boolean);
    if (!fieldsAreValid) {
        contactFields.find((field) => field.input.classList.contains("is-invalid")).input.focus();
        return;
    }

    contactStatus.textContent = "Pesan telah diterima oleh JelajahNusa. Mohon tunggu balasan dari konsultan perjalanan kami.";
    contactStatus.hidden = false;
});

function setMinimumTravelDate() {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    travelDate.min = localDate;
}

function showPackageDetails(packageKey) {
    selectedPackage = packages[packageKey];
    if (!selectedPackage) {
        return;
    }

    document.querySelector("#paketLabel").textContent = `Paket ${selectedPackage.name}`;
    const packageSummary = document.querySelector("#selected-package");
    packageSummary.replaceChildren();

    const summaryImage = document.createElement("img");
    summaryImage.className = "booking-summary-image";
    summaryImage.src = selectedPackage.image;
    summaryImage.alt = `Pemandangan destinasi ${selectedPackage.name}`;

    const summaryContent = document.createElement("div");
    summaryContent.className = "booking-summary-content";

    const summaryName = document.createElement("h2");
    summaryName.className = "booking-summary-name";
    summaryName.textContent = selectedPackage.name;

    const summaryDescription = document.createElement("p");
    summaryDescription.className = "booking-summary-description";
    summaryDescription.textContent = selectedPackage.description;

    const summaryMeta = document.createElement("p");
    summaryMeta.className = "booking-summary-meta";
    summaryMeta.textContent = `${selectedPackage.duration} · ${currency.format(selectedPackage.price)} / orang`;

    summaryContent.append(summaryName, summaryDescription, summaryMeta);
    packageSummary.append(summaryImage, summaryContent);
    bookingModalElement.classList.add("booking-modal--details-open");
    chooser.hidden = true;
    bookingDetails.hidden = false;
    setMinimumTravelDate();
    bookingModal.show();
}

function showPackageChooser() {
    selectedPackage = null;
    document.querySelector("#paketLabel").textContent = "Pilih paket Anda";
    bookingModalElement.classList.remove("booking-modal--details-open");
    chooser.hidden = false;
    bookingDetails.hidden = true;
}

Object.entries(packages).forEach(([key, packageInfo]) => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";

    const card = document.createElement("article");
    card.className = "package-card";

    const image = document.createElement("img");
    image.className = "package-image";
    image.src = packageInfo.image;
    image.alt = packageInfo.name;
    image.loading = "lazy";
    image.decoding = "async";

    const content = document.createElement("div");
    content.className = "package-content";

    const name = document.createElement("h3");
    name.className = "package-name";
    name.textContent = packageInfo.name;

    const duration = document.createElement("p");
    duration.className = "package-duration";
    duration.textContent = packageInfo.duration;

    const route = document.createElement("p");
    route.className = "package-route";
    const routeStops = packageInfo.route.split(" → ");
    route.setAttribute("role", "img");
    route.setAttribute("aria-label", `Rute: ${routeStops.join(", ")}`);

    const routeTrack = document.createElement("span");
    routeTrack.className = "package-route-track";
    const routeLine = document.createElement("span");
    routeLine.className = "package-route-line";
    routeLine.setAttribute("aria-hidden", "true");
    routeStops.forEach((stop, index) => {
        if (index > 0) {
            const arrow = document.createElement("i");
            arrow.className = "fa-solid fa-angle-right";
            routeLine.append(arrow);
        }
        routeLine.append(document.createTextNode(stop));
    });
    const endingArrow = document.createElement("i");
    endingArrow.className = "fa-solid fa-angle-right";
    routeLine.append(endingArrow);
    routeTrack.append(routeLine, routeLine.cloneNode(true));
    route.append(routeTrack);

    const price = document.createElement("p");
    price.className = "package-price";
    const currentPrice = document.createElement("span");
    currentPrice.className = "package-price-current";
    currentPrice.textContent = `${currency.format(packageInfo.price)} / orang`;
    price.append(currentPrice);

    const selectButton = document.createElement("button");
    selectButton.type = "button";
    selectButton.className = "btn btn-primary package-select-button";
    selectButton.dataset.packageOption = key;
    selectButton.textContent = "Pilih paket";

    content.append(name, duration, route, price, selectButton);
    card.append(image, content);
    slide.append(card);
    packageOptions.append(slide);
});

function initializePackageSwiper() {
    if (!packageSwiper) {
        packageSwiper = new Swiper(".package-slider", {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 16,
            grabCursor: true,
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                },
                992: {
                    slidesPerView: 3,
                    slidesPerGroup: 3,
                },
            },
            pagination: {
                el: ".package-pagination",
                clickable: true,
            },
        });
    } else {
        packageSwiper.update();
    }

    packageSwiper.slideTo(0, 0);
}

bookingModalElement.addEventListener("shown.bs.modal", () => {
    if (chooser.hidden) return;
    initializePackageSwiper();
});

changePackageButton.addEventListener("click", () => {
    showPackageChooser();
    initializePackageSwiper();
});

    function closeMobileNavbar() {
        if (!window.matchMedia("(max-width: 991.98px)").matches) return;
        if (!navbarCollapseElement.classList.contains("show")) return;

        const navbarCollapse = bootstrap.Collapse.getInstance(navbarCollapseElement);
        if (navbarCollapse) {
            navbarCollapse.hide();
        }
    }

bookingModalElement.addEventListener("show.bs.modal", () => {
        closeMobileNavbar();
    });

const navbarLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link"));
const navbarSections = navbarLinks
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

function setActiveNavbarLink(hash) {
    navbarLinks.forEach((link) => {
        const isActive = link.hash === hash;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function updateActiveNavbarLink() {
    const activationPoint = window.innerHeight * 0.35;
    const activeSection = [...navbarSections].reverse().find(
        (section) => section.getBoundingClientRect().top <= activationPoint,
    ) || navbarSections[0];

    if (activeSection) {
        setActiveNavbarLink(`#${activeSection.id}`);
    }
}

navbarLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveNavbarLink(link.hash);
        closeMobileNavbar();
    });
});

window.addEventListener("scroll", updateActiveNavbarLink, { passive: true });
window.addEventListener("resize", updateActiveNavbarLink);
updateActiveNavbarLink();

document.querySelectorAll(".button-primary").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        showPackageChooser();
        bookingModal.show();
    });
});

document.querySelectorAll(".destination-button[data-package]").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        showPackageDetails(button.dataset.package);
    });
});

packageOptions.addEventListener("click", (event) => {
    const option = event.target.closest("[data-package-option]");
    if (option) {
        showPackageDetails(option.dataset.packageOption);
    }
});

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    setMinimumTravelDate();
    bookingSubmitted = true;
    const fieldsAreValid = bookingFields.map(validateBookingField).every(Boolean);
    if (!fieldsAreValid || !selectedPackage) {
        return;
    }

    const people = Number(peopleInput.value);
    const total = selectedPackage.price * people;
    document.querySelector("#invoice-code").textContent = `JN-${Date.now().toString(36).toUpperCase()}`;
    document.querySelector("#invoice-name").textContent = nameInput.value.trim();
    document.querySelector("#invoice-package").textContent = selectedPackage.name;
    document.querySelector("#invoice-duration").textContent = selectedPackage.duration;
    document.querySelector("#invoice-people").textContent = `${people} orang`;
    document.querySelector("#invoice-fare-people").textContent = `${people} orang`;
    const bookingMessage = document.querySelector("#booking-message").value.trim();
    const invoiceMessage = document.querySelector("#invoice-message");
    invoiceMessage.querySelector(".ticket-customer-message-value").textContent = bookingMessage;
    invoiceMessage.hidden = !bookingMessage;
    document.querySelector("#invoice-date").textContent = new Date(`${travelDate.value}T00:00:00`)
        .toLocaleDateString("id-ID", { dateStyle: "long" });
    document.querySelector("#invoice-unit-price").textContent = currency.format(selectedPackage.price);
    document.querySelector("#invoice-total").textContent = currency.format(total);

    bookingModalElement.addEventListener("hidden.bs.modal", () => invoiceModal.show(), { once: true });
    bookingModal.hide();
});

bookingModalElement.addEventListener("hidden.bs.modal", () => {
    bookingForm.reset();
    bookingSubmitted = false;
    bookingFields.forEach((field) => {
        field.input.classList.remove("is-invalid");
        field.input.removeAttribute("aria-invalid");
        field.feedback.textContent = "";
    });
    chooser.hidden = false;
    bookingDetails.hidden = true;
    selectedPackage = null;
    bookingModalElement.classList.remove("booking-modal--details-open");
    document.querySelector("#paketLabel").textContent = "Pilih paket Anda";
});

const requestedPackage = new URLSearchParams(window.location.search).get("paket");
if (requestedPackage && packages[requestedPackage]) {
    showPackageDetails(requestedPackage);
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("paket");
    window.history.replaceState(null, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
}
}