/* =================================
   1. SELECT HTML ELEMENTS
================================= */

const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");
const togglePassword = document.getElementById("togglePassword");
const errorMessage = document.getElementById("errorMessage");
const giftBox = document.getElementById("giftBox");
const giftCaption = document.querySelector(".gift-caption");

const birthdayScreen = document.getElementById("birthdayScreen");
const welcomeScreen = document.querySelector(".welcome-screen");

/* =================================
   2. WEBSITE STATE
================================= */

let isUnlocked = false;

/* =================================
   3. SHOW / HIDE PASSWORD
================================= */

togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.setAttribute("aria-label", "Hide password");
  } else {
    passwordInput.type = "password";
    togglePassword.setAttribute("aria-label", "Show password");
  }
});

/* =================================
   4. PASSWORD VERIFICATION
================================= */

function unlockWebsite() {
  const enteredPassword = passwordInput.value.trim();

  if (isUnlocked) return;

  if (enteredPassword === "") {
    errorMessage.textContent = "Please enter your password first.";
    passwordInput.focus();
    return;
  }

  if (enteredPassword === birthdayContent.password) {
    isUnlocked = true;

    errorMessage.textContent = "";
    passwordInput.disabled = true;

    unlockButton.textContent = "Password Accepted ✓";

    giftCaption.textContent = "Your surprise is ready! Tap the gift ♡";

    giftBox.classList.add("unlocked");
  } else {
    errorMessage.textContent = "Oops! That's not the correct password.";

    passwordInput.value = "";
    passwordInput.focus();
  }
}

/* =================================
   5. UNLOCK BUTTON
================================= */

unlockButton.addEventListener("click", unlockWebsite);

/* =================================
   6. ENTER KEY SUPPORT
================================= */

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});

/* =================================
   7. GIFT BOX OPENING
================================= */

giftBox.addEventListener("click", () => {
  if (!isUnlocked) {
    errorMessage.textContent = "Please unlock your surprise first.";
    return;
  }

  if (giftBox.classList.contains("opened")) {
    return;
  }

  giftBox.classList.add("opened");

  giftCaption.textContent = "Your little surprise awaits! 🌷";

  unlockButton.textContent = "Gift Opened ✓";

  setTimeout(() => {
    welcomeScreen.style.display = "none";

    birthdayScreen.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 1000);
});

/* =================================
   PHASE 3: GALLERY INTRO NAVIGATION
================================= */

const nextButton = document.getElementById("nextButton");
const galleryIntro = document.getElementById("galleryIntro");

/* BIRTHDAY TO GALLERY INTRO */

nextButton.addEventListener("click", () => {
  birthdayScreen.style.display = "none";

  galleryIntro.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* =================================
   EXPLORE GALLERY BUTTON
================================= */

const exploreGalleryButton = document.getElementById("exploreGalleryButton");

exploreGalleryButton.addEventListener("click", () => {
  window.location.href = "gallery.html";
});
