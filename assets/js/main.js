(function ($) {
  "use strict";

  $(function () {
    $("#year").text(new Date().getFullYear());

    // Mobile menu
    $(".menu-toggle").on("click", function () {
      const isOpen = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!isOpen));
      $(".main-nav").toggleClass("open", !isOpen);
    });

    $(".main-nav a").on("click", function () {
      $(".main-nav").removeClass("open");
      $(".menu-toggle").attr("aria-expanded", "false");
    });

    // Reveal on scroll
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      document.querySelectorAll(".reveal").forEach(function (item) {
        observer.observe(item);
      });
    } else {
      $(".reveal").addClass("is-visible");
    }

    // Subtle header shrink on scroll
    let lastScroll = 0;
    const header = document.querySelector(".site-header");
    window.addEventListener(
      "scroll",
      function () {
        const current = window.scrollY;
        if (current > 40) {
          header.style.boxShadow = "0 4px 20px rgba(31, 28, 24, 0.04)";
        } else {
          header.style.boxShadow = "none";
        }
        lastScroll = current;
      },
      { passive: true }
    );
  });
})(jQuery);
