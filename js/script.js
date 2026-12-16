// ToastyGraham script
// S.K., Capstone Milestone 3
// Adds the contact form message and interactive features.

console.log("ToastyGraham script loaded.");

const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector("#form-message");
const username = document.querySelector("#username");

function showThankYou(event) {
  event.preventDefault();
  formMessage.textContent = `Thanks, ${username.value}! This is a class project, so your message was not sent.`;
  contactForm.reset();
}

if (contactForm) {
  contactForm.addEventListener("submit", showThankYou);
}

// Menu for Mobile.
const menuButton = document.querySelector("#menu-button");
const mainMenu = document.querySelector("#main-menu");

if (menuButton && mainMenu) {
  menuButton.addEventListener("click", function () {
    const isOpen = mainMenu.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close Menu" : "Menu";
  });
}
