/* Jincai Digital V1 Demo — Compatible with both file:// and HTTP servers (zero external dependencies) */
(function () {
  "use strict";

  /* 1. Responsive Site Navigation (single semantic nav + popover with fallback) */
  function initNavbar() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var inner = header.querySelector(".header-inner");
    var menuBtn = header.querySelector(".menu-button");
    var menu = header.querySelector(".site-menu");
    if (!inner || !menuBtn || !menu) return;

    var hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
    var lastWidth = 0;

    function syncNavLayout() {
      var width = header.getBoundingClientRect().width;
      var wasWide = header.classList.contains("is-wide");
      if (!wasWide && width <= lastWidth && lastWidth !== 0) {
        return;
      }
      lastWidth = width;

      var wasOpen = hasNativePopover
        ? menu.matches(":popover-open")
        : menu.classList.contains("is-open");

      header.classList.add("is-measuring", "is-wide");
      var fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        menu.removeAttribute("popover");
        menu.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        if (hasNativePopover) {
          menu.setAttribute("popover", "auto");
          if (wasOpen && !menu.matches(":popover-open")) {
            try {
              menu.showPopover();
            } catch (e) {
              /* ignore */
            }
          }
        }
      }

      requestAnimationFrame(function () {
        header.classList.remove("is-measuring");
      });
    }

    if (!hasNativePopover) {
      menuBtn.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
      document.addEventListener("click", function (event) {
        if (
          !header.classList.contains("is-wide") &&
          menu.classList.contains("is-open") &&
          !menu.contains(event.target) &&
          !menuBtn.contains(event.target)
        ) {
          menu.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    } else {
      menu.addEventListener("toggle", function (event) {
        menuBtn.setAttribute(
          "aria-expanded",
          event.newState === "open" ? "true" : "false"
        );
      });
    }

    syncNavLayout();
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(syncNavLayout);
      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener("resize", syncNavLayout);
    }
  }

  /* 2. Accessible Product Tabs (ARIA tablist + hidden="until-found" + beforematch + deep-linking) */
  function initTabs() {
    var tabContainers = document.querySelectorAll("[data-tabs]");
    tabContainers.forEach(function (container) {
      var tablist = container.querySelector('[role="tablist"]');
      var tabs = Array.prototype.slice.call(
        container.querySelectorAll('[role="tab"]')
      );
      var panels = Array.prototype.slice.call(
        container.querySelectorAll('[role="tabpanel"]')
      );
      if (!tablist || !tabs.length || !panels.length) return;

      function activateTab(targetTab, moveFocus) {
        var targetId = targetTab.getAttribute("data-tab-target");
        tabs.forEach(function (tab) {
          var selected = tab === targetTab;
          tab.setAttribute("aria-selected", selected ? "true" : "false");
          tab.setAttribute("tabindex", selected ? "0" : "-1");
        });

        panels.forEach(function (panel) {
          var match = panel.id === targetId;
          if (match) {
            panel.removeAttribute("hidden");
            panel.setAttribute("tabindex", "0");
          } else {
            panel.setAttribute("hidden", "until-found");
            panel.removeAttribute("tabindex");
          }
        });

        targetTab.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        });

        if (moveFocus) {
          targetTab.focus();
        }
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          activateTab(tab, false);
          if (history.replaceState && tab.dataset.hash) {
            history.replaceState(null, "", "#" + tab.dataset.hash);
          }
        });

        tab.addEventListener("keydown", function (event) {
          var nextIndex = null;
          if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % tabs.length;
          } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + tabs.length) % tabs.length;
          } else if (event.key === "Home") {
            nextIndex = 0;
          } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
          }
          if (nextIndex !== null) {
            event.preventDefault();
            activateTab(tabs[nextIndex], true);
          }
        });
      });

      panels.forEach(function (panel) {
        panel.addEventListener("beforematch", function () {
          var matchingTab = tabs.find(function (t) {
            return t.getAttribute("data-tab-target") === panel.id;
          });
          if (matchingTab) activateTab(matchingTab, false);
        });
      });

      function syncFromHash() {
        var hash = window.location.hash.replace("#", "");
        if (!hash) return;
        var matched = tabs.find(function (t) {
          return t.dataset.hash === hash || t.getAttribute("data-tab-target") === hash;
        });
        if (matched) activateTab(matched, false);
      }

      syncFromHash();
      window.addEventListener("hashchange", syncFromHash);
    });
  }

  /* 3. Solutions / Use-Case Category Filters */
  function initFilters() {
    var filterBar = document.querySelector("[data-filter-bar]");
    if (!filterBar) return;

    var buttons = Array.prototype.slice.call(
      filterBar.querySelectorAll("[data-filter]")
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("[data-category]")
    );
    var statusEl = document.getElementById("filter-status");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        var visibleCount = 0;

        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });

        cards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(/\s+/);
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (statusEl) {
          statusEl.textContent = "Showing " + visibleCount + " item(s).";
        }
      });
    });
  }

  /* 4. Accessible Contact Form Validation (:user-invalid + ARIA sync + mailto preview) */
  function initContactForm() {
    var form = document.getElementById("demo-contact-form");
    if (!form) return;

    var statusBox = document.getElementById("contact-form-status");
    var previewCode = document.getElementById("mailto-preview-text");
    var mailtoLink = document.getElementById("mailto-launch-link");
    var copyBtn = document.getElementById("copy-inquiry-btn");
    var supportsUserInvalid = false;

    try {
      supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    } catch (e) {
      supportsUserInvalid = false;
    }

    var announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.className = "visually-hidden";
    document.body.appendChild(announcer);

    var dirty = new WeakMap();

    function linkError(el, shown) {
      var errId = el.getAttribute("data-error");
      if (!errId) return;
      var ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(function (id) {
          return id && id !== errId;
        });
      if (shown) ids.push(errId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    }

    function syncFieldAria(el, announce) {
      if (!el.matches || !el.matches("input, select, textarea")) return;
      var invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : !el.validity.valid && (dirty.get(el) || false);

      if (!supportsUserInvalid && dirty.get(el)) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
        el.classList.toggle("user-valid-fallback", el.validity.valid);
      }

      el.setAttribute("aria-invalid", invalid ? "true" : "false");
      linkError(el, invalid);

      if (invalid && announce) {
        var errEl = document.getElementById(el.getAttribute("data-error"));
        if (errEl) announcer.textContent = errEl.textContent.trim();
      }
    }

    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.setAttribute("aria-invalid", "false");
    });

    form.addEventListener(
      "blur",
      function (event) {
        if (event.target.matches("input, select, textarea")) {
          dirty.set(event.target, true);
          syncFieldAria(event.target, true);
        }
      },
      true
    );

    form.addEventListener("input", function (event) {
      if (event.target.hasAttribute("aria-invalid")) {
        syncFieldAria(event.target, false);
      }
    });

    form.addEventListener(
      "invalid",
      function (event) {
        dirty.set(event.target, true);
        syncFieldAria(event.target, false);
      },
      true
    );

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var controls = Array.prototype.slice.call(
        form.querySelectorAll("input, select, textarea")
      );
      var firstInvalid = null;

      controls.forEach(function (el) {
        dirty.set(el, true);
        if (!el.checkValidity()) {
          if (!firstInvalid) firstInvalid = el;
          syncFieldAria(el, false);
        } else {
          syncFieldAria(el, false);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        announcer.textContent = "Please review the highlighted form fields.";
        return;
      }

      var data = new FormData(form);
      var fullName = String(data.get("full_name") || "").trim();
      var workEmail = String(data.get("work_email") || "").trim();
      var company = String(data.get("company") || "").trim();
      var region = String(data.get("region") || "").trim();
      var topic = String(data.get("topic") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "[Website Demo Inquiry] " + topic + " — " + company;
      var bodyLines = [
        "Name: " + fullName,
        "Work Email: " + workEmail,
        "Company / Group: " + company,
        "Target Region / Jurisdiction: " + (region || "Not specified"),
        "Area of Interest: " + topic,
        "",
        "Project / Compliance Requirements:",
        message || "(No additional notes provided)"
      ];
      var bodyText = bodyLines.join("\n");

      if (previewCode) previewCode.textContent = "Subject: " + subject + "\n\n" + bodyText;
      if (mailtoLink) {
        /* Placeholder recipient marked clearly; replaced when official English email is confirmed */
        mailtoLink.href =
          "mailto:global-tbd@jcsk100.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(bodyText);
      }
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.focus();
      }
    });

    if (copyBtn && previewCode) {
      copyBtn.addEventListener("click", function () {
        var text = previewCode.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = "Copied to Clipboard";
            setTimeout(function () {
              copyBtn.textContent = "Copy Inquiry Summary";
            }, 2200);
          });
        }
      });
    }
  }

  function initPkDock() {
    if (document.querySelector(".pk-switcher")) return;

    var path = (window.location.pathname || "").toLowerCase();
    var file = path.split("/").pop() || "index.html";
    if (file === "") file = "index.html";

    var editions = [
      { id: "index.html", label: "A · Glacier Teal", shortLabel: "A · Teal", color: "#0284c7", match: file === "index.html" },
      { id: "home-indigo.html", label: "B1 · Electric Indigo", shortLabel: "B1 · Indigo", color: "#635bff", match: file === "home-indigo.html" },
      { id: "home-emerald.html", label: "B2 · Emerald Trust", shortLabel: "B2 · Emerald", color: "#10b981", match: file === "home-emerald.html" }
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

  initNavbar();
  initTabs();
  initFilters();
  initContactForm();
  initPkDock();
})();
