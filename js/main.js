/* ==========================================================================
   SpMax Gym Custom Script
   ========================================================================== */

   (function($) {
    "use strict";

    // 1. Preloader
    $(window).on('load', function() {
        $('#preloader').fadeOut('slow', function() {
            $(this).remove();
        });
    });

    // 2. Sticky Navbar & Back to Top
    $(window).on('scroll', function() {
        var scroll = $(window).scrollTop();
        
        // Navbar
        if (scroll >= 100) {
            $(".navbar").addClass("scrolled");
        } else {
            $(".navbar").removeClass("scrolled");
        }
        
        // Back to top button
        if (scroll >= 300) {
            $('.back-to-top').addClass('active');
        } else {
            $('.back-to-top').removeClass('active');
        }
    });

    // 3. Smooth Scrolling for back to top
    $('.back-to-top').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 800);
    });

    // 4. On-Scroll Reveal Animation
    function reveal() {
        var reveals = $('.on-scroll-fade');
        var windowHeight = $(window).height();
        var elementVisible = 100;
        
        reveals.each(function() {
            var elementTop = $(this).offset().top - $(window).scrollTop();
            
            if (elementTop < windowHeight - elementVisible) {
                $(this).addClass("visible");
            }
        });
    }

    $(window).on("scroll", reveal);
    
    // Trigger once on load
    $(document).ready(function() {
        setTimeout(reveal, 500);
        
        // Add form submission prevent default for newsletter
        $('.newsletter-form').on('submit', function(e) {
            e.preventDefault();
            alert("Thank you for subscribing parameter!");
            $(this).find('input').val('');
        });
    });

})(jQuery);
