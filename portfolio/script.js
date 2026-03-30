document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // Mobile Menu Toggle
    // =========================================================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // =========================================================================
    // Sticky Header and Active Nav Link Update on Scroll
    // =========================================================================
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // =========================================================================
    // Scroll Animation (Intersection Observer)
    // =========================================================================
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.dataset.aosDelay || 0;

                el.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}ms`;
                el.style.opacity = '1';
                el.style.transform = 'translate(0, 0) scale(1)';

                obs.unobserve(el);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        const animation = el.dataset.aos;
        el.style.opacity = '0';

        if (animation === 'fade-up') {
            el.style.transform = 'translateY(40px)';
        } else if (animation === 'fade-right') {
            el.style.transform = 'translateX(-40px)';
        } else if (animation === 'fade-left') {
            el.style.transform = 'translateX(40px)';
        } else if (animation === 'zoom-in') {
            el.style.transform = 'scale(0.8)';
        }

        observer.observe(el);
    });

    // =========================================================================
    // Edit Mode
    // =========================================================================
    const editToggle = document.getElementById('editToggle');

    // Define which elements should be editable
    const EDITABLE_SELECTORS = [
        '.greeting',
        '.hero-heading',
        '.hero-subheading',
        '.hero-desc',
        '.about-content p',
        '.edu-details h3',
        '.specialization',
        '.institute',
        '.timeline',
        '.cgpa',
        '.tag',
        '.category-header h3',
        '.skill-name',
        '.skill-tag',
        '.project-info h3',
        '.project-info p',
        '.tech-stack span',
        '.resume h2',
        '.resume p',
        '.contact-text',
        '.contact-card h4',
        '.contact-card p',
        '.section-title h2'
    ];

    let isEditMode = false;

    // Create edit mode notification bar
    const editBar = document.createElement('div');
    editBar.className = 'edit-bar';
    editBar.innerHTML = `
        <i class="fas fa-pen-fancy"></i>
        <span>Edit Mode — Click on any highlighted text to edit it</span>
        <button class="save-btn" id="saveEdits"><i class="fas fa-save"></i> Save</button>
    `;
    document.body.appendChild(editBar);

    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    function enableEditMode() {
        isEditMode = true;
        document.body.classList.add('edit-mode');
        editToggle.classList.add('active');
        editToggle.innerHTML = '<i class="fas fa-times"></i>';
        editBar.classList.add('visible');

        // Make all editable elements contenteditable
        EDITABLE_SELECTORS.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.setAttribute('contenteditable', 'true');
            });
        });

        // Push header down so edit bar doesn't overlap
        header.style.top = '38px';

        showToast('✏️ Edit Mode ON — Click text to edit!');
    }

    function disableEditMode() {
        isEditMode = false;
        document.body.classList.remove('edit-mode');
        editToggle.classList.remove('active');
        editToggle.innerHTML = '<i class="fas fa-pen"></i>';
        editBar.classList.remove('visible');

        // Remove contenteditable from everything
        EDITABLE_SELECTORS.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.removeAttribute('contenteditable');
            });
        });

        header.style.top = '0';
    }

    editToggle.addEventListener('click', () => {
        if (isEditMode) {
            disableEditMode();
        } else {
            enableEditMode();
        }
    });

    // Save button — saves current HTML to localStorage (persists across reloads)
    document.getElementById('saveEdits').addEventListener('click', () => {
        const mainContent = document.querySelector('main').innerHTML;
        localStorage.setItem('portfolio_content', mainContent);
        showToast('✅ Changes saved successfully!');
    });

    // Load saved content from localStorage on page load
    const savedContent = localStorage.getItem('portfolio_content');
    if (savedContent) {
        document.querySelector('main').innerHTML = savedContent;
    }

});
