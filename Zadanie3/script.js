const themeButton = document.querySelector("#theme-button");
const contactButton = document.querySelector("#contact-button");
const contactDetails = document.querySelector("#contact-details");
const status = document.querySelector("#status");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Włącz jasny motyw";
    status.textContent = "Włączono ciemny motyw.";
  } else {
    themeButton.textContent = "Włącz ciemny motyw";
    status.textContent = "Włączono jasny motyw.";
  }
});

contactButton.addEventListener("click", function () {
  if (contactDetails.hidden) {
    contactDetails.hidden = false;
    contactButton.textContent = "Ukryj kontakt";
    status.textContent = "Kontakt jest widoczny.";
  } else {
    contactDetails.hidden = true;
    contactButton.textContent = "Pokaż kontakt";
    status.textContent = "Kontakt został ukryty.";
  }
});
