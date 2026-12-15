
// =============================================
// PHOTO GALLERY - NATURE, FLOWER, ANIMAL & ARCHITECTURE
// =============================================

const images = [

    // NATURE IMAGES
    {
        title: "Sunset",
        category: "nature",
        url: "images/sunset.jpg"
    },
    {
        title: "Mountain Landscape",
        category: "nature",
        url: "images/mountain landescape.jpg"
    },
    {
        title: "Beautiful Valley",
        category: "nature",
        url: "images/beautiful valley.jpg"
    },
    {
        title: "Peaceful Lake",
        category: "nature",
        url: "images/peaceful lake.jpg"
    },
    {
        title: "Natural Beauty",
        category: "nature",
        url: "images/natural beauty.jpg"
    },
    {
        title: "Mountain",
        category: "nature",
        url: "images/mountain.jpg"
    },
    {
        title: "Natural Beauty",
        category: "nature",
        url: "images/natural beauty.jpg"
    },
    {
        title: "Waterfall",
        category: "nature",
        url: "images/waterfall.jpg"
    },
    {
        title: "Green Hills",
        category: "nature",
        url: "images/green hills.jpg"
    },
    {
        title: "Scenic Nature",
        category: "nature",
        url: "images/scenic nature.jpg"
    },

    // FLOWER IMAGES
    {
        title: "Rose",
        category: "flowers",
        url: "images/rose.jpg"
    },
    {
        title: "Sunflower",
        category: "flowers",
        url: "images/sunflower.jpg"
    },
    {
        title: "Lavender",
        category: "flowers",
        url: "images/lavender.jpg"
    },
    {
        title: "Lotus",
        category: "flowers",
        url: "images/lotus.jpg"
    },
    {
        title: "Tulip",
        category: "flowers",
        url: "images/tulip.jpg"
    },
    {
        title: "Daheliya",
        category: "flowers",
        url: "images/daheliya.jpg"
    },
    {
        title: "Lavender",
        category: "flowers",
        url: "images/lavender.jpg"
    },
    {
        title: "Lily",
        category: "flowers",
        url: "images/lily.jpg"
    },
    {
        title: "Marigold",
        category: "flowers",
        url: "images/marigold.jpg"
    },
    {
        title: "Hibiscus",
        category: "flowers",
        url: "images/hibiscus.jpg"
    },

    // ANIMAL IMAGES
    {
        title: "Lion",
        category: "animals",
        url: "images/lion.jpg"
    },
    {
        title: "Tiger",
        category: "animals",
        url: "images/tiger.jpg"
    },
    {
        title: "Elephant",
        category: "animals",
        url: "images/elephant.jpg"
    },
    {
        title: "Deer",
        category: "animals",
        url: "images/deer.jpg"
    },
    {
        title: "Fox",
        category: "animals",
        url: "images/fox.jpg"
    },
    {
        title: "Rabbit",
        category: "animals",
        url: "images/rabbit.jpg"
    },
    {
        title: "Wolf",
        category: "animals",
        url: "images/wolf.jpg"
    },
    {
        title: "Bear",
        category: "animals",
        url: "images/bear.jpg"
    },
    {
        title: "Zebra",
        category: "animals",
        url: "images/zebra.jpg"
    },
    {
        title: "Giraffe",
        category: "animals",
        url: "images/giraffe.jpg"
    },

    // ARCHITECTURE IMAGES
    {
        title: "Taj Mahal",
        category: "architecture",
        url: "images/tag mehal.jpg"
    },
    {
        title: "Eiffel Tower",
        category: "architecture",
        url: "images/eiffel tower.jpg"
    },
    {
        title: "Colosseum",
        category: "architecture",
        url: "images/Colosseum.jpg"
    },
    {
        title: "Hawa Mahal",
        category: "architecture",
        url: "images/hawa mahal.jpg"
    },
    {
        title: "Cathedral",
        category: "architecture",
        url: "images/Cathedral.jpg"
    },
    {
        title: "Skyscraper",
        category: "architecture",
        url: "images/skyscraper.jpg"
    },
    {
        title: "Japanese Temple",
        category: "architecture",
        url: "images/Japanese Temple.jpg"
    },
    {
        title: "Castle",
        category: "architecture",
        url: "images/castle.jpg"
    },
    {
        title: "Burj Khalifa",
        category: "architecture",
        url: "images/Burj Khalifa.jpg"
    },
    {
        title: "Parthenon",
        category: "architecture",
        url: "images/parthenon.jpg"
    },

    // MOUNTAIN IMAGES
    {
        title: "Snow Covered Mountains",
        category: "mountains",
        url: "images/Snow Covered Mountains.jpg"
    },
    {
        title: "Mountain Peak",
        category: "mountains",
        url: "images/Mountain Peak.jpg"
    },
    {
        title: "Rocky Mountains",
        category: "mountains",
        url: "images/Rocky Mountains.jpg"
    },
    {
        title: "Green Mountain Valley",
        category: "mountains",
        url: "images/green mountain valley.jpg"
    },
    {
        title: "Himalayan Mountains",
        category: "mountains",
        url: "	images/Himalayan Mountains.jpg"
    },
    {
        title: "Mountain Sunrise",
        category: "mountains",
        url: "	images/Mountain Sunrise.jpg"
    },
    {
        title: "Mountain Lake",
        category: "mountains",
        url: "	images/Mountain Lake.jpg"
    },
    {
        title: "Misty Mountains",
        category: "mountains",
        url: "images/Misty Mountains.jpg"
    },
    {
        title: "Mountain Road",
        category: "mountains",
        url: "images/Mountain Road.jpg"
    },
    {
        title: "Beautiful Mountain View",
        category: "mountains",
        url: "images/Beautiful Mountain View.jpg"
    },
    
    // OCEAN & BEACHES IMAGES
    {
        title: "Tropical Beach",
        category: "ocean",
        url: "	images/tropical Beach.jpg"
    },
    {
        title: "Blue Ocean",
        category: "ocean",
        url: "images/Blue Ocean.jpg"
    },
    {
        title: "Beautiful Seashore",
        category: "ocean",
        url: "images/Beautiful Seashore.jpg"
    },
    {
        title: "Palm Tree Beach",
        category: "ocean",
        url: "	images/Palm Tree Beach.jpg"
    },
    {
        title: "Ocean Waves",
        category: "ocean",
        url: "	images/Ocean Waves.jpg"
    },
    {
        title: "White Sand Beach",
        category: "ocean",
        url: "	images/White Sand Beach.jpg"
    },
    {
        title: "Rocky Coast",
        category: "ocean",
        url: "	images/Rocky Coast.jpg"
    },
    {
        title: "Clear Water Beach",
        category: "ocean",
        url: "	images/Clear Water Beach.jpg"
    },
    {
        title: "Seaside View",
        category: "ocean",
        url: "	images/Seaside View.jpg"
    },
    {
        title: "Beautiful Island",
        category: "ocean",
        url: "	images/Beautiful Island.jpg"
    },

    // SUNSET & SKY IMAGES
    {
        title: "Golden Sunset",
        category: "sunset",
        url: "images/Golden Sunset.jpg"
    },
    {
        title: "Pink Sky",
        category: "sunset",
        url: "images/Pink Sky.jpg"
    },
    {
        title: "Orange Sunset",
        category: "sunset",
        url: "images/Orange Sunset.jpg"
    },
    {
        title: "Cloudy Sky",
        category: "sunset",
        url: "images/Cloudy Sky.jpg"
    },
    {
        title: "Purple Evening Sky",
        category: "sunset",
        url: "images/Purple Evening Sky.jpg"
    },
    {
        title: "Sunset Silhouette",
        category: "sunset",
        url: "images/Sunset Silhouette.jpg"
    },
    {
        title: "Beautiful Sunrise",
        category: "sunset",
        url: "images/Beautiful Sunrise.jpg"
    },
    {
        title: "Dramatic Clouds",
        category: "sunset",
        url: "images/Dramatic Clouds.jpg"
    },
    {
        title: "Golden Hour",
        category: "sunset",
        url: "	images/Golden Hour.jpg"
    },
    {
        title: "Blue Evening Sky",
        category: "sunset",
        url: "images/Blue Evening Sky.jpg"
    },
    
    // STREET PHOTOGRAPHY IMAGES
    {
        title: "Busy City Street",
        category: "street",
        url: "images/Busy City Street.jpg"
    },
    {
        title: "Street Market",
        category: "street",
        url: "images/Street Market.jpg"
    },
    {
        title: "Old Town Street",
        category: "street",
        url: "images/Old Town Street.jpg"
    },
    {
        title: "City Traffic",
        category: "street",
        url: "images/City Traffic.jpg"
    },
    {
        title: "Rainy Street",
        category: "street",
        url: "images/Rainy Street.jpg"
    },
    {
        title: "Street Cafe",
        category: "street",
        url: "images/Street Cafe.jpg"
    },
    {
        title: "Night Street",
        category: "street",
        url: "images/Night Street.jpg"
    },
    {
        title: "Urban Buildings",
        category: "street",
        url: "images/Urban Buildings.jpg"
    },
    {
        title: "Street Photography",
        category: "street",
        url: "images/Street Photography.jpg"
    },
    {
        title: "Local Street Life",
        category: "street",
        url: "images/Local Street Life.jpg"
    },

    // FOOD IMAGES
    {
        title: "Pizza",
        category: "food",
        url: "images/pizza.jpg"
    },
    {
        title: "Burger",
        category: "food",
        url: "images/burger.jpg"
    },
    {
        title: "Pasta",
        category: "food",
        url: "images/pasta.jpg"
    },
    {
        title: "Fresh Salad",
        category: "food",
        url: "images/fresh salad.jpg"
    },
    {
        title: "Chocolate Cake",
        category: "food",
        url: "images/chocolate cake.jpg"
    },
    {
        title: "Ice Cream",
        category: "food",
        url: "images/ice cream.jpg"
    },
    {
        title: "Fresh Fruits",
        category: "food",
        url: "images/fresh fruits.jpg"
    },
    {
        title: "Indian Thali",
        category: "food",
        url: "images/indian thali.jpg"
    },
    {
        title: "Sushi",
        category: "food",
        url: "images/sushi.jpg"
    },
    {
        title: "Pancakes",
        category: "food",
        url: "images/pancakes.jpg"
    },
    
    // TRAVEL IMAGES
    {
        title: "Paris",
        category: "travel",
        url: "images/paris.jpg"
    },
    {
        title: "Swiss Alps",
        category: "travel",
        url: "images/swiss alps.jpg"
    },
    {
        title: "Bali",
        category: "travel",
        url: "images/bali.jpg"
    },
    {
        title: "Venice",
        category: "travel",
        url: "images/venice.jpg"
    },
    {
        title: "London",
        category: "travel",
        url: "images/london.jpg"
    },
    {
        title: "New York",
        category: "travel",
        url: "images/new york.jpg"
    },
    {
        title: "Santorini",
        category: "travel",
        url: "images/santorini.jpg"
    },
    {
        title: "Maldives",
        category: "travel",
        url: "images/maldives.jpg"
    },
    {
        title: "Rajasthan",
        category: "travel",
        url: "images/rajasthan.jpg"
    },
    {
        title: "Bali Beach",
        category: "travel",
        url: "images/bali beach.jpg"
    },

    // MACRO PHOTOGRAPHY IMAGES
    {
        title: "Butterfly Close Up",
        category: "macro",
        url: "images/butterfly close up.jpg"
    },
    {
        title: "Water Droplets",
        category: "macro",
        url: "images/water droplets.jpg"
    },
    {
        title: "Bee on Flower",
        category: "macro",
        url: "images/bee on flower.jpg"
    },
    {
        title: "Dew on Leaf",
        category: "macro",
        url: "images/dew on leaf.jpg"
    },
    {
        title: "Spider Web",
        category: "macro",
        url: "images/spider web.jpg"
    },
    {
        title: "Insect Details",
        category: "macro",
        url: "images/insect details.jpg"
    },
    {
        title: "Flower Petals",
        category: "macro",
        url: "images/flower petals.jpg"
    },
    {
        title: "Green Leaf Texture",
        category: "macro",
        url: "images/green leaf texture.jpg"
    },
    {
        title: "Ladybug",
        category: "macro",
        url: "images/ladybug.jpg"
    },
    {
        title: "Snowflake",
        category: "macro",
        url: "images/snowflake.jpg"
    },

    // ABSTRACT IMAGES
    {
        title: "Colorful Shapes",
        category: "abstract",
        url: "images/colourful shapes.jpg"
    },
    {
        title: "Geometric Patterns",
        category: "abstract",
        url: "images/geomatric patterns.jpg"
    },
    {
        title: "Fluid Art",
        category: "abstract",
        url: "images/fluid art.jpg"
    },
    {
        title: "Color Splash",
        category: "abstract",
        url: "images/color splash.jpg"
    },
    {
        title: "Abstract Waves",
        category: "abstract",
        url: "images/abstract waves.jpg"
    },
    {
        title: "Minimalist Art",
        category: "abstract",
        url: "images/minimalist art.jpg"
    },
    {
        title: "3D Abstract Shapes",
        category: "abstract",
        url: "images/3d art shapes.jpg"
    },
    {
        title: "Colorful Smoke",
        category: "abstract",
        url: "images/colorful smoke.jpg"
    },
    {
        title: "Creative Texture",
        category: "abstract",
        url: "images/creative texture.jpg"
    },
    {
        title: "Abstract Background",
        category: "abstract",
        url: "images/abstract background.jpg"
    }
];



