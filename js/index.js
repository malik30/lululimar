(function ($) {
  "use strict";

  /* Default Variables */
  var Lululimar_Options = {
    parallax: true,
    loader: true,
    animations: true,
    scrollSpeed: 700,
    navigation: "sticky", //sticky, default
    zoomControlDiv: null,
    mapColor: "",
    mapMarker: "",
    security: "",
  };

  if (typeof Lululimar !== "undefined") {
    jQuery.extend(Lululimar_Options, Lululimar);
  }

  $.Lululimar_Theme = {
    //Initialize
    init: function () {
      this.loader();
      this.animations();
      this.navigation();
      this.intro();
      this.portfolio();
      this.popupVideo();
      this.parallax();
      this.shortCodes();
    },

    isTouch: function () {
      return "ontouchstart" in document.documentElement;
    },
    loader: function () {
      var loaderHide = function () {
        jQuery(".page-loader")
          .delay(1000)
          .fadeOut("slow", function () {
            jQuery(window).trigger("angora.complete");
          });
      };

      jQuery(window).on("load", function () {
        window._loaded = true;
      });

      window.loadsafe = function (callback) {
        if (window._loaded) {
          callback.call();
        } else {
          jQuery(window).on("load", function () {
            callback.call();
          });
        }
      };

      jQuery(window).on("load", function () {
        loaderHide();
      });
    },

    animations: function () {
      new WOW().init();
    },

    navigation: function () {
      $(".navbar .navbar-brand img").waitForImages(function () {
        var height = parseInt(jQuery(".navbar .navbar-header").height(), 10);
        jQuery(
          ".navbar .navbar-nav > li > a, .navbar .navbar-social1, .cart-open .navbar-shopping-bag"
        ).css("line-height", height + "px");

        var $toggle = jQuery(".navbar .navbar-toggle"),
          toggle_height = parseInt($toggle.height(), 10);

        $toggle.css(
          "margin-top",
          parseInt((height - (toggle_height + 2)) / 2, 10) + "px"
        );
      });

      //Collapse menu
      var collapseMenu = function () {
        if (jQuery(".navbar-collapse.collapse.in").length > 0) {
          jQuery(".navbar-collapse.collapse.in").each(function () {
            jQuery(this).parent().find(".navbar-toggle").click();
          });
        }

        if (screen.availWidth < 1920) {
          jQuery(".navbar").addClass("side-left");
          var $submenu = jQuery(".navbar li .sub-menu ul");
        }
      };

      //Resize window
      jQuery(window).on("resize", function () {
        collapseMenu();
      });

      jQuery(window).on("scroll", function () {
        collapseMenu();
      });

      //Create floating navigation bar
      if (Lululimar_Options.navigation === "sticky") {
        jQuery(window).on("scroll", function () {
          var pos = jQuery(window).scrollTop();

          if (pos >= 100) {
            jQuery(".navbar").addClass("floating slide-down");
          } else {
            jQuery(".navbar").removeClass("floating slide-down");
          }
          if (pos >= 60) {
            jQuery(".sticky").addClass("in");
          } else {
            jQuery(".sticky").removeClass("in");
          }
        });
      } else {
        //Fixed menu
        jQuery(".navbar").addClass("fixed-top");
      }

      //Scroll to anchor links
      jQuery("a[href^=\\#]").on("click", function (e) {
        if (
          jQuery(this).attr("href") !== "#" &&
          !jQuery(e.target).parent().parent().is(".navbar-nav") &&
          !jQuery(this).attr("data-toggle")
        ) {
          jQuery(document).scrollTo(
            jQuery(this).attr("href"),
            Lululimar_Options.scrollSpeed,
            { offset: { top: 65, left: 0 } }
          );
          e.preventDefault();
        }
      });

      //Navigation
      jQuery(document).ready(function () {
        let offset = 65;
        if (jQuery(window).width() < 768) offset = 55;
        jQuery(".navbar-nav").onePageNav({
          currentClass: "active",
          changeHash: false,
          scrollSpeed: Lululimar_Options.scrollSpeed,
          scrollOffset: offset,
          scrollThreshold: 0.5,
          filter: "li a[href^=\\#]",
          begin: function () {
            collapseMenu();
          },
        });
      });

      if (document.location.hash && Lululimar_Options.loader) {
        if (!/\?/.test(document.location.hash)) {
          jQuery(window).on("load", function () {
            jQuery(window).scrollTo(document.location.hash, 0, {
              offset: { top: -65, left: 0 },
            });
          });
        }
      }

      //To top
      jQuery("footer .to-top").on("click", function () {
        jQuery(window).scrollTo(jQuery("body"), 1500, {
          offset: { top: 0, left: 0 },
        });
      });
    },

    //Intro
    intro: function () {
      if (jQuery("#intro").length === 0) {
        return;
      }

      var $intro = jQuery("#intro"),
        useImages = false,
        useVideo = false,
        $elements;

      //Vertical Align Content
      var verticalAlignContent = function () {
        var contentH = $intro.find(".content").outerHeight(),
          windowH = jQuery(window).height(),
          value = Math.floor((windowH - contentH) / 2);

        if (jQuery("#wpadminbar").length > 0) {
          var barH = jQuery("#wpadminbar").height();
          value -= barH;
        }

        $intro.find(".content").css({ marginTop: value });
      };

      //Magic mouse
      var magicMouse = function () {
        var mouseOpacity = 1 - jQuery(document).scrollTop() / 400;
        if (mouseOpacity < 0) {
          mouseOpacity = 0;
        }
        $intro.find(".mouse").css({ opacity: mouseOpacity });
      };

      if (!Lululimar_Options.animations) {
        $intro.find(".wow").removeClass("wow");
      }

      jQuery(window).on("resize", function () {
        verticalAlignContent();
      });

      jQuery(window).on("load", function () {
        verticalAlignContent();
        magicMouse();
      });

      jQuery(window).on("scroll", function () {
        magicMouse();
      });

      if ($intro.data("type") === "slideshow") {
        useImages = true;

        var contentListShow = function ($that, $contentList, index) {
          var $current;

          if (!$contentList) {
            $contentList = $intro;
            $current = $contentList;
          } else {
            $current = $contentList.find(
              "> div.single-slide[data-index=" + index + "]"
            );
          }

          $current.show();
          verticalAlignContent();

          var $elements = $current.find(".animate");

          if ($elements.length > 0) {
            $elements.removeClass("animated");
            $elements.removeAttr("style");

            new WOW({ boxClass: "animate" }).init();
          }
        };

        var contentListHide = function ($that, $contentList, onComplete) {
          if ($contentList) {
            var $current = $contentList.find("> div.single-slide:visible");
            if (typeof $current !== "undefined") {
              $contentList.find("> div.single-slide").hide();
            }
          }

          if (onComplete && typeof onComplete === "function") {
            onComplete();
          }
        };

        var $imagesList = $intro.find($intro.data("images")),
          $contentList = $intro.data("content")
            ? $intro.find($intro.data("content"))
            : false,
          changeContent = $contentList !== false ? true : false,
          $toLeft = $intro.data("to-left")
            ? $intro.find($intro.data("to-left"))
            : false,
          $toRight = $intro.data("to-right")
            ? $intro.find($intro.data("to-right"))
            : false,
          delay =
            parseInt($imagesList.data("delay"), 10) > 0
              ? parseInt($imagesList.data("delay"), 10) * 1000
              : 10000,
          images = [];

        $intro.data("delay", parseInt($imagesList.data("delay"), 10));

        $imagesList.hide().prependTo($intro);
        $intro.find(".single-slide").appendTo($intro.find(".content"));

        if ($toLeft) {
          $toLeft.appendTo($intro.find(".content"));
        }

        if ($toRight) {
          $toRight.appendTo($intro.find(".content"));
        }

        $intro.find(".vc_row").remove();

        $imagesList.find("> img").each(function (index) {
          images.push({ src: jQuery(this).attr("src") });
          jQuery(this).attr("data-index", index);
        });

        if (changeContent) {
          $contentList.find("> div.single-slide").hide();
          $contentList.find("> div.single-slide").each(function (index) {
            jQuery(this).attr("data-index", index);
          });
        }

        var slideshowTimeout = false,
          slideshowCurrent = 0,
          slideshowIsFirst = true;

        var slideshowChange = function ($that, index) {
          if (index >= images.length) {
            index = 0;
          } else if (index < 0) {
            index = images.length - 1;
          }

          slideshowCurrent = index;

          var isFirst = $that.find(".image").length === 0 ? true : false;

          if (isFirst) {
            jQuery("<div />")
              .css({
                backgroundImage: "url('" + images[index].src + "')",
                backgroundRepeat: "no-repeat",
              })
              .addClass("image")
              .appendTo(".slider");
          } else {
            jQuery("<div />")
              .css({
                backgroundImage: "url('" + images[index].src + "')",
                backgroundRepeat: "no-repeat",
                opacity: 0,
              })
              .addClass("image")
              .appendTo(".slider");

            setTimeout(function () {
              $that.find(".image:last-child").css({ opacity: 1 });
              setTimeout(function () {
                $that.find(".image:first-child").remove();
              }, 1500);
            }, 100);
          }

          if ($contentList || slideshowIsFirst) {
            contentListHide($that, $contentList, function () {
              contentListShow($that, $contentList, index);
            });
          }

          slideshowIsFirst = false;

          clearTimeout(slideshowTimeout);

          slideshowTimeout = setTimeout(function () {
            slideshowNext($that);
          }, delay);
        };

        var slideshowCreate = function () {
          jQuery("<div />").addClass("slider fullscreen").prependTo("body");

          jQuery(window).on("load", function () {
            $imagesList.waitForImages(function () {
              slideshowChange(jQuery(".slider"), 0);
            });
          });
        };

        var slideshowNext = function ($slider) {
          slideshowChange($slider, slideshowCurrent + 1);
        };

        var slideshowPrev = function ($slider) {
          slideshowChange($slider, slideshowCurrent - 1);
        };

        slideshowCreate();

        if ($toLeft !== false && $toRight !== false) {
          $toLeft.on("click", function (e) {
            slideshowPrev($(".slider"));
            e.preventDefault();
          });

          $toRight.on("click", function (e) {
            slideshowNext($(".slider"));
            e.preventDefault();
          });
        }
      }
    },

    //Portfolio
    portfolio: function () {
      if (jQuery(".portfolio-item").length === 0) {
        return;
      }

      var that = this;

      var calculatePortfolioItems = function () {
        var sizes = { lg: 4, md: 4, sm: 4, xs: 2 },
          $that = jQuery(".portfolio-items"),
          w = jQuery(window).width(),
          onLine = 0,
          value = 0;

        if ($that.attr("data-on-line-lg") > 0) {
          sizes.lg = parseInt($that.attr("data-on-line-lg"), 10);
        }
        if ($that.attr("data-on-line-md") > 0) {
          sizes.md = parseInt($that.attr("data-on-line-md"), 10);
        }
        if ($that.attr("data-on-line-sm") > 0) {
          sizes.sm = parseInt($that.attr("data-on-line-sm"), 10);
        }
        if ($that.attr("data-on-line-xs") > 0) {
          sizes.xs = parseInt($that.attr("data-on-line-xs"), 10);
        }

        //New width
        if (w <= 767) {
          onLine = sizes.xs;
        } else if (w >= 768 && w <= 991) {
          onLine = sizes.sm;
        } else if (w >= 992 && w <= 1199) {
          onLine = sizes.md;
        } else {
          onLine = sizes.lg;
        }

        value = Math.floor(w / onLine);

        //Portfolio image
        var $img = jQuery(".portfolio-item img");

        if ($img.prop("complete")) {
          var $item = $img.closest(".portfolio-item"),
            width = $img.width(),
            height = $img.height();

          height = (height * value) / width;

          $item.css({ width: value + "px", height: height + "px" });
        }
      };

      jQuery(window).on("resize", function () {
        calculatePortfolioItems();
      });

      jQuery(window).on("load", function () {
        calculatePortfolioItems();

        //Isotope
        jQuery(".portfolio-items").isotope({
          itemSelector: ".portfolio-item",
          layoutMode: "fitRows",
        });

        var $items = jQuery(".portfolio-items").isotope();

        //Filter items on button click
        jQuery(".portfolio-filters").on("click", "span", function () {
          var filter = jQuery(this).data("filter");
          $items.isotope({ filter: filter });
        });

        jQuery(".portfolio-filters").on("click", "span", function () {
          jQuery(this).addClass("active").siblings().removeClass("active");
        });
      });
    },

    //Popup video
    popupVideo: function () {
      if (jQuery(".popup-video").length === 0) {
        return;
      }

      jQuery(".popup-video").magnificPopup({
        type: "iframe",
        preloader: true,
      });
    },

    //Parallax Sections
    parallax: function () {
      if (jQuery(".parallax").length === 0) {
        return;
      }

      jQuery(window).on("load", function () {
        jQuery(".parallax").each(function () {
          if (jQuery(this).attr("data-image")) {
            jQuery(this).parallax("50%", 0.5);
            jQuery(this).css({
              backgroundImage: "url(" + jQuery(this).data("image") + ")",
            });
          }
        });
      });
    },

    //Short codes
    shortCodes: function () {
      //Counters
      if (jQuery(".number-count").length > 0) {
        jQuery(".number-count").counterUp({
          delay: 4,
          time: 500,
        });
      }

      //Clients
      if (jQuery(".clients-slider").length > 0) {
        jQuery(".clients-slider").owlCarousel({
          autoplay: 3000,
          autoplaySpeed: 300,
          dots: false,
          responsive: {
            0: { items: 2 },
            480: { items: 3 },
            768: { items: 5 },
          },
        });
      }

      //Testimonials
      if (jQuery(".testimonial-carousel").length > 0) {
        jQuery(".testimonial-slider").append(jQuery(".single-block-text"));
        jQuery(".testimonial-nav").append(jQuery(".single-block-media"));

        jQuery(".testimonial-slider").slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          fade: true,
          asNavFor: ".testimonial-nav",
        });

        jQuery(".testimonial-nav").slick({
          slidesToShow: 5,
          slidesToScroll: 1,
          asNavFor: ".testimonial-slider",
          dots: false,
          centerMode: true,
          focusOnSelect: true,
          variableWidth: false,
          arrows: false,
          responsive: [
            {
              breakpoint: 991,
              settings: {
                slidesToShow: 3,
              },
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
              },
            },
          ],
        });
      }
    },
  };

  //Initialize
  $.Lululimar_Theme.init();
})(jQuery);
