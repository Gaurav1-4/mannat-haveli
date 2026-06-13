/* ============================================================
   MANNAT HAVELI RESTAURANT — Complete Premium JavaScript
   Navigation, Animations, Menu Tabs, Gallery Lightbox,
   Reviews Carousel, Counter Animation, Form Handling
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===================== ELEMENTS =====================
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    // ===================== STICKY HEADER =====================
    const handleScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ===================== MOBILE MENU =====================
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    const closeMobileMenu = () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.mobile-nav-link, .mobile-book').forEach(el => {
        el.addEventListener('click', closeMobileMenu);
    });

    window.matchMedia('(min-width: 1025px)').addEventListener('change', e => {
        if (e.matches) closeMobileMenu();
    });

    // ===================== SMOOTH SCROLL =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const id = anchor.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 90;
                window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
                closeMobileMenu();
            }
        });
    });

    // ===================== SCROLL SPY (Active Nav Link) =====================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < bottom) {
                navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
                mobileNavLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ===================== REVEAL ON SCROLL =====================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Stagger delay for siblings
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
                const idx = Array.from(siblings).indexOf(entry.target);
                entry.target.style.transitionDelay = `${idx * 0.1}s`;
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    // ===================== COUNTER ANIMATION =====================
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const duration = 2000;
                const start = performance.now();

                const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

                const animate = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const value = Math.round(easeOutQuart(progress) * target);
                    el.textContent = value;
                    if (progress < 1) requestAnimationFrame(animate);
                };
                requestAnimationFrame(animate);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));

    // ===================== MENU TABS =====================
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`panel-${target}`).classList.add('active');
        });
    });

    // ===================== GALLERY LIGHTBOX =====================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentGalleryIndex = 0;

    const openLightbox = (index) => {
        currentGalleryIndex = index;
        const item = galleryItems[index];
        const img = item.querySelector('img');
        const caption = item.dataset.caption || '';
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const showPrev = () => {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(currentGalleryIndex);
    };

    const showNext = () => {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
        openLightbox(currentGalleryIndex);
    };

    galleryItems.forEach((item, i) => {
        item.addEventListener('click', () => openLightbox(i));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrev);
    lightboxNext.addEventListener('click', showNext);

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    // ===================== REVIEWS CAROUSEL =====================
    const track = document.getElementById('reviews-track');
    const dotsContainer = document.getElementById('review-dots');
    const prevBtn = document.getElementById('review-prev');
    const nextBtn = document.getElementById('review-next');
    const reviewCards = track.querySelectorAll('.review-card');
    let currentReview = 0;
    let autoplayTimer;

    // Create dots
    reviewCards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('review-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to review ${i + 1}`);
        dot.addEventListener('click', () => goToReview(i));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.review-dot');

    const goToReview = (index) => {
        currentReview = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        resetAutoplay();
    };

    prevBtn.addEventListener('click', () => {
        goToReview((currentReview - 1 + reviewCards.length) % reviewCards.length);
    });

    nextBtn.addEventListener('click', () => {
        goToReview((currentReview + 1) % reviewCards.length);
    });

    // Autoplay
    const startAutoplay = () => {
        autoplayTimer = setInterval(() => {
            goToReview((currentReview + 1) % reviewCards.length);
        }, 5000);
    };

    const resetAutoplay = () => {
        clearInterval(autoplayTimer);
        startAutoplay();
    };

    startAutoplay();

    // Touch/Swipe for carousel
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    track.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToReview((currentReview + 1) % reviewCards.length);
            else goToReview((currentReview - 1 + reviewCards.length) % reviewCards.length);
        }
    }, { passive: true });

    // ===================== RESERVATION FORM =====================
    const form = document.getElementById('reservation-form');
    const modal = document.getElementById('success-modal');
    const modalClose = document.getElementById('modal-close');

    // Set min date to today
    const dateInput = document.getElementById('guest-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', e => {
        e.preventDefault();

        // Simple validation
        const name = document.getElementById('guest-name').value.trim();
        const phone = document.getElementById('guest-phone').value.trim();
        if (!name || !phone) {
            alert('Please fill in your name and phone number.');
            return;
        }

        // Show success modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        form.reset();
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', e => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===================== ESCAPE KEY HANDLING =====================
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
            closeMobileMenu();
        }
    });
});
