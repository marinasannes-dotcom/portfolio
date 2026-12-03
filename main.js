(function () {
  "use strict";

  /* Email: built on click so the address never sits in the page as text */
  var parts = ["marinasannes", "icloud.com"];
  var address = parts.join("@");
  document.querySelectorAll("[data-mail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href = "mail" + "to:" + address;
    });
  });

  /* Contact page: show the address (assembled here, never in the HTML) and a copy button */
  document.querySelectorAll("[data-mail-text]").forEach(function (el) {
    el.textContent = address;
    el.hidden = false;
  });
  var status = document.querySelector("[data-mail-status]");
  document.querySelectorAll("[data-mail-copy]").forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var done = function () { if (status) status.textContent = "Email address copied."; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(done, function () { selectAddress(); });
      } else {
        selectAddress();
      }
    });
  });
  function selectAddress() {
    var el = document.querySelector("[data-mail-text]");
    if (!el) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    if (status) status.textContent = "Address selected; press Ctrl+C or Command+C to copy.";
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

  /* Carousel: shows a window of items and loops one step per click */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll(".partner"));
    var shown = parseInt(root.getAttribute("data-shown"), 10) || 4;
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var note = root.parentNode.querySelector("[data-carousel-note]");
    var n = items.length;
    var start = 0;
    if (n <= shown) return;

    function render() {
      items.forEach(function (item, i) {
        var pos = (i - start + n) % n;
        item.hidden = pos >= shown;
        item.style.order = pos;
      });
    }
    prev.addEventListener("click", function () { start = (start + n - 1) % n; render(); });
    next.addEventListener("click", function () { start = (start + 1) % n; render(); });
    prev.hidden = false;
    next.hidden = false;
    if (note) note.hidden = false;
    render();
  });

  /* Tabs: WAI-ARIA tab pattern with arrow, Home and End keys */
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        panel.hidden = !on;
        if (!on) {
          panel.querySelectorAll("video").forEach(function (v) { v.pause(); });
        }
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var j = null;
        if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    var current = root.querySelector('[role="tab"][aria-selected="true"]') || tabs[0];
    select(current, false);
  });
})();
