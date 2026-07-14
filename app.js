/* -------------------------------------------------------------
   AetherFlow - Premium Smart Business JavaScript Portals
   Features: Hamburger menu integration, Theme Changer,
   Testimonials Slider, Modal System, Validator, Counter animations
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Hamburger Menu Sidebar Helper
    // ==========================================
    const navTrigger = document.getElementById('nav-trigger');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Auto collapse menu when a navigation item is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navTrigger && navTrigger.checked) {
                navTrigger.checked = false;
            }
        });
    });


    // ==========================================
    // 2. Light / Dark Mode Toggle
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-mode');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            
            // Set localStorage choice
            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
        });
    }


    // ==========================================
    // 3. Testimonial Image Slider
    // ==========================================
    const sliderWrapper = document.getElementById('slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (sliderWrapper && slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;

        // Generate dot elements based on slides
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            if (dotsContainer) dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.slider-dot');

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                if (idx === currentSlide) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        };

        const goToSlide = (slideIndex) => {
            currentSlide = slideIndex;
            if (currentSlide >= slides.length) currentSlide = 0;
            if (currentSlide < 0) currentSlide = slides.length - 1;
            
            sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
            updateDots();
            resetInterval();
        };

        const nextSlide = () => goToSlide(currentSlide + 1);
        const prevSlide = () => goToSlide(currentSlide - 1);

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        // Auto Slider setup
        const startInterval = () => {
            slideInterval = setInterval(nextSlide, 5000);
        };

        const resetInterval = () => {
            clearInterval(slideInterval);
            startInterval();
        };

        startInterval();
    }


    // ==========================================
    // 4. Modal Popup System
    // ==========================================
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalTriggers = document.querySelectorAll('.trigger-modal');
    const modalBox = document.querySelector('.modal-box');
    
    if (modalOverlay) {
        // Open Modal Handler
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                // If trigger contains custom plan data, we can specify it
                const planName = trigger.getAttribute('data-plan');
                const modalSubject = document.getElementById('modal-subject');
                if (planName && modalSubject) {
                    modalSubject.value = `Custom Quote for ${planName} Plan`;
                }
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // block scrolling when active
            });
        });

        // Close Modal Handler
        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (modalClose) modalClose.addEventListener('click', closeModal);
        
        // Close on clicking gray boundary
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Modal Form validating trigger
        const modalForm = document.getElementById('modalForm');
        if (modalForm) {
            modalForm.addEventListener('submit', (e) => {
                e.preventDefault();
                modalBox.innerHTML = `
                    <div style="text-align: center; padding: 20px 0;">
                        <div style="width: 60px; height: 60px; background: rgba(99, 102, 241, 0.1); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; font-size: 1.75rem;">
                            ✓
                        </div>
                        <h3 style="margin-bottom: 10px; color: #FFF;">Quote Requested!</h3>
                        <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 20px;">We have logged your operational requirements. Design experts will connect shortly.</p>
                        <button class="btn btn-secondary" onclick="window.location.reload()">Done</button>
                    </div>
                `;
            });
        }
    }


    // ==========================================
    // 5. Form Validation (Contact Form)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const clearErrors = (input) => {
                const group = input.closest('.form-group');
                group.classList.remove('has-error');
                const existingError = group.querySelector('.form-error-msg');
                if (existingError) existingError.remove();
            };

            const setError = (input, message) => {
                const group = input.closest('.form-group');
                clearErrors(input);
                group.classList.add('has-error');
                const errorSpan = document.createElement('span');
                errorSpan.classList.add('form-error-msg');
                errorSpan.innerText = message;
                group.appendChild(errorSpan);
                isFormValid = false;
            };

            // Full Name verification
            if (!nameInput.value.trim()) {
                setError(nameInput, 'Full Name is required.');
            } else if (nameInput.value.trim().length < 3) {
                setError(nameInput, 'Full Name must be at least 3 letters.');
            } else {
                clearErrors(nameInput);
            }

            // Email verification (regex layout match)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                setError(emailInput, 'Email Address is required.');
            } else if (!emailRegex.test(emailInput.value.trim())) {
                setError(emailInput, 'Please input a valid email address.');
            } else {
                clearErrors(emailInput);
            }

            // Message verification
            if (!messageInput.value.trim()) {
                setError(messageInput, 'Please type in your requirements message.');
            } else if (messageInput.value.trim().length < 15) {
                setError(messageInput, 'Message must specify at least 15 characters.');
            } else {
                clearErrors(messageInput);
            }

            if (isFormValid) {
                // Mock custom confirmation card replacement
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting...';

                setTimeout(() => {
                    contactForm.innerHTML = `
                        <div style="text-align: center; padding: 40px 10px;">
                            <div style="width: 70px; height: 70px; background: rgba(6, 182, 212, 0.1); color: var(--secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px auto;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <h3 style="margin-bottom: 12px; font-size: 1.75rem; color: #FFF;">Message Sent Successfully!</h3>
                            <p style="color: var(--text-secondary); font-size: 0.95rem; max-width: 400px; margin: 0 auto 24px auto;">We have received your inquiries. Our smart portal engineers will reach out to you within 24 hours.</p>
                            <button class="btn btn-secondary" onclick="window.location.reload()">Send Another Message</button>
                        </div>
                    `;
                }, 1200);
            }
        });
    }


    // ==========================================
    // 6. Smooth Scrolling Anchor Links
    // ==========================================
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const hrefVal = this.getAttribute('href');
            if (hrefVal !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(hrefVal);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    // ==========================================
    // 7. Back-To-Top Button
    // ==========================================
    const backToTopBtn = document.getElementById('back-to-top-btn');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // ==========================================
    // 8. Animated Counters
    // ==========================================
    const counterElements = document.querySelectorAll('.animate-counter');
    
    if (counterElements.length > 0) {
        const counterObserverOptions = {
            root: null,
            threshold: 0.2
        };

        const counterObserverCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetEl = entry.target;
                    const finalTarget = parseFloat(targetEl.getAttribute('data-target'));
                    const isDecimal = targetEl.getAttribute('data-decimal') === 'true';
                    const suffix = targetEl.getAttribute('data-suffix') || '';
                    
                    let currentValue = 0;
                    const duration = 2000; // 2 seconds animation duration
                    const frameDuration = 1000 / 60; // 60 frames per second
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;

                    const animate = () => {
                        frame++;
                        const progress = frame / totalFrames;
                        // Cubic easing out
                        const easeProgress = 1 - Math.pow(1 - progress, 3);
                        currentValue = easeProgress * finalTarget;

                        if (isDecimal) {
                            targetEl.innerText = currentValue.toFixed(1) + suffix;
                        } else {
                            targetEl.innerText = Math.round(currentValue).toLocaleString() + suffix;
                        }

                        if (frame < totalFrames) {
                            requestAnimationFrame(animate);
                        } else {
                            // Ensure final exact frame value
                            if (isDecimal) {
                                targetEl.innerText = finalTarget.toFixed(1) + suffix;
                            } else {
                                targetEl.innerText = finalTarget.toLocaleString() + suffix;
                            }
                        }
                    };

                    animate();
                    observer.unobserve(targetEl); // Stop observing once animated
                }
            });
        };

        const counterObserver = new IntersectionObserver(counterObserverCallback, counterObserverOptions);
        
        counterElements.forEach(el => {
            counterObserver.observe(el);
        });
    }
});
