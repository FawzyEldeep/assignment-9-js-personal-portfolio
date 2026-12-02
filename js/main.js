
// ========================================
// 1. Global Variables
// ========================================

// Theme Toggle
var themeToggleButton = document.getElementById("theme-toggle-button");
var savedTheme = localStorage.getItem("theme");

// Navbar
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section[id]");
var header = document.getElementById("header");

// Portfolio
var portfolioFilters = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

// Testimonials Carousel
var testimonialsCarousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");
var carouselIndicators = document.querySelectorAll(".carousel-indicator");
var currentTestimonialIndex = 0;

// Theme Customizer
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var themeColorsGrid = document.getElementById("theme-colors-grid");

// Scroll To Top
var scrollToTopButton = document.getElementById("scroll-to-top");

// Default Settings
var defaultSettings = {
    font: "tajawal",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#06b6d4"
};

// Available Color Themes
var themeColors = [
    {
        name: "Purple",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#06b6d4"
    },
    {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#0ea5e9",
        accent: "#06b6d4"
    },
    {
        name: "Green",
        primary: "#059669",
        secondary: "#10b981",
        accent: "#84cc16"
    },
    {
        name: "Rose",
        primary: "#e11d48",
        secondary: "#f43f5e",
        accent: "#fb7185"
    },
    {
        name: "Orange",
        primary: "#ea580c",
        secondary: "#f97316",
        accent: "#fbbf24"
    },
    {
        name: "Pink",
        primary: "#db2777",
        secondary: "#ec4899",
        accent: "#f472b6"
    },
    {
        name: "Teal",
        primary: "#0f766e",
        secondary: "#14b8a6",
        accent: "#2dd4bf"
    },
    {
        name: "Red",
        primary: "#dc2626",
        secondary: "#ef4444",
        accent: "#f97316"
    }
];


// ========================================
// 2. Effects / Event Listeners
// ========================================

// Theme Toggle
if (themeToggleButton) {
    themeToggleButton.addEventListener("click", function () {
        var isDark = document.documentElement.classList.toggle("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        themeToggleButton.setAttribute("aria-pressed", isDark);
    });
}

// Navbar Active Link
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

// Portfolio Filters
portfolioFilters.forEach(function (button) {
    button.addEventListener("click", function () {
        var selectedFilter = button.getAttribute("data-filter");

        portfolioFilters.forEach(function (filter) {
            filter.classList.remove("active");

            filter.classList.remove(
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            filter.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300"
            );

            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        button.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300"
        );

        button.setAttribute("aria-pressed", "true");

        portfolioItems.forEach(function (item) {
            var itemCategory = item.getAttribute("data-category");

            if (selectedFilter === "all" || itemCategory === selectedFilter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});

// Testimonials Carousel
if (nextTestimonial) {
    nextTestimonial.addEventListener("click", function () {
        var maxIndex = getMaxTestimonialIndex();

        if (currentTestimonialIndex < maxIndex) {
            currentTestimonialIndex++;
        } else {
            currentTestimonialIndex = 0;
        }

        updateTestimonialsCarousel();
    });
}

if (prevTestimonial) {
    prevTestimonial.addEventListener("click", function () {
        var maxIndex = getMaxTestimonialIndex();

        if (currentTestimonialIndex > 0) {
            currentTestimonialIndex--;
        } else {
            currentTestimonialIndex = maxIndex;
        }

        updateTestimonialsCarousel();
    });
}

carouselIndicators.forEach(function (indicator, index) {
    indicator.addEventListener("click", function () {
        var maxIndex = getMaxTestimonialIndex();

        currentTestimonialIndex = maxIndex === 0
            ? 0
            : Math.round(
                (index / (carouselIndicators.length - 1)) * maxIndex
            );

        updateTestimonialsCarousel();
    });
});

window.addEventListener("resize", updateTestimonialsCarousel);

// Theme Customizer Sidebar
if (settingsToggle) {
    settingsToggle.addEventListener("click", function () {
        if (settingsSidebar.classList.contains("open")) {
            closeSettingsSidebar();
        } else {
            openSettingsSidebar();
        }
    });
}

if (closeSettings) {
    closeSettings.addEventListener("click", closeSettingsSidebar);
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeSettingsSidebar();
    }
});

// Font Options
fontOptions.forEach(function (button) {
    button.addEventListener("click", function () {
        var selectedFont = button.getAttribute("data-font");

        applyFont(selectedFont);
        saveSettings();
    });
});

// Reset Settings
if (resetSettings) {
    resetSettings.addEventListener("click", function () {
        applyFont(defaultSettings.font);
        applyColors(defaultSettings);

        localStorage.removeItem("customizerSettings");
    });
}

// Scroll To Top
if (scrollToTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            scrollToTopButton.classList.remove("opacity-0", "invisible");
            scrollToTopButton.classList.add("opacity-100", "visible");
        } else {
            scrollToTopButton.classList.remove("opacity-100", "visible");
            scrollToTopButton.classList.add("opacity-0", "invisible");
        }
    });

    scrollToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ========================================
// 3. Functions
// ========================================

// Update Active Navbar Link
function updateActiveLink() {
    var currentSection = "";

    if (!header) return;

    var scrollPosition = window.scrollY + header.offsetHeight + 120;

    sections.forEach(function (section) {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.getAttribute("id");
        }
    });

    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        if (sections.length) {
            currentSection = sections[sections.length - 1].id;
        }
    }

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}


// Get Maximum Testimonial Index
function getMaxTestimonialIndex() {
    if (!testimonialCards.length || !testimonialsCarousel) {
        return 0;
    }

    var cardWidth = testimonialCards[0].offsetWidth;

    if (!cardWidth) return 0;

    var visibleCards = Math.round(
        testimonialsCarousel.parentElement.offsetWidth / cardWidth
    );

    return Math.max(0, testimonialCards.length - visibleCards);
}


// Update Testimonials Carousel
function updateTestimonialsCarousel() {
    if (!testimonialCards.length || !testimonialsCarousel) return;

    var cardWidth = testimonialCards[0].offsetWidth;
    var maxIndex = getMaxTestimonialIndex();

    if (currentTestimonialIndex > maxIndex) {
        currentTestimonialIndex = maxIndex;
    }

    testimonialsCarousel.style.transform =
        "translateX(" + (currentTestimonialIndex * cardWidth) + "px)";

    var activeIndicatorIndex = maxIndex === 0
        ? 0
        : Math.round(
            (currentTestimonialIndex / maxIndex) *
            (carouselIndicators.length - 1)
        );

    carouselIndicators.forEach(function (indicator, index) {
        indicator.classList.remove("bg-accent");
        indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
        indicator.setAttribute("aria-selected", "false");

        if (index === activeIndicatorIndex) {
            indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
            indicator.classList.add("bg-accent");
            indicator.setAttribute("aria-selected", "true");
        }
    });
}


// Open Settings Sidebar
function openSettingsSidebar() {
    if (!settingsSidebar) return;

    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("open");
    settingsSidebar.setAttribute("aria-hidden", "false");

    if (settingsToggle) {
        settingsToggle.setAttribute("aria-expanded", "true");
    }
}


// Close Settings Sidebar
function closeSettingsSidebar() {
    if (!settingsSidebar) return;

    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("open");
    settingsSidebar.setAttribute("aria-hidden", "true");

    if (settingsToggle) {
        settingsToggle.setAttribute("aria-expanded", "false");
    }
}


// Apply Selected Font
function applyFont(fontName) {
    var fontFamilies = {
        alexandria: '"Alexandria", sans-serif',
        tajawal: '"Tajawal", sans-serif',
        cairo: '"Cairo", sans-serif'
    };

    if (!fontFamilies[fontName]) {
        fontName = defaultSettings.font;
    }

    document.documentElement.style.setProperty(
        "--site-font",
        fontFamilies[fontName]
    );

    fontOptions.forEach(function (button) {
        var selectedFont = button.getAttribute("data-font");
        var isSelected = selectedFont === fontName;

        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-checked", isSelected ? "true" : "false");
    });
}


// Create Theme Color Buttons
function createThemeColors() {
    if (!themeColorsGrid) return;

    var colorsHTML = "";

    themeColors.forEach(function (color, index) {
        colorsHTML += `
            <button
                type="button"
                class="theme-color-option"
                data-color-index="${index}"
                style="background: linear-gradient(135deg, ${color.primary}, ${color.secondary}, ${color.accent})"
                aria-label="اختيار لون ${color.name}"
                title="${color.name}"
            >
                <i class="fa-solid fa-check text-white hidden"></i>
            </button>
        `;
    });

    themeColorsGrid.innerHTML = colorsHTML;

    var colorButtons = document.querySelectorAll(".theme-color-option");

    colorButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var colorIndex = Number(button.getAttribute("data-color-index"));
            var selectedColor = themeColors[colorIndex];

            applyColors(selectedColor);
            saveSettings();
        });
    });
}


