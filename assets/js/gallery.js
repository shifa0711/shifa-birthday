/* =================================
   1. SELECT ELEMENTS
================================= */

const photoGrid = document.getElementById("photoGrid");
const quoteList = document.getElementById("quoteList");

const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxClose = document.getElementById("lightboxClose");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

/* =================================
   2. PHOTO DATA
================================= */

const photos = Array.from({ length: 20 }, (_, index) => ({
  src: `assets/images/photos/photo-${String(index + 1).padStart(2, "0")}.jpg`,
  caption: `A Little Memory ${index + 1}`,
}));

let currentPhotoIndex = 0;

/* =================================
   3. CREATE PHOTO CARDS
================================= */

function createPhotoGallery() {
  photos.forEach((photo, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.04}s`;

    card.setAttribute("aria-label", `Open ${photo.caption}`);

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";

    placeholder.innerHTML = `
            <span>🌷</span>
            <small>PHOTO ${String(index + 1).padStart(2, "0")}</small>
        `;

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = photo.caption;
    image.loading = "lazy";

    image.addEventListener("load", () => {
      placeholder.style.display = "none";
    });

    image.addEventListener("error", () => {
      image.style.display = "none";
      placeholder.style.display = "flex";
    });

    frame.appendChild(image);
    frame.appendChild(placeholder);

    const caption = document.createElement("span");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;

    card.appendChild(frame);
    card.appendChild(caption);

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    photoGrid.appendChild(card);
  });
}

/* =================================
   4. DISPLAY EXISTING QUOTES
================================= */

function createQuotes() {
  if (
    typeof birthdayContent === "undefined" ||
    !Array.isArray(birthdayContent.quotes)
  ) {
    quoteList.innerHTML =
      "<p>Beautiful memories deserve beautiful words. ♡</p>";
    return;
  }

  birthdayContent.quotes.forEach((quote) => {
    const quoteCard = document.createElement("div");
    quoteCard.className = "quote-card";

    const quoteText =
      typeof quote === "string" ? quote : quote.text || quote.quote || "";

    quoteCard.textContent = quoteText;

    if (quoteText.trim()) {
      quoteList.appendChild(quoteCard);
    }
  });
}

/* =================================
   5. OPEN LIGHTBOX
================================= */

function openLightbox(index) {
  currentPhotoIndex = index;

  const photo = photos[currentPhotoIndex];

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.caption;

  lightboxCaption.textContent = photo.caption;

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

/* =================================
   6. CLOSE LIGHTBOX
================================= */

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";

  document.body.style.overflow = "";
}

/* =================================
   7. NEXT PHOTO
================================= */

function showNextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;

  openLightbox(currentPhotoIndex);
}

/* =================================
   8. PREVIOUS PHOTO
================================= */

function showPreviousPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;

  openLightbox(currentPhotoIndex);
}

/* =================================
   9. BUTTON EVENTS
================================= */

lightboxClose.addEventListener("click", closeLightbox);

nextPhoto.addEventListener("click", showNextPhoto);

previousPhoto.addEventListener("click", showPreviousPhoto);

/* =================================
   10. BACKGROUND CLICK
================================= */

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

/* =================================
   11. KEYBOARD CONTROLS
================================= */

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("active")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    showNextPhoto();
  }

  if (event.key === "ArrowLeft") {
    showPreviousPhoto();
  }
});

/* =================================
   12. INITIALIZE GALLERY
================================= */

createPhotoGallery();
createQuotes();
