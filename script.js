document.addEventListener("DOMContentLoaded", function () {
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact form submission (Formspree)
  const contactForm = document.getElementById("contact-form");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" }
    })
      .then(response => {
        if (response.ok) {
          alert("Thanks! Your message has been sent.");
          form.reset();
        } else {
          alert("Oops! Something went wrong. Please try again.");
        }
      })
      .catch(() => {
        alert("Error! Please check your connection.");
      });
  });
});
