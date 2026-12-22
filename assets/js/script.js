/* ==========================================================================
   PORTFOLIO — GENEST BANTSIMBA
   Interactions légères, sans dépendance externe.
   - Navigation mobile accessible
   - Lien actif, barre de progression, bouton retour en haut
   - Apparition progressive des sections
   - Détection automatique de la photo (assets/images/profile.jpg)
   - Copie de l'adresse e-mail
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("site-header");
    var nav = document.getElementById("primary-nav");
    var navToggle = document.getElementById("nav-toggle");
    var progressBar = document.getElementById("scroll-progress-bar");
    var backToTop = document.getElementById("back-to-top");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var copyButtons = Array.prototype.slice.call(document.querySelectorAll("[data-copy-email]"));
    var feedback = document.getElementById("copy-feedback");
    var copyTimer = null;
    var menuOpen = false;
    var ticking = false;

    /* ----------------------------------------------------------------------
       Navigation mobile
       ---------------------------------------------------------------------- */
    function getFocusable() {
      if (!header) return [];
      var nodes = header.querySelectorAll('a[href], button:not([disabled])');
      return Array.prototype.filter.call(nodes, function (el) {
        return el.offsetParent !== null || el === navToggle;
      });
    }

    function openMenu() {
      if (!nav || !navToggle) return;
      menuOpen = true;
      document.body.classList.add("menu-open");
      header.classList.add("nav-open");
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Fermer le menu");
      var firstLink = nav.querySelector(".nav-link");
      if (firstLink) {
        window.setTimeout(function () {
          firstLink.focus({ preventScroll: true });
        }, 80);
      }
    }

    function closeMenu(returnFocus) {
      if (!nav || !navToggle) return;
      menuOpen = false;
      document.body.classList.remove("menu-open");
      header.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Ouvrir le menu");
      if (returnFocus) {
        navToggle.focus({ preventScroll: true });
      }
    }

    if (navToggle && nav) {
      navToggle.addEventListener("click", function () {
        if (menuOpen) {
          closeMenu(true);
        } else {
          openMenu();
        }
      });

      nav.addEventListener("click", function (event) {
        var link = event.target.closest ? event.target.closest("a") : null;
        if (link && menuOpen) {
          closeMenu(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (!menuOpen) return;
        if (event.key === "Escape") {
          event.preventDefault();
          closeMenu(true);
          return;
        }
        if (event.key === "Tab") {
          var focusable = getFocusable();
          if (!focusable.length) return;
          var first = focusable[0];
          var last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 1000 && menuOpen) {
          closeMenu(false);
        }
      });
    }

    /* ----------------------------------------------------------------------
       Défilement : en-tête, progression, lien actif, retour en haut
       ---------------------------------------------------------------------- */
    var sectionOffsets = [];

    function measureSections() {
      sectionOffsets = sections.map(function (section) {
        return {
          id: section.id,
          top: section.getBoundingClientRect().top + window.pageYOffset
        };
      });
    }

    function setActiveLink(id) {
      navLinks.forEach(function (link) {
        var isActive = link.getAttribute("data-nav") === id;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateOnScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;

      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
      }

      if (progressBar) {
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        progressBar.style.width = (ratio * 100).toFixed(2) + "%";
      }

      if (backToTop) {
        backToTop.classList.toggle("is-visible", y > window.innerHeight * 0.85);
      }

      if (sectionOffsets.length) {
        var probe = y + (window.innerWidth <= 1000 ? 120 : 190);
        var currentId = sectionOffsets[0].id;
        for (var i = 0; i < sectionOffsets.length; i += 1) {
          if (sectionOffsets[i].top <= probe) {
            currentId = sectionOffsets[i].id;
          }
        }
        var nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
        if (nearBottom) {
          currentId = sectionOffsets[sectionOffsets.length - 1].id;
        }
        setActiveLink(currentId);
      }

      ticking = false;
    }

    function requestScrollUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", function () {
      measureSections();
      requestScrollUpdate();
    });
    window.addEventListener("load", function () {
      measureSections();
      requestScrollUpdate();
    });

    measureSections();
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    /* ----------------------------------------------------------------------
       Apparition progressive au défilement
       ---------------------------------------------------------------------- */
    var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

    if (!reduceMotion && "IntersectionObserver" in window && revealItems.length) {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
      );
      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }

    /* ----------------------------------------------------------------------
       Photo de profil : remplacement automatique du monogramme
       Déposer l'image dans assets/images/profile.jpg
       ---------------------------------------------------------------------- */
    var portraitStage = document.getElementById("portrait-stage");
    var portraitPhoto = document.getElementById("portrait-photo");

    if (portraitStage && portraitPhoto) {
      var probeImage = new Image();
      probeImage.onload = function () {
        if (probeImage.naturalWidth > 0) {
          portraitPhoto.src = probeImage.src;
          portraitPhoto.hidden = false;
          portraitStage.classList.add("has-photo");
        }
      };
      probeImage.onerror = function () {
        /* Aucune photo fournie : le monogramme reste affiché. */
      };
      probeImage.src = "assets/images/profile.jpg";
    }

    /* ----------------------------------------------------------------------
       Copie de l'adresse e-mail
       ---------------------------------------------------------------------- */
    function legacyCopy(text) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var success = false;
      try {
        success = document.execCommand("copy");
      } catch (error) {
        success = false;
      }
      document.body.removeChild(area);
      return success;
    }

    function showCopyFeedback(message) {
      if (!feedback) return;
      feedback.textContent = message;
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        feedback.textContent = "";
      }, 3200);
    }

    copyButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var email = button.getAttribute("data-copy-email") || "";
        if (!email) return;

        function onSuccess() {
          showCopyFeedback("Adresse copiée dans le presse-papiers.");
        }
        function onFailure() {
          showCopyFeedback("Copie impossible automatiquement. Adresse : " + email);
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
            if (legacyCopy(email)) {
              onSuccess();
            } else {
              onFailure();
            }
          });
        } else if (legacyCopy(email)) {
          onSuccess();
        } else {
          onFailure();
        }
      });
    });
  });
})();
