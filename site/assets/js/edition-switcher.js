/* Jincai Digital — Homepage Edition PK Switcher & V2 Mobile Menu (file:// and HTTP safe) */
(function () {
  "use strict";

  /* 1. Mobile navigation toggle for V2 headers */
  function initV2Header() {
    var toggle = document.querySelector("[data-v2-menu-toggle]");
    var nav = document.getElementById("v2-primary-menu");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("click", function (e) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* 2. Persistent Design PK Switcher Dock */
  function initEditionSwitcher() {
    if (document.querySelector(".pk-switcher")) return;

    var path = (window.location.pathname || "").toLowerCase();
    var file = path.split("/").pop() || "index.html";
    if (file === "") file = "index.html";

    var editions = [
      {
        id: "index.html",
        label: "A · Glacier Teal",
        shortLabel: "A · Teal",
        color: "#0284c7",
        match: file === "index.html"
      },
      {
        id: "home-indigo.html",
        label: "B1 · Electric Indigo",
        shortLabel: "B1 · Indigo",
        color: "#635bff",
        match: file === "home-indigo.html"
      },
      {
        id: "home-emerald.html",
        label: "B2 · Emerald Trust",
        shortLabel: "B2 · Emerald",
        color: "#10b981",
        match: file === "home-emerald.html"
      }
    ];

    var nav = document.createElement("nav");
    nav.className = "pk-switcher";
    nav.setAttribute("aria-label", "Homepage visual edition switcher");

    var title = document.createElement("span");
    title.className = "pk-switcher-label";
    title.textContent = "Home Style PK:";
    nav.appendChild(title);

    editions.forEach(function (ed) {
      var a = document.createElement("a");
      a.href = ed.id;
      if (ed.match) {
        a.className = "is-active";
        a.setAttribute("aria-current", "page");
      }
      var dot = document.createElement("span");
      dot.className = "pk-swatch";
      dot.style.backgroundColor = ed.color;
      dot.setAttribute("aria-hidden", "true");

      var txtFull = document.createElement("span");
      txtFull.className = "pk-full";
      txtFull.textContent = ed.label;

      var txtShort = document.createElement("span");
      txtShort.className = "pk-short";
      txtShort.textContent = ed.shortLabel;

      a.appendChild(dot);
      a.appendChild(txtFull);
      a.appendChild(txtShort);
      nav.appendChild(a);
    });

    document.body.appendChild(nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initV2Header();
      initEditionSwitcher();
    });
  } else {
    initV2Header();
    initEditionSwitcher();
  }
})();
