document.addEventListener("DOMContentLoaded", function () {
  var toggleBtn = document.querySelector("[data-nav-toggle]");
  var drawer = document.querySelector("[data-nav-drawer]");

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", function () {
      var isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
      drawer.hidden = isExpanded;
    });
  }

  var dematForm = document.getElementById("demat-demo-form");
  if (dematForm) {
    dematForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("demo-name");
      var mobileInput = document.getElementById("demo-mobile");
      var cityInput = document.getElementById("demo-city");
      var errorBox = document.getElementById("demat-form-error");
      var statusBox = document.getElementById("demat-form-status");

      var nameVal = nameInput ? nameInput.value.trim() : "";
      var mobileVal = mobileInput ? mobileInput.value.replace(/\D/g, "") : "";
      var cityVal = cityInput ? cityInput.value.trim() : "";

      if (errorBox) {
        errorBox.textContent = "";
        errorBox.hidden = true;
      }

      if (!nameVal || mobileVal.length !== 10 || !cityVal) {
        if (errorBox) {
          errorBox.textContent = "Please enter your name, a 10-digit mobile number, and your city.";
          errorBox.hidden = false;
        }
        return;
      }

      if (statusBox) {
        statusBox.textContent =
          "Thank you, " +
          nameVal +
          ". Your demo request for " +
          cityVal +
          " has been acknowledged on this page. Demo only: no data was transmitted or stored.";
        statusBox.hidden = false;
      }

      dematForm.reset();
    });
  }

  var contactForm = document.getElementById("contact-demo-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var contactName = document.getElementById("contact-name");
      var contactMessage = document.getElementById("contact-message");
      var contactError = document.getElementById("contact-form-error");
      var contactStatus = document.getElementById("contact-form-status");

      var nameText = contactName ? contactName.value.trim() : "";
      var messageText = contactMessage ? contactMessage.value.trim() : "";

      if (contactError) {
        contactError.textContent = "";
        contactError.hidden = true;
      }

      if (!nameText || !messageText) {
        if (contactError) {
          contactError.textContent = "Please enter your name and a short message.";
          contactError.hidden = false;
        }
        return;
      }

      if (contactStatus) {
        contactStatus.textContent =
          "Thank you, " +
          nameText +
          ". Demo message received locally in your browser. No real data was collected or stored.";
        contactStatus.hidden = false;
      }

      contactForm.reset();
    });
  }
});
