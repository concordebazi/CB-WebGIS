// CB Web & GIS — site script

// Mobile menu
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
})();

// Contact form (Formspree) — submits in the background, then shows the thank-you page
(function () {
  var form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    var button = form.querySelector("button[type=submit]");
    var errorText = form.getAttribute("data-error") || "Something went wrong. Please try again.";
    if (button) button.disabled = true;

    try {
      var response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (response.ok) {
        window.location.href = form.getAttribute("data-thanks") || "thank-you.html";
        return;
      }
      alert(errorText);
    } catch (err) {
      alert(errorText);
    }
    if (button) button.disabled = false;
  });
})();

// Cookie consent (only used when COOKIE_CONSENT_ENABLED is true in the page head)
(function () {
  if (typeof COOKIE_CONSENT_ENABLED === "undefined" || !COOKIE_CONSENT_ENABLED) return;
  var banner = document.getElementById("cookie-banner");
  if (!banner) return;

  var KEY = "cbwebgis-cookie-consent";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  function apply(status) {
    gtag("consent", "update", {
      analytics_storage: status === "accepted" ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

  function choose(status) {
    try { localStorage.setItem(KEY, status); } catch (e) {}
    apply(status);
    banner.classList.remove("show");
  }

  if (saved === "accepted" || saved === "rejected") {
    apply(saved);
  } else {
    banner.classList.add("show");
  }

  document.getElementById("accept-cookies").addEventListener("click", function () { choose("accepted"); });
  document.getElementById("reject-cookies").addEventListener("click", function () { choose("rejected"); });
})();
