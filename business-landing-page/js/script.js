/* ==========================================================================
   Steam & Stone — Café Landing Page Interactivity (Vanilla JS)
   Sticky header shadow, mobile menu drawer, active link indicator,
   scroll reveals, and validated reservation/contact form.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Sticky Header & Back-to-Top */
  function initScrollUI() {
    const header = document.querySelector(".site-header");
    const backToTop = document.querySelector(".back-to-top");

    function update() {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 16);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileMenu() {
    const toggleBtn = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("#mobile-menu");
    if (!toggleBtn || !menu) return;

    const openIcon = toggleBtn.querySelector(".icon-open");
    const closeIcon = toggleBtn.querySelector(".icon-close");

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (openIcon && closeIcon) {
        openIcon.style.display = open ? "none" : "block";
        closeIcon.style.display = open ? "block" : "none";
      }
    }

    setOpen(false);

    toggleBtn.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* 3. Active Section Highlight in Desktop Navigation */
  function initActiveNav() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-desktop .nav-link");
    if (!sections.length || !links.length) return;

    function updateActive() {
      const pos = window.scrollY + 130;
      let activeId = sections[0].id;

      sections.forEach(function (sec) {
        if (pos >= sec.offsetTop) {
          activeId = sec.id;
        }
      });

      links.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + activeId);
      });
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
  }

  /* 4. Smooth Scroll Reveals */
  function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* 5. Reservation & Contact Form Validation */
  function initBookingForm() {
    const form = document.querySelector("#reservation-form");
    const statusBox = document.querySelector("#form-status");
    if (!form || !statusBox) return;

    // Progressive enhancement: native HTML attribute validation stays active when
    // JavaScript is unavailable; with JS enabled we show inline custom messages.
    form.noValidate = true;

    const fields = {
      name: {
        el: form.querySelector("#guest-name"),
        err: form.querySelector("#error-name"),
        validate: function (val) {
          return val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).";
        },
      },
      email: {
        el: form.querySelector("#guest-email"),
        err: form.querySelector("#error-email"),
        validate: function (val) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
            ? ""
            : "Please enter a valid email address.";
        },
      },
      phone: {
        el: form.querySelector("#guest-phone"),
        err: form.querySelector("#error-phone"),
        validate: function (val) {
          if (!val.trim()) return "";
          return /^[+\d\s()-]{7,20}$/.test(val.trim())
            ? ""
            : "Please enter a valid phone number or leave it blank.";
        },
      },
      message: {
        el: form.querySelector("#guest-message"),
        err: form.querySelector("#error-message"),
        validate: function (val) {
          return val.trim().length >= 8
            ? ""
            : "Please add a short note or preferred seating time (8+ characters).";
        },
      },
    };

    function checkField(key) {
      const f = fields[key];
      const msg = f.validate(f.el.value);
      f.el.classList.toggle("is-invalid", Boolean(msg));
      f.err.textContent = msg;
      f.err.classList.toggle("is-visible", Boolean(msg));
      return !msg;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener("blur", function () {
        checkField(key);
      });
      fields[key].el.addEventListener("input", function () {
        if (fields[key].el.classList.contains("is-invalid")) {
          checkField(key);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      statusBox.classList.remove("is-visible");

      let valid = true;
      let firstInvalid = null;

      Object.keys(fields).forEach(function (key) {
        if (!checkField(key)) {
          valid = false;
          if (!firstInvalid) firstInvalid = fields[key].el;
        }
      });

      if (!valid) {
        firstInvalid.focus();
        return;
      }

      const name = fields.name.el.value.trim();
      const guests = form.querySelector("#guest-count").value;

      statusBox.textContent =
        "Thank you, " +
        name +
        "! Your request for " +
        guests +
        " has been received. We'll confirm your table by email shortly.";
      statusBox.classList.add("is-visible");
      form.reset();
    });
  }

  /* 6. Footer Year */
  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollUI();
    initMobileMenu();
    initActiveNav();
    initReveals();
    initBookingForm();
    initYear();
  });
})();
