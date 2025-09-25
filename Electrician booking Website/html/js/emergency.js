const form = document.getElementById("callbackForm");
const popupOverlay = document.getElementById("popupOverlay");
const popupMsg = document.getElementById("popupMsg");
const serviceInput = document.getElementById("serviceInput");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const service = serviceInput.value || "your service";
  popupMsg.textContent = `You booked for "${service}". Thank you! Our team will contact you shortly.`;
  popupOverlay.style.display = "flex"; // show popup
  form.reset();
});

function closePopup() {
  popupOverlay.style.display = "none"; // hide popup
}
