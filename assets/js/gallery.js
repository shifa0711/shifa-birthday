/* =================================
   1. SELECT ELEMENTS
================================= */

const photoGrid = document.getElementById("photoGrid");
const quoteList = document.getElementById("quoteList");

const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxUrdu = document.getElementById("lightboxUrdu");
const lightboxName = document.getElementById("lightboxName");
const lightboxMeaning = document.getElementById("lightboxMeaning");
const lightboxCounter = document.getElementById("lightboxCounter");

const lightboxClose = document.getElementById("lightboxClose");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

/* =================================
   2. TWENTY URDU COMPLIMENTS
================================= */

const beautyWords = [
  {
    urdu: "حسین",
    name: "Haseen",
    meaning: "Bahut khoobsurat.",
  },
  {
    urdu: "ماہ جبین",
    name: "Mahjabeen",
    meaning: "Chand jaisa khoobsurat chehra.",
  },
  {
    urdu: "دلنشیں",
    name: "Dilnasheen",
    meaning: "Dil mein utar jaane wali.",
  },
  {
    urdu: "نازنین",
    name: "Nazneen",
    meaning: "Naaz-o-ada wali haseen ladki.",
  },
  {
    urdu: "پری رخ",
    name: "Pari-Rukh",
    meaning: "Pari jaisa khoobsurat chehra.",
  },
  {
    urdu: "گل رخ",
    name: "Gulrukh",
    meaning: "Phool jaisa chehra.",
  },
  {
    urdu: "مہتاب",
    name: "Mahtaab",
    meaning: "Chand, chaandni jaisi roshni.",
  },
  {
    urdu: "نورِ نظر",
    name: "Noor-e-Nazar",
    meaning: "Aankhon ka noor.",
  },
  {
    urdu: "لاجواب",
    name: "Lajawab",
    meaning: "Jiska koi jawab na ho.",
  },
  {
    urdu: "جمیل",
    name: "Jameel",
    meaning: "Khoobsurat aur haseen.",
  },
  {
    urdu: "دلربا",
    name: "Dilruba",
    meaning: "Dil chura lene wali.",
  },
  {
    urdu: "افسون",
    name: "Afsun",
    meaning: "Jaadu, mohini ada.",
  },
  {
    urdu: "شہزادی",
    name: "Shahzadi",
    meaning: "Rajkumari.",
  },
  {
    urdu: "گل بدن",
    name: "Gulbadan",
    meaning: "Phool jaisi naazuk.",
  },
  {
    urdu: "ماہ پارہ",
    name: "Mahpara",
    meaning: "Chand ka tukda.",
  },
  {
    urdu: "گل چہرہ",
    name: "Gulchehra",
    meaning: "Phool jaisa khoobsurat chehra.",
  },
  {
    urdu: "جانِ جہاں",
    name: "Jaan-e-Jahan",
    meaning: "Duniya ki jaan.",
  },
  {
    urdu: "نورانی",
    name: "Noorani",
    meaning: "Noor se bhara hua, roshan.",
  },
  {
    urdu: "پری زاد",
    name: "Parizaad",
    meaning: "Pari jaisi khoobsurat.",
  },
  {
    urdu: "شبنم",
    name: "Shabnam",
    meaning: "Os ki boond, subah ki taazgi jaisi.",
  },
];

/* =================================
   3. PHOTO DATA
================================= */

const photos = beautyWords.map((word, index) => ({
  src: `assets/images/photos/photo-${String(index + 1).padStart(2, "0")}.jpeg`,
  ...word,
}));

let currentPhotoIndex = 0;

/* =================================
   4. CREATE PHOTO CARDS
================================= */

