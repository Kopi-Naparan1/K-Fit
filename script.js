// ================= CONTACT FORM HANDLER =================
// Demo-only: validates with HTML5 attributes, then shows a confirmation
// message instead of sending data to a server.
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  // Stop the browser from reloading the page
  event.preventDefault();

  const name = form.elements["name"].value.trim();
  status.textContent = `Thanks, ${name}! We'll get back to you soon.`;

  // Clear all fields after "sending"
  form.reset();
});
