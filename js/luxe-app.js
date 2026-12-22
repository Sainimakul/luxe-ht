/* ==========================================================================
   LUXE — Kinetic Luxury Motion Engine & Step-by-Step Booking Drawer
   Created for Aaina Saini (aainasaini@gmail.com)
   ========================================================================== */
(function () {
  'use strict';

  const CONFIG = {
    brandName: 'LUXE',
    creatorName: 'Aaina Saini',
    recipientEmail: 'aainasaini@gmail.com',
    apiBase: '', // Same-origin when served via `node server.js`
    taxRate: 0.12
  };

  const HOTELS = [
    {
      id: 'aegean-cliff-villa',
      name: 'Lake Pichola Heritage Villa',
      location: 'Udaipur, Rajasthan',
      category: 'villa',
      price: 18500,
      image: 'images/hotel_feture_1.jpg',
      rooms: ['Lake View Suite', 'Private Plunge Villa', 'Royal Terrace Suite']
    },
    {
      id: 'bora-coastal-retreat',
      name: 'Morjim Coastal Retreat',
      location: 'North Goa, Goa',
      category: 'resort',
      price: 14000,
      image: 'images/hotel_feture_2.jpg',
      rooms: ['Palm Garden Room', 'Beachfront Suite', 'Poolside Bungalow']
    },
    {
      id: 'dmorvie-atelier',
      name: 'The Courtyard Atelier House',
      location: 'Jaipur, Rajasthan',
      category: 'boutique',
      price: 16500,
      image: 'images/hotel_feture_3.jpg',
      rooms: ['Haveli Courtyard Room', 'Arched Balcony Suite', 'Terrace Loft']
    },
    {
      id: 'terracotta-palm',
      name: 'Aravalli Stone House',
      location: 'Udaipur, Rajasthan',
      category: 'boutique',
      price: 12500,
      image: 'images/hotel_feture_2.jpg',
      rooms: ['Courtyard Queen', 'Heritage Suite', 'Hilltop Villa']
    },
    {
      id: 'solstice-bay-resort',
      name: 'Varkala Cliff Resort',
      location: 'Varkala, Kerala',
      category: 'resort',
      price: 21000,
      image: 'images/tab_img_4.jpg',
      rooms: ['Arabian Sea Deluxe', 'Cliff Swim-Up Suite', 'Private Bay Residence']
    },
    {
      id: 'casa-saffron',
      name: 'Saffron Sand Sanctuary',
      location: 'Jodhpur, Rajasthan',
      category: 'villa',
      price: 17500,
      image: 'images/hotel_feture_1.jpg',
      rooms: ['Sandstone Suite', 'Garden Plunge Villa', 'Mehrangarh View Villa']
    },
    {
      id: 'azure-olive-estate',
      name: 'Misty Coffee Estate',
      location: 'Coorg, Karnataka',
      category: 'villa',
      price: 15800,
      image: 'images/slider3.jpg',
      rooms: ['Estate Junior Suite', 'Plantation Villa', 'Master Courtyard House']
    },
    {
      id: 'maris-dune-hotel',
      name: 'Alappuzha Lagoon House',
      location: 'Alleppey, Kerala',
      category: 'boutique',
      price: 13500,
      image: 'images/hotel_feture_3.jpg',
      rooms: ['Backwater King', 'Lagoon Suite', 'Panoramic Pavilion']
    },
    {
      id: 'cypress-horizon',
      name: 'Himalayan Cedar Resort',
      location: 'Rishikesh, Uttarakhand',
      category: 'resort',
      price: 16000,
      image: 'images/tab_img_3.jpg',
      rooms: ['Valley Classic', 'Cedar Suite', 'Grand River Villa']
    }
  ];

  const ARTICLES = {
    '1': {
      title: 'Designing Slow Mornings by Lake Pichola',
      category: 'Architecture',
      date: '14 May',
      readTime: '5 min read',
      image: 'images/image-1.jpg',
      paragraphs: [
        'Every curve of our whitewashed Udaipur suites is shaped to soften the desert sun. Hand-troweled lime plaster (araish) stays cool through the afternoon and glows softly at dusk, letting natural daylight lead every room.',
        'Rather than busy hotel lobbies, each residence opens toward quiet sandstone courtyards shaded by frangipani and neem trees. Breakfast arrives whenever you wake — flaky parathas, fresh Alphonso mango, forest honey, and filter coffee laid out on stone.',
        'When architecture steps back and leaves room for lake breeze and birdsong, a three-night stay begins to feel effortlessly unhurried.'
      ]
    },
    '2': {
      title: 'Seasonal Harvest Table at the LUXE Kitchen',
      category: 'Culinary',
      date: '02 Jun',
      readTime: '4 min read',
      image: 'images/image-2.jpg',
      paragraphs: [
        'This season marks our regional harvest table, sourcing heirloom millets, wild kokum, saffron, coastal spices, and organic produce from family farms across Rajasthan, Goa, and Kerala.',
        'Each evening, our courtyard menu shifts with local ingredients. Pair wood-fired flatbreads and spiced coastal catch with crisp house botanical coolers poured right at sunset.',
        'Private chef tastings can be arranged directly through the special requests note inside your booking drawer.'
      ]
    },
    '3': {
      title: 'A Quiet Guide to Backwaters, Coves & Trails',
      category: 'Travel',
      date: '19 Jun',
      readTime: '6 min read',
      image: 'images/image-3.jpg',
      paragraphs: [
        'Beat the midday heat by setting out along Varkala cliff paths or Lake Pichola ghats just after sunrise. By seven in the morning, the water turns mirror-calm and the air carries jasmine and sea salt.',
        'Our resident hosts curate half-day wooden shikara rides, Goan cove picnics, and guided Aravalli ridge walks complete with hand-woven cotton towels and packed tiffins.',
        'Ask our team to reserve a golden-hour excursion when finalizing your stay dates.'
      ]
    },
    '4': {
      title: 'The Stone Spa Ritual: Ayurveda & Botanicals',
      category: 'Wellness',
      date: '04 Jul',
      readTime: '4 min read',
      image: 'images/image-4.jpg',
      paragraphs: [
        'Set inside cool vaulted limestone, the LUXE Spa pairs warm mineral soak basins with cold-pressed sesame, sandalwood, vetiver, and Himalayan cedarwood oils.',
        'Our signature ninety-minute ritual combines gentle herbal poultices with slow restorative bodywork tailored to undo long travel days.',
        'Private evening candlelit sessions are available for couples between 7 PM and 10 PM.'
      ]
    },
    '5': {
      title: 'Inside the Handloom & Ceramic Craft of Our Suites',
      category: 'Design',
      date: '21 Jul',
      readTime: '5 min read',
      image: 'images/image-5.jpg',
      paragraphs: [
        'Every carafe, kulhad cup, and lamp base inside a LUXE suite is wheel-thrown in small batches by independent potters in Jaipur and Pondicherry.',
        'Breathable khadi and hand-loomed cotton linens soften with every wash and stay crisp through warm Indian nights, paired with reclaimed teak and cane accents.',
        'Guests who fall in love with a piece can request direct artisan commissions through our front desk.'
      ]
    },
    '6': {
      title: 'Golden Hour Gatherings: Courtyard Music at Dusk',
      category: 'Culture',
      date: '09 Aug',
      readTime: '3 min read',
      image: 'images/image-6.jpg',
      paragraphs: [
        'Every Thursday and Sunday evening, brass diyas and floating lanterns shimmer across the pool while acoustic sitar, flute, and warm vinyl sets play beneath the stars.',
        'The bar pours botanical aperitifs infused with gondhoraj lime, basil, and smoked jaggery — best enjoyed barefoot on the stone steps as dusk settles.',
        'Reserve a courtyard table ahead of arrival to guarantee front-row sunset views.'
      ]
    }
  };

  /* ----------------------------------------------------------------------
     Helpers
  ---------------------------------------------------------------------- */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatDateShort(date) {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatDateISO(date) {
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function addDays(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }

  function diffNights(start, end) {
    if (!start || !end) return 0;
    return Math.max(0, Math.round((startOfDay(end) - startOfDay(start)) / 86400000));
  }

  function formatCurrency(val) {
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  function showToast(msg) {
    let toast = qs('.luxe-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'luxe-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  function findHotel(idOrName) {
    if (!idOrName) return HOTELS[0];
    const lower = String(idOrName).toLowerCase();
    return (
      HOTELS.find(h => h.id === idOrName) ||
      HOTELS.find(h => h.name.toLowerCase() === lower) ||
      HOTELS.find(h => h.name.toLowerCase().includes(lower)) ||
      HOTELS[0]
    );
  }

  /* ----------------------------------------------------------------------
     Page Curtain & Scroll Progress Injection
  ---------------------------------------------------------------------- */
  function initChrome() {
    if (!qs('.scroll-progress')) {
      const bar = document.createElement('div');
      bar.className = 'scroll-progress';
      document.body.prepend(bar);
    }

    if (!qs('.page-curtain')) {
      const curtain = document.createElement('div');
      curtain.className = 'page-curtain';
      curtain.setAttribute('aria-hidden', 'true');
      curtain.innerHTML =
        '<div class="curtain-panel"></div>' +
        '<div class="curtain-panel"></div>' +
        '<div class="curtain-panel"></div>' +
        '<div class="curtain-panel"></div>' +
        '<div class="curtain-panel"></div>';

      const brand = document.createElement('div');
      brand.className = 'curtain-brand';
      brand.setAttribute('aria-hidden', 'true');
      brand.innerHTML =
        '<div class="curtain-brand-word">LUXE</div>' +
        '<div class="curtain-brand-sub">Indian Luxury Sanctuaries</div>';

      document.body.prepend(brand);
      document.body.prepend(curtain);

      requestAnimationFrame(() => {
        setTimeout(() => {
          curtain.classList.add('is-revealed');
          const hero = qs('.hero');
          if (hero) hero.classList.add('is-ready');
        }, 180);
      });

      // Smooth curtain transition for internal page links
      qsa('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('http') ||
          link.target === '_blank' ||
          link.hasAttribute('data-open-booking')
        ) {
          return;
        }
        if (/\.html($|#|\?)/.test(href)) {
          link.addEventListener('click', e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            curtain.classList.remove('is-revealed');
            curtain.classList.add('is-leaving');
            setTimeout(() => {
              window.location.href = href;
            }, 620);
          });
        }
      });

      window.addEventListener('pageshow', e => {
        if (e.persisted) {
          curtain.classList.remove('is-leaving');
          curtain.classList.add('is-revealed');
        }
      });
    }
  }

  /* ----------------------------------------------------------------------
     Subtle Magnetic Pull on Buttons
  ---------------------------------------------------------------------- */
  function initCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    // Subtle magnetic pull on buttons
    qsa('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     Header Scroll State & Mobile Menu
  ---------------------------------------------------------------------- */
  function initHeader() {
    const header = qs('.site-header');
    const toggle = qs('.menu-toggle');
    const overlay = qs('.mobile-nav-overlay');

    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && overlay) {
      toggle.addEventListener('click', () => {
        const isOpen = overlay.classList.toggle('is-open');
        toggle.classList.toggle('is-active', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);
      });
      qsa('a, button', overlay).forEach(el => {
        el.addEventListener('click', () => {
          overlay.classList.remove('is-open');
          toggle.classList.remove('is-active');
          document.body.classList.remove('menu-open');
        });
      });
    }
  }

  /* ----------------------------------------------------------------------
     Kinetic Scroll Choreography (Progress, Parallax, Horizontal Strip, Marquee)
  ---------------------------------------------------------------------- */
  function initScrollChoreography() {
    const progress = qs('.scroll-progress');
    const marqueeTrack = qs('.marquee-track');
    const stripTrack = qs('.kinetic-strip-track');
    const stripSection = qs('.kinetic-strip-section');
    const stripViewport = qs('.kinetic-strip-viewport');
    const stripBarFill = qs('#strip-bar-fill');
    const stripCount = qs('#strip-count');
    const stripPrev = qs('#strip-prev');
    const stripNext = qs('#strip-next');
    const stripTiles = stripTrack ? qsa('.kinetic-tile', stripTrack) : [];
    const pageHeroBg = qs('.page-hero-bg');
    const heroBgLayers = qsa('.hero-slide-bg');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let maxShift = 0;
    let scrollRange = 1;

    function layoutStrip() {
      if (!stripTrack || !stripSection || !stripViewport) return;
      if (window.innerWidth <= 768) {
        stripSection.style.height = '';
        stripTrack.style.transform = '';
        maxShift = 0;
        return;
      }
      maxShift = Math.max(0, stripTrack.scrollWidth - stripViewport.clientWidth);
      scrollRange = Math.max(window.innerHeight * 0.85, maxShift + 220);
      stripSection.style.height = (window.innerHeight + scrollRange) + 'px';
    }

    function scrollToStripProgress(targetP) {
      if (!stripSection) return;
      const clamped = Math.min(1, Math.max(0, targetP));
      const top = stripSection.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + clamped * scrollRange, behavior: 'smooth' });
    }

    if (stripPrev && stripNext && stripTiles.length) {
      stripPrev.addEventListener('click', () => {
        const rect = stripSection.getBoundingClientRect();
        const p = scrollRange > 0 ? -rect.top / scrollRange : 0;
        scrollToStripProgress(p - 1 / Math.max(1, stripTiles.length - 1));
      });
      stripNext.addEventListener('click', () => {
        const rect = stripSection.getBoundingClientRect();
        const p = scrollRange > 0 ? -rect.top / scrollRange : 0;
        scrollToStripProgress(p + 1 / Math.max(1, stripTiles.length - 1));
      });
    }

    let ticking = false;

    function update() {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) {
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }

      if (reduced) return;

      // Subtle hero parallax
      if (scrollY < window.innerHeight * 1.2) {
        heroBgLayers.forEach(bg => {
          bg.style.translate = `0px ${scrollY * 0.22}px`;
        });
      }
      if (pageHeroBg && scrollY < window.innerHeight) {
        pageHeroBg.style.transform = `translateY(${scrollY * 0.24}px) scale(1.06)`;
      }

      // Scroll-linked marquee drift
      if (marqueeTrack) {
        const shift = -(scrollY * 0.26) % (marqueeTrack.scrollWidth / 2 || 1);
        marqueeTrack.style.transform = `translate3d(${shift}px, 0, 0)`;
      }

      // Pinned horizontal gallery track — shows every card 01 → 05 before unpinning
      if (stripTrack && stripSection && window.innerWidth > 768) {
        const rect = stripSection.getBoundingClientRect();
        const p = scrollRange > 0 ? Math.min(1, Math.max(0, -rect.top / scrollRange)) : 0;
        const x = -p * maxShift;
        stripTrack.style.transform = `translate3d(${x}px, 0, 0)`;
        if (stripBarFill) stripBarFill.style.transform = `scaleX(${Math.max(0.08, p)})`;
        if (stripCount && stripTiles.length) {
          const idx = Math.min(stripTiles.length, Math.max(1, Math.round(p * (stripTiles.length - 1)) + 1));
          stripCount.textContent = `0${idx} / 0${stripTiles.length}`;
        }
      }
    }

    layoutStrip();
    window.addEventListener('resize', () => {
      layoutStrip();
      update();
    });
    window.addEventListener('load', () => {
      layoutStrip();
      update();
    });
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ----------------------------------------------------------------------
     Intersection Reveals & Animated Counters
  ---------------------------------------------------------------------- */
  function initReveals() {
    const items = qsa('[data-reveal], [data-shutter]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(el => observer.observe(el));

    // Counters
    const counters = qsa('[data-count]');
    if (counters.length) {
      const cObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-count'));
            const decimals = (el.getAttribute('data-decimals') || 0) * 1;
            const duration = 1800;
            const start = performance.now();

            function step(now) {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 4);
              const val = target * eased;
              el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-US');
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            cObserver.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(c => cObserver.observe(c));
    }
  }

  /* ----------------------------------------------------------------------
     Card Subtle 3D Tilt Hover
  ---------------------------------------------------------------------- */
  function initTiltCards() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    qsa('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     Hero Slider (Home Page)
  ---------------------------------------------------------------------- */
  function initHeroSlider() {
    const hero = qs('.hero');
    if (!hero) return;

    const slides = qsa('.hero-slide', hero);
    const dots = qsa('.hero-dot', hero);
    const counter = qs('.hero-counter', hero);
    const prevBtn = qs('[data-hero-prev]', hero);
    const nextBtn = qs('[data-hero-next]', hero);
    const titleEl = qs('.hero-title', hero);
    const eyebrowEl = qs('.hero-eyebrow', hero);
    const copyEl = qs('.hero-copy', hero);
    const bookBtn = qs('.hero-book-btn', hero);

    if (!slides.length) return;
    let index = 0;
    let timer = null;

    function renderSlide(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle('is-active', idx === index));
      dots.forEach((d, idx) => {
        d.classList.remove('is-active');
        if (idx === index) {
          void d.offsetWidth;
          d.classList.add('is-active');
        }
      });

      const active = slides[index];
      if (counter) counter.textContent = `0${index + 1} / 0${slides.length}`;
      if (eyebrowEl && active.dataset.eyebrow) eyebrowEl.textContent = active.dataset.eyebrow;
      if (copyEl && active.dataset.copy) copyEl.textContent = active.dataset.copy;
      if (bookBtn && active.dataset.hotel) {
        bookBtn.setAttribute('data-open-booking', active.dataset.hotel);
        bookBtn.setAttribute('data-hotel', active.dataset.hotel);
      }
      if (titleEl && active.dataset.line1) {
        hero.classList.remove('is-ready');
        setTimeout(() => {
          titleEl.innerHTML =
            `<span class="line-mask"><span class="line-inner">${active.dataset.line1}</span></span>` +
            `<span class="line-mask"><span class="line-inner">${active.dataset.line2 || ''}</span></span>`;
          requestAnimationFrame(() => hero.classList.add('is-ready'));
        }, 120);
      }

      clearInterval(timer);
      timer = setInterval(() => renderSlide(index + 1), 6000);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(index + 1));
    dots.forEach((d, idx) => d.addEventListener('click', () => renderSlide(idx)));

    timer = setInterval(() => renderSlide(index + 1), 6000);
  }

  /* ----------------------------------------------------------------------
     Facilities Tabs, Hotel Filter Pills & FAQ Accordion
  ---------------------------------------------------------------------- */
  function initTabsAndFilters() {
    // Facilities Tabs
    const tabBtns = qsa('.tab-btn');
    const tabPanels = qsa('.tab-panel');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.toggle('is-active', b === btn));
        tabPanels.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-panel') === target));
      });
    });

    // Hotel category filters
    const filterPills = qsa('.filter-pill');
    const cards = qsa('.hotel-card[data-category]');
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const cat = pill.getAttribute('data-filter');
        filterPills.forEach(p => p.classList.toggle('is-active', p === pill));
        cards.forEach(card => {
          const match = cat === 'all' || card.getAttribute('data-category') === cat;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    // FAQ Accordion
    qsa('.faq-item').forEach(item => {
      const btn = qs('.faq-q', item);
      const ans = qs('.faq-a', item);
      if (!btn || !ans) return;
      btn.addEventListener('click', () => {
        const open = item.classList.toggle('is-open');
        ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
      });
    });
  }

  /* ----------------------------------------------------------------------
     Article Reader Modal (Blog Page & Home Previews)
  ---------------------------------------------------------------------- */
  function initArticleModal() {
    const cards = qsa('[data-article]');
    if (!cards.length) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'article-modal-backdrop';
    backdrop.innerHTML = `
      <div class="article-modal" role="dialog" aria-modal="true" aria-labelledby="article-modal-title">
        <button class="article-modal-close" type="button" aria-label="Close article">&times;</button>
        <img class="article-modal-cover" src="images/image-1.jpg" alt="">
        <div class="article-modal-content">
          <div class="eyebrow article-modal-meta"></div>
          <h2 id="article-modal-title"></h2>
          <div class="article-modal-body"></div>
          <div style="margin-top: 28px; display: flex; gap: 12px; flex-wrap: wrap;">
            <button type="button" class="btn-luxe btn-luxe-primary btn-sm" data-open-booking="aegean-cliff-villa">
              <span>Reserve a Stay</span>
            </button>
            <button type="button" class="btn-luxe btn-luxe-outline btn-sm article-close-cta">
              <span>Back to Journal</span>
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeModal = () => {
      backdrop.classList.remove('is-open');
      document.body.classList.remove('modal-active');
    };

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop || e.target.closest('.article-modal-close, .article-close-cta')) {
        closeModal();
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
    });

    cards.forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-article');
        const art = ARTICLES[id];
        if (!art) return;
        qs('.article-modal-cover', backdrop).src = art.image;
        qs('.article-modal-cover', backdrop).alt = art.title;
        qs('.article-modal-meta', backdrop).textContent = `${art.category} · ${art.date} · ${art.readTime}`;
        qs('#article-modal-title', backdrop).textContent = art.title;
        qs('.article-modal-body', backdrop).innerHTML = art.paragraphs.map(p => `<p>${p}</p>`).join('');
        backdrop.classList.add('is-open');
        document.body.classList.add('modal-active');
      });
    });
  }

  /* ----------------------------------------------------------------------
     Step-by-Step Booking Drawer & Interactive Range Calendar
  ---------------------------------------------------------------------- */
  function initBookingDrawer() {
    const today = startOfDay(new Date());
    const state = {
      step: 1,
      hotel: HOTELS[0],
      roomType: HOTELS[0].rooms[0],
      checkIn: addDays(today, 2),
      checkOut: addDays(today, 5),
      hoverDate: null,
      viewYear: today.getFullYear(),
      viewMonth: today.getMonth(),
      adults: 2,
      children: 0,
      rooms: 1,
      guestName: '',
      guestEmail: '',
      guestPhone: '',
      notes: '',
      isSubmitting: false
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'booking-backdrop';

    const drawer = document.createElement('aside');
    drawer.className = 'booking-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'booking-drawer-title');

    const hotelOptions = HOTELS.map(
      h => `<option value="${h.id}">${h.name} — ${h.location} (₹${h.price.toLocaleString('en-IN')}/night)</option>`
    ).join('');

    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <span class="eyebrow">Direct Reservation</span>
          <h3 id="booking-drawer-title">Plan Your Stay</h3>
        </div>
        <button type="button" class="drawer-close" aria-label="Close booking drawer">&times;</button>
      </div>

      <div class="stepper" role="tablist">
        <div class="step-pill is-active" data-step-ind="1">
          <span class="step-num">1</span> Dates
        </div>
        <div class="step-pill" data-step-ind="2">
          <span class="step-num">2</span> Guests
        </div>
        <div class="step-pill" data-step-ind="3">
          <span class="step-num">3</span> Confirm
        </div>
      </div>

      <div class="drawer-body">
        <!-- Step 1: Hotel & Interactive Range Calendar -->
        <div class="booking-step is-active" data-step="1">
          <div class="field-row">
            <div class="field">
              <label for="bk-hotel">Property</label>
              <select id="bk-hotel">${hotelOptions}</select>
            </div>
            <div class="field">
              <label for="bk-room">Suite Category</label>
              <select id="bk-room"></select>
            </div>
          </div>

          <div class="date-summary-bar">
            <div class="date-chip">
              <small>Check In</small>
              <strong id="bk-checkin-label">—</strong>
            </div>
            <span class="date-nights-pill" id="bk-nights-label">0 nights</span>
            <div class="date-chip" style="text-align:right;">
              <small>Check Out</small>
              <strong id="bk-checkout-label">—</strong>
            </div>
          </div>

          <div class="quick-nights">
            <button type="button" class="quick-night-btn" data-quick-nights="2">2 Nights</button>
            <button type="button" class="quick-night-btn is-active" data-quick-nights="3">3 Nights</button>
            <button type="button" class="quick-night-btn" data-quick-nights="5">5 Nights</button>
            <button type="button" class="quick-night-btn" data-quick-nights="7">7 Nights</button>
          </div>

          <div class="luxe-calendar">
            <div class="cal-head">
              <button type="button" class="cal-nav-btn" id="cal-prev" aria-label="Previous month">&lsaquo;</button>
              <div class="cal-month-label" id="cal-month-label"></div>
              <button type="button" class="cal-nav-btn" id="cal-next" aria-label="Next month">&rsaquo;</button>
            </div>
            <div class="cal-weekdays">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>
            <div class="cal-days" id="cal-days"></div>
            <p class="cal-hint" id="cal-hint">Tap your check-in date, then tap your check-out date.</p>
          </div>
        </div>

        <!-- Step 2: Guests & Contact -->
        <div class="booking-step" data-step="2">
          <div class="stepper-grid">
            <div class="guest-box">
              <small>Adults</small>
              <div class="guest-ctrl">
                <button type="button" data-counter="adults" data-delta="-1">&minus;</button>
                <span id="bk-adults">2</span>
                <button type="button" data-counter="adults" data-delta="1">+</button>
              </div>
            </div>
            <div class="guest-box">
              <small>Children</small>
              <div class="guest-ctrl">
                <button type="button" data-counter="children" data-delta="-1">&minus;</button>
                <span id="bk-children">0</span>
                <button type="button" data-counter="children" data-delta="1">+</button>
              </div>
            </div>
            <div class="guest-box">
              <small>Rooms</small>
              <div class="guest-ctrl">
                <button type="button" data-counter="rooms" data-delta="-1">&minus;</button>
                <span id="bk-rooms">1</span>
                <button type="button" data-counter="rooms" data-delta="1">+</button>
              </div>
            </div>
          </div>

          <div class="field">
            <label for="bk-name">Full Name *</label>
            <input type="text" id="bk-name" placeholder="e.g., Priya Mehta" autocomplete="name" required>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="bk-email">Email Address *</label>
              <input type="email" id="bk-email" placeholder="you@example.com" autocomplete="email" required>
            </div>
            <div class="field">
              <label for="bk-phone">Phone / WhatsApp</label>
              <input type="tel" id="bk-phone" placeholder="+91 98765 43210" autocomplete="tel">
            </div>
          </div>
          <div class="field">
            <label for="bk-notes">Special Requests</label>
            <textarea id="bk-notes" placeholder="Airport pickup, honeymoon setup, dietary preferences, late check-in..."></textarea>
          </div>
        </div>

        <!-- Step 3: Review & Send via Nodemailer -->
        <div class="booking-step" data-step="3">
          <div class="review-card">
            <div class="review-hotel">
              <img id="rv-img" src="${HOTELS[0].image}" alt="">
              <div>
                <h4 id="rv-hotel-name">${HOTELS[0].name}</h4>
                <span id="rv-hotel-meta"></span>
              </div>
            </div>
            <div class="review-rows" id="rv-rows"></div>
            <div class="review-total">
              <span>Estimated Total (incl. 12% taxes)</span>
              <strong id="rv-total">₹0</strong>
            </div>
          </div>

          <div class="status-banner" id="bk-status"></div>
        </div>

        <!-- Step 4: Success Confirmation -->
        <div class="booking-step" data-step="4">
          <div class="booking-success">
            <div class="success-check">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h4 id="ok-heading">Request Received</h4>
            <p id="ok-message">Your reservation details have been sent to <strong>${CONFIG.recipientEmail}</strong>. Our concierge will respond shortly to confirm availability.</p>
            <div class="ref-badge" id="ok-ref">LX-00000</div>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
              <a class="btn-luxe btn-luxe-outline btn-sm" id="ok-mailto" href="mailto:${CONFIG.recipientEmail}"><span>Open Email Copy</span></a>
              <button type="button" class="btn-luxe btn-luxe-primary btn-sm" id="ok-done"><span>Done</span></button>
            </div>
          </div>
        </div>
      </div>

      <div class="drawer-foot">
        <div style="flex:1;">
          <div class="drawer-error" id="bk-error"></div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
            <button type="button" class="btn-luxe btn-luxe-outline btn-sm" id="bk-back"><span>Back</span></button>
            <button type="button" class="btn-luxe btn-luxe-primary btn-sm" id="bk-next"><span>Continue</span></button>
          </div>
        </div>
      </div>
    `;

    document.body.append(backdrop, drawer);

    const hotelSel = qs('#bk-hotel', drawer);
    const roomSel = qs('#bk-room', drawer);
    const calDaysEl = qs('#cal-days', drawer);
    const calMonthLabel = qs('#cal-month-label', drawer);
    const calPrev = qs('#cal-prev', drawer);
    const calNext = qs('#cal-next', drawer);
    const calHint = qs('#cal-hint', drawer);
    const checkInLabel = qs('#bk-checkin-label', drawer);
    const checkOutLabel = qs('#bk-checkout-label', drawer);
    const nightsLabel = qs('#bk-nights-label', drawer);
    const errorEl = qs('#bk-error', drawer);
    const statusEl = qs('#bk-status', drawer);
    const backBtn = qs('#bk-back', drawer);
    const nextBtn = qs('#bk-next', drawer);
    const drawerFoot = qs('.drawer-foot', drawer);

    function populateRooms() {
      roomSel.innerHTML = state.hotel.rooms
        .map(r => `<option value="${r}">${r}</option>`)
        .join('');
      state.roomType = state.hotel.rooms[0];
    }

    function updateDateSummary() {
      checkInLabel.textContent = formatDateShort(state.checkIn);
      checkOutLabel.textContent = state.checkOut ? formatDateShort(state.checkOut) : 'Pick date';
      const nights = diffNights(state.checkIn, state.checkOut);
      nightsLabel.textContent = nights ? `${nights} night${nights > 1 ? 's' : ''}` : 'Select';
      qsa('.quick-night-btn', drawer).forEach(btn => {
        btn.classList.toggle('is-active', Number(btn.dataset.quickNights) === nights);
      });
    }

    function renderCalendar() {
      const monthStart = new Date(state.viewYear, state.viewMonth, 1);
      const monthName = monthStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      calMonthLabel.textContent = monthName;

      const disablePrev =
        state.viewYear < today.getFullYear() ||
        (state.viewYear === today.getFullYear() && state.viewMonth <= today.getMonth());
      calPrev.disabled = disablePrev;

      const firstWeekday = monthStart.getDay();
      const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();
      const frag = document.createDocumentFragment();

      for (let i = 0; i < firstWeekday; i++) {
        const empty = document.createElement('button');
        empty.type = 'button';
        empty.className = 'cal-day is-empty';
        empty.tabIndex = -1;
        frag.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = startOfDay(new Date(state.viewYear, state.viewMonth, day));
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-day';
        btn.textContent = String(day);
        btn.dataset.iso = formatDateISO(cellDate);

        if (cellDate < today) btn.disabled = true;
        if (cellDate.getTime() === today.getTime()) btn.classList.add('is-today');

        const s = state.checkIn ? state.checkIn.getTime() : null;
        const e = state.checkOut ? state.checkOut.getTime() : null;
        const t = cellDate.getTime();

        if (s && t === s) btn.classList.add('is-start');
        if (e && t === e) btn.classList.add('is-end');
        if (s && e && t > s && t < e) btn.classList.add('is-in-range');

        if (s && !e && state.hoverDate) {
          const h = state.hoverDate.getTime();
          if (h > s && t > s && t <= h) btn.classList.add('is-preview');
        }

        btn.addEventListener('click', () => {
          errorEl.textContent = '';
          if (!state.checkIn || (state.checkIn && state.checkOut)) {
            state.checkIn = cellDate;
            state.checkOut = null;
            state.hoverDate = null;
            calHint.textContent = 'Now select your check-out date.';
          } else if (cellDate <= state.checkIn) {
            state.checkIn = cellDate;
            state.checkOut = null;
            calHint.textContent = 'Check-in moved. Now select your check-out date.';
          } else {
            state.checkOut = cellDate;
            state.hoverDate = null;
            const n = diffNights(state.checkIn, state.checkOut);
            calHint.textContent = `${n} night${n > 1 ? 's' : ''} selected (${formatDateShort(state.checkIn)} → ${formatDateShort(state.checkOut)}).`;
          }
          updateDateSummary();
          renderCalendar();
        });

        btn.addEventListener('mouseenter', () => {
          if (state.checkIn && !state.checkOut && cellDate > state.checkIn) {
            state.hoverDate = cellDate;
            renderCalendarHover();
          }
        });

        frag.appendChild(btn);
      }

      calDaysEl.innerHTML = '';
      calDaysEl.appendChild(frag);
    }

    function renderCalendarHover() {
      const s = state.checkIn ? state.checkIn.getTime() : null;
      const h = state.hoverDate ? state.hoverDate.getTime() : null;
      qsa('.cal-day[data-iso]', calDaysEl).forEach(btn => {
        const d = startOfDay(new Date(btn.dataset.iso + 'T00:00:00')).getTime();
        btn.classList.toggle('is-preview', Boolean(s && h && h > s && d > s && d <= h));
      });
    }

    function buildEstimate() {
      const nights = diffNights(state.checkIn, state.checkOut);
      const subtotal = state.hotel.price * nights * state.rooms;
      const taxes = subtotal * CONFIG.taxRate;
      const total = subtotal + taxes;
      return { nights, subtotal, taxes, total };
    }

    function buildMailtoHref(refCode) {
      const est = buildEstimate();
      const subject = encodeURIComponent(`Booking Request [${refCode}] — ${state.hotel.name} (${formatDateISO(state.checkIn)} to ${formatDateISO(state.checkOut)})`);
      const body = encodeURIComponent(
        [
          `Hello LUXE Reservations,`,
          ``,
          `Reference: ${refCode}`,
          `Hotel: ${state.hotel.name} (${state.hotel.location})`,
          `Suite: ${state.roomType}`,
          `Check-in: ${formatDateShort(state.checkIn)}`,
          `Check-out: ${formatDateShort(state.checkOut)} (${est.nights} nights)`,
          `Guests: ${state.adults} Adult(s), ${state.children} Child(ren), ${state.rooms} Room(s)`,
          `Estimated Total: ${formatCurrency(est.total)} (incl. 12% taxes)`,
          ``,
          `Guest Name: ${state.guestName}`,
          `Guest Email: ${state.guestEmail}`,
          `Phone: ${state.guestPhone || 'Not provided'}`,
          `Special Requests: ${state.notes || 'None'}`,
          ``,
          `Sent via LUXE Website`
        ].join('\n')
      );
      return `mailto:${CONFIG.recipientEmail}?subject=${subject}&body=${body}`;
    }

    function renderReview() {
      const est = buildEstimate();
      qs('#rv-img', drawer).src = state.hotel.image;
      qs('#rv-img', drawer).alt = state.hotel.name;
      qs('#rv-hotel-name', drawer).textContent = state.hotel.name;
      qs('#rv-hotel-meta', drawer).textContent = `${state.hotel.location} · ${state.roomType}`;
      qs('#rv-rows', drawer).innerHTML = `
        <div class="review-row"><span>Check-in</span><strong>${formatDateShort(state.checkIn)}</strong></div>
        <div class="review-row"><span>Check-out</span><strong>${formatDateShort(state.checkOut)}</strong></div>
        <div class="review-row"><span>Stay Length</span><strong>${est.nights} night${est.nights > 1 ? 's' : ''} × ${state.rooms} room${state.rooms > 1 ? 's' : ''}</strong></div>
        <div class="review-row"><span>Guests</span><strong>${state.adults} Adult${state.adults > 1 ? 's' : ''}${state.children ? `, ${state.children} Child${state.children > 1 ? 'ren' : ''}` : ''}</strong></div>
        <div class="review-row"><span>Guest</span><strong>${state.guestName}</strong></div>
        <div class="review-row"><span>Email</span><strong>${state.guestEmail}</strong></div>
        ${state.guestPhone ? `<div class="review-row"><span>Phone</span><strong>${state.guestPhone}</strong></div>` : ''}
        <div class="review-row"><span>Room Subtotal</span><strong>${formatCurrency(est.subtotal)}</strong></div>
        <div class="review-row"><span>Taxes &amp; Fees (12%)</span><strong>${formatCurrency(est.taxes)}</strong></div>
      `;
      qs('#rv-total', drawer).textContent = formatCurrency(est.total);
      statusEl.className = 'status-banner';
      statusEl.innerHTML = '';
    }

    function goToStep(stepNum) {
      state.step = stepNum;
      errorEl.textContent = '';

      qsa('.booking-step', drawer).forEach(s => {
        s.classList.toggle('is-active', Number(s.dataset.step) === stepNum);
      });

      qsa('.step-pill', drawer).forEach(p => {
        const idx = Number(p.dataset.stepInd);
        p.classList.toggle('is-active', idx === stepNum);
        p.classList.toggle('is-done', idx < stepNum);
      });

      if (stepNum === 4) {
        drawerFoot.style.display = 'none';
      } else {
        drawerFoot.style.display = 'flex';
        backBtn.style.visibility = stepNum === 1 ? 'hidden' : 'visible';
        nextBtn.querySelector('span').textContent =
          stepNum === 3 ? 'Send Booking Request' : 'Continue';
      }

      if (stepNum === 3) renderReview();
      qs('.drawer-body', drawer).scrollTop = 0;
    }

    function shakeActiveStep(msg) {
      errorEl.textContent = msg;
      const active = qs('.booking-step.is-active', drawer);
      if (active) {
        active.classList.remove('is-shake');
        void active.offsetWidth;
        active.classList.add('is-shake');
      }
    }

    async function submitBooking() {
      if (state.isSubmitting) return;
      state.isSubmitting = true;
      nextBtn.disabled = true;
      nextBtn.querySelector('span').textContent = 'Sending...';
      statusEl.className = 'status-banner';

      const est = buildEstimate();
      const refCode = 'LX-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      const mailtoHref = buildMailtoHref(refCode);

      const payload = {
        refCode,
        hotel: state.hotel.name,
        location: state.hotel.location,
        roomType: state.roomType,
        checkIn: formatDateISO(state.checkIn),
        checkOut: formatDateISO(state.checkOut),
        nights: est.nights,
        rooms: state.rooms,
        adults: state.adults,
        children: state.children,
        subtotal: est.subtotal,
        taxes: Math.round(est.taxes),
        total: Math.round(est.total),
        guestName: state.guestName,
        guestEmail: state.guestEmail,
        guestPhone: state.guestPhone,
        notes: state.notes
      };

      try {
        const res = await fetch(`${CONFIG.apiBase}/api/book`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Could not send via SMTP server.');
        }

        qs('#ok-ref', drawer).textContent = data.refCode || refCode;
        qs('#ok-heading', drawer).textContent = data.mode === 'preview' ? 'Booking Saved (Setup SMTP)' : 'Request Sent!';
        qs('#ok-message', drawer).innerHTML =
          data.message ||
          `Your booking request has been emailed to <strong>${CONFIG.recipientEmail}</strong> via Nodemailer.`;
        qs('#ok-mailto', drawer).href = mailtoHref;
        goToStep(4);
        showToast('Booking request sent to ' + CONFIG.recipientEmail);
      } catch (err) {
        statusEl.className = 'status-banner error is-visible';
        statusEl.innerHTML =
          `Direct email server isn't reachable right now (${err.message}). ` +
          `Start <code>node server.js</code> with your SMTP details, or ` +
          `<a href="${mailtoHref}">click here to send this booking directly via your email app</a> to ${CONFIG.recipientEmail}.`;
      } finally {
        state.isSubmitting = false;
        nextBtn.disabled = false;
        if (state.step === 3) nextBtn.querySelector('span').textContent = 'Send Booking Request';
      }
    }

    function openDrawer(opts = {}) {
      if (opts.hotel) {
        state.hotel = findHotel(opts.hotel);
        hotelSel.value = state.hotel.id;
        populateRooms();
      }
      if (opts.checkIn) {
        const ci = startOfDay(new Date(opts.checkIn + 'T00:00:00'));
        if (!isNaN(ci) && ci >= today) {
          state.checkIn = ci;
          state.viewYear = ci.getFullYear();
          state.viewMonth = ci.getMonth();
        }
      }
      if (opts.checkOut) {
        const co = startOfDay(new Date(opts.checkOut + 'T00:00:00'));
        if (!isNaN(co) && state.checkIn && co > state.checkIn) {
          state.checkOut = co;
        }
      }
      updateDateSummary();
      renderCalendar();
      goToStep(1);
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      document.body.classList.add('drawer-open');
    }

    function closeDrawer() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      document.body.classList.remove('drawer-open');
    }

    // Event bindings
    populateRooms();
    updateDateSummary();
    renderCalendar();

    hotelSel.addEventListener('change', () => {
      state.hotel = findHotel(hotelSel.value);
      populateRooms();
    });
    roomSel.addEventListener('change', () => {
      state.roomType = roomSel.value;
    });

    calPrev.addEventListener('click', () => {
      state.viewMonth -= 1;
      if (state.viewMonth < 0) {
        state.viewMonth = 11;
        state.viewYear -= 1;
      }
      renderCalendar();
    });
    calNext.addEventListener('click', () => {
      state.viewMonth += 1;
      if (state.viewMonth > 11) {
        state.viewMonth = 0;
        state.viewYear += 1;
      }
      renderCalendar();
    });

    qsa('.quick-night-btn', drawer).forEach(btn => {
      btn.addEventListener('click', () => {
        const nights = Number(btn.dataset.quickNights);
        if (!state.checkIn) state.checkIn = addDays(today, 2);
        state.checkOut = addDays(state.checkIn, nights);
        state.viewYear = state.checkIn.getFullYear();
        state.viewMonth = state.checkIn.getMonth();
        updateDateSummary();
        renderCalendar();
      });
    });

    qsa('[data-counter]', drawer).forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.counter;
        const delta = Number(btn.dataset.delta);
        const min = key === 'children' ? 0 : 1;
        const max = key === 'rooms' ? 6 : 12;
        state[key] = Math.min(max, Math.max(min, state[key] + delta));
        qs(`#bk-${key}`, drawer).textContent = String(state[key]);
      });
    });

    backBtn.addEventListener('click', () => {
      if (state.step > 1) goToStep(state.step - 1);
    });

    nextBtn.addEventListener('click', () => {
      if (state.step === 1) {
        if (!state.checkIn || !state.checkOut || diffNights(state.checkIn, state.checkOut) < 1) {
          return shakeActiveStep('Please select both check-in and check-out dates.');
        }
        goToStep(2);
      } else if (state.step === 2) {
        state.guestName = qs('#bk-name', drawer).value.trim();
        state.guestEmail = qs('#bk-email', drawer).value.trim();
        state.guestPhone = qs('#bk-phone', drawer).value.trim();
        state.notes = qs('#bk-notes', drawer).value.trim();
        if (!state.guestName) {
          return shakeActiveStep('Please enter your full name.');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.guestEmail)) {
          return shakeActiveStep('Please enter a valid email address.');
        }
        goToStep(3);
      } else if (state.step === 3) {
        submitBooking();
      }
    });

    qs('.drawer-close', drawer).addEventListener('click', closeDrawer);
    qs('#ok-done', drawer).addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });

    // Global delegated click for all Book Now triggers
    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-open-booking]');
      if (!trigger) return;
      e.preventDefault();
      openDrawer({ hotel: trigger.getAttribute('data-open-booking') || trigger.getAttribute('data-hotel') });
    });

    // Home Availability Bar submits straight into the drawer
    const availForm = qs('#availability-form');
    if (availForm) {
      const ciInput = qs('#avail-checkin', availForm);
      const coInput = qs('#avail-checkout', availForm);
      if (ciInput) {
        const minIso = formatDateISO(today);
        ciInput.min = minIso;
        ciInput.value = formatDateISO(addDays(today, 2));
        ciInput.addEventListener('change', () => {
          if (coInput) {
            const nextMin = formatDateISO(addDays(new Date(ciInput.value + 'T00:00:00'), 1));
            coInput.min = nextMin;
            if (!coInput.value || coInput.value <= ciInput.value) coInput.value = nextMin;
          }
        });
      }
      if (coInput) {
        coInput.min = formatDateISO(addDays(today, 3));
        coInput.value = formatDateISO(addDays(today, 5));
      }

      availForm.addEventListener('submit', e => {
        e.preventDefault();
        openDrawer({
          hotel: qs('#avail-hotel', availForm).value,
          checkIn: ciInput ? ciInput.value : '',
          checkOut: coInput ? coInput.value : ''
        });
      });
    }
  }

  /* ----------------------------------------------------------------------
     Contact Form & Footer Subscribe Form (Wired to Nodemailer API)
  ---------------------------------------------------------------------- */
  function initForms() {
    const contactForm = qs('#contact-form');
    if (contactForm) {
      const banner = qs('#contact-status', contactForm);
      const submitBtn = qs('button[type="submit"]', contactForm);

      contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const name = qs('#c-name', contactForm).value.trim();
        const email = qs('#c-email', contactForm).value.trim();
        const subject = qs('#c-subject', contactForm).value.trim();
        const message = qs('#c-message', contactForm).value.trim();

        if (!name || !email || !message) {
          banner.className = 'status-banner error is-visible';
          banner.textContent = 'Please fill in your name, email address, and message.';
          return;
        }

        const mailtoHref =
          `mailto:${CONFIG.recipientEmail}?subject=${encodeURIComponent(subject || 'LUXE Inquiry from ' + name)}` +
          `&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending...';
        banner.className = 'status-banner';

        try {
          const res = await fetch(`${CONFIG.apiBase}/api/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Server unavailable');
          banner.className = 'status-banner success is-visible';
          banner.innerHTML = data.message || `Thank you! Your message was sent to <strong>${CONFIG.recipientEmail}</strong>.`;
          contactForm.reset();
        } catch (err) {
          banner.className = 'status-banner error is-visible';
          banner.innerHTML =
            `Could not send via backend (${err.message}). ` +
            `<a href="${mailtoHref}">Click here to email ${CONFIG.recipientEmail} directly</a>.`;
        } finally {
          submitBtn.disabled = false;
          submitBtn.querySelector('span').textContent = 'Send Message';
        }
      });
    }

    qsa('.subscribe-form').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const input = qs('input[type="email"]', form);
        const email = input ? input.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast('Please enter a valid email address.');
          return;
        }
        try {
          const res = await fetch(`${CONFIG.apiBase}/api/subscribe`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
          });
          if (!res.ok) throw new Error('offline');
          showToast('Welcome to the LUXE journal.');
          form.reset();
        } catch (_) {
          showToast(`Subscribed locally — welcome to LUXE!`);
          form.reset();
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     Boot
  ---------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    initHeader();
    initCursor();
    initHeroSlider();
    initTabsAndFilters();
    initReveals();
    initScrollChoreography();
    initTiltCards();
    initArticleModal();
    initBookingDrawer();
    initForms();
  });
})();
