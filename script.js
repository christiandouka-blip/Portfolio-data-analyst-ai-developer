(function () {
    'use strict';

    /* =============================================
       Enable JS-driven reveal styles
       (CSS gates the initial hidden state behind
       html.js-enabled to avoid a no-JS broken view)
       ============================================= */
    document.documentElement.classList.add('js-enabled');

    /* =============================================
       NAV SCROLL BEHAVIOR
       Adds .scrolled to #siteNav past 60px
       ============================================= */
    var nav = document.getElementById('siteNav');
    var SCROLL_THRESHOLD = 60;
    var scrollTicking = false;

    function updateNavState() {
        if (window.pageYOffset > SCROLL_THRESHOLD) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        scrollTicking = false;
    }

    function onScroll() {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateNavState);
            scrollTicking = true;
        }
    }

    if (nav) {
        window.addEventListener('scroll', onScroll, { passive: true });
        updateNavState();
    }

    /* =============================================
       REVEAL ANIMATIONS
       Staggered delays per reveal sibling group,
       toggled via IntersectionObserver
       ============================================= */
    var revealElements = document.querySelectorAll('.reveal');
    var STAGGER_MS = 110;

    for (var i = 0; i < revealElements.length; i++) {
        var el = revealElements[i];
        var parent = el.parentElement;
        if (!parent) continue;

        var siblings = [];
        for (var j = 0; j < parent.children.length; j++) {
            if (parent.children[j].classList.contains('reveal')) {
                siblings.push(parent.children[j]);
            }
        }

        var index = siblings.indexOf(el);
        if (index > 0) {
            el.style.transitionDelay = (index * STAGGER_MS) + 'ms';
        }
    }

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries, obs) {
            for (var k = 0; k < entries.length; k++) {
                var entry = entries[k];
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            }
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -8% 0px'
        });

        for (var m = 0; m < revealElements.length; m++) {
            observer.observe(revealElements[m]);
        }
    } else {
        for (var n = 0; n < revealElements.length; n++) {
            revealElements[n].classList.add('is-visible');
        }
    }

})();
