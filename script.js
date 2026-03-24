document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Theme Toggle
    const themeBtn = document.getElementById('themeToggle');
    const mobileThemeBtn = document.getElementById('mobileThemeToggle');
    const body = document.body;

    // Check for saved theme
    if (localStorage.getItem('skaarviTheme') === 'light') {
        body.classList.replace('dark-theme', 'light-theme');
        themeBtn.innerText = '🌙';
        mobileThemeBtn.innerText = '🌙';
    }

    const toggleTheme = () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('skaarviTheme', 'light');
            themeBtn.innerText = '🌙';
            mobileThemeBtn.innerText = '🌙';
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('skaarviTheme', 'dark');
            themeBtn.innerText = '☀️';
            mobileThemeBtn.innerText = '☀️';
        }
    };

    themeBtn.addEventListener('click', toggleTheme);
    mobileThemeBtn.addEventListener('click', toggleTheme);

    // 2. Navbar Scroll & Mobile Menu Details
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    const toggleMenu = () => {
        mobileMenu.classList.toggle('open');
        const spans = mobileMenuBtn.querySelectorAll('span');
        if (mobileMenu.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };
    
    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 3. Scroll To Top Button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        // Navbar scrolled state
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
        
        // Scroll Top button logic
        if (window.scrollY > 500) scrollTopBtn.classList.add('visible');
        else scrollTopBtn.classList.remove('visible');
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. Reveal & Counter Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is inside stats container, run counter if not already run
                const itemCounters = entry.target.querySelectorAll('.counter');
                itemCounters.forEach(counter => {
                    if(!counter.classList.contains('counted')) {
                        runCounter(counter);
                        counter.classList.add('counted');
                    }
                });
                
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => observer.observe(el));

    // Number Counter Logic
    const runCounter = (counter) => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = counter.hasAttribute('data-decimals');
        const duration = 2000; // ms
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const count = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const currentCount = target * progress;

            if(isDecimal) {
                counter.innerText = currentCount.toFixed(1);
            } else {
                counter.innerText = Math.round(currentCount);
            }

            if (frame === totalFrames) {
                clearInterval(count);
                counter.innerText = isDecimal ? target.toFixed(1) : target;
            }
        }, frameRate);
    };

    // 5. Testimonial Carousel
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentIndex = 0;

    const updateCarousel = () => track.style.transform = `translateX(-${currentIndex * 100}%)`;

    nextBtn.addEventListener('click', () => {
        currentIndex = currentIndex < slides.length - 1 ? currentIndex + 1 : 0;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : slides.length - 1;
        updateCarousel();
    });
    setInterval(() => nextBtn.click(), 5000);

    // 6. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });

    // 7. Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Message Sent! ✓";
            btn.style.background = "#10b981"; // green
            contactForm.reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ""; // reset
            }, 3000);
        });
    }

    // 8. Top Banner Close Logic
    const topBanner = document.getElementById('topBanner');
    const closeBannerBtn = document.getElementById('closeBanner');
    if (topBanner && closeBannerBtn) {
        // Check if user previously closed it
        if(localStorage.getItem('skaarviBannerClosed') === 'true') {
            topBanner.classList.add('hidden');
        }
        
        closeBannerBtn.addEventListener('click', () => {
            topBanner.classList.add('hidden');
            localStorage.setItem('skaarviBannerClosed', 'true');
        });
    }

    // 9. Newsletter Form Simulation
    const newsletterForm = document.getElementById('newsletterForm');
    if(newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Subscribed! 🎉";
            btn.style.background = "#10b981"; // green
            newsletterForm.reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ""; // reset
            }, 3000);
        });
    }

    // 10. Course Curriculum Accordion
    const accItems = document.querySelectorAll('.accordion-header');
    if (accItems) {
        accItems.forEach(item => {
            item.addEventListener('click', function() {
                const content = this.nextElementSibling;
                const icon = this.querySelector('.acc-icon');
                if (content.style.display === "block") {
                    content.style.display = "none";
                    icon.textContent = "+";
                } else {
                    content.style.display = "block";
                    icon.textContent = "-";
                }
            });
        });
    }

    // 11. Dashboard Sidebar Toggle
    const sidebarToggleBtn = document.getElementById('sidebarToggle');
    const dashboardSidebar = document.querySelector('.dashboard-sidebar');
    if (sidebarToggleBtn && dashboardSidebar) {
        sidebarToggleBtn.addEventListener('click', () => {
            dashboardSidebar.classList.toggle('show');
        });
        
        // Hide sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 992 && !dashboardSidebar.contains(e.target) && !sidebarToggleBtn.contains(e.target)) {
                dashboardSidebar.classList.remove('show');
            }
        });
    }
});
