(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Email: the address is never in the page text. It is assembled only when a visitor clicks
     "Email me", and it is never displayed. */
  var parts = ["bWFyaW5hc2FubmVz", "aWNsb3VkLmNvbQ=="];
  function address() { return window.atob(parts[0]) + "@" + window.atob(parts[1]); }
  document.querySelectorAll("[data-mail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href = "mail" + "to:" + address();
    });
  });

  /* Reduced motion: looping background video stays on its poster frame */
  if (reduce) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
      v.removeAttribute("autoplay");
      v.pause();
    });
  }

  /* Open an inline document when the page is loaded with its link, e.g. #white-paper-release */
  function openFromHash() {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView();
    }
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  /* Folder cards: the flap opens, then the page changes. The folder is named for the page
     transition so it can travel to the case page's file label. Instant with reduced motion. */
  document.querySelectorAll("a[data-folder]").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var fd = card.querySelector(".fd");
      if (!fd) return;
      e.preventDefault();
      fd.classList.add("vt-folder");
      card.classList.add("opening");
      window.setTimeout(function () { window.location.href = card.href; }, 240);
    });
  });

  /* Pressed-button gallery: Videos, Brand shoots, Photos and graphics */
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-tab]"));
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          var on = b === btn;
          b.setAttribute("aria-pressed", on ? "true" : "false");
          var panel = root.querySelector('[data-panel="' + b.getAttribute("data-tab") + '"]');
          if (!panel) return;
          panel.hidden = !on;
          if (!on) panel.querySelectorAll("video").forEach(function (v) { v.pause(); });
        });
      });
    });
  });

  /* The "More numbers" link opens the gallery section */
  document.querySelectorAll('a[href="#gallery"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var vm = document.querySelector("#gallery .vmore");
      if (vm) vm.open = true;
    });
  });
})();
