/* COBRA | TERMUX ARSENAL — interactions */
(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
      document.body.classList.toggle("nav-open", open);
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        burger.textContent = "☰";
        burger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    });
  }

  /* ---------- copy buttons ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  document.querySelectorAll(".code").forEach(function (block) {
    var btn = block.querySelector(".copy");
    var pre = block.querySelector("pre");
    if (!btn || !pre) return;
    btn.addEventListener("click", function () {
      copyText(pre.innerText.replace(/\n$/, "")).then(function () {
        var old = btn.textContent;
        btn.textContent = "✓ تم النسخ";
        btn.classList.add("done");
        setTimeout(function () {
          btn.textContent = old;
          btn.classList.remove("done");
        }, 1600);
      });
    });
  });

  /* ---------- reveal on scroll ---------- */
  var staticMode = /[?&]static\b/.test(location.search);
  if (staticMode) {
    document.documentElement.classList.remove("js-anim");
  }
  var items = staticMode ? [] : document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }
  // safety net: if nothing revealed within 1.5s, show everything
  setTimeout(function () {
    if (!document.querySelector(".reveal.in")) {
      items.forEach(function (el) {
        el.classList.add("in");
      });
    }
  }, 1500);

  /* ---------- tools filter + search ---------- */
  var filterWrap = document.querySelector(".filters");
  if (filterWrap) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-cat]"));
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
    var input = document.querySelector(".search-box input");
    var empty = document.querySelector(".empty-note");
    var activeCat = "all";

    function apply() {
      var q = (input && input.value ? input.value : "").trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-cat") || "";
        var hay = (card.getAttribute("data-search") || "").toLowerCase();
        var okCat = activeCat === "all" || cat === activeCat;
        var okQ = !q || hay.indexOf(q) !== -1;
        var show = okCat && okQ;
        card.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (empty) empty.style.display = shown === 0 ? "block" : "none";
    }

    function activate(cat) {
      activeCat = cat || "all";
      buttons.forEach(function (x) {
        x.classList.toggle("active", x.getAttribute("data-filter") === activeCat);
      });
      apply();
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        activate(b.getAttribute("data-filter"));
      });
    });
    if (input) input.addEventListener("input", apply);

    var fromHash = (location.hash || "").replace("#", "");
    var fromQuery = new URLSearchParams(location.search).get("cat");
    if (fromHash && buttons.some(function (b) { return b.getAttribute("data-filter") === fromHash; })) {
      activate(fromHash);
    } else if (fromQuery) {
      activate(fromQuery);
    } else {
      apply();
    }
  }

  /* ---------- hero terminal typing ---------- */
  var typed = document.querySelector("[data-type]");
  if (typed) {
    var full = typed.getAttribute("data-type") || "";
    typed.textContent = "";
    var i = 0;
    var step = function () {
      if (i <= full.length) {
        typed.textContent = full.slice(0, i);
        i++;
        setTimeout(step, 28 + Math.random() * 40);
      }
    };
    setTimeout(step, 500);
  }

  /* ---------- year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
