/* =================================
   SHIFA BIRTHDAY LETTER
================================= */

/* SELECT ELEMENTS */

const envelopeContainer = document.getElementById("envelopeContainer");

const openLetterButton = document.getElementById("openLetterButton");

const letterIntro = document.getElementById("letterIntro");

const letterContent = document.getElementById("letterContent");

const letterBody = document.getElementById("letterBody");

const envelopeCaption = document.getElementById("envelopeCaption");

/* LETTER STATE */

let letterOpened = false;

/* OPEN LETTER FUNCTION */

function openBirthdayLetter() {
  if (letterOpened) {
    return;
  }

  letterOpened = true;

  envelopeContainer.classList.add("opened");

  envelopeCaption.textContent = "A special message is waiting for you ♡";

  openLetterButton.textContent = "Opening Your Letter...";

  openLetterButton.disabled = true;

  /* SHOW LETTER AFTER ANIMATION */

  setTimeout(() => {
    letterIntro.hidden = true;

    letterContent.hidden = false;

    letterBody.textContent = birthdayContent.letter;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 1300);
}

/* BUTTON CLICK */

openLetterButton.addEventListener("click", openBirthdayLetter);

/* ENVELOPE CLICK */

envelopeContainer.addEventListener("click", openBirthdayLetter);

/* KEYBOARD ACCESSIBILITY */

envelopeContainer.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();

    openBirthdayLetter();
  }
});

/* =================================
   PHASE 6: FINAL SCREEN NAVIGATION
================================= */

const continueFinalButton = document.getElementById("continueFinalButton");

const finalBirthdayScreen = document.getElementById("finalBirthdayScreen");

const restartButton = document.getElementById("restartButton");

/* SHOW FINAL BIRTHDAY SCREEN */

continueFinalButton.addEventListener("click", () => {
  letterContent.hidden = true;

  finalBirthdayScreen.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* RESTART WEBSITE */

restartButton.addEventListener("click", () => {
  window.location.href = "index.html";
});
