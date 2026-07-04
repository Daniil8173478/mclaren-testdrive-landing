(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Model specs + modal ---------- */
  var specs = {
    "750S": [
      ["Разгон 0-100 км/ч", "2.7 с"],
      ["Мощность", "750 л.с."],
      ["Макс. скорость", "332 км/ч"],
      ["Двигатель", "4.0 л V8 twin-turbo"]
    ],
    "Artura": [
      ["Разгон 0-100 км/ч", "3.0 с"],
      ["Мощность", "699 л.с. (гибрид)"],
      ["Макс. скорость", "330 км/ч"],
      ["Двигатель", "3.0 л V6 + электромотор"]
    ],
    "720S": [
      ["Разгон 0-100 км/ч", "2.9 с"],
      ["Мощность", "720 л.с."],
      ["Макс. скорость", "341 км/ч"],
      ["Кузов", "Карбоновый монокок MonoCage"]
    ],
    "GT": [
      ["Разгон 0-100 км/ч", "3.2 с"],
      ["Мощность", "620 л.с."],
      ["Багажник", "570 л (перед. + задн.)"],
      ["Назначение", "Дальние поездки"]
    ]
  };

  var modal = document.getElementById("modal");
  var modalTitle = document.getElementById("modalTitle");
  var modalSpecs = document.getElementById("modalSpecs");
  var lastFocused = null;

  function openModal(modelName) {
    var rows = specs[modelName] || [];
    modalTitle.textContent = modelName;
    modalSpecs.innerHTML = rows
      .map(function (r) {
        return "<li><span>" + r[0] + "</span><span>" + r[1] + "</span></li>";
      })
      .join("");
    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-open-modal"));
    });
  });

  modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  /* ---------- Form validation ---------- */
  var form = document.getElementById("leadForm");
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var consentInput = document.getElementById("consent");
  var successEl = document.getElementById("formSuccess");

  var phonePattern = /^[+]?[0-9\s()-]{10,18}$/;

  function setError(fieldId, errorId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(errorId);
    var wrapper = field.closest(".field") || field.parentElement;
    if (message) {
      wrapper.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      wrapper.classList.remove("has-error");
      errorEl.textContent = "";
    }
  }

  function validate() {
    var valid = true;

    if (!nameInput.value.trim()) {
      setError("name", "nameError", "Укажите, как к вам обращаться");
      valid = false;
    } else {
      setError("name", "nameError", "");
    }

    if (!phonePattern.test(phoneInput.value.trim())) {
      setError("phone", "phoneError", "Введите корректный номер телефона");
      valid = false;
    } else {
      setError("phone", "phoneError", "");
    }

    var consentError = document.getElementById("consentError");
    if (!consentInput.checked) {
      consentError.textContent = "Нужно согласие на обработку данных";
      valid = false;
    } else {
      consentError.textContent = "";
    }

    return valid;
  }

  [nameInput, phoneInput].forEach(function (input) {
    input.addEventListener("input", validate);
  });
  consentInput.addEventListener("change", validate);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      successEl.textContent = "";
      return;
    }

    var submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправляем...";

    setTimeout(function () {
      successEl.textContent = "Спасибо, " + nameInput.value.trim() + "! Мы перезвоним вам в течение 15 минут.";
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = "Отправить заявку";
    }, 700);
  });
})();
