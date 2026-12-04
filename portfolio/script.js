/* ============================================================
   Chris Amadi — Portfolio interactions
   1. Typewriter for the "$ git commit -m" line
   2. Scroll-reveal for project cards
   3. Live GitHub stats (stars + last push) with graceful fallback
   ============================================================ */

(function () {
  "use strict";

  var GITHUB_USER = "chrisamadi57-coder";

  /* ---------- 1. Typewriter ---------- */
  var typedEl = document.getElementById("typed");
  var COMMAND = "git commit -m";

  function typeCommand() {
    if (!typedEl) return;
    var i = 0;
    function tick() {
      if (i <= COMMAND.length) {
        typedEl.textContent = COMMAND.slice(0, i);
        i++;
        setTimeout(tick, 70 + Math.random() * 60);
      }
    }
    tick();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", typeCommand);
  } else {
    typeCommand();
  }

  /* ---------- 2. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 3. Live GitHub stats ---------- */
  // Fetches stars + last-push date per repo and updates the card meta line.
  // The static fallback text in the HTML stays if the API is unreachable
  // or rate-limited (60 req/hour unauthenticated).
  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  function updateMeta(card, repo) {
    var metaEl = card.querySelector("[data-meta]");
    if (!metaEl) return;
    fetch("https://api.github.com/repos/" + GITHUB_USER + "/" + repo)
      .then(function (res) {
        if (!res.ok) throw new Error("GitHub API " + res.status);
        return res.json();
      })
      .then(function (data) {
        var stars = data.stargazers_count != null ? data.stargazers_count : 0;
        var when = formatDate(data.pushed_at || data.updated_at);
        metaEl.textContent = "★ " + stars + (when ? " · " + when : "");
      })
      .catch(function () {
        /* keep static fallback */
      });
  }

  document.querySelectorAll(".card[data-repo]").forEach(function (card) {
    updateMeta(card, card.getAttribute("data-repo"));
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
