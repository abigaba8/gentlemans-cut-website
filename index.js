// BUSINESS OWNER: Replace this with your WhatsApp number.
// Include country code without +, spaces or dashes.
const phone = "966500000000";

// BUSINESS OWNER: Customise this message for your customers.
const message = "Hello Gentleman's Cut! I would like to book an appointment. Please let me know the available times.";
const whatsappButton = document.querySelector("#whatsapp-button");

const whatsappLink =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

whatsappButton.href = whatsappLink;

whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";

// Automatically update the copyright year
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();