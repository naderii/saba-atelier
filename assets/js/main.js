(function ($) {
  "use strict";

  $(function () {
    $("#year").text(new Date().getFullYear());

    $(".menu-toggle").on("click", function () {
      const isOpen = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!isOpen));
      $(".main-nav").toggleClass("open", !isOpen);
    });

    $(".main-nav a").on("click", function () {
      $(".main-nav").removeClass("open");
      $(".menu-toggle").attr("aria-expanded", "false");
    });

    // Lightweight reveal-on-scroll; content remains visible if JS is unavailable.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach(function (item) {
        observer.observe(item);
      });
    } else {
      $(".reveal").addClass("is-visible");
    }
  });
})(jQuery);
