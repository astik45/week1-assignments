/* ==========================================================================
   Astik Pawar — Portfolio Interactivity (Vanilla JS)
   Features: Theme toggle, mobile menu, scroll reveals, project filtering,
             expandable project architecture viewer, contact form validation.
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "astik-portfolio-theme";

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle (persisted in localStorage)
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      const next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
      btn.setAttribute("title", "Switch to " + next + " mode");
      const sunIcon = btn.querySelector(".icon-sun");
      const moonIcon = btn.querySelector(".icon-moon");
      if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === "dark" ? "block" : "none";
        moonIcon.style.display = theme === "light" ? "block" : "none";
      }
    });
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    const header = document.querySelector(".site-header");
    const backToTop = document.querySelector(".back-to-top");

    function updateScrollUI() {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", y > 20);
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", y > 350);
      }
    }

    updateScrollUI();
    window.addEventListener("scroll", updateScrollUI, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggleBtn = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector(".mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const menuIcon = toggleBtn.querySelector(".icon-menu");
    const closeIcon = toggleBtn.querySelector(".icon-close");

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (menuIcon && closeIcon) {
        menuIcon.style.display = open ? "none" : "block";
        closeIcon.style.display = open ? "block" : "none";
      }
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.contains("is-open");
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. Project Category Filtering (Projects Page)
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectCards = document.querySelectorAll("[data-category]");
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach(function (other) {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });

        projectCards.forEach(function (card) {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const show = filter === "all" || categories.indexOf(filter) !== -1;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Expandable Project Accordions & Architecture Node Inspector
     ------------------------------------------------------------------------ */
  function initProjectAccordions() {
    const cards = document.querySelectorAll(".project-card");
    if (!cards.length) return;

    cards.forEach(function (card) {
      const header = card.querySelector(".project-header");
      if (header) {
        header.addEventListener("click", function () {
          const expanded = card.classList.toggle("is-expanded");
          header.setAttribute("aria-expanded", String(expanded));
        });
      }

      const nodes = card.querySelectorAll(".arch-node");
      const detailTitle = card.querySelector(".arch-detail-title");
      const detailText = card.querySelector(".arch-detail-text");

      nodes.forEach(function (node) {
        function activateNode() {
          nodes.forEach(function (other) {
            other.classList.remove("is-selected");
          });
          node.classList.add("is-selected");
          if (detailTitle) {
            detailTitle.textContent = node.getAttribute("data-node-title") || "Node";
          }
          if (detailText) {
            detailText.textContent = node.getAttribute("data-node-desc") || "";
          }
        }

        node.addEventListener("mouseenter", activateNode);
        node.addEventListener("focus", activateNode);
        node.addEventListener("click", activateNode);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Delivery (FormSubmit AJAX)
        Docs: https://formsubmit.co — first submission requires a one-time
        activation click in the inbox of astikspawar45@gmail.com.
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#form-feedback");
    if (!form || !feedback) return;

    // Progressive enhancement: native HTML attribute validation stays active when
    // JavaScript is unavailable; with JS enabled the handler below reports validity.
    form.noValidate = true;

    const FORM_ENDPOINT = "https://formsubmit.co/ajax/astikspawar45@gmail.com";
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitLabel = submitBtn ? submitBtn.textContent : "Send Message";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      feedback.classList.remove("is-visible", "is-error");

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = (form.querySelector("#name").value || "").trim();
      const email = (form.querySelector("#email").value || "").trim();
      const subject = (form.querySelector("#subject").value || "Portfolio Inquiry").trim();
      const message = (form.querySelector("#message").value || "").trim();
      const honeypot = form.querySelector('[name="_honey"]');
      const honeypotValue = honeypot ? honeypot.value : "";

      const mailtoLink =
        "mailto:astikspawar45@gmail.com" +
        "?subject=" + encodeURIComponent(subject + " — from " + name) +
        "&body=" + encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

      const payload = {
        name: name,
        email: email,
        subject: subject,
        message: message,
        _replyto: email,
        _subject: subject + " — from " + name,
        _template: "table",
        _captcha: "false",
        _honey: honeypotValue,
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
          }
          return response.json();
        })
        .then(function (data) {
          if (!data || String(data.success) !== "true") {
            throw new Error((data && data.message) || "The form service rejected the request.");
          }
          feedback.innerHTML =
            "<strong>Thanks, " + escapeHtml(name) + "!</strong> Your message has been sent. " +
            "I'll get back to you at <strong>" + escapeHtml(email) + "</strong> soon.";
          feedback.classList.add("is-visible");
          form.reset();
        })
        .catch(function () {
          feedback.innerHTML =
            "<strong>Sorry, " + escapeHtml(name) + ", your message could not be sent right now.</strong> " +
            "Please email me directly at " +
            '<a href="' + mailtoLink + '" class="accent-link">astikspawar45@gmail.com</a> ' +
            "or try again in a moment.";
          feedback.classList.add("is-visible", "is-error");
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = submitLabel;
          }
        });
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     8. Footer Dynamic Year
     ------------------------------------------------------------------------ */
  function initYear() {
    const yearEl = document.querySelectorAll("[data-year]");
    const currentYear = new Date().getFullYear();
    yearEl.forEach(function (el) {
      el.textContent = String(currentYear);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initScrollUI();
    initMobileMenu();
    initReveals();
    initProjectFilters();
    initProjectAccordions();
    initContactForm();
    initYear();
  });
})();
