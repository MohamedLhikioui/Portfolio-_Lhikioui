/**
 * Portfolio Mohamed Lhikioui
 * Logique principale : Thème Clair/Sombre, Menu Mobile, Défilement & ScrollSpy
 */

/**
 * 1. Commutateur Thème Clair / Thème Sombre
 */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.classList.add('theme-transitioning');
        document.documentElement.setAttribute('data-theme', targetTheme);

        if (targetTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        try {
            localStorage.setItem('theme', targetTheme);
        } catch (e) {
            console.warn('localStorage non disponible', e);
        }

        setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 300);
    });
}

/**
 * 2. Gestion du Menu Mobile
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    if (!mobileMenuBtn || !mainNav) return;

    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Fermer le menu après un clic sur un lien mobile
    mainNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('is-open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * 3. ScrollSpy pour activer l'élément de navigation correspondant à la section visible
 */
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    const observedSections = document.querySelectorAll('main > section');
    if (!observedSections.length) return;

    function onScroll() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 140;

        observedSections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href').replace('#', '');
                if (href === currentSectionId) {
                    link.classList.add('nav-active');
                } else {
                    link.classList.remove('nav-active');
                }
            });
        }
    }

    window.removeEventListener('scroll', onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/**
 * 4. Défilement fluide vers l'ancre si présente dans l'URL
 */
function handleHashScroll() {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }
}

/**
 * 5. Copie du bloc profile.json dans la section À Propos
 */
function initProfileJsonCopy() {
    const copyBtn = document.querySelector('#about .profile-json-copy');
    const codeEl = document.querySelector('#about .profile-json-code');
    if (!copyBtn || !codeEl) return;

    const labelEl = copyBtn.querySelector('.profile-json-copy-label');
    let resetTimer = null;

    const showCopiedFeedback = () => {
        if (resetTimer) clearTimeout(resetTimer);
        copyBtn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Copié';

        resetTimer = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            if (labelEl) labelEl.textContent = 'Copier';
            resetTimer = null;
        }, 1500);
    };

    const copyFallback = (text) => {
        const tempTextarea = document.createElement('textarea');
        tempTextarea.value = text;
        tempTextarea.setAttribute('readonly', '');
        tempTextarea.style.position = 'fixed';
        tempTextarea.style.opacity = '0';
        document.body.appendChild(tempTextarea);
        tempTextarea.select();
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (e) {
            copied = false;
        }
        document.body.removeChild(tempTextarea);
        return copied;
    };

    copyBtn.addEventListener('click', async () => {
        const jsonText = codeEl.textContent.replace(/\r\n/g, '\n').trim();
        if (!jsonText) return;

        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(jsonText);
                showCopiedFeedback();
            } else if (copyFallback(jsonText)) {
                showCopiedFeedback();
            }
        } catch (e) {
            if (copyFallback(jsonText)) {
                showCopiedFeedback();
            }
        }
    });
}

/**
 * 6. Filtres interactifs de la matrice Compétences (#skills)
 */
function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('#skills .skills-filter-btn');
    const matrix = document.querySelector('#skills .skills-matrix');
    const cards = document.querySelectorAll('#skills .skills-card');
    if (!filterButtons.length || !matrix || !cards.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hideTimers = new WeakMap();

    const applyFilter = (selectedFilter) => {
        matrix.classList.toggle('is-filtered', selectedFilter !== 'all');

        cards.forEach(card => {
            const existingTimer = hideTimers.get(card);
            if (existingTimer) {
                clearTimeout(existingTimer);
                hideTimers.delete(card);
            }

            const shouldShow = selectedFilter === 'all' || card.dataset.cat === selectedFilter;

            if (shouldShow) {
                if (card.classList.contains('is-hidden')) {
                    card.classList.remove('is-hidden');
                    if (!prefersReducedMotion) {
                        card.classList.add('is-filtering');
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                card.classList.remove('is-filtering');
                            });
                        });
                    } else {
                        card.classList.remove('is-filtering');
                    }
                } else {
                    card.classList.remove('is-filtering');
                }
            } else {
                if (prefersReducedMotion) {
                    card.classList.add('is-hidden');
                    card.classList.remove('is-filtering');
                } else if (!card.classList.contains('is-hidden')) {
                    card.classList.add('is-filtering');
                    const timer = setTimeout(() => {
                        card.classList.add('is-hidden');
                        hideTimers.delete(card);
                    }, 200);
                    hideTimers.set(card, timer);
                }
            }
        });
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedFilter = btn.dataset.filter || 'all';
            filterButtons.forEach(other => {
                const isActive = other === btn;
                other.classList.toggle('is-active', isActive);
                other.setAttribute('aria-selected', String(isActive));
            });
            applyFilter(selectedFilter);
        });
    });
}

/**
 * 7. Aperçu interactif du certificat HealthBridge AI (#projects)
 */
function initCertificatePreview() {
    const trigger = document.querySelector('#projects .project-cert-btn');
    const popover = document.getElementById('healthbridge-cert-popover');
    if (!trigger || !popover) return;

    const closeBtn = popover.querySelector('.cert-popover-close');
    const frame = popover.querySelector('.cert-popover-frame');
    const openLinks = popover.querySelectorAll('.cert-popover-cta, .cert-popover-preview');

    const closePopover = (restoreFocus = false) => {
        if (popover.hidden) return;
        popover.classList.remove('is-open');
        popover.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        if (restoreFocus) {
            trigger.focus();
        }
    };

    const openPopover = () => {
        if (frame && !frame.getAttribute('src') && frame.dataset.src) {
            frame.setAttribute('src', frame.dataset.src);
        }
        popover.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
            popover.classList.add('is-open');
        });
    };

    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (popover.hidden) {
            openPopover();
        } else {
            closePopover();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closePopover(true);
        });
    }

    openLinks.forEach((link) => {
        link.addEventListener('click', () => {
            setTimeout(() => closePopover(), 0);
        });
    });

    document.addEventListener('click', (e) => {
        if (popover.hidden) return;
        if (!popover.contains(e.target) && !trigger.contains(e.target)) {
            closePopover();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !popover.hidden) {
            closePopover(true);
        }
    });
}

// Initialisation globale au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initScrollSpy();
    handleHashScroll();
    initProfileJsonCopy();
    initSkillsFilter();
    initCertificatePreview();
});
