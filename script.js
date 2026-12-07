let currentLanguage = "ar";
let currentImages = [];
let currentIndex = 0;
let slideTimer;

const destinations = {
    turkey: {
        ar: {
            title: "تركيا 🇹🇷",
            description: "اكتشفي سحر إسطنبول وجمال تركيا",
        },
        en: {
            title: "Turkey 🇹🇷",
            description: "Discover the magic of Istanbul and Turkey",
        },
        images: [
            "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200",
            "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200",
            "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200",
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200"
        ]
    },

    paris: {
        ar: {
            title: "باريس 🇫🇷",
            description: "استمتعي بجمال مدينة الحب",
        },
        en: {
            title: "Paris 🇫🇷",
            description: "Enjoy the beauty of the city of love",
        },
        images: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
            "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200",
            "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1200",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200"
        ]
    },

    japan: {
        ar: {
            title: "اليابان 🇯🇵",
            description: "اكتشفي جمال الطبيعة والثقافة اليابانية",
        },
        en: {
            title: "Japan 🇯🇵",
            description: "Discover Japanese nature and culture",
        },
        images: [
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",
            "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200",
            "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200",
            "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=1200"
        ]
    },

    saudi: {
        ar: {
            title: "العلا 🇸🇦",
            description: "استكشفي جمال العلا والطبيعة السعودية",
        },
        en: {
            title: "Saudi Arabia SA",
            description: "Discover the beauty of Saudi Arabia",
        },
       images: [
    "alula1.jpg.jpeg",
    "alula2.jpg.jpeg",
    "alula3.jpg.jpeg"
]
    }
};

function showDestinations() {
    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });
}

function openDestination(place) {
    const destination = destinations[place];

    if (!destination) return;

    currentImages = destination.images;
    currentIndex = 0;

    document.getElementById("galleryTitle").textContent =
        destination[currentLanguage].title;

    document.getElementById("galleryDescription").textContent =
        destination[currentLanguage].description;

    document.getElementById("gallery").classList.add("active");

    showImage();

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

    clearInterval(slideTimer);

    slideTimer = setInterval(nextImage, 3500);
}

function showImage() {
    const image = document.getElementById("galleryImage");

    image.src = currentImages[currentIndex];

    image.style.animation = "none";
    void image.offsetWidth;
    image.style.animation = "imageMove 0.7s ease";

    const dots = document.getElementById("galleryDots");

    dots.innerHTML = "";

    currentImages.forEach((src, index) => {
        const dot = document.createElement("span");

        dot.className = "dot" +
            (index === currentIndex ? " active" : "");

        dot.onclick = () => {
            currentIndex = index;
            showImage();
        };

        dots.appendChild(dot);
    });
}

function nextImage() {
    if (!currentImages.length) return;

    currentIndex = (currentIndex + 1) % currentImages.length;
    showImage();
}

function previousImage() {
    if (!currentImages.length) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) %
        currentImages.length;

    showImage();
}

document.getElementById("languageBtn").addEventListener("click", () => {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {
        element.textContent =
            element.dataset[currentLanguage];
    });

    document.getElementById("languageBtn").textContent =
        currentLanguage === "ar" ? "English" : "العربية";

    document.getElementById("name").placeholder =
        currentLanguage === "ar" ? "الاسم" : "Name";

    document.getElementById("email").placeholder =
        currentLanguage === "ar" ? "البريد الإلكتروني" : "Email";

    document.getElementById("message").placeholder =
        currentLanguage === "ar" ? "اكتبي رسالتك هنا" : "Write your message";

    if (currentImages.length) {
        for (const key in destinations) {
            if (destinations[key].images === currentImages) {
                document.getElementById("galleryTitle").textContent =
                    destinations[key][currentLanguage].title;

                document.getElementById("galleryDescription").textContent =
                    destinations[key][currentLanguage].description;
                break;
            }
        }
    }
});

function sendMessage(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        currentLanguage === "ar"
        ? "شكراً لك! تم استلام رسالتك ❤️"
        : "Thank you! Your message has been received ❤️";

    event.target.reset();
}
// تشغيل مخطط الرحلة
const tripForm = document.getElementById("tripForm");

if (tripForm) {
    tripForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;
        const travelers = document.getElementById("travelers").value;
        const budget = document.getElementById("budget").value;
        const tripType = document.getElementById("tripType").value;

        const result = document.getElementById("tripResult");

        if (!startDate || !endDate || !travelers || !budget) {
            result.innerHTML = "فضلاً، عبّي جميع البيانات ❤️";
            return;
        }

        if (new Date(endDate) <= new Date(startDate)) {
            result.innerHTML = "تاريخ العودة لازم يكون بعد تاريخ المغادرة ❤️";
            return;
        }

        const days = Math.ceil(
            (new Date(endDate) - new Date(startDate)) /
            (1000 * 60 * 60 * 24)
        );

        result.innerHTML = `
            <h2>✈️ خطتك السياحية جاهزة!</h2>
            <p>📅 تاريخ المغادرة: ${startDate}</p>
            <p>📅 تاريخ العودة: ${endDate}</p>
            <p>🌙 عدد الأيام: ${days} أيام</p>
            <p>👥 عدد المسافرين: ${travelers}</p>
            <p>💰 الميزانية: ${budget} ريال سعودي</p>
            <p>🎀 نوع الرحلة: ${tripType}</p>
            <h3>نتمنى لك رحلة سعيدة! ❤️</h3>
        `;

        result.scrollIntoView({ behavior: "smooth" });
    });
}


