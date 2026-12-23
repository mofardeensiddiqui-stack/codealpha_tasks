// IMAGE DATA

const photos = [

    {
        title: "Mountain Dreams",
        category: "nature",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Urban Geometry",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Ocean Escape",
        category: "travel",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Golden Fields",
        category: "nature",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Modern Spaces",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "The Open Road",
        category: "travel",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Human Moments",
        category: "people",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Into The Forest",
        category: "nature",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "City Stories",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85&sat=-30"
    },

    {
        title: "Blue Horizons",
        category: "travel",
        image: "https://images.unsplash.com/photo-1497436072909-60f36e1d4b1c?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Portrait Study",
        category: "people",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
    },

    {
        title: "Forest Light",
        category: "nature",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85"
    }

];


// SELECT ELEMENTS

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCounter = document.getElementById("lightboxCounter");

const closeBtn = document.getElementById("closeBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


// VARIABLES

let activeCategory = "all";

let filteredPhotos = [...photos];

let currentIndex = 0;


// RENDER GALLERY

function renderGallery() {

    const searchText = searchInput.value.toLowerCase().trim();

    filteredPhotos = photos.filter(photo => {

        const categoryMatch =
            activeCategory === "all" ||
            photo.category === activeCategory;

        const searchMatch =
            photo.title.toLowerCase().includes(searchText) ||
            photo.category.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });


    galleryGrid.innerHTML = "";

    filteredPhotos.forEach((photo, index) => {

        const card = document.createElement("article");

        card.className = "gallery-card";

        const imageBox = document.createElement("div");

        imageBox.className = "card-image";

        const img = document.createElement("img");

        img.src = photo.image;

        img.alt = photo.title;

        img.loading = "lazy";

        // Fallback image if URL fails

        img.onerror = function() {

            this.onerror = null;

            this.src =
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80";

        };


        imageBox.appendChild(img);


        const details = document.createElement("div");

        details.className = "card-details";


        const text = document.createElement("div");

        const title = document.createElement("h3");

        title.textContent = photo.title;

        const category = document.createElement("p");

        category.textContent = photo.category;

        text.append(title, category);


        const number = document.createElement("span");

        number.className = "card-number";

        number.textContent =
            String(index + 1).padStart(2, "0");


        details.append(text, number);

        card.append(imageBox, details);


        card.addEventListener("click", () => {

            openLightbox(index);

        });


        galleryGrid.appendChild(card);

    });


    emptyMessage.hidden = filteredPhotos.length > 0;

}


// CATEGORY FILTER

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        renderGallery();

    });

});


// SEARCH

searchInput.addEventListener("input", renderGallery);


// OPEN LIGHTBOX

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("open");

    document.body.style.overflow = "hidden";

}


// UPDATE LIGHTBOX

function updateLightbox() {

    const photo = filteredPhotos[currentIndex];

    if (!photo) return;

    lightboxImage.src = photo.image;

    lightboxImage.alt = photo.title;

    lightboxTitle.textContent = photo.title;

    lightboxCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(filteredPhotos.length).padStart(2, "0")}`;

}


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("open");

    document.body.style.overflow = "";

}


// NEXT IMAGE

function nextImage() {

    if (!filteredPhotos.length) return;

    currentIndex =
        (currentIndex + 1) % filteredPhotos.length;

    updateLightbox();

}


// PREVIOUS IMAGE

function previousImage() {

    if (!filteredPhotos.length) return;

    currentIndex =
        (currentIndex - 1 + filteredPhotos.length) %
        filteredPhotos.length;

    updateLightbox();

}


// BUTTON EVENTS

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


// CLOSE WHEN BACKGROUND CLICKED

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

});


// INITIALIZE

renderGallery();