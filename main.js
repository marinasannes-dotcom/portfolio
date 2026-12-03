/* Small site script. No trackers, no frameworks. */
(function () {
  "use strict";

  // Email buttons: the address is assembled only when clicked, so it never sits in the page as plain text.
  var parts = ["marinasannes", "icloud.com"];
  document.querySelectorAll("[data-mail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href = "mail" + "to:" + parts.join("@");
    });
  });
})();
