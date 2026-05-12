document.addEventListener("DOMContentLoaded", () => {
    // MOBİL MENÜ
    const menuBtn = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");

    if (menuBtn && menu) {
        menuBtn.addEventListener("click", () => {
            const isOpen = menu.classList.toggle("active");

            menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            menuBtn.textContent = isOpen ? "×" : "☰";
        });

        const menuLinks = menu.querySelectorAll("a");

        menuLinks.forEach((link) => {
            link.addEventListener("click", () => {
                menu.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.textContent = "☰";
            });
        });
    }

    // BUGÜN NE İÇMELİSİN?
    const suggestionBox = document.getElementById("suggestionBox");
    const moodButtons = document.querySelectorAll("[data-suggestion]");

    const suggestions = {
        study: {
            title: "Flat White + Beyaz Çikolatalı Brownie",
            text: "Ders çalışırken sade, güçlü ve yanında tatlı bir enerji isteyenlere."
        },
        sweet: {
            title: "Caramel Latte + Lotus Pasta",
            text: "Tatlı kahve aroması ve yumuşak pasta lezzetiyle keyifli bir mola."
        },
        cold: {
            title: "Cool Lime + Frambuaz Cheesecake",
            text: "Ferahlamak isteyenlere hafif, canlı ve tatlı bir eşleşme."
        },
        classic: {
            title: "Türk Kahvesi + Çikolata & Çilek",
            text: "Klasikten vazgeçmeyenlere yoğun kahve tadı ve tatlı bir dokunuş."
        }
    };

    function showSuggestion(type) {
        if (!suggestionBox || !suggestions[type]) return;

        suggestionBox.innerHTML = `
            <p class="suggestion-label">Bugünkü önerin</p>
            <h3>${suggestions[type].title}</h3>
            <p>${suggestions[type].text}</p>
        `;
    }

    moodButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const type = button.dataset.suggestion;
            showSuggestion(type);
        });
    });

    // GÜNÜN KAHVESİ KODUN VARSA
    if (typeof dailyCoffees !== "undefined") {
        const today = new Date().getDay();
        const selectedCoffee = dailyCoffees[today];

        const coffeeName = document.getElementById("dailyCoffeeName");
        const coffeeDesc = document.getElementById("dailyCoffeeDesc");
        const coffeeImage = document.getElementById("dailyCoffeeImage");

        if (coffeeName && coffeeDesc && coffeeImage && selectedCoffee) {
            coffeeName.textContent = selectedCoffee.name;
            coffeeDesc.textContent = selectedCoffee.desc;
            coffeeImage.src = selectedCoffee.image;
            coffeeImage.alt = selectedCoffee.name;
        }
    }

    // MÜŞTERİ YORUMLARI DÖNME DOLAP
    const yorumKartlari = document.querySelectorAll(".yorum-karti");

    let aktifIndex = 0;

    function kartClassi(index) {
        const toplam = yorumKartlari.length;

        if (index === aktifIndex) {
            return "yorum-karti aktif";
        }

        if (index === (aktifIndex - 1 + toplam) % toplam) {
            return "yorum-karti sol";
        }

        if (index === (aktifIndex + 1) % toplam) {
            return "yorum-karti sag";
        }

        return "yorum-karti gizli";
    }

    function yorumlariGuncelle() {
        yorumKartlari.forEach((kart, index) => {
            kart.className = kartClassi(index);
        });
    }

    if (yorumKartlari.length > 0) {
        yorumlariGuncelle();

        setInterval(() => {
            aktifIndex = (aktifIndex + 1) % yorumKartlari.length;
            yorumlariGuncelle();
        }, 3000);
    }
});
// SEN NEREDESİN FOTOĞRAF SLIDER
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector(".where-slider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".where-slide");
    const dots = slider.querySelectorAll(".where-dots button");
    const prevBtn = slider.querySelector(".where-prev");
    const nextBtn = slider.querySelector(".where-next");

    let currentIndex = 0;
    let autoSlide;

    function showSlide(index) {
        slides.forEach((slide) => slide.classList.remove("active"));
        dots.forEach((dot) => dot.classList.remove("active"));

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 4500);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            resetAutoSlide();
        });
    });

    startAutoSlide();
});
// YUKARI ÇIK BUTONU
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}