function createPhotoGallery() {
  photoGrid.innerHTML = "";

  photos.forEach((photo, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.04}s`;

    card.setAttribute("aria-label", `Open ${photo.name}: ${photo.meaning}`);

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";

    const placeholderUrdu = document.createElement("span");
    placeholderUrdu.className = "placeholder-urdu";
    placeholderUrdu.lang = "ur";
    placeholderUrdu.dir = "rtl";
    placeholderUrdu.textContent = photo.urdu;

    const placeholderNumber = document.createElement("small");
    placeholderNumber.textContent = `PORTRAIT ${String(index + 1).padStart(2, "0")}`;

    placeholder.appendChild(placeholderUrdu);
    placeholder.appendChild(placeholderNumber);

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = `${photo.name} – ${photo.meaning}`;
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

    const caption = document.createElement("div");
    caption.className = "photo-caption";

    const urdu = document.createElement("span");
    urdu.className = "caption-urdu";
    urdu.lang = "ur";
    urdu.dir = "rtl";
    urdu.textContent = photo.urdu;

    const name = document.createElement("span");
    name.className = "caption-name";
    name.textContent = photo.name;

    const meaning = document.createElement("span");
    meaning.className = "caption-meaning";
    meaning.textContent = photo.meaning;

    caption.appendChild(urdu);
    caption.appendChild(name);
    caption.appendChild(meaning);

    card.appendChild(frame);
    card.appendChild(caption);

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    photoGrid.appendChild(card);
  });
}

/* =================================
   5. DISPLAY EXISTING QUOTES
================================= */

function createQuotes() {
  quoteList.innerHTML = "";

  if (
    typeof birthdayContent === "undefined" ||
    !Array.isArray(birthdayContent.quotes)
  ) {
    quoteList.textContent = "Some people deserve all the beautiful words. ♡";
    return;
  }

  birthdayContent.quotes.forEach((quote) => {
    const quoteText =
      typeof quote === "string" ? quote : quote.text || quote.quote || "";

    if (!quoteText.trim()) return;

    const quoteCard = document.createElement("div");
    quoteCard.className = "quote-card";
    quoteCard.textContent = quoteText;

    quoteList.appendChild(quoteCard);
  });
}

/* =================================
   6. OPEN LIGHTBOX
================================= */

function openLightbox(index) {
  currentPhotoIndex = index;

  const photo = photos[currentPhotoIndex];

  lightboxImage.src = photo.src;
  lightboxImage.alt = `${photo.name} – ${photo.meaning}`;

  lightboxUrdu.textContent = photo.urdu;
  lightboxName.textContent = photo.name;
  lightboxMeaning.textContent = photo.meaning;

  lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  lightboxClose.focus();
}

/* =================================
   7. CLOSE LIGHTBOX
================================= */

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";

  document.body.style.overflow = "";
}

/* =================================
   8. NEXT PHOTO
================================= */

function showNextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;

  openLightbox(currentPhotoIndex);
}

/* =================================
   9. PREVIOUS PHOTO
================================= */

function showPreviousPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;

  openLightbox(currentPhotoIndex);
}

/* =================================
   10. BUTTON EVENTS
================================= */

lightboxClose.addEventListener("click", closeLightbox);

nextPhoto.addEventListener("click", showNextPhoto);

previousPhoto.addEventListener("click", showPreviousPhoto);

/* =================================
   11. BACKGROUND CLICK
================================= */

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

/* =================================
   12. KEYBOARD CONTROLS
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
   13. INITIALIZE GALLERY
================================= */

createPhotoGallery();
createQuotes();

/* =========================================
   14. PREMIUM SCROLL REVEAL
========================================= */

function initializeGalleryAnimations() {
  const revealElements = document.querySelectorAll(
    ".gallery-header, " +
      ".gallery-intro, " +
      ".memory-section, " +
      ".gallery-quotes, " +
      ".gallery-closing, " +
      ".gallery-navigation",
  );

  revealElements.forEach((element) => {
    element.classList.add("gallery-reveal");
  });

  // Fallback for browsers without IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

/* =========================================
   15. INITIALIZE PREMIUM ANIMATIONS
========================================= */

initializeGalleryAnimations();
