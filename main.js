/* ============================================================
   LUXE FASHION — main.js
   Premium Clothing Brand Website Scripts
   Requires: jQuery 3.7+, Bootstrap 5.3+
   ============================================================ */

$(function () {

  /* ──────────────────────────────────────────
     1. HAMBURGER / NAVBAR TOGGLE
  ─────────────────────────────────────────── */
  $('#hamburgerBtn').on('click', function () {
    $('#hamburger').toggleClass('open');
  });

  // Close nav menu when a nav-link is clicked (mobile)
  $('.nav-link').on('click', function () {
    if ($('#navbarNav').hasClass('show')) {
      $('#hamburger').removeClass('open');
      const collapseEl = document.getElementById('navbarNav');
      const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
      if (bsCollapse) bsCollapse.hide();
    }
  });

  /* ──────────────────────────────────────────
     2. CATEGORY FILTER (Fadeout / Fadein)
  ─────────────────────────────────────────── */
  $('.cat-btn').on('click', function () {
    const filter = $(this).data('filter');

    // Update active state
    $('.cat-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'all') {
      $('.product-item').fadeIn(400);
    } else {
      $('.product-item').each(function () {
        const cat = $(this).data('cat');
        cat === filter ? $(this).fadeIn(400) : $(this).fadeOut(200);
      });
    }
  });

  /* ──────────────────────────────────────────
     3. SIZE DOT SELECTOR
  ─────────────────────────────────────────── */
  $(document).on('click', '.size-dot', function () {
    // Remove active from siblings in same swatch group
    $(this).closest('.size-swatches').find('.size-dot').removeClass('active');
    $(this).addClass('active');
  });

  /* ──────────────────────────────────────────
     4. WISHLIST HEART TOGGLE
  ─────────────────────────────────────────── */
  $(document).on('click', '.wishlist-btn', function (e) {
    e.stopPropagation(); // prevent card click bubbling
    const $icon = $(this).find('i');
    $(this).toggleClass('active');
    $icon.toggleClass('fa-regular fa-solid');
  });

  /* ──────────────────────────────────────────
     5. ADD TO CART — TOAST NOTIFICATION
  ─────────────────────────────────────────── */
  // Expose globally so inline onclick="addToCart(this)" works
  window.addToCart = function (btn) {
    const toastEl = document.getElementById('cartToast');
    const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
    toast.show();
  };

  /* ──────────────────────────────────────────
     6. CONTACT FORM VALIDATION
  ─────────────────────────────────────────── */

  // Field validation rules
  const formFields = [
    { id: '#fname',     minLen: 3 },
    { id: '#femail',    isEmail: true },
    { id: '#fphone',    pattern: /^[0-9+\s\-]{10,15}$/ },
    { id: '#fcategory'  },
    { id: '#fmessage',  minLen: 10 }
  ];

  // Helper — validate a single field value
  function validateField(fieldRule, value) {
    if (!value) return false;
    if (fieldRule.minLen   && value.length < fieldRule.minLen)         return false;
    if (fieldRule.isEmail  && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return false;
    if (fieldRule.pattern  && !fieldRule.pattern.test(value))          return false;
    return true;
  }

  // Submit handler — validate all fields
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    let allValid = true;

    formFields.forEach(function (rule) {
      const $el  = $(rule.id);
      const val  = $el.val().trim();
      const ok   = validateField(rule, val);

      $el.toggleClass('is-invalid', !ok).toggleClass('is-valid', ok);
      if (!ok) allValid = false;
    });

    if (allValid) {
      const $btn = $(this).find('.btn-submit');

      // Show success state
      $btn.html('<i class="fa-solid fa-check me-2"></i>Message Sent!')
          .css('background', 'linear-gradient(135deg,#2d6a4f,#1b4332)');

      // Reset after 3 seconds
      setTimeout(function () {
        $btn.html('Send Message <i class="fa-solid fa-paper-plane ms-2"></i>')
            .css('background', '');
        $('#contactForm')[0].reset();
        $('#contactForm input, #contactForm textarea, #contactForm select')
          .removeClass('is-valid is-invalid');
      }, 3000);
    }
  });

  // Real-time validation as user types
  $('#contactForm input, #contactForm textarea, #contactForm select')
    .on('input change', function () {
      const $el  = $(this);
      const val  = $el.val().trim();
      const id   = $el.attr('id');

      // Don't show error on empty untouched field
      if (!val) { $el.removeClass('is-valid is-invalid'); return; }

      // Match field to its rule
      const rule = formFields.find(f => f.id === '#' + id);
      if (!rule) return;

      const ok = validateField(rule, val);
      $el.toggleClass('is-invalid', !ok).toggleClass('is-valid', ok);
    });

  /* ──────────────────────────────────────────
     7. SCROLL TO TOP BUTTON
  ─────────────────────────────────────────── */
  $(window).on('scroll', function () {
    $('#scrollTop').toggle($(this).scrollTop() > 400);
  });

  $('#scrollTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  /* ──────────────────────────────────────────
     8. SCROLL REVEAL — IntersectionObserver
  ─────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        // Staggered delay per card
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card-appear').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ──────────────────────────────────────────
     9. 3D MOUSE-TILT ON PRODUCT CARDS
  ─────────────────────────────────────────── */
  $(document).on('mousemove', '.product-card', function (e) {
    const card = $(this);
    const rect = this.getBoundingClientRect();

    const x = e.clientX - rect.left  - rect.width  / 2;
    const y = e.clientY - rect.top   - rect.height / 2;

    // Cap rotation at ±10 degrees
    const rotX = -(y / rect.height) * 10;
    const rotY =  (x / rect.width)  * 10;

    card.css(
      'transform',
      `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`
    );
  });

  // Reset card on mouse leave
  $(document).on('mouseleave', '.product-card', function () {
    $(this).css('transform', '');
  });

  /* ──────────────────────────────────────────
     10. NEWSLETTER SUBSCRIBE (Footer)
  ─────────────────────────────────────────── */
  // Minimal inline feedback for newsletter input
  $('footer .input-group button').on('click', function () {
    const $input = $(this).closest('.input-group').find('input[type="email"]');
    const val    = $input.val().trim();

    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      $input.css('border-color', '#e63946');
      setTimeout(function () { $input.css('border-color', ''); }, 2000);
      return;
    }

    // Success feedback
    const $btn = $(this);
    $btn.text('Subscribed ✓').css({ background: '#2d6a4f', cursor: 'default' });
    $input.val('').attr('disabled', true).css('opacity', '0.5');
  });

});
