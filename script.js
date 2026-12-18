
/* =========================================
   VOLTA ACCOMODATION MILAN
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   1. BOOKING LINKS
========================================= */

const bookingLinks = {
    booking: "https://www.booking.com/hotel/it/volta-accomodation.html",
    airbnb: "https://www.airbnb.com/rooms/1260497373519712632"
};

document.querySelectorAll(".booking-link").forEach(link => {

    const platform = link.dataset.platform;

    if (bookingLinks[platform]) {
        link.href = bookingLinks[platform];
    }

});


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function closeMenu() {

    menuToggle.classList.remove("active");
    navigation.classList.remove("active");

    document.body.classList.remove("no-scroll");

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    document.body.classList.toggle("no-scroll", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


/* =========================================
   3. HEADER SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

function updateHeader() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* =========================================
   4. FOOTER YEAR
========================================= */

document.getElementById("current-year").textContent =
    new Date().getFullYear();


/* =========================================
   5. LANGUAGE TRANSLATIONS
========================================= */

const translations = {

    en: {

        "nav-home": "Home",
        "nav-apartment": "The Apartment",
        "nav-amenities": "Amenities",
        "nav-location": "Location",
        "nav-contact": "Contact",
        "nav-book": "Book Your Stay",

        "hero-eyebrow": "YOUR HOME IN MILAN",
        "hero-subtitle": "Stay in the heart of the city.",
        "hero-description": "A welcoming apartment where Italian charm meets the comfort of home.",
        "hero-button": "Discover the Apartment",

        "intro-eyebrow": "THE VOLTA EXPERIENCE",
        "intro-title": "A Place to Stay.<br>A City to Discover.",
        "intro-description": "Welcome to Volta Accomodation, a private apartment located between Porta Volta and Brera, one of Milan's most charming areas. Designed for comfort and convenience, it offers the perfect setting for discovering the city, whether you are travelling for leisure or business.",

        "detail-area": "Living Space",
        "detail-guests": "Maximum Guests",
        "detail-bedrooms": "Bedrooms",

        "intro-link": "Explore the Apartment →",

        "apartment-eyebrow": "YOUR PRIVATE RETREAT",
        "apartment-title": "Comfort in Every Detail.",
        "apartment-description": "Everything you need to feel at home, right in the heart of Milan.",

        "gallery-living": "Living Room",
        "gallery-bedroom1": "Bedroom One",
        "gallery-bedroom2": "Bedroom Two",
        "gallery-kitchen": "Kitchen",
        "gallery-bathroom": "Bathroom",
        "gallery-balcony": "Balcony",
        "gallery-outside": "Outside",

        "apartment-bottom-eyebrow": "A HOME AWAY FROM HOME",
        "apartment-bottom-title": "Space to Relax.<br>Freedom to Explore.",
        "apartment-bottom-description": "With two bedrooms, a private bathroom, a kitchen and a balcony, the apartment comfortably accommodates up to five guests. A practical and welcoming base for your Milan stay.",

        "amenities-eyebrow": "THOUGHTFUL COMFORT",
        "amenities-title": "Everything You Need.",
        "amenities-description": "The little details that make your stay comfortable.",

        "amenity-1": "Two Bedrooms",
        "amenity-1-desc": "Comfortable sleeping spaces.",

        "amenity-2": "Wi-Fi",
        "amenity-2-desc": "Stay connected throughout your visit.",

        "amenity-3": "Air Conditioning",
        "amenity-3-desc": "Comfort in every season.",

        "amenity-4": "Kitchen",
        "amenity-4-desc": "A kitchen for everyday convenience.",

        "amenity-5": "Balcony",
        "amenity-5-desc": "Your own outdoor space.",

        "amenity-6": "Elevator",
        "amenity-6-desc": "Convenient building access.",

        "amenity-7": "Italian Breakfast",
        "amenity-7-desc": "Breakfast voucher option at Pasticceria Ranieri.",

        "amenity-8": "Up to Five Guests",
        "amenity-8-desc": "Ideal for families and small groups.",

        "location-eyebrow": "THE NEIGHBOURHOOD",
        "location-title": "Experience Milan<br>Like a Local.",
        "location-description": "Located in the Porta Volta / Brera area, Volta Accomodation places you in a beautiful part of Milan, surrounded by the city's architecture, culture, restaurants and boutiques.",

        "address-label": "FIND US",
        "location-link": "Get Directions →",

        "map-eyebrow": "FIND YOUR WAY",
        "map-title": "Right Where Milan Happens.",

        "info-eyebrow": "BEFORE YOU ARRIVE",
        "info-title": "Good to Know.",
        "info-description": "A few practical details to help you prepare for your stay.",

        "info-checkin-label": "CHECK-IN",
        "info-checkin-desc": "From 3:00 PM. Arrival arrangements should be confirmed with the host.",

        "info-checkout-label": "CHECK-OUT",
        "info-checkout-desc": "Departure by 10:00 AM.",

        "info-house-label": "HOUSE RULES",
        "info-house-title": "A Peaceful Stay",
        "info-house-desc": "No smoking, parties or pets.",

        "info-parking-label": "PARKING",
        "info-parking-title": "Public Parking",
        "info-parking-desc": "No private parking is available at the property.",

        "info-note": "Please contact the host to confirm late check-in arrangements and any additional charges.",

        "booking-eyebrow": "YOUR MILANESE ESCAPE",
        "booking-title": "Your Stay in Milan<br>Starts Here.",
        "booking-description": "Make yourself at home and experience the beauty of Milan.",

        "footer-description": "Your home in Milan. Your place to discover the city.",
        "footer-explore": "EXPLORE",
        "footer-book": "BOOK YOUR STAY",
        "footer-contact": "CONTACT",
        "footer-rights": "All rights reserved."

    },


    it: {

        "nav-home": "Home",
        "nav-apartment": "L'Appartamento",
        "nav-amenities": "Servizi",
        "nav-location": "Posizione",
        "nav-contact": "Contatti",
        "nav-book": "Prenota il Soggiorno",

        "hero-eyebrow": "LA TUA CASA A MILANO",
        "hero-subtitle": "Soggiorna nel cuore della città.",
        "hero-description": "Un appartamento accogliente dove il fascino italiano incontra il comfort di casa.",
        "hero-button": "Scopri l'Appartamento",

        "intro-eyebrow": "L'ESPERIENZA VOLTA",
        "intro-title": "Un Luogo in Cui Soggiornare.<br>Una Città da Scoprire.",
        "intro-description": "Benvenuti a Volta Accomodation, un appartamento privato situato tra Porta Volta e Brera, una delle zone più affascinanti di Milano. Pensato per offrire comfort e praticità, è il punto di partenza ideale per scoprire la città, sia per un viaggio di piacere che di lavoro.",

        "detail-area": "Superficie",
        "detail-guests": "Ospiti Massimi",
        "detail-bedrooms": "Camere",

        "intro-link": "Scopri l'Appartamento →",

        "apartment-eyebrow": "IL TUO RIFUGIO PRIVATO",
        "apartment-title": "Il Comfort in Ogni Dettaglio.",
        "apartment-description": "Tutto ciò di cui hai bisogno per sentirti a casa, nel cuore di Milano.",

        "gallery-living": "Soggiorno",
        "gallery-bedroom1": "Prima Camera",
        "gallery-bedroom2": "Seconda Camera",
        "gallery-kitchen": "Cucina",
        "gallery-bathroom": "Bagno",
        "gallery-balcony": "Balcone",
        "gallery-outside": "Esterno",

        "apartment-bottom-eyebrow": "UNA CASA LONTANO DA CASA",
        "apartment-bottom-title": "Spazio per Rilassarsi.<br>Libertà di Esplorare.",
        "apartment-bottom-description": "Con due camere da letto, un bagno privato, una cucina e un balcone, l'appartamento può ospitare comodamente fino a cinque persone. Una soluzione pratica e accogliente per il tuo soggiorno a Milano.",

        "amenities-eyebrow": "COMFORT E ATTENZIONE",
        "amenities-title": "Tutto Ciò di Cui Hai Bisogno.",
        "amenities-description": "I piccoli dettagli che rendono speciale il tuo soggiorno.",

        "amenity-1": "Due Camere",
        "amenity-1-desc": "Spazi confortevoli per dormire.",

        "amenity-2": "Wi-Fi",
        "amenity-2-desc": "Rimani sempre connesso durante il soggiorno.",

        "amenity-3": "Aria Condizionata",
        "amenity-3-desc": "Comfort in ogni stagione.",

        "amenity-4": "Cucina",
        "amenity-4-desc": "Una cucina per ogni esigenza quotidiana.",

        "amenity-5": "Balcone",
        "amenity-5-desc": "Il tuo spazio all'aperto.",

        "amenity-6": "Ascensore",
        "amenity-6-desc": "Accesso comodo all'edificio.",

        "amenity-7": "Colazione Italiana",
        "amenity-7-desc": "Possibilità di voucher colazione presso Pasticceria Ranieri.",

        "amenity-8": "Fino a Cinque Ospiti",
        "amenity-8-desc": "Ideale per famiglie e piccoli gruppi.",

        "location-eyebrow": "IL QUARTIERE",
        "location-title": "Vivi Milano<br>Come un Locale.",
        "location-description": "Situato nella zona di Porta Volta / Brera, Volta Accomodation ti accoglie in una delle zone più affascinanti di Milano, circondato da architettura, cultura, ristoranti e boutique.",

        "address-label": "DOVE SIAMO",
        "location-link": "Ottieni Indicazioni →",

        "map-eyebrow": "TROVA LA STRADA",
        "map-title": "Nel Cuore di Milano.",

        "info-eyebrow": "PRIMA DEL TUO ARRIVO",
        "info-title": "Informazioni Utili.",
        "info-description": "Alcune informazioni pratiche per prepararti al soggiorno.",

        "info-checkin-label": "CHECK-IN",
        "info-checkin-desc": "Dalle 15:00. Gli orari di arrivo devono essere concordati con il proprietario.",

        "info-checkout-label": "CHECK-OUT",
        "info-checkout-desc": "Partenza entro le 10:00.",

        "info-house-label": "REGOLE DELLA CASA",
        "info-house-title": "Un Soggiorno Sereno",
        "info-house-desc": "Vietato fumare, organizzare feste o portare animali.",

        "info-parking-label": "PARCHEGGIO",
        "info-parking-title": "Parcheggio Pubblico",
        "info-parking-desc": "La struttura non dispone di parcheggio privato.",

        "info-note": "Contatta il proprietario per confermare le modalità di check-in tardivo e gli eventuali costi aggiuntivi.",

        "booking-eyebrow": "LA TUA FUGA MILANESE",
        "booking-title": "Il Tuo Soggiorno a Milano<br>Inizia Qui.",
        "booking-description": "Sentiti come a casa e scopri la bellezza di Milano.",

        "footer-description": "La tua casa a Milano. Il tuo punto di partenza per scoprire la città.",
        "footer-explore": "ESPLORA",
        "footer-book": "PRENOTA IL TUO SOGGIORNO",
        "footer-contact": "CONTATTI",
        "footer-rights": "Tutti i diritti riservati."

    }

};


/* =========================================
   6. CHANGE WEBSITE LANGUAGE
========================================= */

const languageButtons =
    document.querySelectorAll(".language-btn");


function changeLanguage(language) {

    const selectedTranslations = translations[language];

    if (!selectedTranslations) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (Object.prototype.hasOwnProperty.call(
            selectedTranslations, key
        )) {

            element.innerHTML = selectedTranslations[key];

        }

    });


    languageButtons.forEach(button => {

        const isActive = button.dataset.lang === language;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));

    });


    try {
        localStorage.setItem("volta-language", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }

}


languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        changeLanguage(button.dataset.lang);

    });

});


/* =========================================
   7. RESTORE LANGUAGE
========================================= */

let savedLanguage = "en";

try {
    savedLanguage = localStorage.getItem("volta-language") || "en";
} catch (error) {
    savedLanguage = "en";
}

if (!translations[savedLanguage]) {
    savedLanguage = "en";
}

changeLanguage(savedLanguage);


/* =========================================
   8. IMAGE GALLERY
========================================= */

const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const lightbox = document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightbox-image");

const lightboxClose =
    document.getElementById("lightbox-close");

const lightboxPrev =
    document.getElementById("lightbox-prev");

const lightboxNext =
    document.getElementById("lightbox-next");


let currentImageIndex = 0;


function showImage(index) {

    currentImageIndex =
        (index + galleryItems.length) % galleryItems.length;

    const selectedItem = galleryItems[currentImageIndex];

    const image = selectedItem.querySelector("img");

    lightboxImage.src = selectedItem.dataset.image;

    lightboxImage.alt = image.alt;

}


function openLightbox(index) {

    if (galleryItems.length === 0) return;

    showImage(index);

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");

}


function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

}


galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        openLightbox(index);

    });

});


lightboxClose.addEventListener("click", closeLightbox);


lightboxPrev.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


lightboxNext.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});


lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* =========================================
   9. KEYBOARD GALLERY CONTROLS
========================================= */

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }

});


/* =========================================
   10. TOUCH GALLERY
========================================= */

let touchStartX = 0;

lightbox.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


lightbox.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {

        showImage(currentImageIndex + 1);

    } else {

        showImage(currentImageIndex - 1);

    }

}, { passive: true });


/* =========================================
   11. CONSOLE
========================================= */

console.log(
    "Volta Accomodation Milan website loaded successfully."
);
