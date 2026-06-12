document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const navToggleBtn = document.getElementById('nav-toggle-btn');
    const navbar = document.getElementById('site-navbar');
    const navLinks = document.querySelectorAll('.nav-item');

    if (navToggleBtn && navbar) {
        navToggleBtn.addEventListener('click', () => {
            navbar.classList.toggle('mobile-menu-active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar) {
                navbar.classList.remove('mobile-menu-active');
            }
        });
    });

    /* ==========================================================================
       Sticky Header and Active Link Highlights (Scroll Spy)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollHandler = () => {
        const scrollPosition = window.scrollY;

        // Sticky Navbar effect
        if (navbar) {
            if (scrollPosition > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll Spy active navigation highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    // Intersection Observer for fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => fadeObserver.observe(el));

    // Typing animation for hero subtitle
    const heroSubtitle = document.getElementById('hero-role-title');
    if (heroSubtitle) {
        const fullText = heroSubtitle.textContent.trim();
        heroSubtitle.textContent = '';
        let idx = 0;
        const typingInterval = setInterval(() => {
            heroSubtitle.textContent += fullText.charAt(idx);
            idx++;
            if (idx >= fullText.length) {
                clearInterval(typingInterval);
            }
        }, 50);
    }
    /* ==========================================================================
       Project Portfolio Filter
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
        });
    });

    /* ==========================================================================
       Ambient Glow Cursor Tracker (Throttled for Performance)
       ========================================================================== */
    const glowPurple = document.getElementById('glow-p');
    const glowCyan = document.getElementById('glow-c');
    let lastMove = 0;

    if (glowPurple && glowCyan) {
        document.addEventListener('mousemove', (e) => {
            const now = Date.now();
            if (now - lastMove < 20) return; // Limit to 50fps for performance
            lastMove = now;

            const x = e.clientX;
            const y = e.clientY;

            // Move the glow blobs slightly towards the cursor to create depth
            // Use transform translate so it runs on the GPU
            const purpleX = (x - window.innerWidth / 2) * 0.15;
            const purpleY = (y - window.innerHeight / 2) * 0.15;
            const cyanX = (x - window.innerWidth / 2) * -0.15;
            const cyanY = (y - window.innerHeight / 2) * -0.15;

            glowPurple.style.transform = `translate(${purpleX}px, ${purpleY}px)`;
            glowCyan.style.transform = `translate(${cyanX}px, ${cyanY}px)`;
        });
    }

    /* ==========================================================================
       Contact Form Submission & Local Feedback
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status-msg');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract values
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all fields.';
                return;
            }

            // Simulate form submission status
            formStatus.className = 'form-status';
            formStatus.textContent = 'Sending message...';

            setTimeout(() => {
                formStatus.className = 'form-status success';
                formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                contactForm.reset();
            }, 1000);
        });
    }
});