// Apply Selected Theme Colors
function applyColors(colors) {
    var root = document.documentElement;

    root.style.setProperty("--color-primary", colors.primary);
    root.style.setProperty("--color-secondary", colors.secondary);
    root.style.setProperty("--color-accent", colors.accent);

    var colorButtons = document.querySelectorAll(".theme-color-option");

    colorButtons.forEach(function (button) {
        var colorIndex = Number(button.getAttribute("data-color-index"));
        var isActive = themeColors[colorIndex].primary === colors.primary;

        button.classList.toggle("active", isActive);

        var checkIcon = button.querySelector("i");

        if (checkIcon) {
            checkIcon.classList.toggle("hidden", !isActive);
        }
    });
}


// Save Customizer Settings
function saveSettings() {
    var activeFont = document.querySelector(".font-option.active");

    var settings = {
        font: activeFont
            ? activeFont.getAttribute("data-font")
            : defaultSettings.font,

        primary: getComputedStyle(document.documentElement)
            .getPropertyValue("--color-primary").trim(),

        secondary: getComputedStyle(document.documentElement)
            .getPropertyValue("--color-secondary").trim(),

        accent: getComputedStyle(document.documentElement)
            .getPropertyValue("--color-accent").trim()
    };

    localStorage.setItem("customizerSettings", JSON.stringify(settings));
}


// Load Saved Customizer Settings
function loadSettings() {
    var savedSettings = localStorage.getItem("customizerSettings");
    var settings = savedSettings ? JSON.parse(savedSettings) : defaultSettings;

    applyFont(settings.font || defaultSettings.font);

    applyColors({
        primary: settings.primary || defaultSettings.primary,
        secondary: settings.secondary || defaultSettings.secondary,
        accent: settings.accent || defaultSettings.accent
    });
}


// ========================================
// 4. Initialization
// ========================================

// Apply Saved Dark / Light Theme
if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

if (themeToggleButton) {
    themeToggleButton.setAttribute(
        "aria-pressed",
        savedTheme === "dark" ? "true" : "false"
    );
}

// Initialize Testimonials
createThemeColors();
loadSettings();
updateTestimonialsCarousel();
updateActiveLink();