// =============================================
// 3. SELECT HTML ELEMENTS
// =============================================

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const imageCounter = document.getElementById("imageCounter");


// =============================================
// 4. GALLERY FUNCTIONALITY
// =============================================

if (galleryGrid) {

    let filteredImages = [...images];

    let currentIndex = 0;


    // DISPLAY IMAGES

    function displayImages(imageList) {

        galleryGrid.innerHTML = "";

        imageList.forEach((image, index) => {

            const galleryItem = document.createElement("div");

            galleryItem.classList.add("gallery-item");

            galleryItem.innerHTML = `
                <img
                    src="${image.url}"
                    alt="${image.title}"
                    loading="lazy"
                >

                <div class="image-info">
                    <h3>${image.title}</h3>
                    <p>${image.category}</p>
                </div>
            `;

            galleryItem.addEventListener("click", () => {

                openLightbox(index);

            });

            galleryGrid.appendChild(galleryItem);

        });

    }


    // =============================================
    // 5. FILTER BUTTONS
    // =============================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.filter;

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            if (category === "all") {

                filteredImages = [...images];

            } else {

                filteredImages = images.filter(image => {

                    return image.category === category;

                });

            }

            displayImages(filteredImages);

        });

    });


    // =============================================
    // 6. OPEN LIGHTBOX
    // =============================================

    function openLightbox(index) {

        if (!lightbox || !lightboxImage) return;

        currentIndex = index;

        showLightboxImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    // =============================================
    // 7. SHOW LIGHTBOX IMAGE
    // =============================================

    function showLightboxImage() {

        const image = filteredImages[currentIndex];

        if (!image || !lightboxImage) return;

        lightboxImage.src = image.url;

        lightboxImage.alt = image.title;

        if (imageCounter) {

            imageCounter.textContent =
                `${currentIndex + 1} / ${filteredImages.length}`;

        }

    }


    // =============================================
    // 8. NEXT IMAGE
    // =============================================

    function nextImage() {

        if (filteredImages.length === 0) return;

        currentIndex++;

        if (currentIndex >= filteredImages.length) {

            currentIndex = 0;

        }

        showLightboxImage();

    }


    // =============================================
    // 9. PREVIOUS IMAGE
    // =============================================

    function previousImage() {

        if (filteredImages.length === 0) return;

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = filteredImages.length - 1;

        }

        showLightboxImage();

    }


    // =============================================
    // 10. CLOSE LIGHTBOX
    // =============================================

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    }


    // =============================================
    // 11. BUTTON EVENTS
    // =============================================

    if (nextBtn) {

        nextBtn.addEventListener("click", nextImage);

    }

    if (prevBtn) {

        prevBtn.addEventListener("click", previousImage);

    }

    if (closeBtn) {

        closeBtn.addEventListener("click", closeLightbox);

    }


    // =============================================
    // 12. BACKGROUND CLICK
    // =============================================

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {

                closeLightbox();

            }

        });

    }


    // =============================================
    // 13. KEYBOARD NAVIGATION
    // =============================================

    document.addEventListener("keydown", event => {

        if (!lightbox || !lightbox.classList.contains("active")) {

            return;

        }

        if (event.key === "ArrowRight") {

            nextImage();

        }

        if (event.key === "ArrowLeft") {

            previousImage();

        }

        if (event.key === "Escape") {

            closeLightbox();

        }

    });


    // =============================================
    // 14. INITIALIZE GALLERY
    // =============================================

    displayImages(images);

}
