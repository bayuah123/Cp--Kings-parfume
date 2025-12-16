(function ($) {
    "use strict";

    // Inisialisasi AOS (Animate On Scroll)
    AOS.init({
        duration: 1000, // Durasi animasi dalam ms
        once: true, // Animasi hanya terjadi sekali saat muncul
        easing: 'ease-out-quart', // Gaya easing
        offset: 100, // Offset sebelum animasi dimulai
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1000, 'easeInOutExpo'); // Gunakan easing yang halus
        return false;
    });

    // Smooth scrolling untuk anchor links di navbar
    $('.navbar-nav a').on('click', function(event) {
        var hash = this.hash;
        if (hash) {
            event.preventDefault();
            var target = $(hash);
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 75 // Offset untuk navbar tetap
                }, 1000, 'easeInOutExpo');
            }
        }
    });

    // Perbarui navbar active saat scroll
    $(window).on('scroll', function() {
        var scrollPos = $(this).scrollTop();
        var windowHeight = $(this).height();
        var sections = $('section[id]'); // Ambil semua section dengan id

        sections.each(function() {
            var top = $(this).offset().top - 100; // Sesuaikan offset
            var bottom = top + $(this).outerHeight();

            if (scrollPos >= top && scrollPos <= bottom) {
                var id = $(this).attr('id');
                $('.navbar-nav a').removeClass('active');
                $('.navbar-nav a[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // Optional: Tambahkan indikator scroll (jika elemen #scrollIndicator ditambahkan di HTML)
    /*
    $(window).on('scroll', function() {
        var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        var scrolled = (winScroll / height) * 100;
        document.getElementById("scrollIndicator").style.width = scrolled + "%";
    });
    */

})(jQuery);