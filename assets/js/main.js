/* Virginia Winery Rides — main.js */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Winery data — curated Loudoun County favorites
     ------------------------------------------------------------------ */
  var WINERIES = [
    '8 Chains North Winery',
    '868 Estate Vineyards',
    '50 West Vineyards',
    'The Barns at Hamilton Station Vineyards',
    'Bluemont Vineyard',
    'Boxwood Estate Winery',
    'Breaux Vineyards',
    'Cana Vineyards & Winery',
    'Casanel Vineyards & Winery',
    'Chrysalis Vineyards',
    'Corcoran Vineyards & Cider',
    "Creek's Edge Winery",
    'Crimson Lane Vineyards',
    'Doukénie Winery',
    'Dry Mill Vineyards & Winery',
    'Fabbioli Cellars',
    'Fleetwood Farm Winery',
    'Greenhill Winery & Vineyards',
    'Hiddencroft Vineyards',
    'Hillsborough Vineyards',
    'Kalero Vineyard',
    'Lost Creek Winery',
    'Loudoun Valley Vineyards',
    'Notaviva Vineyards',
    'Otium Cellars',
    "Quattro Goomba's Winery",
    'Stone Tower Winery',
    'Sunset Hills Vineyard',
    'Tarara Winery',
    'Two Twisted Posts Winery',
    'Walsh Family Wine',
    'Williams Gap Vineyard',
    'Willowcroft Farm Vineyards',
    'The Wine Reserve at Waterford',
    'Zephaniah Farm Vineyard'
  ];
  var UNSURE_OPTION = 'Not sure yet — recommend for me!';

  /* Render the visible winery list */
  var wineryList = document.getElementById('winery-list');
  if (wineryList) {
    WINERIES.forEach(function (name) {
      var li = document.createElement('li');
      li.textContent = name;
      wineryList.appendChild(li);
    });
  }

  /* Populate the three booking dropdowns */
  var selects = document.querySelectorAll('[data-winery-select]');
  selects.forEach(function (select) {
    var placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select a winery…';
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);
    WINERIES.concat([UNSURE_OPTION]).forEach(function (name) {
      var opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      select.appendChild(opt);
    });
  });

  /* ------------------------------------------------------------------
     Header scroll state
     ------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mainNav.addEventListener('click', function (e) {
    if (e.target.closest('a') && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
      navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------
     Scroll reveals, image clip reveals, vine divider draw
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  var imgReveals = document.querySelectorAll('.img-reveal');
  var vine = document.querySelector('.vine-divider');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    imgReveals.forEach(function (el) { el.classList.add('revealed'); });
    if (vine) vine.classList.add('animate');
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });

    var imgObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          imgObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    imgReveals.forEach(function (el) { imgObserver.observe(el); });

    if (vine) {
      var vineObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            vine.classList.add('animate');
            vineObserver.disconnect();
          }
        });
      }, { threshold: 0.4 });
      vineObserver.observe(vine);
    }
  }

  /* ------------------------------------------------------------------
     Count-up stats
     ------------------------------------------------------------------ */
  var statNums = document.querySelectorAll('.stat-num');
  function runCountUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1500;
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCountUp(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    statNums.forEach(function (el) { statsObserver.observe(el); });
  } else {
    statNums.forEach(runCountUp);
  }

  /* ------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------ */
  document.querySelectorAll('.acc-head').forEach(function (head) {
    head.addEventListener('click', function () {
      var expanded = head.getAttribute('aria-expanded') === 'true';
      var body = head.parentElement.querySelector('.acc-body');
      if (expanded) {
        head.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = '0px';
      } else {
        head.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------
     Booking form — validation + AJAX submit (FormSubmit)
     ------------------------------------------------------------------ */
  var form = document.getElementById('booking-form');
  var status = document.getElementById('form-status');

  function setInvalid(fieldId, errId, invalid) {
    var field = document.getElementById(fieldId);
    var err = document.getElementById(errId);
    field.closest('.field').classList.toggle('invalid', invalid);
    err.hidden = !invalid;
    return !invalid;
  }

  function validate() {
    var ok = true;
    var name = document.getElementById('f-name').value.trim();
    var email = document.getElementById('f-email').value.trim();
    var phone = document.getElementById('f-phone').value.trim();
    ok = setInvalid('f-name', 'err-name', name.length === 0) && ok;
    ok = setInvalid('f-email', 'err-email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && ok;
    ok = setInvalid('f-phone', 'err-phone', phone.replace(/\D/g, '').length < 7) && ok;
    ok = setInvalid('f-winery-1', 'err-winery-1', !document.getElementById('f-winery-1').value) && ok;
    ok = setInvalid('f-winery-2', 'err-winery-2', !document.getElementById('f-winery-2').value) && ok;
    ok = setInvalid('f-winery-3', 'err-winery-3', !document.getElementById('f-winery-3').value) && ok;
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    if (!validate()) {
      status.textContent = 'Please complete the highlighted fields above.';
      status.classList.add('error');
      var firstInvalid = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var payload = {
      _subject: 'New Winery Tour Booking — Virginia Winery Rides',
      _template: 'table',
      _captcha: 'false',
      _honey: form.elements['_honey'].value,
      name: form.elements['name'].value.trim(),
      email: form.elements['email'].value.trim(),
      phone: form.elements['phone'].value.trim(),
      preferred_date: form.elements['preferred_date'].value || 'Flexible',
      group_size: form.elements['group_size'].value || 'Not specified',
      first_winery: form.elements['first_winery'].value,
      second_winery: form.elements['second_winery'].value,
      third_winery: form.elements['third_winery'].value,
      notes: form.elements['notes'].value.trim() || '—'
    };

    form.classList.add('loading');

    var controller = new AbortController();
    var timeoutId = setTimeout(function () { controller.abort(); }, 15000);

    fetch('https://formsubmit.co/ajax/support@rameyintech.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(function () {
        clearTimeout(timeoutId);
        form.classList.remove('loading');
        form.reset();
        form.querySelectorAll('.field.invalid').forEach(function (f) { f.classList.remove('invalid'); });
        status.textContent = 'Thank you! Your booking request has been sent — we\u2019ll confirm your driver and route by email shortly.';
        status.classList.add('success');
        status.focus && status.focus();
      })
      .catch(function () {
        clearTimeout(timeoutId);
        form.classList.remove('loading');
        status.innerHTML = 'Sorry, something went wrong sending your request. Please try again, or email us directly at <a href="mailto:support@rameyintech.com">support@rameyintech.com</a>.';
        status.classList.add('error');
      });
  });

  /* Clear error state as the user fixes fields */
  form.addEventListener('input', function (e) {
    var field = e.target.closest('.field');
    if (field && field.classList.contains('invalid')) {
      field.classList.remove('invalid');
      var err = field.querySelector('.field-error');
      if (err) err.hidden = true;
    }
  });
})();
