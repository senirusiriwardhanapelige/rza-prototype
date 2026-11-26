document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const textBtn = document.getElementById("toggleTextSize");
  const contrastBtn = document.getElementById("toggleContrast");
  if (localStorage.getItem("rza-large-text") === "on") {
    body.classList.add("large-text");
  }
  if (localStorage.getItem("rza-high-contrast") === "on") {
    body.classList.add("high-contrast");
  }
  function toggleSetting(button, className, storageKey) {
    if (!button) return;
    button.setAttribute("aria-pressed", body.classList.contains(className));
    button.addEventListener("click", function () {
      const isOn = body.classList.toggle(className);
      localStorage.setItem(storageKey, isOn ? "on" : "off");
      button.setAttribute("aria-pressed", isOn);
    });
  }
  toggleSetting(textBtn, "large-text", "rza-large-text");
  toggleSetting(contrastBtn, "high-contrast", "rza-high-contrast");
  const forms = document.querySelectorAll(".needs-validation");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (form.checkValidity()) {
        alert("Prototype: form is valid. In the real system this would be saved.");
      }
      form.classList.add("was-validated");
    });
  });
});
